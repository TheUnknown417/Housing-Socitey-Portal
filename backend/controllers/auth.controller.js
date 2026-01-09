import User from '../models/User.model.js';
import jwt from 'jsonwebtoken';
import nodemailer from 'nodemailer';

// Generate JWT Token
const generateToken = (userId) => {
  return jwt.sign({ userId }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRE || '30d',
  });
};

const transporter = process.env.SMTP_HOST
  ? nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT || 587),
      secure: process.env.SMTP_PORT === '465',
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    })
  : null;

const sendResetEmail = async (to, code) => {
  console.log(`\n🔐 Password Reset Code for ${to}: ${code}\n`);
  
  if (!transporter) {
    console.log('⚠️  SMTP not configured. Email not sent. Code logged above.');
    return true;
  }

  try {
    await transporter.verify();
    console.log('✅ SMTP server verified successfully');

    const mailOptions = {
      from: process.env.SMTP_FROM || process.env.SMTP_USER,
      to,
      subject: 'Your Password Reset Code - Housing Society Portal',
      text: `Your password reset code is: ${code}\n\nThis code expires in 15 minutes.\n\nIf you did not request this, please ignore this email.`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
          <h2 style="color: #333;">Password Reset Request</h2>
          <p>You requested a password reset for your Housing Society Portal account.</p>
          <div style="background: #f5f5f5; padding: 20px; border-radius: 8px; text-align: center; margin: 20px 0;">
            <h1 style="color: #2563eb; font-size: 32px; margin: 0; letter-spacing: 4px;">${code}</h1>
          </div>
          <p style="color: #666;">This code expires in 15 minutes.</p>
          <p style="color: #999; font-size: 12px;">If you did not request this, please ignore this email.</p>
        </div>
      `,
    };

    const info = await transporter.sendMail(mailOptions);
    console.log(`✅ Email sent successfully to ${to}. Message ID: ${info.messageId}`);
    return true;
  } catch (error) {
    console.error('❌ Error sending email:', error.message);
    console.error('Full error:', error);
    return false;
  }
};

// @desc    Register a new user
// @route   POST /api/auth/register
// @access  Public
export const register = async (req, res) => {
  try {
    const { name, email, password, role, houseNumber, block, phone, documents } = req.body;

    // Validation
    if (!name || !email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Please provide name, email, and password',
      });
    }

    // Validate houseNumber and block together
    if (houseNumber && !block) {
      return res.status(400).json({
        success: false,
        message: 'Please provide block along with house number',
      });
    }

    if (block && !houseNumber) {
      return res.status(400).json({
        success: false,
        message: 'Please provide house number along with block',
      });
    }

    // Validate block value
    if (block && !['A', 'B', 'C', 'D', 'AA'].includes(block)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid block. Please select from A, B, C, D, or AA',
      });
    }

    // Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: 'User already exists with this email',
      });
    }

    // Check if house number and block combination is already taken
    if (houseNumber && block) {
      const existingHouse = await User.findOne({ 
        houseNumber: houseNumber.trim(), 
        block: block.trim() 
      });
      
      if (existingHouse) {
        return res.status(400).json({
          success: false,
          message: `House ${houseNumber}-${block} is already registered`,
        });
      }
    }

    // Create user with pending NOC status
    const user = await User.create({
      name,
      email,
      password,
      role: role || 'resident',
      houseNumber: houseNumber?.trim() || null,
      block: block?.trim() || null,
      phone,
      documents: documents || [],
      nocStatus: 'pending',
      verified: false,
    });

    // Generate token
    const token = generateToken(user._id);

    // Remove password from response
    const userResponse = user.toObject();
    delete userResponse.password;

    res.status(201).json({
      success: true,
      message: 'User registered successfully',
      data: {
        user: userResponse,
        token,
      },
    });
  } catch (error) {
    console.error('Register error:', error);
    
    // Handle MongoDB duplicate key error
    if (error.code === 11000) {
      const field = Object.keys(error.keyPattern)[0];
      return res.status(400).json({
        success: false,
        message: `This ${field} is already registered`,
      });
    }
    
    res.status(500).json({
      success: false,
      message: error.message || 'Error registering user',
    });
  }
};

// @desc    Admin login
// @route   POST /api/auth/admin-login
// @access  Public
export const adminLogin = async (req, res) => {
  try {
    const { username, password } = req.body;

    if (username?.trim().toLowerCase() === 'admin' && password === 'admin') {
      let adminUser = await User.findOne({ email: 'admin@society.com' });

      if (!adminUser) {
        adminUser = await User.create({
          name: 'Society Admin',
          email: 'admin@society.com',
          password: 'admin',
          role: 'admin',
          verified: true,
          nocStatus: 'approved',
        });
      }

      const token = generateToken(adminUser._id);
      const userResponse = adminUser.toObject();
      delete userResponse.password;

      res.status(200).json({
        success: true,
        message: 'Admin login successful',
        data: {
          user: userResponse,
          token,
        },
      });
    } else {
      return res.status(401).json({
        success: false,
        message: 'Invalid admin credentials',
      });
    }
  } catch (error) {
    console.error('Admin login error:', error);
    res.status(500).json({
      success: false,
      message: error.message || 'Error logging in as admin',
    });
  }
};

// @desc    Login user
// @route   POST /api/auth/login
// @access  Public
export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Please provide email and password',
      });
    }

    const user = await User.findOne({ email }).select('+password');

    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'Invalid credentials',
      });
    }

    const isPasswordMatch = await user.comparePassword(password);

    if (!isPasswordMatch) {
      return res.status(401).json({
        success: false,
        message: 'Invalid credentials',
      });
    }

    const token = generateToken(user._id);
    const userResponse = user.toObject();
    delete userResponse.password;

    res.status(200).json({
      success: true,
      message: 'Login successful',
      data: {
        user: userResponse,
        token,
      },
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({
      success: false,
      message: error.message || 'Error logging in',
    });
  }
};

// @desc    Request password reset code
// @route   POST /api/auth/forgot-password
// @access  Public
export const forgotPassword = async (req, res) => {
  try {
    const { email } = req.body;
    if (!email) {
      return res.status(400).json({ success: false, message: 'Email is required' });
    }

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    const code = Math.floor(100000 + Math.random() * 900000).toString();
    user.resetCode = code;
    user.resetCodeExpires = new Date(Date.now() + 15 * 60 * 1000);
    await user.save();

    const emailSent = await sendResetEmail(email, code);

    res.status(200).json({
      success: true,
      message: emailSent 
        ? 'Reset code sent. Check your email (and spam folder).' 
        : 'Reset code generated. Check server console for the code.',
      data: {
        email,
        code,
      },
    });
  } catch (error) {
    console.error('Forgot password error:', error);
    res.status(500).json({
      success: false,
      message: error.message || 'Error sending reset code',
    });
  }
};

// @desc    Reset password with code
// @route   POST /api/auth/reset-password
// @access  Public
export const resetPassword = async (req, res) => {
  try {
    const { email, code, newPassword } = req.body;

    if (!email || !code || !newPassword) {
      return res.status(400).json({
        success: false,
        message: 'Email, code and new password are required',
      });
    }

    const user = await User.findOne({ email }).select('+password');
    if (!user || !user.resetCode || !user.resetCodeExpires) {
      return res.status(400).json({
        success: false,
        message: 'No reset request found for this user',
      });
    }

    if (user.resetCode !== code || user.resetCodeExpires < new Date()) {
      return res.status(400).json({
        success: false,
        message: 'Invalid or expired code',
      });
    }

    user.password = newPassword;
    user.resetCode = null;
    user.resetCodeExpires = null;
    await user.save();

    res.status(200).json({
      success: true,
      message: 'Password has been reset. You can now log in.',
    });
  } catch (error) {
    console.error('Reset password error:', error);
    res.status(500).json({
      success: false,
      message: error.message || 'Error resetting password',
    });
  }
};
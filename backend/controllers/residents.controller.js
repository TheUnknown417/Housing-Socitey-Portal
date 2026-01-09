import User from '../models/User.model.js';

// @desc    Get all residents
// @route   GET /api/residents
// @access  Admin
export const getResidents = async (req, res) => {
  try {
    const { status, nocStatus } = req.query;
    
    let query = { role: 'resident' };
    
    if (status) {
      query.verified = status === 'verified';
    }
    
    if (nocStatus) {
      query.nocStatus = nocStatus;
    }
    
    const residents = await User.find(query)
      .select('-password')
      .sort({ createdAt: -1 });
    
    res.status(200).json({
      success: true,
      data: residents,
    });
  } catch (error) {
    console.error('Get residents error:', error);
    res.status(500).json({
      success: false,
      message: error.message || 'Error fetching residents',
    });
  }
};

// @desc    Approve NOC for resident
// @route   PUT /api/residents/:id/approve-noc
// @access  Admin
export const approveNOC = async (req, res) => {
  try {
    const { id } = req.params;
    const { nocPdf, houseOwner } = req.body;
    
    if (!nocPdf) {
      return res.status(400).json({
        success: false,
        message: 'NOC PDF is required',
      });
    }
    
    const existingUser = await User.findById(id);
    if (!existingUser) {
      return res.status(404).json({
        success: false,
        message: 'Resident not found',
      });
    }
    
    const user = await User.findByIdAndUpdate(
      id,
      {
        nocStatus: 'approved',
        nocPdf,
        houseOwner: houseOwner || existingUser.houseOwner,
        verified: true,
      },
      { new: true }
    ).select('-password');
    
    res.status(200).json({
      success: true,
      message: 'NOC approved successfully',
      data: user,
    });
  } catch (error) {
    console.error('Approve NOC error:', error);
    res.status(500).json({
      success: false,
      message: error.message || 'Error approving NOC',
    });
  }
};

// @desc    Reject NOC for resident
// @route   PUT /api/residents/:id/reject-noc
// @access  Admin
export const rejectNOC = async (req, res) => {
  try {
    const { id } = req.params;
    
    const user = await User.findByIdAndUpdate(
      id,
      {
        nocStatus: 'rejected',
        verified: false,
      },
      { new: true }
    ).select('-password');
    
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'Resident not found',
      });
    }
    
    res.status(200).json({
      success: true,
      message: 'NOC rejected',
      data: user,
    });
  } catch (error) {
    console.error('Reject NOC error:', error);
    res.status(500).json({
      success: false,
      message: error.message || 'Error rejecting NOC',
    });
  }
};

// @desc    Get resident NOC
// @route   GET /api/residents/noc
// @access  Resident
export const getResidentNOC = async (req, res) => {
  try {
    const userId = req.user.userId;
    
    const user = await User.findById(userId).select('-password');
    
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found',
      });
    }
    
    res.status(200).json({
      success: true,
      data: {
        nocStatus: user.nocStatus,
        nocPdf: user.nocPdf,
        houseNumber: user.houseNumber,
        block: user.block,
        fullHouseNumber: user.fullHouseNumber,
        houseOwner: user.houseOwner,
        verified: user.verified,
      },
    });
  } catch (error) {
    console.error('Get resident NOC error:', error);
    res.status(500).json({
      success: false,
      message: error.message || 'Error fetching NOC',
    });
  }
};

// @desc    Update resident profile
// @route   PUT /api/residents/profile
// @access  Resident
export const updateProfile = async (req, res) => {
  try {
    const userId = req.user.userId;
    const { name, email, phone, houseNumber, block } = req.body;
    
    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found',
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

    // Check if house-block combination is already taken by another user (especially verified/NOC approved users)
    if (houseNumber && block) {
      const existingHouse = await User.findOne({ 
        houseNumber: houseNumber.trim(), 
        block: block.trim(),
        _id: { $ne: userId } // Exclude current user
      });
      
      if (existingHouse) {
        // Check if the existing user is verified/NOC approved
        if (existingHouse.nocStatus === 'approved' || existingHouse.verified) {
          return res.status(400).json({
            success: false,
            message: `House ${houseNumber}-${block} is already registered to a verified resident. Please contact admin.`,
          });
        } else {
          return res.status(400).json({
            success: false,
            message: `House ${houseNumber}-${block} is already registered to another resident`,
          });
        }
      }
    }

    // Update user
    if (name) user.name = name;
    if (email) user.email = email;
    if (phone) user.phone = phone;
    if (houseNumber !== undefined) user.houseNumber = houseNumber.trim() || null;
    if (block !== undefined) user.block = block.trim() || null;

    await user.save();

    const userResponse = user.toObject();
    delete userResponse.password;

    res.status(200).json({
      success: true,
      message: 'Profile updated successfully',
      data: userResponse,
    });
  } catch (error) {
    console.error('Update profile error:', error);
    
    // Handle MongoDB duplicate key error
    if (error.code === 11000) {
      return res.status(400).json({
        success: false,
        message: 'This house number and block combination is already registered',
      });
    }
    
    res.status(500).json({
      success: false,
      message: error.message || 'Error updating profile',
    });
  }
};
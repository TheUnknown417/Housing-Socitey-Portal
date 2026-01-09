import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Name is required'],
      trim: true,
    },
    email: {
      type: String,
      required: [true, 'Email is required'],
      unique: true,
      lowercase: true,
      trim: true,
      match: [/^\S+@\S+\.\S+$/, 'Please provide a valid email'],
    },
    password: {
      type: String,
      required: [true, 'Password is required'],
      minlength: [6, 'Password must be at least 6 characters'],
      select: false, // Don't return password by default
    },
    role: {
      type: String,
      enum: ['resident', 'admin', 'security'],
      default: 'resident',
      required: true,
    },
    // Updated: Separate houseNumber and block fields
    houseNumber: {
      type: String,
      trim: true,
    },
    block: {
      type: String,
      enum: ['A', 'B', 'C', 'D', 'AA'],
      trim: true,
    },
    phone: {
      type: String,
      trim: true,
      match: [/^[0-9]{10,15}$/, 'Please provide a valid phone number'],
    },
    documents: {
      type: [String],
      default: [],
    },
    nocStatus: {
      type: String,
      enum: ['pending', 'approved', 'rejected'],
      default: 'pending',
    },
    nocPdf: {
      type: String,
      default: null,
    },
    houseOwner: {
      type: String,
      trim: true,
    },
    verified: {
      type: Boolean,
      default: false,
    },
    resetCode: {
      type: String,
      default: null,
    },
    resetCodeExpires: {
      type: Date,
      default: null,
    },
  },
  {
    timestamps: true,
  }
);

// Compound unique index for houseNumber + block combination
userSchema.index({ houseNumber: 1, block: 1 }, { 
  unique: true, 
  sparse: true, // Allows null values
  partialFilterExpression: { 
    houseNumber: { $exists: true, $ne: null, $ne: '' },
    block: { $exists: true, $ne: null, $ne: '' }
  }
});

// Hash password before saving
userSchema.pre('save', async function (next) {
  if (!this.isModified('password')) {
    return next();
  }

  try {
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
    next();
  } catch (error) {
    next(error);
  }
});

// Method to compare password
userSchema.methods.comparePassword = async function (candidatePassword) {
  return await bcrypt.compare(candidatePassword, this.password);
};

// Virtual property to get full house identifier (e.g., "280-A")
userSchema.virtual('fullHouseNumber').get(function() {
  if (this.houseNumber && this.block) {
    return `${this.houseNumber}-${this.block}`;
  }
  return this.houseNumber || '';
});

// Ensure virtuals are included in JSON
userSchema.set('toJSON', { virtuals: true });
userSchema.set('toObject', { virtuals: true });

const User = mongoose.model('User', userSchema);

export default User;
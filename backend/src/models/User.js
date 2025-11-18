const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
  email: {
    type: String,
    unique: true,
    sparse: true,
    lowercase: true,
    trim: true,
  },
  password: {
    type: String,
    select: false,
  },
  name: {
    type: String,
    trim: true,
  },
  isAnonymous: {
    type: Boolean,
    default: false,
  },
  deviceId: {
    type: String,
    unique: true,
    sparse: true,
  },
  isPremium: {
    type: Boolean,
    default: false,
  },
  subscriptionExpiresAt: {
    type: Date,
  },
  oliveSettings: {
    theme: {
      type: String,
      default: 'default',
    },
    personalityStyle: {
      type: String,
      enum: ['gentle', 'empathic', 'cheerful'],
      default: 'gentle',
    },
  },
  preferences: {
    favoriteActivity: {
      type: String,
      default: 'breathing',
    },
    notificationsEnabled: {
      type: Boolean,
      default: true,
    },
    notificationTime: {
      type: String,
      default: '09:00',
    },
    soundEnabled: {
      type: Boolean,
      default: true,
    },
    localStorageOnly: {
      type: Boolean,
      default: false,
    },
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
  lastActiveAt: {
    type: Date,
    default: Date.now,
  },
});

// Hash password before saving
userSchema.pre('save', async function(next) {
  if (!this.isModified('password') || !this.password) return next();
  this.password = await bcrypt.hash(this.password, 12);
  next();
});

// Compare password method
userSchema.methods.comparePassword = async function(candidatePassword) {
  return await bcrypt.compare(candidatePassword, this.password);
};

module.exports = mongoose.model('User', userSchema);

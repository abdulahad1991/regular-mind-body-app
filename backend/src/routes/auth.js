const express = require('express');
const jwt = require('jsonwebtoken');
const { v4: uuidv4 } = require('uuid');
const User = require('../models/User');
const Streak = require('../models/Streak');
const config = require('../config');
const { auth } = require('../middleware/auth');

const router = express.Router();

// Generate JWT token
const generateToken = (userId) => {
  return jwt.sign({ userId }, config.jwtSecret, { expiresIn: config.jwtExpiration });
};

// Register with email
router.post('/register', async (req, res) => {
  try {
    const { email, password, name } = req.body;

    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password are required' });
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ error: 'Email already registered' });
    }

    const user = new User({
      email,
      password,
      name,
      isAnonymous: false,
    });
    await user.save();

    // Create initial streak
    await new Streak({ userId: user._id }).save();

    const token = generateToken(user._id);

    res.status(201).json({
      token,
      user: {
        id: user._id,
        email: user.email,
        name: user.name,
        isAnonymous: user.isAnonymous,
        isPremium: user.isPremium,
        createdAt: user.createdAt,
        oliveSettings: user.oliveSettings,
        preferences: user.preferences,
      },
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Login with email
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password are required' });
    }

    const user = await User.findOne({ email }).select('+password');
    if (!user) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    const token = generateToken(user._id);

    res.json({
      token,
      user: {
        id: user._id,
        email: user.email,
        name: user.name,
        isAnonymous: user.isAnonymous,
        isPremium: user.isPremium,
        createdAt: user.createdAt,
        oliveSettings: user.oliveSettings,
        preferences: user.preferences,
      },
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Anonymous login
router.post('/anonymous', async (req, res) => {
  try {
    const deviceId = req.body.deviceId || uuidv4();

    let user = await User.findOne({ deviceId });

    if (!user) {
      user = new User({
        deviceId,
        isAnonymous: true,
      });
      await user.save();

      // Create initial streak
      await new Streak({ userId: user._id }).save();
    }

    const token = generateToken(user._id);

    res.json({
      token,
      user: {
        id: user._id,
        isAnonymous: user.isAnonymous,
        isPremium: user.isPremium,
        createdAt: user.createdAt,
        oliveSettings: user.oliveSettings,
        preferences: user.preferences,
      },
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get current user
router.get('/me', auth, async (req, res) => {
  try {
    res.json({
      id: req.user._id,
      email: req.user.email,
      name: req.user.name,
      isAnonymous: req.user.isAnonymous,
      isPremium: req.user.isPremium,
      createdAt: req.user.createdAt,
      oliveSettings: req.user.oliveSettings,
      preferences: req.user.preferences,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Delete account
router.delete('/account', auth, async (req, res) => {
  try {
    const userId = req.userId;

    // Delete all user data
    await Promise.all([
      User.findByIdAndDelete(userId),
      Streak.findOneAndDelete({ userId }),
      require('../models/Mood').deleteMany({ userId }),
      require('../models/Journal').deleteMany({ userId }),
    ]);

    res.json({ message: 'Account deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;

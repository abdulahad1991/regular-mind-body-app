const express = require('express');
const User = require('../models/User');
const { auth } = require('../middleware/auth');

const router = express.Router();

// Update user preferences
router.put('/preferences', auth, async (req, res) => {
  try {
    const updates = req.body;
    const user = req.user;

    // Update preferences
    if (updates.favoriteActivity) user.preferences.favoriteActivity = updates.favoriteActivity;
    if (typeof updates.notificationsEnabled === 'boolean') user.preferences.notificationsEnabled = updates.notificationsEnabled;
    if (updates.notificationTime) user.preferences.notificationTime = updates.notificationTime;
    if (typeof updates.soundEnabled === 'boolean') user.preferences.soundEnabled = updates.soundEnabled;
    if (typeof updates.localStorageOnly === 'boolean') user.preferences.localStorageOnly = updates.localStorageOnly;

    await user.save();

    res.json(user.preferences);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Update olive settings
router.put('/olive-settings', auth, async (req, res) => {
  try {
    const { theme, personalityStyle } = req.body;
    const user = req.user;

    if (theme) user.oliveSettings.theme = theme;
    if (personalityStyle) user.oliveSettings.personalityStyle = personalityStyle;

    await user.save();

    res.json(user.oliveSettings);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Update profile
router.put('/profile', auth, async (req, res) => {
  try {
    const { name, email } = req.body;
    const user = req.user;

    if (name) user.name = name;
    if (email && !user.isAnonymous) {
      const existingUser = await User.findOne({ email, _id: { $ne: user._id } });
      if (existingUser) {
        return res.status(400).json({ error: 'Email already in use' });
      }
      user.email = email;
    }

    await user.save();

    res.json({
      id: user._id,
      email: user.email,
      name: user.name,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;

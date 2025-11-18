const express = require('express');
const Reset = require('../models/Reset');
const { auth } = require('../middleware/auth');
const config = require('../config');

const router = express.Router();

// Get surprise reset
router.get('/surprise', auth, async (req, res) => {
  try {
    const isPremium = req.query.isPremium === 'true' || req.user.isPremium;

    // Get available reset types
    const query = { isActive: true };
    if (!isPremium) {
      query.type = 'breathing';
    }

    const resets = await Reset.find(query);

    if (resets.length === 0) {
      // Return default breathing reset if no resets in DB
      return res.json({
        id: 'default-breathing',
        type: 'breathing',
        title: 'Breathing',
        description: 'Follow the visual breathing pacer',
        durationSeconds: 120,
        isPremium: false,
      });
    }

    // Random selection
    const selectedReset = resets[Math.floor(Math.random() * resets.length)];

    res.json({
      id: selectedReset._id,
      type: selectedReset.type,
      title: selectedReset.title,
      description: selectedReset.description,
      durationSeconds: selectedReset.durationSeconds,
      videoUrl: selectedReset.videoUrl,
      animationUrl: selectedReset.animationUrl,
      audioUrl: selectedReset.audioUrl,
      isPremium: selectedReset.isPremium,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get reset by type
router.get('/type/:type', auth, async (req, res) => {
  try {
    const { type } = req.params;
    const isPremium = req.user.isPremium;

    // Check if user can access this type
    if (!isPremium && type !== 'breathing') {
      return res.status(403).json({ error: 'Premium subscription required' });
    }

    const reset = await Reset.findOne({ type, isActive: true });

    if (!reset) {
      return res.status(404).json({ error: 'Reset not found' });
    }

    res.json({
      id: reset._id,
      type: reset.type,
      title: reset.title,
      description: reset.description,
      durationSeconds: reset.durationSeconds,
      videoUrl: reset.videoUrl,
      animationUrl: reset.animationUrl,
      audioUrl: reset.audioUrl,
      isPremium: reset.isPremium,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get all resets
router.get('/', auth, async (req, res) => {
  try {
    const resets = await Reset.find({ isActive: true });

    res.json(resets.map(reset => ({
      id: reset._id,
      type: reset.type,
      title: reset.title,
      description: reset.description,
      durationSeconds: reset.durationSeconds,
      isPremium: reset.isPremium,
    })));
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Complete reset
router.post('/:resetId/complete', auth, async (req, res) => {
  try {
    // Log completion (could be used for analytics)
    res.json({ message: 'Reset completed' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;

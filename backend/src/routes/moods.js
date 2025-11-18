const express = require('express');
const Mood = require('../models/Mood');
const { auth } = require('../middleware/auth');

const router = express.Router();

// Save mood
router.post('/', auth, async (req, res) => {
  try {
    const { mood, energyLevel, note } = req.body;
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    // Check if entry exists for today
    let moodEntry = await Mood.findOne({
      userId: req.userId,
      date: { $gte: today },
    });

    if (moodEntry) {
      // Update existing entry
      moodEntry.mood = mood;
      moodEntry.energyLevel = energyLevel;
      moodEntry.note = note;
      await moodEntry.save();
    } else {
      // Create new entry
      moodEntry = new Mood({
        userId: req.userId,
        date: today,
        mood,
        energyLevel,
        note,
      });
      await moodEntry.save();
    }

    res.json({
      id: moodEntry._id,
      userId: moodEntry.userId,
      date: moodEntry.date,
      mood: moodEntry.mood,
      energyLevel: moodEntry.energyLevel,
      note: moodEntry.note,
      createdAt: moodEntry.createdAt,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get today's mood
router.get('/today', auth, async (req, res) => {
  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const moodEntry = await Mood.findOne({
      userId: req.userId,
      date: { $gte: today },
    });

    if (!moodEntry) {
      return res.status(404).json({ error: 'No mood entry for today' });
    }

    res.json({
      id: moodEntry._id,
      userId: moodEntry.userId,
      date: moodEntry.date,
      mood: moodEntry.mood,
      energyLevel: moodEntry.energyLevel,
      note: moodEntry.note,
      createdAt: moodEntry.createdAt,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get mood history
router.get('/history', auth, async (req, res) => {
  try {
    const days = parseInt(req.query.days) || 7;
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - days);

    const moods = await Mood.find({
      userId: req.userId,
      date: { $gte: startDate },
    }).sort({ date: -1 });

    res.json(moods.map(m => ({
      id: m._id,
      userId: m.userId,
      date: m.date,
      mood: m.mood,
      energyLevel: m.energyLevel,
      note: m.note,
      createdAt: m.createdAt,
    })));
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get mood trends
router.get('/trends', auth, async (req, res) => {
  try {
    const days = parseInt(req.query.days) || 30;
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - days);

    const moods = await Mood.find({
      userId: req.userId,
      date: { $gte: startDate },
    }).sort({ date: 1 });

    // Calculate trends
    const moodValues = { veryLow: 1, low: 2, neutral: 3, good: 4, great: 5 };
    const avgMood = moods.length > 0
      ? moods.reduce((sum, m) => sum + moodValues[m.mood], 0) / moods.length
      : 0;
    const avgEnergy = moods.length > 0
      ? moods.reduce((sum, m) => sum + m.energyLevel, 0) / moods.length
      : 0;

    res.json({
      averageMood: Math.round(avgMood * 10) / 10,
      averageEnergy: Math.round(avgEnergy * 10) / 10,
      totalEntries: moods.length,
      moodDistribution: {
        veryLow: moods.filter(m => m.mood === 'veryLow').length,
        low: moods.filter(m => m.mood === 'low').length,
        neutral: moods.filter(m => m.mood === 'neutral').length,
        good: moods.filter(m => m.mood === 'good').length,
        great: moods.filter(m => m.mood === 'great').length,
      },
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;

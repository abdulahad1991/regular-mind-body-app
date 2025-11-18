const express = require('express');
const Streak = require('../models/Streak');
const { auth } = require('../middleware/auth');

const router = express.Router();

// Get current streak
router.get('/current', auth, async (req, res) => {
  try {
    let streak = await Streak.findOne({ userId: req.userId });

    if (!streak) {
      streak = await new Streak({ userId: req.userId }).save();
    }

    res.json({
      id: streak._id,
      userId: streak.userId,
      currentStreak: streak.currentStreak,
      longestStreak: streak.longestStreak,
      totalCompletions: streak.totalCompletions,
      lastCompletedDate: streak.lastCompletedDate,
      growthStage: streak.growthStage,
      completedDates: streak.completedDates.slice(-30), // Last 30 days
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Complete daily reset
router.post('/complete', auth, async (req, res) => {
  try {
    let streak = await Streak.findOne({ userId: req.userId });

    if (!streak) {
      streak = new Streak({ userId: req.userId });
    }

    streak.completeDay();
    await streak.save();

    res.json({
      id: streak._id,
      userId: streak.userId,
      currentStreak: streak.currentStreak,
      longestStreak: streak.longestStreak,
      totalCompletions: streak.totalCompletions,
      lastCompletedDate: streak.lastCompletedDate,
      growthStage: streak.growthStage,
      completedDates: streak.completedDates.slice(-30),
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Complete task
router.post('/task/:taskId/complete', auth, async (req, res) => {
  try {
    let streak = await Streak.findOne({ userId: req.userId });

    if (!streak) {
      streak = new Streak({ userId: req.userId });
    }

    streak.completeDay();
    await streak.save();

    res.json({
      id: streak._id,
      userId: streak.userId,
      currentStreak: streak.currentStreak,
      longestStreak: streak.longestStreak,
      totalCompletions: streak.totalCompletions,
      lastCompletedDate: streak.lastCompletedDate,
      growthStage: streak.growthStage,
      completedDates: streak.completedDates.slice(-30),
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get streak history
router.get('/history', auth, async (req, res) => {
  try {
    const { year, month } = req.query;
    const streak = await Streak.findOne({ userId: req.userId });

    if (!streak) {
      return res.json([]);
    }

    let completedDates = streak.completedDates;

    if (year && month) {
      const prefix = `${year}-${month.toString().padLeft(2, '0')}`;
      completedDates = completedDates.filter(date => date.startsWith(prefix));
    }

    res.json(completedDates);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get streak stats
router.get('/stats', auth, async (req, res) => {
  try {
    const streak = await Streak.findOne({ userId: req.userId });

    if (!streak) {
      return res.json({
        currentStreak: 0,
        longestStreak: 0,
        totalCompletions: 0,
        averagePerWeek: 0,
      });
    }

    // Calculate average per week
    const daysSinceStart = Math.max(1, Math.ceil((Date.now() - streak.userId.getTimestamp()) / 86400000));
    const weeks = Math.max(1, Math.ceil(daysSinceStart / 7));
    const averagePerWeek = (streak.totalCompletions / weeks).toFixed(1);

    res.json({
      currentStreak: streak.currentStreak,
      longestStreak: streak.longestStreak,
      totalCompletions: streak.totalCompletions,
      averagePerWeek: parseFloat(averagePerWeek),
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;

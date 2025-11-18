const express = require('express');
const { auth } = require('../middleware/auth');
const config = require('../config');

const router = express.Router();

// Get daily task
router.get('/daily', auth, async (req, res) => {
  try {
    const tasks = config.dailyTasks;

    // Select task based on day of year for consistency
    const dayOfYear = Math.floor((Date.now() - new Date(new Date().getFullYear(), 0, 0)) / 86400000);
    const taskIndex = dayOfYear % tasks.length;
    const task = tasks[taskIndex];

    res.json({
      id: task.id,
      title: task.title,
      description: task.description,
      durationSeconds: task.durationSeconds,
      isCompleted: false, // Would check against user's completions
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get all tasks
router.get('/', auth, async (req, res) => {
  try {
    res.json(config.dailyTasks);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;

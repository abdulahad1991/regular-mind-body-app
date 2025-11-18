const express = require('express');
const router = express.Router();
const { query } = require('express-validator');
const streakController = require('../controllers/streak.controller');
const { authenticate } = require('../middleware/auth');
const { validate } = require('../middleware/validate');

// All routes require authentication
router.use(authenticate);

// Get current streak
router.get('/current', streakController.getCurrentStreak);

// Record completion
router.post('/complete', streakController.recordCompletion);

// Get completion history
router.get(
  '/history',
  [
    query('days').optional().isInt({ min: 1, max: 365 }),
    validate,
  ],
  streakController.getHistory
);

// Get streak statistics
router.get('/stats', streakController.getStats);

module.exports = router;

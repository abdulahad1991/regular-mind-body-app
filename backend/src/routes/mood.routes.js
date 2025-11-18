const express = require('express');
const router = express.Router();
const { body, query } = require('express-validator');
const moodController = require('../controllers/mood.controller');
const { authenticate } = require('../middleware/auth');
const { validate } = require('../middleware/validate');

// All routes require authentication
router.use(authenticate);

// Get mood history
router.get(
  '/',
  [
    query('days').optional().isInt({ min: 1, max: 365 }),
    validate,
  ],
  moodController.getHistory
);

// Record mood
router.post(
  '/',
  [
    body('mood').isIn(['great', 'good', 'okay', 'low', 'bad']),
    body('note').optional().trim().isLength({ max: 500 }),
    validate,
  ],
  moodController.recordMood
);

// Get mood statistics
router.get('/stats', moodController.getStats);

// Get mood trends
router.get(
  '/trends',
  [
    query('period').optional().isIn(['week', 'month', 'year']),
    validate,
  ],
  moodController.getTrends
);

module.exports = router;

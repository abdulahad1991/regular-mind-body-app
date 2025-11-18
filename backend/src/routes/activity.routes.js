const express = require('express');
const router = express.Router();
const { query, param } = require('express-validator');
const activityController = require('../controllers/activity.controller');
const { authenticate } = require('../middleware/auth');
const { validate } = require('../middleware/validate');

// All routes require authentication
router.use(authenticate);

// Get all activities
router.get(
  '/',
  [
    query('type').optional().isIn(['breathing', 'stretch', 'calming_scene', 'olive_guide']),
    query('premium').optional().isBoolean(),
    validate,
  ],
  activityController.getAll
);

// Get single activity
router.get(
  '/:id',
  [param('id').isUUID(), validate],
  activityController.getById
);

// Mark activity as completed
router.post(
  '/:id/complete',
  [param('id').isUUID(), validate],
  activityController.markCompleted
);

// Get user's activity history
router.get('/user/history', activityController.getUserHistory);

module.exports = router;

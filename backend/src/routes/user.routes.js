const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const userController = require('../controllers/user.controller');
const { authenticate } = require('../middleware/auth');
const { validate } = require('../middleware/validate');

// All routes require authentication
router.use(authenticate);

// Get user profile
router.get('/profile', userController.getProfile);

// Update user profile
router.put(
  '/profile',
  [
    body('name').optional().trim().notEmpty(),
    body('email').optional().isEmail().normalizeEmail(),
    validate,
  ],
  userController.updateProfile
);

// Update preferences
router.put(
  '/preferences',
  [
    body('notifications_enabled').optional().isBoolean(),
    body('notification_time').optional().matches(/^\d{2}:\d{2}$/),
    body('theme_mode').optional().isIn(['light', 'dark', 'system']),
    body('olive_personality').optional().isIn(['gentle', 'empathic', 'quiet_cheer']),
    body('favorite_activity').optional().isIn(['breathing', 'stretch', 'calming_scene', 'olive_guide']),
    validate,
  ],
  userController.updatePreferences
);

// Delete account
router.delete('/account', userController.deleteAccount);

// Export user data
router.get('/export', userController.exportData);

module.exports = router;

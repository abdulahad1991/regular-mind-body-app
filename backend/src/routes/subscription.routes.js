const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const subscriptionController = require('../controllers/subscription.controller');
const { authenticate } = require('../middleware/auth');
const { validate } = require('../middleware/validate');

// All routes require authentication
router.use(authenticate);

// Get subscription status
router.get('/status', subscriptionController.getStatus);

// Verify purchase (RevenueCat webhook or client verification)
router.post(
  '/verify',
  [
    body('receipt').notEmpty(),
    body('platform').isIn(['ios', 'android']),
    validate,
  ],
  subscriptionController.verifyPurchase
);

// Restore purchases
router.post('/restore', subscriptionController.restore);

// Cancel subscription
router.post('/cancel', subscriptionController.cancel);

// RevenueCat webhook
router.post('/webhook', subscriptionController.webhook);

module.exports = router;

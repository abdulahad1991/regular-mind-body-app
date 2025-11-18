const express = require('express');
const router = express.Router();
const oliveController = require('../controllers/olive.controller');
const { authenticate } = require('../middleware/auth');

// All routes require authentication
router.use(authenticate);

// Get Olive state
router.get('/state', oliveController.getState);

// Record growth
router.post('/grow', oliveController.recordGrowth);

// Get growth history
router.get('/history', oliveController.getHistory);

// Get available decorations
router.get('/decorations', oliveController.getDecorations);

// Unlock decoration
router.post('/decorations/:id/unlock', oliveController.unlockDecoration);

module.exports = router;

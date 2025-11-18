const express = require('express');
const router = express.Router();
const { body, query, param } = require('express-validator');
const journalController = require('../controllers/journal.controller');
const { authenticate } = require('../middleware/auth');
const { validate } = require('../middleware/validate');

// All routes require authentication
router.use(authenticate);

// Get all entries
router.get(
  '/',
  [
    query('limit').optional().isInt({ min: 1, max: 100 }),
    query('offset').optional().isInt({ min: 0 }),
    validate,
  ],
  journalController.getEntries
);

// Create entry
router.post(
  '/',
  [
    body('content').trim().notEmpty().isLength({ max: 1000 }),
    body('prompt').optional().trim().isLength({ max: 200 }),
    validate,
  ],
  journalController.createEntry
);

// Get single entry
router.get(
  '/:id',
  [param('id').isUUID(), validate],
  journalController.getEntry
);

// Update entry
router.put(
  '/:id',
  [
    param('id').isUUID(),
    body('content').trim().notEmpty().isLength({ max: 1000 }),
    validate,
  ],
  journalController.updateEntry
);

// Delete entry
router.delete(
  '/:id',
  [param('id').isUUID(), validate],
  journalController.deleteEntry
);

// Delete all entries
router.delete('/', journalController.deleteAllEntries);

module.exports = router;

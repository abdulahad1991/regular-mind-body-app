const express = require('express');
const Journal = require('../models/Journal');
const { auth } = require('../middleware/auth');

const router = express.Router();

// Save journal entry
router.post('/', auth, async (req, res) => {
  try {
    const { prompt, encryptedContent } = req.body;
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    // Check if entry exists for today
    let journal = await Journal.findOne({
      userId: req.userId,
      date: { $gte: today },
    });

    if (journal) {
      // Update existing entry
      journal.prompt = prompt;
      journal.encryptedContent = encryptedContent;
      await journal.save();
    } else {
      // Create new entry
      journal = new Journal({
        userId: req.userId,
        date: today,
        prompt,
        encryptedContent,
      });
      await journal.save();
    }

    res.json({
      id: journal._id,
      userId: journal.userId,
      date: journal.date,
      prompt: journal.prompt,
      encryptedContent: journal.encryptedContent,
      createdAt: journal.createdAt,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get today's journal
router.get('/today', auth, async (req, res) => {
  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const journal = await Journal.findOne({
      userId: req.userId,
      date: { $gte: today },
    });

    if (!journal) {
      return res.status(404).json({ error: 'No journal entry for today' });
    }

    res.json({
      id: journal._id,
      userId: journal.userId,
      date: journal.date,
      prompt: journal.prompt,
      encryptedContent: journal.encryptedContent,
      createdAt: journal.createdAt,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get journal history
router.get('/history', auth, async (req, res) => {
  try {
    const days = parseInt(req.query.days) || 30;
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - days);

    const journals = await Journal.find({
      userId: req.userId,
      date: { $gte: startDate },
    }).sort({ date: -1 });

    res.json(journals.map(j => ({
      id: j._id,
      userId: j.userId,
      date: j.date,
      prompt: j.prompt,
      encryptedContent: j.encryptedContent,
      createdAt: j.createdAt,
    })));
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Delete journal entry
router.delete('/:id', auth, async (req, res) => {
  try {
    const journal = await Journal.findOneAndDelete({
      _id: req.params.id,
      userId: req.userId,
    });

    if (!journal) {
      return res.status(404).json({ error: 'Journal not found' });
    }

    res.json({ message: 'Journal deleted' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Delete all journals
router.delete('/all', auth, async (req, res) => {
  try {
    await Journal.deleteMany({ userId: req.userId });
    res.json({ message: 'All journals deleted' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;

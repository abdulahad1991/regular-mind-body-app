const { JournalEntry, sequelize } = require('../models');
const { Op } = require('sequelize');

// Create journal entry
exports.createEntry = async (req, res) => {
  try {
    const userId = req.userId;
    const { content, prompt } = req.body;

    if (!content || content.trim().length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Content is required',
      });
    }

    if (content.length > 10000) {
      return res.status(400).json({
        success: false,
        message: 'Content exceeds maximum length of 10000 characters',
      });
    }

    const entry = await JournalEntry.create({
      user_id: userId,
      content_encrypted: content,
      prompt,
    });

    res.status(201).json({
      success: true,
      message: 'Journal entry created successfully',
      data: entry.toJSON(),
    });
  } catch (error) {
    console.error('Create journal entry error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to create journal entry',
      error: error.message,
    });
  }
};

// Get all journal entries
exports.getAllEntries = async (req, res) => {
  try {
    const userId = req.userId;
    const { limit = 20, offset = 0, sort = 'desc' } = req.query;

    const entries = await JournalEntry.findAndCountAll({
      where: { user_id: userId },
      order: [['created_at', sort.toUpperCase()]],
      limit: parseInt(limit),
      offset: parseInt(offset),
    });

    res.status(200).json({
      success: true,
      data: {
        entries: entries.rows.map(entry => entry.toJSON()),
        total: entries.count,
        limit: parseInt(limit),
        offset: parseInt(offset),
      },
    });
  } catch (error) {
    console.error('Get journal entries error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to get journal entries',
      error: error.message,
    });
  }
};

// Get journal entry by ID
exports.getEntryById = async (req, res) => {
  try {
    const userId = req.userId;
    const { id } = req.params;

    const entry = await JournalEntry.findOne({
      where: {
        id,
        user_id: userId,
      },
    });

    if (!entry) {
      return res.status(404).json({
        success: false,
        message: 'Journal entry not found',
      });
    }

    res.status(200).json({
      success: true,
      data: entry.toJSON(),
    });
  } catch (error) {
    console.error('Get journal entry by ID error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to get journal entry',
      error: error.message,
    });
  }
};

// Update journal entry
exports.updateEntry = async (req, res) => {
  try {
    const userId = req.userId;
    const { id } = req.params;
    const { content, prompt } = req.body;

    const entry = await JournalEntry.findOne({
      where: {
        id,
        user_id: userId,
      },
    });

    if (!entry) {
      return res.status(404).json({
        success: false,
        message: 'Journal entry not found',
      });
    }

    if (content !== undefined) {
      if (content.trim().length === 0) {
        return res.status(400).json({
          success: false,
          message: 'Content cannot be empty',
        });
      }

      if (content.length > 10000) {
        return res.status(400).json({
          success: false,
          message: 'Content exceeds maximum length of 10000 characters',
        });
      }

      entry.content_encrypted = content;
    }

    if (prompt !== undefined) {
      entry.prompt = prompt;
    }

    await entry.save();

    res.status(200).json({
      success: true,
      message: 'Journal entry updated successfully',
      data: entry.toJSON(),
    });
  } catch (error) {
    console.error('Update journal entry error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to update journal entry',
      error: error.message,
    });
  }
};

// Delete journal entry
exports.deleteEntry = async (req, res) => {
  try {
    const userId = req.userId;
    const { id } = req.params;

    const entry = await JournalEntry.findOne({
      where: {
        id,
        user_id: userId,
      },
    });

    if (!entry) {
      return res.status(404).json({
        success: false,
        message: 'Journal entry not found',
      });
    }

    await entry.destroy();

    res.status(200).json({
      success: true,
      message: 'Journal entry deleted successfully',
    });
  } catch (error) {
    console.error('Delete journal entry error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to delete journal entry',
      error: error.message,
    });
  }
};

// Search journal entries
exports.searchEntries = async (req, res) => {
  try {
    const userId = req.userId;
    const { query, start_date, end_date, limit = 20, offset = 0 } = req.query;

    const where = { user_id: userId };

    // Date filters
    if (start_date || end_date) {
      where.created_at = {};
      if (start_date) {
        where.created_at[Op.gte] = new Date(start_date);
      }
      if (end_date) {
        where.created_at[Op.lte] = new Date(end_date);
      }
    }

    const entries = await JournalEntry.findAndCountAll({
      where,
      order: [['created_at', 'DESC']],
      limit: parseInt(limit),
      offset: parseInt(offset),
    });

    // Filter by search query if provided (search in decrypted content)
    let filteredEntries = entries.rows;
    if (query) {
      const searchQuery = query.toLowerCase();
      filteredEntries = entries.rows.filter(entry => {
        const content = entry.getContent().toLowerCase();
        const promptText = (entry.prompt || '').toLowerCase();
        return content.includes(searchQuery) || promptText.includes(searchQuery);
      });
    }

    res.status(200).json({
      success: true,
      data: {
        entries: filteredEntries.map(entry => entry.toJSON()),
        total: query ? filteredEntries.length : entries.count,
        limit: parseInt(limit),
        offset: parseInt(offset),
      },
    });
  } catch (error) {
    console.error('Search journal entries error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to search journal entries',
      error: error.message,
    });
  }
};

// Get entries by date range
exports.getEntriesByDateRange = async (req, res) => {
  try {
    const userId = req.userId;
    const { start_date, end_date } = req.query;

    if (!start_date || !end_date) {
      return res.status(400).json({
        success: false,
        message: 'Start date and end date are required',
      });
    }

    const entries = await JournalEntry.findAll({
      where: {
        user_id: userId,
        created_at: {
          [Op.between]: [new Date(start_date), new Date(end_date)],
        },
      },
      order: [['created_at', 'DESC']],
    });

    res.status(200).json({
      success: true,
      data: entries.map(entry => entry.toJSON()),
    });
  } catch (error) {
    console.error('Get entries by date range error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to get entries by date range',
      error: error.message,
    });
  }
};

// Get journal prompts
exports.getPrompts = async (req, res) => {
  try {
    const prompts = [
      "What are you grateful for today?",
      "How are you feeling right now?",
      "What's on your mind?",
      "Describe a moment that made you smile today.",
      "What's something you're looking forward to?",
      "What challenged you today and how did you handle it?",
      "What's one thing you learned today?",
      "How did you take care of yourself today?",
      "What would make today great?",
      "Reflect on a recent accomplishment.",
      "What's something you want to let go of?",
      "Describe your ideal peaceful moment.",
      "What are your intentions for today?",
      "Write about something that inspires you.",
      "What are you proud of yourself for?",
    ];

    // Return random prompts
    const shuffled = prompts.sort(() => 0.5 - Math.random());
    const selected = shuffled.slice(0, 5);

    res.status(200).json({
      success: true,
      data: selected,
    });
  } catch (error) {
    console.error('Get prompts error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to get prompts',
      error: error.message,
    });
  }
};

// Get journal statistics
exports.getStatistics = async (req, res) => {
  try {
    const userId = req.userId;

    // Total entries
    const totalEntries = await JournalEntry.count({
      where: { user_id: userId },
    });

    // Entries this week
    const weekAgo = new Date();
    weekAgo.setDate(weekAgo.getDate() - 7);

    const entriesThisWeek = await JournalEntry.count({
      where: {
        user_id: userId,
        created_at: { [Op.gte]: weekAgo },
      },
    });

    // Entries this month
    const monthAgo = new Date();
    monthAgo.setMonth(monthAgo.getMonth() - 1);

    const entriesThisMonth = await JournalEntry.count({
      where: {
        user_id: userId,
        created_at: { [Op.gte]: monthAgo },
      },
    });

    // Get streak (consecutive days with entries)
    const entries = await JournalEntry.findAll({
      where: { user_id: userId },
      attributes: ['created_at'],
      order: [['created_at', 'DESC']],
    });

    let currentStreak = 0;
    if (entries.length > 0) {
      const dates = [...new Set(entries.map(e =>
        new Date(e.created_at).toISOString().split('T')[0]
      ))];

      const today = new Date().toISOString().split('T')[0];
      const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0];

      if (dates[0] === today || dates[0] === yesterday) {
        currentStreak = 1;
        for (let i = 1; i < dates.length; i++) {
          const current = new Date(dates[i - 1]);
          const prev = new Date(dates[i]);
          const diff = Math.round((current - prev) / 86400000);
          if (diff === 1) {
            currentStreak++;
          } else {
            break;
          }
        }
      }
    }

    res.status(200).json({
      success: true,
      data: {
        total_entries: totalEntries,
        entries_this_week: entriesThisWeek,
        entries_this_month: entriesThisMonth,
        current_streak: currentStreak,
      },
    });
  } catch (error) {
    console.error('Get journal statistics error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to get journal statistics',
      error: error.message,
    });
  }
};

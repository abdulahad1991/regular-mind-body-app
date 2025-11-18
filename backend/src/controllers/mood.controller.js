const { MoodEntry, sequelize } = require('../models');
const { Op } = require('sequelize');

// Create or update mood entry for today
exports.logMood = async (req, res) => {
  try {
    const userId = req.userId;
    const { mood, note } = req.body;

    // Validation
    const validMoods = ['great', 'good', 'okay', 'low', 'bad'];
    if (!mood || !validMoods.includes(mood)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid mood value. Must be one of: great, good, okay, low, bad',
      });
    }

    if (note && note.length > 500) {
      return res.status(400).json({
        success: false,
        message: 'Note exceeds maximum length of 500 characters',
      });
    }

    const today = new Date().toISOString().split('T')[0];

    // Check if entry exists for today (upsert)
    const [entry, created] = await MoodEntry.upsert(
      {
        user_id: userId,
        mood,
        note,
        date: today,
      },
      {
        returning: true,
      }
    );

    res.status(created ? 201 : 200).json({
      success: true,
      message: created ? 'Mood logged successfully' : 'Mood updated successfully',
      data: entry,
    });
  } catch (error) {
    console.error('Log mood error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to log mood',
      error: error.message,
    });
  }
};

// Get today's mood
exports.getTodayMood = async (req, res) => {
  try {
    const userId = req.userId;
    const today = new Date().toISOString().split('T')[0];

    const entry = await MoodEntry.findOne({
      where: {
        user_id: userId,
        date: today,
      },
    });

    res.status(200).json({
      success: true,
      data: entry || null,
    });
  } catch (error) {
    console.error('Get today mood error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to get today\'s mood',
      error: error.message,
    });
  }
};

// Get mood history
exports.getMoodHistory = async (req, res) => {
  try {
    const userId = req.userId;
    const { limit = 30, offset = 0, start_date, end_date } = req.query;

    const where = { user_id: userId };

    if (start_date || end_date) {
      where.date = {};
      if (start_date) {
        where.date[Op.gte] = start_date;
      }
      if (end_date) {
        where.date[Op.lte] = end_date;
      }
    }

    const entries = await MoodEntry.findAndCountAll({
      where,
      order: [['date', 'DESC']],
      limit: parseInt(limit),
      offset: parseInt(offset),
    });

    res.status(200).json({
      success: true,
      data: {
        entries: entries.rows,
        total: entries.count,
        limit: parseInt(limit),
        offset: parseInt(offset),
      },
    });
  } catch (error) {
    console.error('Get mood history error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to get mood history',
      error: error.message,
    });
  }
};

// Get mood entry by date
exports.getMoodByDate = async (req, res) => {
  try {
    const userId = req.userId;
    const { date } = req.params;

    // Validate date format
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid date format. Use YYYY-MM-DD',
      });
    }

    const entry = await MoodEntry.findOne({
      where: {
        user_id: userId,
        date,
      },
    });

    if (!entry) {
      return res.status(404).json({
        success: false,
        message: 'Mood entry not found for this date',
      });
    }

    res.status(200).json({
      success: true,
      data: entry,
    });
  } catch (error) {
    console.error('Get mood by date error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to get mood entry',
      error: error.message,
    });
  }
};

// Delete mood entry
exports.deleteMood = async (req, res) => {
  try {
    const userId = req.userId;
    const { date } = req.params;

    const entry = await MoodEntry.findOne({
      where: {
        user_id: userId,
        date,
      },
    });

    if (!entry) {
      return res.status(404).json({
        success: false,
        message: 'Mood entry not found',
      });
    }

    await entry.destroy();

    res.status(200).json({
      success: true,
      message: 'Mood entry deleted successfully',
    });
  } catch (error) {
    console.error('Delete mood error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to delete mood entry',
      error: error.message,
    });
  }
};

// Get mood statistics
exports.getStatistics = async (req, res) => {
  try {
    const userId = req.userId;
    const { days = 30 } = req.query;

    const startDate = new Date();
    startDate.setDate(startDate.getDate() - parseInt(days));

    const entries = await MoodEntry.findAll({
      where: {
        user_id: userId,
        date: { [Op.gte]: startDate.toISOString().split('T')[0] },
      },
      order: [['date', 'ASC']],
    });

    // Calculate mood distribution
    const moodCounts = {
      great: 0,
      good: 0,
      okay: 0,
      low: 0,
      bad: 0,
    };

    entries.forEach(entry => {
      moodCounts[entry.mood]++;
    });

    // Calculate mood score (1-5 scale)
    const moodScores = {
      bad: 1,
      low: 2,
      okay: 3,
      good: 4,
      great: 5,
    };

    let totalScore = 0;
    entries.forEach(entry => {
      totalScore += moodScores[entry.mood];
    });

    const averageScore = entries.length > 0
      ? (totalScore / entries.length).toFixed(2)
      : 0;

    // Calculate trend (compare recent half to older half)
    let trend = 'stable';
    if (entries.length >= 4) {
      const midpoint = Math.floor(entries.length / 2);
      const olderEntries = entries.slice(0, midpoint);
      const newerEntries = entries.slice(midpoint);

      const olderAvg = olderEntries.reduce((sum, e) => sum + moodScores[e.mood], 0) / olderEntries.length;
      const newerAvg = newerEntries.reduce((sum, e) => sum + moodScores[e.mood], 0) / newerEntries.length;

      if (newerAvg - olderAvg > 0.5) {
        trend = 'improving';
      } else if (olderAvg - newerAvg > 0.5) {
        trend = 'declining';
      }
    }

    // Most common mood
    const mostCommonMood = Object.entries(moodCounts)
      .sort(([, a], [, b]) => b - a)[0];

    res.status(200).json({
      success: true,
      data: {
        total_entries: entries.length,
        mood_distribution: moodCounts,
        average_score: parseFloat(averageScore),
        trend,
        most_common_mood: mostCommonMood[1] > 0 ? mostCommonMood[0] : null,
        days_tracked: parseInt(days),
      },
    });
  } catch (error) {
    console.error('Get mood statistics error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to get mood statistics',
      error: error.message,
    });
  }
};

// Get weekly summary
exports.getWeeklySummary = async (req, res) => {
  try {
    const userId = req.userId;

    // Get dates for current week
    const today = new Date();
    const dayOfWeek = today.getDay();
    const weekStart = new Date(today);
    weekStart.setDate(today.getDate() - dayOfWeek);

    const weekDates = [];
    for (let i = 0; i < 7; i++) {
      const date = new Date(weekStart);
      date.setDate(weekStart.getDate() + i);
      weekDates.push(date.toISOString().split('T')[0]);
    }

    const entries = await MoodEntry.findAll({
      where: {
        user_id: userId,
        date: { [Op.in]: weekDates },
      },
    });

    // Map entries to dates
    const weekData = weekDates.map(date => {
      const entry = entries.find(e => e.date === date);
      return {
        date,
        mood: entry ? entry.mood : null,
        note: entry ? entry.note : null,
      };
    });

    const daysLogged = entries.length;
    const moodScores = { bad: 1, low: 2, okay: 3, good: 4, great: 5 };
    const averageScore = entries.length > 0
      ? entries.reduce((sum, e) => sum + moodScores[e.mood], 0) / entries.length
      : 0;

    res.status(200).json({
      success: true,
      data: {
        week_data: weekData,
        days_logged: daysLogged,
        average_score: parseFloat(averageScore.toFixed(2)),
      },
    });
  } catch (error) {
    console.error('Get weekly summary error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to get weekly summary',
      error: error.message,
    });
  }
};

// Get monthly calendar view
exports.getMonthlyCalendar = async (req, res) => {
  try {
    const userId = req.userId;
    const { year, month } = req.query;

    const targetYear = year ? parseInt(year) : new Date().getFullYear();
    const targetMonth = month ? parseInt(month) - 1 : new Date().getMonth();

    const monthStart = new Date(targetYear, targetMonth, 1);
    const monthEnd = new Date(targetYear, targetMonth + 1, 0);

    const entries = await MoodEntry.findAll({
      where: {
        user_id: userId,
        date: {
          [Op.between]: [
            monthStart.toISOString().split('T')[0],
            monthEnd.toISOString().split('T')[0],
          ],
        },
      },
    });

    // Create calendar data
    const calendarData = {};
    entries.forEach(entry => {
      calendarData[entry.date] = {
        mood: entry.mood,
        note: entry.note,
      };
    });

    res.status(200).json({
      success: true,
      data: {
        year: targetYear,
        month: targetMonth + 1,
        entries: calendarData,
        total_logged: entries.length,
      },
    });
  } catch (error) {
    console.error('Get monthly calendar error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to get monthly calendar',
      error: error.message,
    });
  }
};

// Get mood insights
exports.getInsights = async (req, res) => {
  try {
    const userId = req.userId;

    // Get last 90 days of data
    const ninetyDaysAgo = new Date();
    ninetyDaysAgo.setDate(ninetyDaysAgo.getDate() - 90);

    const entries = await MoodEntry.findAll({
      where: {
        user_id: userId,
        date: { [Op.gte]: ninetyDaysAgo.toISOString().split('T')[0] },
      },
      order: [['date', 'ASC']],
    });

    if (entries.length < 7) {
      return res.status(200).json({
        success: true,
        data: {
          message: 'Need at least 7 days of mood data for insights',
          has_enough_data: false,
        },
      });
    }

    const moodScores = { bad: 1, low: 2, okay: 3, good: 4, great: 5 };

    // Find patterns by day of week
    const dayOfWeekStats = Array(7).fill(null).map(() => ({ total: 0, count: 0 }));
    entries.forEach(entry => {
      const dayOfWeek = new Date(entry.date).getDay();
      dayOfWeekStats[dayOfWeek].total += moodScores[entry.mood];
      dayOfWeekStats[dayOfWeek].count++;
    });

    const dayNames = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const dayAverages = dayOfWeekStats.map((stat, index) => ({
      day: dayNames[index],
      average: stat.count > 0 ? (stat.total / stat.count).toFixed(2) : null,
    }));

    // Find best and worst days
    const validDays = dayAverages.filter(d => d.average !== null);
    const bestDay = validDays.reduce((best, current) =>
      parseFloat(current.average) > parseFloat(best.average) ? current : best
    );
    const worstDay = validDays.reduce((worst, current) =>
      parseFloat(current.average) < parseFloat(worst.average) ? current : worst
    );

    // Consecutive good days
    let maxGoodStreak = 0;
    let currentGoodStreak = 0;
    entries.forEach(entry => {
      if (moodScores[entry.mood] >= 4) {
        currentGoodStreak++;
        maxGoodStreak = Math.max(maxGoodStreak, currentGoodStreak);
      } else {
        currentGoodStreak = 0;
      }
    });

    res.status(200).json({
      success: true,
      data: {
        has_enough_data: true,
        day_of_week_averages: dayAverages,
        best_day: bestDay,
        worst_day: worstDay,
        longest_good_streak: maxGoodStreak,
        total_entries_analyzed: entries.length,
      },
    });
  } catch (error) {
    console.error('Get insights error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to get mood insights',
      error: error.message,
    });
  }
};

const { Streak, OliveState, sequelize } = require('../models');
const { Op } = require('sequelize');

// Get current streak
exports.getStreak = async (req, res) => {
  try {
    const userId = req.userId;

    let streak = await Streak.findOne({ where: { user_id: userId } });

    if (!streak) {
      // Create streak if it doesn't exist
      streak = await Streak.create({ user_id: userId });
    }

    res.status(200).json({
      success: true,
      data: streak.toJSON(),
    });
  } catch (error) {
    console.error('Get streak error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to get streak',
      error: error.message,
    });
  }
};

// Record daily completion
exports.recordCompletion = async (req, res) => {
  const transaction = await sequelize.transaction();

  try {
    const userId = req.userId;

    let streak = await Streak.findOne({
      where: { user_id: userId },
      transaction,
    });

    if (!streak) {
      streak = await Streak.create({ user_id: userId }, { transaction });
    }

    // Check if already completed today
    if (streak.isCompletedToday()) {
      await transaction.rollback();
      return res.status(400).json({
        success: false,
        message: 'Already completed today',
        data: streak.toJSON(),
      });
    }

    const today = new Date();
    const todayDateOnly = today.toISOString().split('T')[0];

    // Check if streak should continue or reset
    let newCurrentStreak;
    if (streak.last_completed_at) {
      const lastCompleted = new Date(streak.last_completed_at);
      const daysDiff = Math.floor(
        (today.setHours(0, 0, 0, 0) - lastCompleted.setHours(0, 0, 0, 0)) /
          (1000 * 60 * 60 * 24)
      );

      if (daysDiff === 1) {
        // Continue streak
        newCurrentStreak = streak.current_streak + 1;
      } else if (daysDiff > 1) {
        // Reset streak
        newCurrentStreak = 1;
      } else {
        // Same day, shouldn't happen due to check above
        newCurrentStreak = streak.current_streak;
      }
    } else {
      // First completion
      newCurrentStreak = 1;
    }

    // Update streak
    streak.current_streak = newCurrentStreak;
    streak.last_completed_at = new Date();

    // Update longest streak if necessary
    if (newCurrentStreak > streak.longest_streak) {
      streak.longest_streak = newCurrentStreak;
    }

    // Add to completion dates
    const completionDates = [...streak.completion_dates];
    if (!completionDates.includes(todayDateOnly)) {
      completionDates.push(todayDateOnly);
      streak.completion_dates = completionDates;
    }

    await streak.save({ transaction });

    // Update Olive state
    const oliveState = await OliveState.findOne({
      where: { user_id: userId },
      transaction,
    });

    if (oliveState) {
      oliveState.total_completions += 1;
      oliveState.growth_level += 1;
      oliveState.last_interaction_at = new Date();
      await oliveState.save({ transaction });
    }

    await transaction.commit();

    res.status(200).json({
      success: true,
      message: 'Completion recorded successfully',
      data: streak.toJSON(),
    });
  } catch (error) {
    await transaction.rollback();
    console.error('Record completion error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to record completion',
      error: error.message,
    });
  }
};

// Get streak history
exports.getHistory = async (req, res) => {
  try {
    const userId = req.userId;
    const { start_date, end_date, limit = 30 } = req.query;

    const streak = await Streak.findOne({ where: { user_id: userId } });

    if (!streak) {
      return res.status(200).json({
        success: true,
        data: {
          completion_dates: [],
          total_completions: 0,
        },
      });
    }

    let completionDates = [...streak.completion_dates];

    // Filter by date range if provided
    if (start_date) {
      completionDates = completionDates.filter(date => date >= start_date);
    }
    if (end_date) {
      completionDates = completionDates.filter(date => date <= end_date);
    }

    // Sort by date descending and limit
    completionDates.sort((a, b) => new Date(b) - new Date(a));
    completionDates = completionDates.slice(0, parseInt(limit));

    res.status(200).json({
      success: true,
      data: {
        completion_dates: completionDates,
        total_completions: streak.completion_dates.length,
        current_streak: streak.current_streak,
        longest_streak: streak.longest_streak,
      },
    });
  } catch (error) {
    console.error('Get history error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to get streak history',
      error: error.message,
    });
  }
};

// Get weekly summary
exports.getWeeklySummary = async (req, res) => {
  try {
    const userId = req.userId;

    const streak = await Streak.findOne({ where: { user_id: userId } });

    if (!streak) {
      return res.status(200).json({
        success: true,
        data: {
          days_completed: 0,
          week_dates: [],
        },
      });
    }

    // Get dates for current week (Sunday to Saturday)
    const today = new Date();
    const dayOfWeek = today.getDay();
    const weekStart = new Date(today);
    weekStart.setDate(today.getDate() - dayOfWeek);
    weekStart.setHours(0, 0, 0, 0);

    const weekDates = [];
    for (let i = 0; i < 7; i++) {
      const date = new Date(weekStart);
      date.setDate(weekStart.getDate() + i);
      weekDates.push(date.toISOString().split('T')[0]);
    }

    // Check which days were completed
    const completedDays = weekDates.map(date => ({
      date,
      completed: streak.completion_dates.includes(date),
    }));

    const daysCompleted = completedDays.filter(day => day.completed).length;

    res.status(200).json({
      success: true,
      data: {
        days_completed: daysCompleted,
        week_dates: completedDays,
        current_streak: streak.current_streak,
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

// Get monthly calendar
exports.getMonthlyCalendar = async (req, res) => {
  try {
    const userId = req.userId;
    const { year, month } = req.query;

    const targetYear = year ? parseInt(year) : new Date().getFullYear();
    const targetMonth = month ? parseInt(month) - 1 : new Date().getMonth();

    const streak = await Streak.findOne({ where: { user_id: userId } });

    if (!streak) {
      return res.status(200).json({
        success: true,
        data: {
          year: targetYear,
          month: targetMonth + 1,
          completed_dates: [],
          total_days: 0,
        },
      });
    }

    // Filter completion dates for the target month
    const monthStart = new Date(targetYear, targetMonth, 1);
    const monthEnd = new Date(targetYear, targetMonth + 1, 0);

    const completedDates = streak.completion_dates.filter(date => {
      const d = new Date(date);
      return d >= monthStart && d <= monthEnd;
    });

    res.status(200).json({
      success: true,
      data: {
        year: targetYear,
        month: targetMonth + 1,
        completed_dates: completedDates,
        total_days: completedDates.length,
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

// Reset streak (admin/testing)
exports.resetStreak = async (req, res) => {
  try {
    const userId = req.userId;

    const streak = await Streak.findOne({ where: { user_id: userId } });

    if (!streak) {
      return res.status(404).json({
        success: false,
        message: 'Streak not found',
      });
    }

    streak.current_streak = 0;
    streak.last_completed_at = null;
    streak.completion_dates = [];
    // Keep longest_streak for historical record

    await streak.save();

    res.status(200).json({
      success: true,
      message: 'Streak reset successfully',
      data: streak.toJSON(),
    });
  } catch (error) {
    console.error('Reset streak error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to reset streak',
      error: error.message,
    });
  }
};

// Check if completed today
exports.checkCompletedToday = async (req, res) => {
  try {
    const userId = req.userId;

    const streak = await Streak.findOne({ where: { user_id: userId } });

    if (!streak) {
      return res.status(200).json({
        success: true,
        data: {
          completed_today: false,
        },
      });
    }

    res.status(200).json({
      success: true,
      data: {
        completed_today: streak.isCompletedToday(),
        current_streak: streak.current_streak,
      },
    });
  } catch (error) {
    console.error('Check completed today error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to check completion status',
      error: error.message,
    });
  }
};

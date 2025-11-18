const { Activity, ActivityCompletion, User, Streak, OliveState, sequelize } = require('../models');
const { Op } = require('sequelize');

// Get all activities
exports.getAllActivities = async (req, res) => {
  try {
    const userId = req.userId;
    const { type, is_premium } = req.query;

    // Get user to check premium status
    const user = await User.findByPk(userId);

    // Build filter conditions
    const where = { is_active: true };

    if (type) {
      where.type = type;
    }

    if (is_premium !== undefined) {
      where.is_premium = is_premium === 'true';
    }

    const activities = await Activity.findAll({
      where,
      order: [['order', 'ASC'], ['created_at', 'ASC']],
    });

    // Mark activities as locked if user is not premium
    const activitiesWithAccess = activities.map(activity => {
      const activityData = activity.toJSON();
      activityData.is_locked = activity.is_premium && !user.is_premium;
      return activityData;
    });

    res.status(200).json({
      success: true,
      data: activitiesWithAccess,
    });
  } catch (error) {
    console.error('Get activities error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to get activities',
      error: error.message,
    });
  }
};

// Get activity by ID
exports.getActivityById = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.userId;

    const activity = await Activity.findByPk(id);

    if (!activity) {
      return res.status(404).json({
        success: false,
        message: 'Activity not found',
      });
    }

    // Check if user has access
    const user = await User.findByPk(userId);
    if (activity.is_premium && !user.is_premium) {
      return res.status(403).json({
        success: false,
        message: 'Premium subscription required to access this activity',
      });
    }

    res.status(200).json({
      success: true,
      data: activity,
    });
  } catch (error) {
    console.error('Get activity by ID error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to get activity',
      error: error.message,
    });
  }
};

// Get activities by type
exports.getActivitiesByType = async (req, res) => {
  try {
    const { type } = req.params;
    const userId = req.userId;

    const validTypes = ['breathing', 'stretch', 'calming_scene', 'olive_guide'];
    if (!validTypes.includes(type)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid activity type',
      });
    }

    const user = await User.findByPk(userId);

    const activities = await Activity.findAll({
      where: {
        type,
        is_active: true,
      },
      order: [['order', 'ASC']],
    });

    const activitiesWithAccess = activities.map(activity => {
      const activityData = activity.toJSON();
      activityData.is_locked = activity.is_premium && !user.is_premium;
      return activityData;
    });

    res.status(200).json({
      success: true,
      data: activitiesWithAccess,
    });
  } catch (error) {
    console.error('Get activities by type error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to get activities by type',
      error: error.message,
    });
  }
};

// Mark activity as completed
exports.markCompleted = async (req, res) => {
  const transaction = await sequelize.transaction();

  try {
    const { id } = req.params;
    const userId = req.userId;
    const { duration_spent } = req.body;

    // Find activity
    const activity = await Activity.findByPk(id);
    if (!activity) {
      await transaction.rollback();
      return res.status(404).json({
        success: false,
        message: 'Activity not found',
      });
    }

    // Check if user has access
    const user = await User.findByPk(userId, { transaction });
    if (activity.is_premium && !user.is_premium) {
      await transaction.rollback();
      return res.status(403).json({
        success: false,
        message: 'Premium subscription required',
      });
    }

    // Create completion record
    const completion = await ActivityCompletion.create(
      {
        user_id: userId,
        activity_id: id,
        duration_spent: duration_spent || activity.duration_seconds,
        completed_at: new Date(),
      },
      { transaction }
    );

    // Update Olive state
    const oliveState = await OliveState.findOne({
      where: { user_id: userId },
      transaction,
    });

    if (oliveState) {
      oliveState.total_completions += 1;
      oliveState.last_interaction_at = new Date();
      await oliveState.save({ transaction });
    }

    await transaction.commit();

    res.status(201).json({
      success: true,
      message: 'Activity completed successfully',
      data: completion,
    });
  } catch (error) {
    await transaction.rollback();
    console.error('Mark completed error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to mark activity as completed',
      error: error.message,
    });
  }
};

// Get completion history
exports.getCompletionHistory = async (req, res) => {
  try {
    const userId = req.userId;
    const { limit = 50, offset = 0, activity_id, start_date, end_date } = req.query;

    const where = { user_id: userId };

    if (activity_id) {
      where.activity_id = activity_id;
    }

    if (start_date || end_date) {
      where.completed_at = {};
      if (start_date) {
        where.completed_at[Op.gte] = new Date(start_date);
      }
      if (end_date) {
        where.completed_at[Op.lte] = new Date(end_date);
      }
    }

    const completions = await ActivityCompletion.findAndCountAll({
      where,
      include: [
        {
          model: Activity,
          attributes: ['id', 'title', 'type', 'duration_seconds', 'thumbnail_url'],
        },
      ],
      order: [['completed_at', 'DESC']],
      limit: parseInt(limit),
      offset: parseInt(offset),
    });

    res.status(200).json({
      success: true,
      data: {
        completions: completions.rows,
        total: completions.count,
        limit: parseInt(limit),
        offset: parseInt(offset),
      },
    });
  } catch (error) {
    console.error('Get completion history error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to get completion history',
      error: error.message,
    });
  }
};

// Get activity statistics
exports.getStatistics = async (req, res) => {
  try {
    const userId = req.userId;

    // Get total completions by type
    const completionsByType = await ActivityCompletion.findAll({
      where: { user_id: userId },
      include: [
        {
          model: Activity,
          attributes: ['type'],
        },
      ],
      attributes: [
        [sequelize.fn('COUNT', sequelize.col('ActivityCompletion.id')), 'count'],
      ],
      group: ['Activity.type', 'Activity.id'],
      raw: true,
    });

    // Aggregate by type
    const typeStats = {};
    completionsByType.forEach(item => {
      const type = item['Activity.type'];
      if (!typeStats[type]) {
        typeStats[type] = 0;
      }
      typeStats[type] += parseInt(item.count);
    });

    // Get total time spent
    const totalTime = await ActivityCompletion.sum('duration_spent', {
      where: { user_id: userId },
    });

    // Get most completed activity
    const mostCompleted = await ActivityCompletion.findOne({
      where: { user_id: userId },
      attributes: [
        'activity_id',
        [sequelize.fn('COUNT', sequelize.col('id')), 'count'],
      ],
      group: ['activity_id'],
      order: [[sequelize.literal('count'), 'DESC']],
      include: [
        {
          model: Activity,
          attributes: ['title', 'type'],
        },
      ],
    });

    // Get recent completions count (last 7 days)
    const weekAgo = new Date();
    weekAgo.setDate(weekAgo.getDate() - 7);

    const recentCompletions = await ActivityCompletion.count({
      where: {
        user_id: userId,
        completed_at: { [Op.gte]: weekAgo },
      },
    });

    res.status(200).json({
      success: true,
      data: {
        total_completions: await ActivityCompletion.count({ where: { user_id: userId } }),
        total_time_seconds: totalTime || 0,
        completions_by_type: typeStats,
        most_completed_activity: mostCompleted
          ? {
              activity_id: mostCompleted.activity_id,
              title: mostCompleted.Activity?.title,
              type: mostCompleted.Activity?.type,
              count: parseInt(mostCompleted.dataValues.count),
            }
          : null,
        recent_completions: recentCompletions,
      },
    });
  } catch (error) {
    console.error('Get activity statistics error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to get activity statistics',
      error: error.message,
    });
  }
};

// Get recommended activity
exports.getRecommended = async (req, res) => {
  try {
    const userId = req.userId;

    const user = await User.findByPk(userId);

    // Get user's favorite activity from preferences
    if (user.preferences?.favorite_activity) {
      const favoriteActivity = await Activity.findByPk(user.preferences.favorite_activity);
      if (favoriteActivity && favoriteActivity.is_active) {
        return res.status(200).json({
          success: true,
          data: {
            activity: favoriteActivity,
            reason: 'favorite',
          },
        });
      }
    }

    // Get least recently completed activity
    const lastCompleted = await ActivityCompletion.findAll({
      where: { user_id: userId },
      attributes: ['activity_id'],
      order: [['completed_at', 'DESC']],
      limit: 10,
    });

    const recentActivityIds = lastCompleted.map(c => c.activity_id);

    // Find an activity not recently completed
    const where = {
      is_active: true,
    };

    if (!user.is_premium) {
      where.is_premium = false;
    }

    if (recentActivityIds.length > 0) {
      where.id = { [Op.notIn]: recentActivityIds };
    }

    let recommended = await Activity.findOne({
      where,
      order: sequelize.random(),
    });

    // Fallback to any activity if all have been completed recently
    if (!recommended) {
      delete where.id;
      recommended = await Activity.findOne({
        where,
        order: sequelize.random(),
      });
    }

    res.status(200).json({
      success: true,
      data: {
        activity: recommended,
        reason: recentActivityIds.length === 0 ? 'new_user' : 'variety',
      },
    });
  } catch (error) {
    console.error('Get recommended activity error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to get recommended activity',
      error: error.message,
    });
  }
};

const { User, Streak, OliveState, JournalEntry, MoodEntry, ActivityCompletion, Subscription, sequelize } = require('../models');

// Get user profile
exports.getProfile = async (req, res) => {
  try {
    const userId = req.userId;

    const user = await User.findByPk(userId, {
      include: [
        { model: Streak, as: 'streak' },
        { model: OliveState, as: 'oliveState' },
        { model: Subscription, as: 'subscription' },
      ],
    });

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found',
      });
    }

    res.status(200).json({
      success: true,
      data: user.toJSON(),
    });
  } catch (error) {
    console.error('Get profile error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to get user profile',
      error: error.message,
    });
  }
};

// Update user profile
exports.updateProfile = async (req, res) => {
  try {
    const userId = req.userId;
    const { name, email, fcm_token } = req.body;

    const user = await User.findByPk(userId);
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found',
      });
    }

    // Check if new email is already taken
    if (email && email !== user.email) {
      const existingUser = await User.findOne({ where: { email } });
      if (existingUser) {
        return res.status(409).json({
          success: false,
          message: 'Email is already in use',
        });
      }
      user.email = email;
    }

    if (name !== undefined) {
      user.name = name;
    }

    if (fcm_token !== undefined) {
      user.fcm_token = fcm_token;
    }

    user.last_active_at = new Date();
    await user.save();

    res.status(200).json({
      success: true,
      message: 'Profile updated successfully',
      data: user.toJSON(),
    });
  } catch (error) {
    console.error('Update profile error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to update profile',
      error: error.message,
    });
  }
};

// Update password
exports.updatePassword = async (req, res) => {
  try {
    const userId = req.userId;
    const { currentPassword, newPassword } = req.body;

    if (!currentPassword || !newPassword) {
      return res.status(400).json({
        success: false,
        message: 'Current password and new password are required',
      });
    }

    if (newPassword.length < 8) {
      return res.status(400).json({
        success: false,
        message: 'New password must be at least 8 characters long',
      });
    }

    const user = await User.findByPk(userId);
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found',
      });
    }

    // Verify current password
    const isValidPassword = await user.comparePassword(currentPassword);
    if (!isValidPassword) {
      return res.status(401).json({
        success: false,
        message: 'Current password is incorrect',
      });
    }

    user.password = newPassword;
    await user.save();

    res.status(200).json({
      success: true,
      message: 'Password updated successfully',
    });
  } catch (error) {
    console.error('Update password error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to update password',
      error: error.message,
    });
  }
};

// Get user preferences
exports.getPreferences = async (req, res) => {
  try {
    const userId = req.userId;

    const user = await User.findByPk(userId, {
      attributes: ['id', 'preferences'],
    });

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found',
      });
    }

    res.status(200).json({
      success: true,
      data: user.preferences,
    });
  } catch (error) {
    console.error('Get preferences error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to get preferences',
      error: error.message,
    });
  }
};

// Update user preferences
exports.updatePreferences = async (req, res) => {
  try {
    const userId = req.userId;
    const updates = req.body;

    const user = await User.findByPk(userId);
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found',
      });
    }

    // Validate preference fields
    const allowedFields = [
      'notifications_enabled',
      'notification_time',
      'theme_mode',
      'olive_personality',
      'favorite_activity',
    ];

    const newPreferences = { ...user.preferences };
    for (const [key, value] of Object.entries(updates)) {
      if (allowedFields.includes(key)) {
        newPreferences[key] = value;
      }
    }

    user.preferences = newPreferences;
    await user.save();

    res.status(200).json({
      success: true,
      message: 'Preferences updated successfully',
      data: user.preferences,
    });
  } catch (error) {
    console.error('Update preferences error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to update preferences',
      error: error.message,
    });
  }
};

// Delete user account
exports.deleteAccount = async (req, res) => {
  try {
    const userId = req.userId;
    const { password } = req.body;

    const user = await User.findByPk(userId);
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found',
      });
    }

    // For registered users, verify password
    if (!user.is_anonymous) {
      if (!password) {
        return res.status(400).json({
          success: false,
          message: 'Password is required to delete account',
        });
      }

      const isValidPassword = await user.comparePassword(password);
      if (!isValidPassword) {
        return res.status(401).json({
          success: false,
          message: 'Invalid password',
        });
      }
    }

    // Delete all associated data
    await Promise.all([
      Streak.destroy({ where: { user_id: userId } }),
      OliveState.destroy({ where: { user_id: userId } }),
      JournalEntry.destroy({ where: { user_id: userId } }),
      MoodEntry.destroy({ where: { user_id: userId } }),
      ActivityCompletion.destroy({ where: { user_id: userId } }),
      Subscription.destroy({ where: { user_id: userId } }),
    ]);

    // Delete user
    await user.destroy();

    res.status(200).json({
      success: true,
      message: 'Account deleted successfully',
    });
  } catch (error) {
    console.error('Delete account error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to delete account',
      error: error.message,
    });
  }
};

// Export user data (GDPR compliance)
exports.exportData = async (req, res) => {
  try {
    const userId = req.userId;

    const user = await User.findByPk(userId, {
      include: [
        { model: Streak, as: 'streak' },
        { model: OliveState, as: 'oliveState' },
        { model: Subscription, as: 'subscription' },
        { model: JournalEntry, as: 'journalEntries' },
        { model: MoodEntry, as: 'moodEntries' },
        { model: ActivityCompletion, as: 'activityCompletions' },
      ],
    });

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found',
      });
    }

    // Format data for export
    const exportData = {
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        is_anonymous: user.is_anonymous,
        is_premium: user.is_premium,
        preferences: user.preferences,
        created_at: user.created_at,
        last_active_at: user.last_active_at,
      },
      streak: user.streak ? user.streak.toJSON() : null,
      olive_state: user.oliveState ? user.oliveState.toJSON() : null,
      subscription: user.subscription ? user.subscription : null,
      journal_entries: user.journalEntries.map(entry => entry.toJSON()),
      mood_entries: user.moodEntries,
      activity_completions: user.activityCompletions,
      exported_at: new Date().toISOString(),
    };

    res.status(200).json({
      success: true,
      data: exportData,
    });
  } catch (error) {
    console.error('Export data error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to export user data',
      error: error.message,
    });
  }
};

// Update last active timestamp
exports.updateLastActive = async (req, res) => {
  try {
    const userId = req.userId;

    const user = await User.findByPk(userId);
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found',
      });
    }

    user.last_active_at = new Date();
    await user.save();

    res.status(200).json({
      success: true,
      message: 'Last active updated',
    });
  } catch (error) {
    console.error('Update last active error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to update last active',
      error: error.message,
    });
  }
};

// Get user statistics
exports.getStatistics = async (req, res) => {
  try {
    const userId = req.userId;

    const [
      totalJournalEntries,
      totalMoodEntries,
      totalActivityCompletions,
      streak,
      oliveState,
    ] = await Promise.all([
      JournalEntry.count({ where: { user_id: userId } }),
      MoodEntry.count({ where: { user_id: userId } }),
      ActivityCompletion.count({ where: { user_id: userId } }),
      Streak.findOne({ where: { user_id: userId } }),
      OliveState.findOne({ where: { user_id: userId } }),
    ]);

    res.status(200).json({
      success: true,
      data: {
        total_journal_entries: totalJournalEntries,
        total_mood_entries: totalMoodEntries,
        total_activity_completions: totalActivityCompletions,
        current_streak: streak ? streak.current_streak : 0,
        longest_streak: streak ? streak.longest_streak : 0,
        olive_growth_level: oliveState ? oliveState.growth_level : 0,
      },
    });
  } catch (error) {
    console.error('Get statistics error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to get statistics',
      error: error.message,
    });
  }
};

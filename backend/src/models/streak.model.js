const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const Streak = sequelize.define('Streak', {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    user_id: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: 'users',
        key: 'id',
      },
    },
    current_streak: {
      type: DataTypes.INTEGER,
      defaultValue: 0,
    },
    longest_streak: {
      type: DataTypes.INTEGER,
      defaultValue: 0,
    },
    last_completed_at: {
      type: DataTypes.DATE,
      allowNull: true,
    },
    completion_dates: {
      type: DataTypes.ARRAY(DataTypes.DATEONLY),
      defaultValue: [],
    },
  }, {
    tableName: 'streaks',
    underscored: true,
  });

  Streak.prototype.isCompletedToday = function() {
    if (!this.last_completed_at) return false;
    const today = new Date();
    const lastCompleted = new Date(this.last_completed_at);
    return today.toDateString() === lastCompleted.toDateString();
  };

  Streak.prototype.toJSON = function() {
    const values = { ...this.get() };
    values.completed_today = this.isCompletedToday();
    return values;
  };

  return Streak;
};

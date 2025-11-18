const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const ActivityCompletion = sequelize.define('ActivityCompletion', {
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
    activity_id: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: 'activities',
        key: 'id',
      },
    },
    completed_at: {
      type: DataTypes.DATE,
      defaultValue: DataTypes.NOW,
    },
    duration_spent: {
      type: DataTypes.INTEGER,
      allowNull: true,
    },
  }, {
    tableName: 'activity_completions',
    underscored: true,
  });

  return ActivityCompletion;
};

const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const Activity = sequelize.define('Activity', {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    title: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    type: {
      type: DataTypes.ENUM('breathing', 'stretch', 'calming_scene', 'olive_guide'),
      allowNull: false,
    },
    duration_seconds: {
      type: DataTypes.INTEGER,
      defaultValue: 120,
    },
    video_url: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    audio_url: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    animation_url: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    thumbnail_url: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    is_premium: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
    },
    is_active: {
      type: DataTypes.BOOLEAN,
      defaultValue: true,
    },
    metadata: {
      type: DataTypes.JSONB,
      defaultValue: {},
    },
    order: {
      type: DataTypes.INTEGER,
      defaultValue: 0,
    },
  }, {
    tableName: 'activities',
    underscored: true,
  });

  return Activity;
};

const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const MoodEntry = sequelize.define('MoodEntry', {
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
    mood: {
      type: DataTypes.ENUM('great', 'good', 'okay', 'low', 'bad'),
      allowNull: false,
    },
    note: {
      type: DataTypes.STRING(500),
      allowNull: true,
    },
    date: {
      type: DataTypes.DATEONLY,
      defaultValue: DataTypes.NOW,
    },
  }, {
    tableName: 'mood_entries',
    underscored: true,
    indexes: [
      {
        unique: true,
        fields: ['user_id', 'date'],
      },
    ],
  });

  return MoodEntry;
};

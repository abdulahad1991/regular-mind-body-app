const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const OliveState = sequelize.define('OliveState', {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    user_id: {
      type: DataTypes.UUID,
      allowNull: false,
      unique: true,
      references: {
        model: 'users',
        key: 'id',
      },
    },
    growth_level: {
      type: DataTypes.INTEGER,
      defaultValue: 0,
    },
    total_completions: {
      type: DataTypes.INTEGER,
      defaultValue: 0,
    },
    unlocked_decorations: {
      type: DataTypes.ARRAY(DataTypes.STRING),
      defaultValue: [],
    },
    last_interaction_at: {
      type: DataTypes.DATE,
      defaultValue: DataTypes.NOW,
    },
  }, {
    tableName: 'olive_states',
    underscored: true,
  });

  OliveState.prototype.getCurrentStage = function() {
    const level = this.growth_level;
    if (level < 5) return 'seed';
    if (level < 15) return 'sprout';
    if (level < 30) return 'sapling';
    if (level < 50) return 'young_tree';
    if (level < 100) return 'mature_tree';
    return 'flowering';
  };

  OliveState.prototype.isTired = function() {
    if (!this.last_interaction_at) return false;
    const daysSinceInteraction = Math.floor(
      (Date.now() - new Date(this.last_interaction_at).getTime()) / (1000 * 60 * 60 * 24)
    );
    return daysSinceInteraction >= 2;
  };

  OliveState.prototype.toJSON = function() {
    const values = { ...this.get() };
    values.current_stage = this.getCurrentStage();
    values.is_tired = this.isTired();
    return values;
  };

  return OliveState;
};

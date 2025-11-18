const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const Subscription = sequelize.define('Subscription', {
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
    status: {
      type: DataTypes.ENUM('active', 'expired', 'cancelled', 'trial'),
      defaultValue: 'expired',
    },
    plan: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    platform: {
      type: DataTypes.ENUM('ios', 'android', 'web'),
      allowNull: true,
    },
    revenuecat_id: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    original_purchase_date: {
      type: DataTypes.DATE,
      allowNull: true,
    },
    expiration_date: {
      type: DataTypes.DATE,
      allowNull: true,
    },
    is_sandbox: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
    },
  }, {
    tableName: 'subscriptions',
    underscored: true,
  });

  Subscription.prototype.isActive = function() {
    if (this.status !== 'active' && this.status !== 'trial') return false;
    if (!this.expiration_date) return false;
    return new Date(this.expiration_date) > new Date();
  };

  return Subscription;
};

const { Sequelize } = require('sequelize');

const sequelize = new Sequelize(
  process.env.DB_NAME,
  process.env.DB_USER,
  process.env.DB_PASSWORD,
  {
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    dialect: 'postgres',
    logging: process.env.NODE_ENV === 'development' ? console.log : false,
    pool: {
      max: 5,
      min: 0,
      acquire: 30000,
      idle: 10000,
    },
  }
);

// Import models
const User = require('./user.model')(sequelize);
const Streak = require('./streak.model')(sequelize);
const Activity = require('./activity.model')(sequelize);
const ActivityCompletion = require('./activityCompletion.model')(sequelize);
const JournalEntry = require('./journalEntry.model')(sequelize);
const MoodEntry = require('./moodEntry.model')(sequelize);
const OliveState = require('./oliveState.model')(sequelize);
const Subscription = require('./subscription.model')(sequelize);

// Define associations
User.hasOne(Streak, { foreignKey: 'user_id', as: 'streak' });
Streak.belongsTo(User, { foreignKey: 'user_id' });

User.hasOne(OliveState, { foreignKey: 'user_id', as: 'oliveState' });
OliveState.belongsTo(User, { foreignKey: 'user_id' });

User.hasMany(JournalEntry, { foreignKey: 'user_id', as: 'journalEntries' });
JournalEntry.belongsTo(User, { foreignKey: 'user_id' });

User.hasMany(MoodEntry, { foreignKey: 'user_id', as: 'moodEntries' });
MoodEntry.belongsTo(User, { foreignKey: 'user_id' });

User.hasMany(ActivityCompletion, { foreignKey: 'user_id', as: 'activityCompletions' });
ActivityCompletion.belongsTo(User, { foreignKey: 'user_id' });

Activity.hasMany(ActivityCompletion, { foreignKey: 'activity_id', as: 'completions' });
ActivityCompletion.belongsTo(Activity, { foreignKey: 'activity_id' });

User.hasOne(Subscription, { foreignKey: 'user_id', as: 'subscription' });
Subscription.belongsTo(User, { foreignKey: 'user_id' });

module.exports = {
  sequelize,
  User,
  Streak,
  Activity,
  ActivityCompletion,
  JournalEntry,
  MoodEntry,
  OliveState,
  Subscription,
};

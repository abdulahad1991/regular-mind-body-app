const mongoose = require('mongoose');

const streakSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    unique: true,
  },
  currentStreak: {
    type: Number,
    default: 0,
  },
  longestStreak: {
    type: Number,
    default: 0,
  },
  totalCompletions: {
    type: Number,
    default: 0,
  },
  lastCompletedDate: {
    type: Date,
  },
  completedDates: [{
    type: String, // YYYY-MM-DD format
  }],
  growthStage: {
    type: String,
    enum: ['seed', 'sprout', 'seedling', 'sapling', 'youngTree', 'tree', 'floweringTree'],
    default: 'seed',
  },
});

// Calculate growth stage based on streak
streakSchema.methods.calculateGrowthStage = function() {
  const streak = this.currentStreak;
  if (streak >= 91) return 'floweringTree';
  if (streak >= 61) return 'tree';
  if (streak >= 31) return 'youngTree';
  if (streak >= 15) return 'sapling';
  if (streak >= 8) return 'seedling';
  if (streak >= 4) return 'sprout';
  return 'seed';
};

// Update streak on completion
streakSchema.methods.completeDay = function() {
  const today = new Date().toISOString().split('T')[0];
  const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0];
  const lastCompleted = this.lastCompletedDate
    ? this.lastCompletedDate.toISOString().split('T')[0]
    : null;

  // Already completed today
  if (lastCompleted === today) {
    return this;
  }

  // Check if streak continues
  if (lastCompleted === yesterday) {
    this.currentStreak += 1;
  } else if (lastCompleted !== today) {
    this.currentStreak = 1;
  }

  // Update records
  this.totalCompletions += 1;
  this.lastCompletedDate = new Date();

  if (!this.completedDates.includes(today)) {
    this.completedDates.push(today);
  }

  // Update longest streak
  if (this.currentStreak > this.longestStreak) {
    this.longestStreak = this.currentStreak;
  }

  // Update growth stage
  this.growthStage = this.calculateGrowthStage();

  return this;
};

module.exports = mongoose.model('Streak', streakSchema);

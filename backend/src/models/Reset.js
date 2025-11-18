const mongoose = require('mongoose');

const resetSchema = new mongoose.Schema({
  type: {
    type: String,
    enum: ['oliveGuide', 'breathing', 'stretch', 'visualCalm'],
    required: true,
  },
  title: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
  durationSeconds: {
    type: Number,
    default: 120,
  },
  videoUrl: String,
  animationUrl: String,
  audioUrl: String,
  isPremium: {
    type: Boolean,
    default: false,
  },
  isActive: {
    type: Boolean,
    default: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model('Reset', resetSchema);

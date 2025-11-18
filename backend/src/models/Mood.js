const mongoose = require('mongoose');

const moodSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  date: {
    type: Date,
    required: true,
  },
  mood: {
    type: String,
    enum: ['veryLow', 'low', 'neutral', 'good', 'great'],
    required: true,
  },
  energyLevel: {
    type: Number,
    min: 1,
    max: 5,
    required: true,
  },
  note: {
    type: String, // Encrypted on client side
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

// Index for efficient queries
moodSchema.index({ userId: 1, date: -1 });

module.exports = mongoose.model('Mood', moodSchema);

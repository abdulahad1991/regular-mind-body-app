module.exports = {
  jwtSecret: process.env.JWT_SECRET || 'your-secret-key-change-in-production',
  jwtExpiration: '7d',
  mongoUri: process.env.MONGODB_URI || 'mongodb://localhost:27017/regular-mind-body',
  port: process.env.PORT || 3000,

  // Subscription tiers
  subscriptionTiers: {
    free: {
      resets: ['breathing'],
      features: ['basicStreak', 'limitedOliveGrowth'],
    },
    premium: {
      resets: ['breathing', 'oliveGuide', 'stretch', 'visualCalm'],
      features: [
        'allResets',
        'allTools',
        'advancedStreak',
        'customOliveThemes',
        'premiumSoundscapes',
        'personalization',
      ],
    },
  },

  // Daily tasks
  dailyTasks: [
    {
      id: 'mindful-breath',
      title: 'Take 5 mindful breaths',
      description: 'Focus on your breath for 5 deep inhales and exhales',
      durationSeconds: 60,
    },
    {
      id: 'gratitude-moment',
      title: 'Name one thing you\'re grateful for',
      description: 'Think of something that brings you joy',
      durationSeconds: 30,
    },
    {
      id: 'body-scan',
      title: 'Quick body scan',
      description: 'Notice how each part of your body feels',
      durationSeconds: 90,
    },
    {
      id: 'present-moment',
      title: 'Notice 3 things around you',
      description: 'Look around and identify 3 things you can see',
      durationSeconds: 60,
    },
    {
      id: 'stretch-break',
      title: 'Gentle neck stretch',
      description: 'Slowly roll your neck in circles',
      durationSeconds: 60,
    },
  ],

  // Affirmation messages
  affirmations: [
    'You took time for yourself today. That matters.',
    'Every moment of calm is a gift to yourself.',
    'You\'re building a stronger mind, one day at a time.',
    'Peace begins with a single breath.',
    'You showed up for yourself today. Be proud.',
    'Small steps lead to big changes.',
    'Your well-being is worth prioritizing.',
    'You\'re doing great, one breath at a time.',
  ],
};

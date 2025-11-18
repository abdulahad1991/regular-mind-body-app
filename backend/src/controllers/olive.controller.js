const { OliveState, User, sequelize } = require('../models');

// Get Olive state
exports.getState = async (req, res) => {
  try {
    const userId = req.userId;

    let oliveState = await OliveState.findOne({
      where: { user_id: userId },
    });

    if (!oliveState) {
      // Create new Olive state if it doesn't exist
      oliveState = await OliveState.create({ user_id: userId });
    }

    res.status(200).json({
      success: true,
      data: oliveState.toJSON(),
    });
  } catch (error) {
    console.error('Get Olive state error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to get Olive state',
      error: error.message,
    });
  }
};

// Record interaction with Olive
exports.recordInteraction = async (req, res) => {
  try {
    const userId = req.userId;

    let oliveState = await OliveState.findOne({
      where: { user_id: userId },
    });

    if (!oliveState) {
      oliveState = await OliveState.create({ user_id: userId });
    }

    oliveState.last_interaction_at = new Date();
    await oliveState.save();

    res.status(200).json({
      success: true,
      message: 'Interaction recorded',
      data: oliveState.toJSON(),
    });
  } catch (error) {
    console.error('Record interaction error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to record interaction',
      error: error.message,
    });
  }
};

// Add growth to Olive
exports.addGrowth = async (req, res) => {
  try {
    const userId = req.userId;
    const { amount = 1 } = req.body;

    if (amount < 0 || amount > 10) {
      return res.status(400).json({
        success: false,
        message: 'Growth amount must be between 0 and 10',
      });
    }

    let oliveState = await OliveState.findOne({
      where: { user_id: userId },
    });

    if (!oliveState) {
      oliveState = await OliveState.create({ user_id: userId });
    }

    const previousStage = oliveState.getCurrentStage();

    oliveState.growth_level += amount;
    oliveState.last_interaction_at = new Date();
    await oliveState.save();

    const newStage = oliveState.getCurrentStage();
    const stageChanged = previousStage !== newStage;

    res.status(200).json({
      success: true,
      message: stageChanged
        ? `Olive grew to ${newStage}!`
        : 'Olive grew a little!',
      data: {
        ...oliveState.toJSON(),
        stage_changed: stageChanged,
        previous_stage: previousStage,
      },
    });
  } catch (error) {
    console.error('Add growth error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to add growth',
      error: error.message,
    });
  }
};

// Unlock decoration
exports.unlockDecoration = async (req, res) => {
  try {
    const userId = req.userId;
    const { decoration_id } = req.body;

    if (!decoration_id) {
      return res.status(400).json({
        success: false,
        message: 'Decoration ID is required',
      });
    }

    // Validate decoration_id against available decorations
    const availableDecorations = [
      'flower_pot', 'watering_can', 'garden_gnome', 'butterfly',
      'ladybug', 'bird', 'fence', 'pathway', 'bench', 'fountain',
      'rainbow', 'cloud', 'sun', 'moon', 'star'
    ];

    if (!availableDecorations.includes(decoration_id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid decoration ID',
      });
    }

    let oliveState = await OliveState.findOne({
      where: { user_id: userId },
    });

    if (!oliveState) {
      oliveState = await OliveState.create({ user_id: userId });
    }

    // Check if already unlocked
    if (oliveState.unlocked_decorations.includes(decoration_id)) {
      return res.status(400).json({
        success: false,
        message: 'Decoration already unlocked',
      });
    }

    // Add decoration
    const decorations = [...oliveState.unlocked_decorations, decoration_id];
    oliveState.unlocked_decorations = decorations;
    await oliveState.save();

    res.status(200).json({
      success: true,
      message: 'Decoration unlocked successfully',
      data: oliveState.toJSON(),
    });
  } catch (error) {
    console.error('Unlock decoration error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to unlock decoration',
      error: error.message,
    });
  }
};

// Get available decorations
exports.getDecorations = async (req, res) => {
  try {
    const userId = req.userId;

    const oliveState = await OliveState.findOne({
      where: { user_id: userId },
    });

    // All available decorations with unlock requirements
    const decorations = [
      { id: 'flower_pot', name: 'Flower Pot', requirement: 0, category: 'basic' },
      { id: 'watering_can', name: 'Watering Can', requirement: 5, category: 'basic' },
      { id: 'garden_gnome', name: 'Garden Gnome', requirement: 10, category: 'basic' },
      { id: 'butterfly', name: 'Butterfly', requirement: 15, category: 'nature' },
      { id: 'ladybug', name: 'Ladybug', requirement: 20, category: 'nature' },
      { id: 'bird', name: 'Bird', requirement: 25, category: 'nature' },
      { id: 'fence', name: 'Garden Fence', requirement: 30, category: 'structure' },
      { id: 'pathway', name: 'Stone Pathway', requirement: 35, category: 'structure' },
      { id: 'bench', name: 'Garden Bench', requirement: 40, category: 'structure' },
      { id: 'fountain', name: 'Fountain', requirement: 50, category: 'premium' },
      { id: 'rainbow', name: 'Rainbow', requirement: 60, category: 'sky' },
      { id: 'cloud', name: 'Cloud', requirement: 70, category: 'sky' },
      { id: 'sun', name: 'Sun', requirement: 80, category: 'sky' },
      { id: 'moon', name: 'Moon', requirement: 90, category: 'sky' },
      { id: 'star', name: 'Star', requirement: 100, category: 'sky' },
    ];

    const userLevel = oliveState?.growth_level || 0;
    const unlockedIds = oliveState?.unlocked_decorations || [];

    const decorationsWithStatus = decorations.map(decoration => ({
      ...decoration,
      unlocked: unlockedIds.includes(decoration.id),
      available: userLevel >= decoration.requirement,
    }));

    res.status(200).json({
      success: true,
      data: {
        decorations: decorationsWithStatus,
        user_level: userLevel,
      },
    });
  } catch (error) {
    console.error('Get decorations error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to get decorations',
      error: error.message,
    });
  }
};

// Get growth stages info
exports.getGrowthStages = async (req, res) => {
  try {
    const stages = [
      { name: 'seed', min_level: 0, max_level: 4, description: 'A tiny seed full of potential' },
      { name: 'sprout', min_level: 5, max_level: 14, description: 'A young sprout reaching for the sun' },
      { name: 'sapling', min_level: 15, max_level: 29, description: 'A growing sapling with new leaves' },
      { name: 'young_tree', min_level: 30, max_level: 49, description: 'A young tree standing tall' },
      { name: 'mature_tree', min_level: 50, max_level: 99, description: 'A mature tree providing shade' },
      { name: 'flowering', min_level: 100, max_level: null, description: 'A magnificent flowering tree' },
    ];

    res.status(200).json({
      success: true,
      data: stages,
    });
  } catch (error) {
    console.error('Get growth stages error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to get growth stages',
      error: error.message,
    });
  }
};

// Get Olive personality response
exports.getPersonalityResponse = async (req, res) => {
  try {
    const userId = req.userId;
    const { context } = req.query;

    const user = await User.findByPk(userId);
    const personality = user?.preferences?.olive_personality || 'gentle';

    const oliveState = await OliveState.findOne({
      where: { user_id: userId },
    });

    const isTired = oliveState?.isTired() || false;
    const stage = oliveState?.getCurrentStage() || 'seed';

    // Generate responses based on personality and context
    const responses = {
      gentle: {
        greeting: [
          "Hello there, friend. It's lovely to see you.",
          "Welcome back. I've been thinking of you.",
          "Oh, hi! Take your time settling in.",
        ],
        encouragement: [
          "You're doing wonderfully. Every small step counts.",
          "I'm so proud of you for being here today.",
          "Remember, rest is also a form of growth.",
        ],
        tired: [
          "I've missed you... It's been quiet here.",
          "You came back! I was getting a bit lonely.",
        ],
      },
      playful: {
        greeting: [
          "Hey! Ready for some fun today?",
          "Yay, you're here! Let's do something awesome!",
          "Woohoo! My favorite human is back!",
        ],
        encouragement: [
          "You've got this! I believe in you!",
          "Look at you go! You're amazing!",
          "High five! Well, high leaf? You get it!",
        ],
        tired: [
          "Psst... hey! I've been waiting for you!",
          "Finally! I was starting to talk to the butterflies!",
        ],
      },
      wise: {
        greeting: [
          "Welcome, seeker of peace. Your presence brings balance.",
          "Greetings. May this moment bring you clarity.",
          "Ah, you've returned. The garden grows with your care.",
        ],
        encouragement: [
          "Progress is not always visible, but it is always happening.",
          "Like water shapes stone, your consistency shapes change.",
          "The strongest trees weather many storms.",
        ],
        tired: [
          "Time apart allows us to appreciate togetherness.",
          "Even brief absences remind us of what matters.",
        ],
      },
    };

    const personalityResponses = responses[personality] || responses.gentle;
    let responseCategory = context || 'greeting';

    if (isTired && !context) {
      responseCategory = 'tired';
    }

    const categoryResponses = personalityResponses[responseCategory] || personalityResponses.greeting;
    const randomResponse = categoryResponses[Math.floor(Math.random() * categoryResponses.length)];

    res.status(200).json({
      success: true,
      data: {
        message: randomResponse,
        personality,
        stage,
        is_tired: isTired,
      },
    });
  } catch (error) {
    console.error('Get personality response error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to get personality response',
      error: error.message,
    });
  }
};

// Update Olive personality
exports.updatePersonality = async (req, res) => {
  try {
    const userId = req.userId;
    const { personality } = req.body;

    const validPersonalities = ['gentle', 'playful', 'wise'];
    if (!personality || !validPersonalities.includes(personality)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid personality. Must be one of: gentle, playful, wise',
      });
    }

    const user = await User.findByPk(userId);
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found',
      });
    }

    const newPreferences = {
      ...user.preferences,
      olive_personality: personality,
    };

    user.preferences = newPreferences;
    await user.save();

    res.status(200).json({
      success: true,
      message: 'Olive personality updated',
      data: {
        personality,
      },
    });
  } catch (error) {
    console.error('Update personality error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to update personality',
      error: error.message,
    });
  }
};

// Reset Olive state (for testing)
exports.resetState = async (req, res) => {
  try {
    const userId = req.userId;

    const oliveState = await OliveState.findOne({
      where: { user_id: userId },
    });

    if (!oliveState) {
      return res.status(404).json({
        success: false,
        message: 'Olive state not found',
      });
    }

    oliveState.growth_level = 0;
    oliveState.total_completions = 0;
    oliveState.unlocked_decorations = [];
    oliveState.last_interaction_at = new Date();

    await oliveState.save();

    res.status(200).json({
      success: true,
      message: 'Olive state reset successfully',
      data: oliveState.toJSON(),
    });
  } catch (error) {
    console.error('Reset state error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to reset Olive state',
      error: error.message,
    });
  }
};

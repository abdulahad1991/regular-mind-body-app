const { Subscription, User, sequelize } = require('../models');

// Get subscription status
exports.getStatus = async (req, res) => {
  try {
    const userId = req.userId;

    const subscription = await Subscription.findOne({
      where: { user_id: userId },
    });

    const user = await User.findByPk(userId, {
      attributes: ['is_premium'],
    });

    if (!subscription) {
      return res.status(200).json({
        success: true,
        data: {
          status: 'none',
          is_premium: user.is_premium,
          has_subscription: false,
        },
      });
    }

    const isActive = subscription.isActive();

    res.status(200).json({
      success: true,
      data: {
        status: subscription.status,
        is_premium: user.is_premium,
        is_active: isActive,
        plan: subscription.plan,
        platform: subscription.platform,
        expiration_date: subscription.expiration_date,
        original_purchase_date: subscription.original_purchase_date,
        has_subscription: true,
      },
    });
  } catch (error) {
    console.error('Get subscription status error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to get subscription status',
      error: error.message,
    });
  }
};

// Verify purchase with RevenueCat
exports.verifyPurchase = async (req, res) => {
  const transaction = await sequelize.transaction();

  try {
    const userId = req.userId;
    const {
      revenuecat_id,
      platform,
      plan,
      original_purchase_date,
      expiration_date,
      is_sandbox = false
    } = req.body;

    // Validation
    if (!revenuecat_id || !platform || !plan) {
      await transaction.rollback();
      return res.status(400).json({
        success: false,
        message: 'RevenueCat ID, platform, and plan are required',
      });
    }

    const validPlatforms = ['ios', 'android', 'web'];
    if (!validPlatforms.includes(platform)) {
      await transaction.rollback();
      return res.status(400).json({
        success: false,
        message: 'Invalid platform',
      });
    }

    // In production, verify with RevenueCat API
    // const rcResponse = await verifyWithRevenueCat(revenuecat_id);
    // For now, we trust the client data

    // Upsert subscription
    let subscription = await Subscription.findOne({
      where: { user_id: userId },
      transaction,
    });

    if (subscription) {
      subscription.revenuecat_id = revenuecat_id;
      subscription.platform = platform;
      subscription.plan = plan;
      subscription.status = 'active';
      subscription.original_purchase_date = original_purchase_date || new Date();
      subscription.expiration_date = expiration_date;
      subscription.is_sandbox = is_sandbox;
      await subscription.save({ transaction });
    } else {
      subscription = await Subscription.create({
        user_id: userId,
        revenuecat_id,
        platform,
        plan,
        status: 'active',
        original_purchase_date: original_purchase_date || new Date(),
        expiration_date,
        is_sandbox,
      }, { transaction });
    }

    // Update user premium status
    const user = await User.findByPk(userId, { transaction });
    user.is_premium = true;
    await user.save({ transaction });

    await transaction.commit();

    res.status(200).json({
      success: true,
      message: 'Subscription verified successfully',
      data: {
        subscription,
        is_premium: true,
      },
    });
  } catch (error) {
    await transaction.rollback();
    console.error('Verify purchase error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to verify purchase',
      error: error.message,
    });
  }
};

// Restore purchases
exports.restorePurchases = async (req, res) => {
  const transaction = await sequelize.transaction();

  try {
    const userId = req.userId;
    const { revenuecat_id } = req.body;

    if (!revenuecat_id) {
      await transaction.rollback();
      return res.status(400).json({
        success: false,
        message: 'RevenueCat ID is required',
      });
    }

    // In production, verify with RevenueCat API
    // const rcResponse = await verifyWithRevenueCat(revenuecat_id);

    // Find existing subscription
    const subscription = await Subscription.findOne({
      where: { user_id: userId },
      transaction,
    });

    if (!subscription) {
      await transaction.rollback();
      return res.status(404).json({
        success: false,
        message: 'No subscription found to restore',
      });
    }

    // Check if subscription is still valid
    const isActive = subscription.isActive();

    if (isActive) {
      const user = await User.findByPk(userId, { transaction });
      user.is_premium = true;
      await user.save({ transaction });
    }

    await transaction.commit();

    res.status(200).json({
      success: true,
      message: isActive ? 'Purchases restored successfully' : 'Subscription has expired',
      data: {
        subscription,
        is_active: isActive,
        is_premium: isActive,
      },
    });
  } catch (error) {
    await transaction.rollback();
    console.error('Restore purchases error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to restore purchases',
      error: error.message,
    });
  }
};

// Cancel subscription
exports.cancelSubscription = async (req, res) => {
  const transaction = await sequelize.transaction();

  try {
    const userId = req.userId;

    const subscription = await Subscription.findOne({
      where: { user_id: userId },
      transaction,
    });

    if (!subscription) {
      await transaction.rollback();
      return res.status(404).json({
        success: false,
        message: 'No active subscription found',
      });
    }

    // Mark as cancelled (user keeps access until expiration)
    subscription.status = 'cancelled';
    await subscription.save({ transaction });

    await transaction.commit();

    res.status(200).json({
      success: true,
      message: 'Subscription cancelled. Access will continue until expiration date.',
      data: {
        expiration_date: subscription.expiration_date,
      },
    });
  } catch (error) {
    await transaction.rollback();
    console.error('Cancel subscription error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to cancel subscription',
      error: error.message,
    });
  }
};

// Webhook handler for RevenueCat
exports.handleWebhook = async (req, res) => {
  try {
    const { event } = req.body;

    if (!event) {
      return res.status(400).json({
        success: false,
        message: 'Event data is required',
      });
    }

    const { type, app_user_id, product_id, expiration_at_ms } = event;

    // Find subscription by revenuecat_id
    const subscription = await Subscription.findOne({
      where: { revenuecat_id: app_user_id },
    });

    if (!subscription) {
      // Log but don't fail - might be a new user
      console.log(`Subscription not found for RevenueCat ID: ${app_user_id}`);
      return res.status(200).json({
        success: true,
        message: 'Webhook received, user not found in system',
      });
    }

    const user = await User.findByPk(subscription.user_id);

    switch (type) {
      case 'INITIAL_PURCHASE':
      case 'RENEWAL':
        subscription.status = 'active';
        subscription.expiration_date = new Date(expiration_at_ms);
        if (user) {
          user.is_premium = true;
          await user.save();
        }
        break;

      case 'CANCELLATION':
        subscription.status = 'cancelled';
        break;

      case 'EXPIRATION':
        subscription.status = 'expired';
        if (user) {
          user.is_premium = false;
          await user.save();
        }
        break;

      case 'BILLING_ISSUE':
        // Keep active but log the issue
        console.log(`Billing issue for user ${subscription.user_id}`);
        break;

      case 'PRODUCT_CHANGE':
        subscription.plan = product_id;
        break;

      default:
        console.log(`Unhandled webhook event type: ${type}`);
    }

    await subscription.save();

    res.status(200).json({
      success: true,
      message: 'Webhook processed successfully',
    });
  } catch (error) {
    console.error('Handle webhook error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to process webhook',
      error: error.message,
    });
  }
};

// Check if user has premium access
exports.checkPremiumAccess = async (req, res) => {
  try {
    const userId = req.userId;

    const user = await User.findByPk(userId, {
      include: [
        { model: Subscription, as: 'subscription' },
      ],
    });

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found',
      });
    }

    // Check subscription validity
    let hasPremiumAccess = user.is_premium;

    if (user.subscription) {
      const isActive = user.subscription.isActive();

      // Update user premium status if it doesn't match subscription
      if (hasPremiumAccess !== isActive) {
        user.is_premium = isActive;
        await user.save();
        hasPremiumAccess = isActive;
      }
    }

    res.status(200).json({
      success: true,
      data: {
        has_premium_access: hasPremiumAccess,
        subscription_status: user.subscription?.status || 'none',
      },
    });
  } catch (error) {
    console.error('Check premium access error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to check premium access',
      error: error.message,
    });
  }
};

// Get subscription plans
exports.getPlans = async (req, res) => {
  try {
    // In production, fetch from RevenueCat or your database
    const plans = [
      {
        id: 'monthly',
        name: 'Monthly',
        price: 4.99,
        currency: 'USD',
        interval: 'month',
        description: 'Access all premium features monthly',
        features: [
          'All breathing exercises',
          'All stretching routines',
          'All calming scenes',
          'Advanced Olive decorations',
          'Detailed analytics',
        ],
      },
      {
        id: 'yearly',
        name: 'Yearly',
        price: 39.99,
        currency: 'USD',
        interval: 'year',
        description: 'Best value - save 33%',
        features: [
          'All monthly features',
          'Priority support',
          'Exclusive seasonal content',
        ],
        savings: '33%',
      },
      {
        id: 'lifetime',
        name: 'Lifetime',
        price: 79.99,
        currency: 'USD',
        interval: 'once',
        description: 'One-time purchase, forever access',
        features: [
          'All yearly features',
          'Lifetime updates',
          'Early access to new features',
        ],
      },
    ];

    res.status(200).json({
      success: true,
      data: plans,
    });
  } catch (error) {
    console.error('Get plans error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to get subscription plans',
      error: error.message,
    });
  }
};

// Start trial
exports.startTrial = async (req, res) => {
  const transaction = await sequelize.transaction();

  try {
    const userId = req.userId;
    const { trial_days = 7 } = req.body;

    // Check if user already had a trial
    const existingSubscription = await Subscription.findOne({
      where: { user_id: userId },
      transaction,
    });

    if (existingSubscription && existingSubscription.status !== 'expired') {
      await transaction.rollback();
      return res.status(400).json({
        success: false,
        message: 'User already has an active subscription or trial',
      });
    }

    // Calculate trial expiration
    const expirationDate = new Date();
    expirationDate.setDate(expirationDate.getDate() + trial_days);

    // Create or update subscription
    let subscription;
    if (existingSubscription) {
      existingSubscription.status = 'trial';
      existingSubscription.expiration_date = expirationDate;
      existingSubscription.plan = 'trial';
      await existingSubscription.save({ transaction });
      subscription = existingSubscription;
    } else {
      subscription = await Subscription.create({
        user_id: userId,
        status: 'trial',
        plan: 'trial',
        expiration_date: expirationDate,
      }, { transaction });
    }

    // Update user premium status
    const user = await User.findByPk(userId, { transaction });
    user.is_premium = true;
    await user.save({ transaction });

    await transaction.commit();

    res.status(200).json({
      success: true,
      message: `${trial_days}-day trial started`,
      data: {
        subscription,
        trial_ends: expirationDate,
      },
    });
  } catch (error) {
    await transaction.rollback();
    console.error('Start trial error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to start trial',
      error: error.message,
    });
  }
};

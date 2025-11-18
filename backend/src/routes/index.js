const express = require('express');
const router = express.Router();

const authRoutes = require('./auth.routes');
const userRoutes = require('./user.routes');
const streakRoutes = require('./streak.routes');
const activityRoutes = require('./activity.routes');
const journalRoutes = require('./journal.routes');
const moodRoutes = require('./mood.routes');
const oliveRoutes = require('./olive.routes');
const subscriptionRoutes = require('./subscription.routes');

router.use('/auth', authRoutes);
router.use('/users', userRoutes);
router.use('/streaks', streakRoutes);
router.use('/activities', activityRoutes);
router.use('/journal', journalRoutes);
router.use('/mood', moodRoutes);
router.use('/olive', oliveRoutes);
router.use('/subscriptions', subscriptionRoutes);

module.exports = router;

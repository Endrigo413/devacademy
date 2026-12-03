const express = require('express');
const authRoutes = require('./auth-routes');
const courseRoutes = require('./course-routes');
const progressRoutes = require('./progress-routes');
const accountRoutes = require('./account-routes');
const exerciseRoutes = require('./exercise-routes');
const gamificationRoutes = require('./gamification-routes');
const healthController = require('../controllers/health-controller');
const asyncHandler = require('../utils/async-handler');

const router = express.Router();
router.get('/health', asyncHandler(healthController.health));
router.use('/', authRoutes);
router.use('/courses', courseRoutes);
router.use('/progress', progressRoutes);
router.use('/exercises', exerciseRoutes);
router.use('/gamification', gamificationRoutes);
router.use('/', accountRoutes);

module.exports = router;

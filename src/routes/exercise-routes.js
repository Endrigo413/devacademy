const express = require('express');
const controller = require('../controllers/exercise-controller');
const { authenticate, requirePermission } = require('../middlewares/authenticate');
const asyncHandler = require('../utils/async-handler');

const router = express.Router();
router.use(authenticate);
router.get('/history', requirePermission('exercises:read'), asyncHandler(controller.history));
router.post('/:lessonSlug/attempt', requirePermission('exercises:attempt'), asyncHandler(controller.submit));

module.exports = router;

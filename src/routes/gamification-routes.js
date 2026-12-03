const express = require('express');
const controller = require('../controllers/gamification-controller');
const { authenticate } = require('../middlewares/authenticate');
const asyncHandler = require('../utils/async-handler');

const router = express.Router();
router.use(authenticate);
router.get('/', asyncHandler(controller.profile));
router.get('/ranking', asyncHandler(controller.ranking));
module.exports = router;

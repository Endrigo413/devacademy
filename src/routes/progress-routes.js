const express = require('express');
const controller = require('../controllers/progress-controller');
const { authenticate, requirePermission } = require('../middlewares/authenticate');
const asyncHandler = require('../utils/async-handler');

const router = express.Router();
router.use(authenticate);
router.get('/', requirePermission('progress:read'), asyncHandler(controller.list));
router.post('/', requirePermission('progress:write'), asyncHandler(controller.complete));

module.exports = router;

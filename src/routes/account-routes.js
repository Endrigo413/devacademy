const express = require('express');
const controller = require('../controllers/account-controller');
const { authenticate, requirePermission } = require('../middlewares/authenticate');
const { validateProfileUpdate } = require('../middlewares/validate');
const asyncHandler = require('../utils/async-handler');

const router = express.Router();
router.get('/certificates/verify/:code', asyncHandler(controller.verifyCertificate));
router.use(authenticate);
router.get('/profile', asyncHandler(controller.profile));
router.patch('/profile', validateProfileUpdate, asyncHandler(controller.updateProfile));
router.get('/study-plan', asyncHandler(controller.getStudyPlan));
router.put('/study-plan', asyncHandler(controller.saveStudyPlan));
router.get('/notes/:lessonSlug', requirePermission('notes:read'), asyncHandler(controller.getNote));
router.put('/notes/:lessonSlug', requirePermission('notes:write'), asyncHandler(controller.saveNote));
router.get('/certificates', asyncHandler(controller.certificates));

module.exports = router;

const express = require('express');
const rateLimit = require('express-rate-limit');
const config = require('../config');
const controller = require('../controllers/auth-controller');
const asyncHandler = require('../utils/async-handler');
const { validateRegistration, validateLogin } = require('../middlewares/validate');

const router = express.Router();
const loginLimiter = rateLimit({
  windowMs: config.rateLimitWindowMs,
  limit: config.nodeEnv === 'test' ? 100 : config.loginRateLimit,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: 'Muitas tentativas de login. Aguarde antes de tentar novamente.', code: 'RATE_LIMITED' },
});
const registerLimiter = rateLimit({
  windowMs: 60 * 60 * 1000,
  limit: config.nodeEnv === 'test' ? 100 : config.registerRateLimit,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: 'Limite de cadastros atingido. Tente novamente mais tarde.', code: 'RATE_LIMITED' },
});

router.post('/register', registerLimiter, validateRegistration, asyncHandler(controller.register));
router.post('/login', loginLimiter, validateLogin, asyncHandler(controller.login));

module.exports = router;

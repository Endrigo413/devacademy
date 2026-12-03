const { projectRoot } = require('./load-env');

const jwtSecret = process.env.JWT_SECRET;
if (!jwtSecret || Buffer.byteLength(jwtSecret, 'utf8') < 32) {
  throw new Error('JWT_SECRET é obrigatório e deve ter ao menos 32 bytes. Configure o arquivo .env.');
}

const corsOrigins = (process.env.CORS_ORIGINS || '')
  .split(',')
  .map((origin) => origin.trim())
  .filter(Boolean);

module.exports = Object.freeze({
  projectRoot,
  nodeEnv: process.env.NODE_ENV || 'development',
  port: Number(process.env.PORT) || 3000,
  jwtSecret,
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || '8h',
  jwtIssuer: 'devacademy',
  bcryptRounds: Math.min(Math.max(Number(process.env.BCRYPT_ROUNDS) || 12, 4), 15),
  corsOrigins,
  rateLimitWindowMs: Number(process.env.RATE_LIMIT_WINDOW_MS) || 15 * 60 * 1000,
  loginRateLimit: Number(process.env.LOGIN_RATE_LIMIT) || 10,
  registerRateLimit: Number(process.env.REGISTER_RATE_LIMIT) || 5,
});

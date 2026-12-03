const authService = require('../services/auth-service');

async function register(req, res) {
  await authService.register(req.validatedBody);
  return res.status(201).json({ ok: true });
}

async function login(req, res) {
  const result = await authService.login(req.validatedBody);
  return res.json(result);
}

module.exports = { register, login };

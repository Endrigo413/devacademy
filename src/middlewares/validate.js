const AppError = require('../utils/app-error');

function validateRegistration(req, res, next) {
  const { name, email, password } = req.body || {};
  const normalizedEmail = typeof email === 'string' ? email.trim().toLowerCase() : '';
  const normalizedName = typeof name === 'string' ? name.trim() : '';
  const errors = [];

  if (normalizedName.length < 2 || normalizedName.length > 120) {
    errors.push('Nome deve ter entre 2 e 120 caracteres.');
  }
  if (normalizedEmail.length > 254 || !/^\S+@\S+\.\S+$/.test(normalizedEmail)) {
    errors.push('Informe um e-mail válido.');
  }
  if (typeof password !== 'string' || password.length < 8 || Buffer.byteLength(password, 'utf8') > 72) {
    errors.push('Senha deve ter no mínimo 8 caracteres e no máximo 72 bytes em UTF-8.');
  }

  if (errors.length) return next(new AppError('Confira os dados informados.', 400, 'VALIDATION_ERROR', errors));
  req.validatedBody = { name: normalizedName, email: normalizedEmail, password };
  return next();
}

function validateLogin(req, res, next) {
  const { email, password } = req.body || {};
  const normalizedEmail = typeof email === 'string' ? email.trim().toLowerCase() : '';
  if (!normalizedEmail || normalizedEmail.length > 254 || typeof password !== 'string' || !password) {
    return next(new AppError('Informe e-mail e senha.', 400, 'VALIDATION_ERROR'));
  }
  req.validatedBody = { email: normalizedEmail, password };
  return next();
}

function validateProfileUpdate(req, res, next) {
  const { name, email } = req.body || {};
  const updates = {};
  if (name !== undefined) {
    if (typeof name !== 'string' || name.trim().length < 2 || name.trim().length > 120) {
      return next(new AppError('Nome deve ter entre 2 e 120 caracteres.', 400, 'VALIDATION_ERROR'));
    }
    updates.name = name.trim();
  }
  if (email !== undefined) {
    const normalizedEmail = typeof email === 'string' ? email.trim().toLowerCase() : '';
    if (normalizedEmail.length > 254 || !/^\S+@\S+\.\S+$/.test(normalizedEmail)) {
      return next(new AppError('Informe um e-mail válido.', 400, 'VALIDATION_ERROR'));
    }
    updates.email = normalizedEmail;
  }
  if (!Object.keys(updates).length) return next(new AppError('Informe nome ou e-mail para atualizar.', 400, 'VALIDATION_ERROR'));
  req.validatedBody = updates;
  return next();
}

module.exports = { validateRegistration, validateLogin, validateProfileUpdate };

const jwt = require('jsonwebtoken');
const config = require('../config');
const { User, Role, Permission } = require('../models');
const AppError = require('../utils/app-error');

function unauthorized() {
  return new AppError('Faça login novamente.', 401, 'UNAUTHORIZED');
}

async function authenticate(req, res, next) {
  const authorization = req.get('authorization') || '';
  const match = authorization.match(/^Bearer\s+([^\s]+)$/i);
  if (!match) return next(unauthorized());

  let payload;
  try {
    payload = jwt.verify(match[1], config.jwtSecret, { issuer: config.jwtIssuer });
  } catch {
    return next(unauthorized());
  }

  const userId = Number(payload.sub);
  if (!Number.isSafeInteger(userId) || userId < 1) return next(unauthorized());

  try {
    const user = await User.findByPk(userId, {
      include: [{
        model: Role,
        as: 'roles',
        attributes: ['id', 'code', 'name'],
        through: { attributes: [] },
        include: [{ model: Permission, as: 'permissions', attributes: ['code'], through: { attributes: [] } }],
      }],
    });
    if (!user || !user.isActive) return next(unauthorized());
    req.user = user;
    return next();
  } catch (error) {
    return next(error);
  }
}

function requireRole(...allowedRoles) {
  return (req, res, next) => {
    const roles = (req.user?.roles || []).map((role) => role.code);
    if (!roles.some((role) => allowedRoles.includes(role))) {
      return next(new AppError('Você não tem permissão para acessar este recurso.', 403, 'FORBIDDEN'));
    }
    return next();
  };
}

function requirePermission(permissionCode) {
  return (req, res, next) => {
    const hasPermission = (req.user?.roles || []).some((role) =>
      (role.permissions || []).some((permission) => permission.code === permissionCode));
    if (!hasPermission) return next(new AppError('Você não tem permissão para acessar este recurso.', 403, 'FORBIDDEN'));
    return next();
  };
}

module.exports = { authenticate, requireRole, requirePermission };

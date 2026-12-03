const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const config = require('../config');
const { sequelize, User, Role } = require('../models');
const AppError = require('../utils/app-error');

async function register({ name, email, password }) {
  const passwordHash = await bcrypt.hash(password, config.bcryptRounds);
  const studentRole = await Role.findOne({ where: { code: 'student' } });
  if (!studentRole) {
    throw new AppError('Papéis iniciais não encontrados. Execute as migrations e os seeders.', 503, 'DATABASE_NOT_SEEDED');
  }

  try {
    await sequelize.transaction(async (transaction) => {
      const user = await User.create({ name, email, passwordHash }, { transaction });
      await user.addRole(studentRole, { transaction });
    });
  } catch (error) {
    if (error.name === 'SequelizeUniqueConstraintError') {
      throw new AppError('Não foi possível cadastrar. Verifique se o e-mail já está em uso.', 409, 'EMAIL_IN_USE');
    }
    throw error;
  }
}

async function login({ email, password }) {
  const user = await User.findOne({ where: { email } });
  const passwordMatches = user && await bcrypt.compare(password, user.passwordHash);
  if (!user || !user.isActive || !passwordMatches) {
    throw new AppError('Credenciais inválidas.', 401, 'INVALID_CREDENTIALS');
  }

  const token = jwt.sign({ sub: String(user.id) }, config.jwtSecret, {
    expiresIn: config.jwtExpiresIn,
    issuer: config.jwtIssuer,
  });
  return { token, name: user.name };
}

module.exports = { register, login };

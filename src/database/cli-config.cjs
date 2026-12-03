require('../config/load-env');
const { getDatabaseOptions } = require('../config/database-options');

const options = getDatabaseOptions();
const postgres = options.dialect === 'postgres';

module.exports = {
  development: postgres
    ? (options.url ? { use_env_variable: 'DATABASE_URL', ...options } : options)
    : options,
  test: {
    dialect: 'sqlite',
    storage: process.env.DB_STORAGE || ':memory:',
    logging: false,
    foreignKeys: true,
  },
  production: postgres
    ? (options.url ? { use_env_variable: 'DATABASE_URL', ...options } : options)
    : options,
};

const path = require('node:path');
const { projectRoot } = require('./load-env');

function getDatabaseOptions(environment = process.env.NODE_ENV || 'development') {
  const dialect = process.env.DB_DIALECT || 'sqlite';
  const logging = environment === 'development' ? console.log : false;

  if (dialect === 'sqlite') {
    const configuredStorage = process.env.DB_STORAGE || 'academy.db';
    const storage = configuredStorage === ':memory:'
      ? configuredStorage
      : path.isAbsolute(configuredStorage)
        ? configuredStorage
        : path.resolve(projectRoot, configuredStorage);

    return { dialect, storage, logging, foreignKeys: true };
  }

  if (dialect !== 'postgres') {
    throw new Error(`DB_DIALECT inválido: ${dialect}. Use sqlite ou postgres.`);
  }

  const pool = { max: 10, min: 0, acquire: 30000, idle: 10000 };
  const dialectOptions = process.env.DB_SSL === 'true'
    ? { ssl: { require: true, rejectUnauthorized: process.env.DB_SSL_REJECT_UNAUTHORIZED !== 'false' } }
    : {};

  if (process.env.DATABASE_URL) {
    return {
      dialect,
      url: process.env.DATABASE_URL,
      logging,
      pool,
      dialectOptions,
    };
  }

  return {
    dialect,
    host: process.env.DB_HOST || '127.0.0.1',
    port: Number(process.env.DB_PORT) || 5432,
    database: process.env.DB_NAME || 'devacademy',
    username: process.env.DB_USER || 'postgres',
    password: process.env.DB_PASSWORD || '',
    logging,
    pool,
    dialectOptions,
  };
}

module.exports = { getDatabaseOptions };

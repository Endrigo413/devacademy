const { Sequelize } = require('sequelize');
const { getDatabaseOptions } = require('../config/database-options');

const options = getDatabaseOptions();
const database = options.url
  ? new Sequelize(options.url, {
      dialect: options.dialect,
      logging: options.logging,
      pool: options.pool,
      dialectOptions: options.dialectOptions,
    })
  : new Sequelize(options);

module.exports = database;

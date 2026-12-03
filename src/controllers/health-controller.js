const { sequelize } = require('../models');

async function health(req, res) {
  await sequelize.authenticate();
  return res.json({ status: 'ok', database: 'connected', apiVersion: 2 });
}

module.exports = { health };

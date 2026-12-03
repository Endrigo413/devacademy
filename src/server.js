const config = require('./config');
const app = require('./app');
const { sequelize } = require('./models');

async function start() {
  await sequelize.authenticate();
  const server = app.listen(config.port, () => {
    console.log(`DevAcademy: http://localhost:${config.port}`);
  });

  const shutdown = (signal) => {
    console.log(`${signal}: encerrando DevAcademy...`);
    server.close(async (error) => {
      await sequelize.close();
      if (error) {
        console.error(error);
        process.exitCode = 1;
      }
    });
  };

  process.once('SIGINT', () => shutdown('SIGINT'));
  process.once('SIGTERM', () => shutdown('SIGTERM'));
  return server;
}

if (require.main === module) {
  start().catch((error) => {
    console.error('Não foi possível iniciar o DevAcademy.', error);
    process.exitCode = 1;
  });
}

module.exports = { start };

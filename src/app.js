const path = require('node:path');
const fs = require('node:fs');
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const swaggerUi = require('swagger-ui-express');
const config = require('./config');
const { projectRoot } = require('./config/load-env');
const routes = require('./routes');
const openApiSpec = require('./docs/openapi');
const { notFound, errorHandler } = require('./middlewares/error-handler');

const app = express();
const standardHelmet = helmet({ contentSecurityPolicy: { directives: { frameSrc: ["'self'", 'https://www.youtube-nocookie.com'] } } });
const docsHelmet = helmet({ contentSecurityPolicy: false });

app.disable('x-powered-by');
app.use((req, res, next) => (req.path.startsWith('/api/docs') ? docsHelmet : standardHelmet)(req, res, next));
app.use(cors({
  origin(origin, callback) {
    callback(null, !origin || config.corsOrigins.includes(origin));
  },
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  maxAge: 600,
}));
app.use(express.json({ limit: '20kb' }));

app.get('/api/openapi.json', (req, res) => res.json(openApiSpec));
app.use('/api/docs', swaggerUi.serve, swaggerUi.setup(openApiSpec, { explorer: true }));
app.use('/api', routes);
app.use('/api', notFound);
const builtFrontend = path.join(projectRoot, 'dist');
const frontendRoot = fs.existsSync(path.join(builtFrontend, 'index.html'))
  ? builtFrontend
  : path.join(projectRoot, 'public');
app.use(express.static(frontendRoot, { maxAge: config.nodeEnv === 'production' ? '1h' : 0 }));
if (frontendRoot === builtFrontend) {
  app.get(/^(?!\/api(?:\/|$)).*/, (req, res) => res.sendFile(path.join(builtFrontend, 'index.html')));
}
app.use(errorHandler);

module.exports = app;

const express = require('express');
const CheckApiStatusUseCase = require('../application/use-cases/check-api-status.use-case');
const CheckDatabaseConnectionUseCase = require('../application/use-cases/check-database-connection.use-case');
const { getDatabaseConfig } = require('../infrastructure/config/database.config');
const SqlServerConnectionGateway = require('../infrastructure/database/sql-server-connection.gateway');
const TestController = require('./controllers/test.controller');
const TestDatabaseController = require('./controllers/test-database.controller');
const createApiRouter = require('./routes/api.routes');
const notFoundMiddleware = require('./middlewares/not-found.middleware');
const errorMiddleware = require('./middlewares/error.middleware');

function createApp() {
  const app = express();
  const checkApiStatusUseCase = new CheckApiStatusUseCase();
  const databaseConnectionGateway = new SqlServerConnectionGateway();
  const checkDatabaseConnectionUseCase = new CheckDatabaseConnectionUseCase(
    databaseConnectionGateway,
    getDatabaseConfig,
  );
  const testController = new TestController(checkApiStatusUseCase);
  const testDatabaseController = new TestDatabaseController(checkDatabaseConnectionUseCase);

  app.use('/api/v1', createApiRouter(testController, testDatabaseController));
  app.use(notFoundMiddleware);
  app.use(errorMiddleware);

  return app;
}

module.exports = createApp;

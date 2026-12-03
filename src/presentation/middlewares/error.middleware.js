const ConfigurationIncompleteException = require('../../domain/exceptions/configuration-incomplete.exception');
const DatabaseConnectionException = require('../../domain/exceptions/database-connection.exception');

function errorMiddleware(error, _request, response, _next) {
  if (error instanceof ConfigurationIncompleteException) {
    return response.status(503).json({
      error: {
        code: 'DATABASE_CONFIGURATION_INCOMPLETE',
        message: error.message,
        missingVariables: error.missingVariables,
      },
    });
  }

  if (error instanceof DatabaseConnectionException) {
    return response.status(503).json({
      error: {
        code: 'DATABASE_CONNECTION_FAILED',
        message: error.message,
      },
    });
  }

  return response.status(500).json({
    error: {
      code: 'INTERNAL_SERVER_ERROR',
      message: 'An unexpected error occurred.',
    },
  });
}

module.exports = errorMiddleware;

const ConfigurationIncompleteException = require('../../domain/exceptions/configuration-incomplete.exception');

const REQUIRED_VARIABLES = ['DB_NAME', 'DB_USER', 'DB_PASSWORD'];

function getDatabaseConfig(env = process.env) {
  const missingVariables = REQUIRED_VARIABLES.filter((name) => {
    const value = env[name];
    if (name === 'DB_PASSWORD') {
      return typeof value !== 'string' || value.length === 0;
    }
    return typeof value !== 'string' || value.trim().length === 0;
  });

  if (env.DB_SERVER !== undefined
    && (typeof env.DB_SERVER !== 'string' || env.DB_SERVER.trim().length === 0)) {
    missingVariables.push('DB_SERVER');
  }

  if (missingVariables.length > 0) {
    throw new ConfigurationIncompleteException(missingVariables);
  }

  const server = env.DB_SERVER || 'sqlserver';
  const port = Number(env.DB_PORT || 1433);
  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    throw new ConfigurationIncompleteException(['DB_PORT']);
  }

  return {
    server,
    port,
    database: env.DB_NAME,
    user: env.DB_USER,
    password: env.DB_PASSWORD,
    options: {
      encrypt: true,
      trustServerCertificate: true,
    },
  };
}

module.exports = { getDatabaseConfig };

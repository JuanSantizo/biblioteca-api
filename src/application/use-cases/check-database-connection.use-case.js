const ConfigurationIncompleteException = require('../../domain/exceptions/configuration-incomplete.exception');
const { createDatabaseConnectionStatusDto } = require('../dtos/database-connection-status.dto');

class CheckDatabaseConnectionUseCase {
  constructor(databaseConnectionGateway, getDatabaseConfig) {
    this.databaseConnectionGateway = databaseConnectionGateway;
    this.getDatabaseConfig = getDatabaseConfig;
  }

  async execute() {
    const config = this.getDatabaseConfig();
    await this.databaseConnectionGateway.connect(config);
    return createDatabaseConnectionStatusDto(config.server, config.port);
  }
}

module.exports = CheckDatabaseConnectionUseCase;

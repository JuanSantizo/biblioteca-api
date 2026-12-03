const sql = require('mssql');
const DatabaseConnectionGateway = require('../../application/interfaces/database-connection-gateway');
const DatabaseConnectionException = require('../../domain/exceptions/database-connection.exception');

class SqlServerConnectionGateway extends DatabaseConnectionGateway {
  async connect(config) {
    const pool = new sql.ConnectionPool(config);

    try {
      await pool.connect();
    } catch {
      throw new DatabaseConnectionException();
    } finally {
      await pool.close().catch(() => {});
    }
  }
}

module.exports = SqlServerConnectionGateway;

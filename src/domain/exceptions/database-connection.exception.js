class DatabaseConnectionException extends Error {
  constructor() {
    super('Unable to establish a connection with SQL Server.');
    this.name = 'DatabaseConnectionException';
  }
}

module.exports = DatabaseConnectionException;

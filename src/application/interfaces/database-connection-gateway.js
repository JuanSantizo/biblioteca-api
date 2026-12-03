class DatabaseConnectionGateway {
  async connect() {
    throw new Error('DatabaseConnectionGateway.connect() must be implemented.');
  }
}

module.exports = DatabaseConnectionGateway;

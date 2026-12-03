class ConfigurationIncompleteException extends Error {
  constructor(missingVariables) {
    super('Database configuration is incomplete.');
    this.name = 'ConfigurationIncompleteException';
    this.missingVariables = missingVariables;
  }
}

module.exports = ConfigurationIncompleteException;

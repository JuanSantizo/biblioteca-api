class TestDatabaseController {
  constructor(checkDatabaseConnectionUseCase) {
    this.checkDatabaseConnectionUseCase = checkDatabaseConnectionUseCase;
    this.get = this.get.bind(this);
  }

  async get(_request, response, next) {
    try {
      const result = await this.checkDatabaseConnectionUseCase.execute();
      response.status(200).json(result);
    } catch (error) {
      next(error);
    }
  }
}

module.exports = TestDatabaseController;

class TestController {
  constructor(checkApiStatusUseCase) {
    this.checkApiStatusUseCase = checkApiStatusUseCase;
    this.get = this.get.bind(this);
  }

  get(_request, response) {
    response.status(200).json(this.checkApiStatusUseCase.execute());
  }
}

module.exports = TestController;

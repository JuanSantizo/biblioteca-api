const { createApiStatusDto } = require('../dtos/api-status.dto');

class CheckApiStatusUseCase {
  execute() {
    return createApiStatusDto();
  }
}

module.exports = CheckApiStatusUseCase;

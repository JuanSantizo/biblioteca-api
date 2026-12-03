const express = require('express');

function createApiRouter(testController, testDatabaseController) {
  const router = express.Router();
  router.get('/test', testController.get);
  router.get('/testDB', testDatabaseController.get);
  return router;
}

module.exports = createApiRouter;

const { validationResult } = require('express-validator');

// Runs after an express-validator body()/param() chain. Rejects with a
// clean 400 listing the first problem, instead of letting malformed input
// (wrong type, missing field) reach the controller/service layer.
function validate(req, res, next) {
  const result = validationResult(req);
  if (result.isEmpty()) return next();

  return res.status(400).json({ message: result.array()[0].msg, errors: result.array() });
}

module.exports = validate;

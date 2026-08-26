const jwt = require('jsonwebtoken');
const env = require('../config/env');

// Reads the httpOnly `token` cookie (requires cookie-parser mounted in app.js),
// verifies it, and attaches `req.admin = { email }` for downstream handlers.
function auth(req, res, next) {
  const token = req.cookies && req.cookies.token;

  if (!token) {
    return res.status(401).json({ message: 'Unauthorized' });
  }

  try {
    const decoded = jwt.verify(token, env.jwtSecret);
    req.admin = { email: decoded.email };
    return next();
  } catch (err) {
    return res.status(401).json({ message: 'Unauthorized' });
  }
}

module.exports = auth;

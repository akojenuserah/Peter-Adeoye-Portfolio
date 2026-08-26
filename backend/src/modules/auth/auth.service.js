const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const env = require('../../config/env');
const Admin = require('../../models/Admin');

// Admin credentials live in the DB (see bootstrapAdmin.js for the one-time
// seed from env vars). All checks are async so a slow bcrypt compare/hash
// never blocks the event loop for other requests.
async function verifyCredentials(email, password) {
  if (typeof email !== 'string' || typeof password !== 'string') return null;

  const admin = await Admin.findOne({ email: email.toLowerCase().trim() });
  if (!admin) return null;

  const isMatch = await bcrypt.compare(password, admin.passwordHash);
  return isMatch ? admin : null;
}

async function changePassword(email, newPassword) {
  const passwordHash = await bcrypt.hash(newPassword, 12);
  return Admin.findOneAndUpdate(
    { email },
    { passwordHash, mustChangePassword: false },
    { new: true }
  );
}

function signToken(email) {
  return jwt.sign({ email }, env.jwtSecret, { expiresIn: '7d' });
}

const COOKIE_MAX_AGE_MS = 7 * 24 * 60 * 60 * 1000;

function cookieOptions() {
  return {
    httpOnly: true,
    secure: env.nodeEnv === 'production',
    sameSite: 'lax',
    maxAge: COOKIE_MAX_AGE_MS,
  };
}

module.exports = {
  verifyCredentials,
  changePassword,
  signToken,
  cookieOptions,
};

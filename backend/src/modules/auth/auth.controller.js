const bcrypt = require('bcryptjs');
const Admin = require('../../models/Admin');
const { verifyCredentials, changePassword, signToken, cookieOptions } = require('./auth.service');

async function login(req, res, next) {
  try {
    const { email, password } = req.body || {};
    const admin = await verifyCredentials(email, password);

    if (!admin) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    const token = signToken(admin.email);
    res.cookie('token', token, cookieOptions());
    return res.status(200).json({ email: admin.email, mustChangePassword: admin.mustChangePassword });
  } catch (err) {
    return next(err);
  }
}

function logout(req, res) {
  res.clearCookie('token', cookieOptions());
  return res.status(200).json({ message: 'Logged out' });
}

async function me(req, res, next) {
  try {
    const admin = await Admin.findOne({ email: req.admin.email });
    if (!admin) return res.status(401).json({ message: 'Unauthorized' });
    return res.status(200).json({ email: admin.email, mustChangePassword: admin.mustChangePassword });
  } catch (err) {
    return next(err);
  }
}

async function changePasswordHandler(req, res, next) {
  try {
    const { currentPassword, newPassword } = req.body || {};

    const admin = await Admin.findOne({ email: req.admin.email });
    if (!admin) return res.status(401).json({ message: 'Unauthorized' });

    const isMatch = await bcrypt.compare(currentPassword, admin.passwordHash);
    if (!isMatch) {
      return res.status(401).json({ message: 'Current password is incorrect' });
    }

    const updated = await changePassword(admin.email, newPassword);
    return res
      .status(200)
      .json({ email: updated.email, mustChangePassword: updated.mustChangePassword });
  } catch (err) {
    return next(err);
  }
}

module.exports = { login, logout, me, changePassword: changePasswordHandler };

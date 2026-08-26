const Admin = require('../models/Admin');

// Mount after `auth` on every protected content/media route. Blocks access
// until the forced first-login password change is done, so a fresh/reset
// account can't be used to edit content while still on its bootstrap
// password. Auth's own routes (/me, /logout, /change-password) don't use
// this middleware, so the admin can always reach the one action that clears the flag.
async function requireFreshPassword(req, res, next) {
  try {
    const admin = await Admin.findOne({ email: req.admin.email });
    if (!admin) {
      return res.status(401).json({ message: 'Unauthorized' });
    }
    if (admin.mustChangePassword) {
      return res.status(403).json({
        message: 'You must change your password before continuing.',
        mustChangePassword: true,
      });
    }
    return next();
  } catch (err) {
    return next(err);
  }
}

module.exports = requireFreshPassword;

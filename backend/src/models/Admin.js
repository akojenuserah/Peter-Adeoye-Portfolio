const mongoose = require('mongoose');

// Persistent admin record. Bootstrapped once from ADMIN_EMAIL/ADMIN_PASSWORD_HASH
// (see modules/auth/bootstrapAdmin.js); after that, this document is the
// source of truth for credentials, not the env vars.
const adminSchema = new mongoose.Schema(
  {
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    passwordHash: { type: String, required: true },
    mustChangePassword: { type: Boolean, default: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Admin', adminSchema);

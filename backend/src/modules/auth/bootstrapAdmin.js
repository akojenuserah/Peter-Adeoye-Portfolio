const Admin = require('../../models/Admin');
const env = require('../../config/env');

// Runs once at server start. Creates a DB Admin record for every account
// listed in env.adminAccounts that doesn't already exist yet — so adding a
// new ADMIN_EMAIL_N/ADMIN_PASSWORD_HASH_N pair and restarting the server is
// enough to onboard another admin, without touching existing admins'
// already-changed passwords. Every login/change-password after that reads
// and writes the DB record, not the env vars.
async function ensureAdminSeeded() {
  if (!env.adminAccounts.length) {
    const existing = await Admin.countDocuments();
    if (!existing) {
      console.warn(
        '[auth] No ADMIN_EMAIL/ADMIN_PASSWORD_HASH configured and no Admin records exist — cannot bootstrap an admin account.'
      );
    }
    return;
  }

  for (const { email, passwordHash } of env.adminAccounts) {
    const normalizedEmail = email.toLowerCase().trim();
    const existing = await Admin.findOne({ email: normalizedEmail });
    if (existing) continue;

    await Admin.create({ email: normalizedEmail, passwordHash, mustChangePassword: true });
    console.log(`[auth] Bootstrapped admin account for ${normalizedEmail}`);
  }
}

module.exports = ensureAdminSeeded;

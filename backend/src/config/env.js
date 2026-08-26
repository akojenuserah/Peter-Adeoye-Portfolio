const dotenv = require('dotenv');
const path = require('path');

// Load backend/.env regardless of the process's current working directory.
dotenv.config({ path: path.resolve(__dirname, '../../.env') });

const REQUIRED_KEYS = [
  'PORT',
  'MONGODB_URI',
  'JWT_SECRET',
  'ADMIN_EMAIL',
  'ADMIN_PASSWORD_HASH',
  'CLOUDINARY_CLOUD_NAME',
  'CLOUDINARY_API_KEY',
  'CLOUDINARY_API_SECRET',
  'CLIENT_URL',
];

const missing = REQUIRED_KEYS.filter((key) => !process.env[key]);
if (missing.length) {
  // Do not throw here — some scripts (e.g. seed) may still want to run
  // with partial config during local setup. Just warn loudly.
  console.warn(`[env] Missing environment variables: ${missing.join(', ')}`);
}

// One or more admin accounts to bootstrap on first server start (see
// modules/auth/bootstrapAdmin.js). The first account is ADMIN_EMAIL /
// ADMIN_PASSWORD_HASH; each additional one is ADMIN_EMAIL_2 / ADMIN_PASSWORD_HASH_2,
// ADMIN_EMAIL_3 / ADMIN_PASSWORD_HASH_3, and so on — add as many numbered
// pairs as you need.
function collectAdminAccounts() {
  const accounts = [];

  if (process.env.ADMIN_EMAIL && process.env.ADMIN_PASSWORD_HASH) {
    accounts.push({ email: process.env.ADMIN_EMAIL, passwordHash: process.env.ADMIN_PASSWORD_HASH });
  }

  let i = 2;
  while (process.env[`ADMIN_EMAIL_${i}`] && process.env[`ADMIN_PASSWORD_HASH_${i}`]) {
    accounts.push({
      email: process.env[`ADMIN_EMAIL_${i}`],
      passwordHash: process.env[`ADMIN_PASSWORD_HASH_${i}`],
    });
    i += 1;
  }

  return accounts;
}

const env = {
  port: process.env.PORT || 5000,
  nodeEnv: process.env.NODE_ENV || 'development',
  mongodbUri: process.env.MONGODB_URI,
  jwtSecret: process.env.JWT_SECRET,
  adminAccounts: collectAdminAccounts(),
  cloudinary: {
    cloudName: process.env.CLOUDINARY_CLOUD_NAME,
    apiKey: process.env.CLOUDINARY_API_KEY,
    apiSecret: process.env.CLOUDINARY_API_SECRET,
  },
  clientUrl: process.env.CLIENT_URL || 'http://localhost:3000',
};

module.exports = env;

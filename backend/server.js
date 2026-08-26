const app = require('./src/app');
const connectDB = require('./src/config/db');
const env = require('./src/config/env');
const ensureAdminSeeded = require('./src/modules/auth/bootstrapAdmin');

async function start() {
  try {
    await connectDB();
    await ensureAdminSeeded();
  } catch (err) {
    console.error('[db] Failed to connect to MongoDB:', err.message);
    // Keep the process alive in development so the API can still be
    // inspected/booted even before a real MONGODB_URI is configured.
  }

  app.listen(env.port, () => {
    console.log(`[server] Listening on port ${env.port} (${env.nodeEnv})`);
  });
}

start();

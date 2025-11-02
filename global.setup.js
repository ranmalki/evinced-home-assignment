const { setCredentials } = require("@evinced/js-playwright-sdk");

async function globalSetup(config) {
  try {
    if (!process.env.EVINCED_SERVICE_ID || !process.env.EVINCED_AUTH_TOKEN) {
      throw new Error("Missing EVINCED_SERVICE_ID or EVINCED_AUTH_TOKEN environment variables.");
    }
    await setCredentials({
      serviceId: process.env.EVINCED_SERVICE_ID,
      secret: process.env.EVINCED_AUTH_TOKEN,
    });
  } catch {
    throw new Error("Evinced SDK authorization failure.");
  }
}
module.exports = globalSetup;

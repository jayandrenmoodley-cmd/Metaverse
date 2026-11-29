// Test runner config. Tests are written before the app exists (TDD: red first).
const { defineConfig } = require('@playwright/test');
module.exports = defineConfig({
  testDir: '.',
  use: { launchOptions: { executablePath: process.env.PW_CHROMIUM || undefined }, baseURL: process.env.APP_URL || 'http://localhost:5173' },
  projects: [{ name: 'mobile', use: { viewport: { width: 390, height: 844 } } }],
});

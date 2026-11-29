// Test runner config. Starts the Vite dev server unless APP_URL is set.
import { defineConfig } from '@playwright/test';
const baseURL = process.env.APP_URL || 'http://localhost:5173';
export default defineConfig({
  testDir: '.',
  use: {
    baseURL,
    launchOptions: { executablePath: process.env.PW_CHROMIUM || undefined },
  },
  webServer: process.env.APP_URL ? undefined : {
    command: 'npm run dev',
    cwd: '..',
    url: baseURL,
    reuseExistingServer: true,
    timeout: 60000,
  },
  projects: [{ name: 'mobile', use: { viewport: { width: 390, height: 844 } } }],
});

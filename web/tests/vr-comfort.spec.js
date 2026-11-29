// T4 (VR): entering VR turns seated mode and vignette on by default.
// Uses a stub navigator.xr injected before the page loads. This checks app logic, not a real headset.
// Written first, expected to FAIL.
import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => {
    const session = { end: async () => {}, addEventListener() {}, removeEventListener() {} };
    // Define, not assign: Chromium already has a native navigator.xr getter.
    Object.defineProperty(navigator, 'xr', {
      configurable: true,
      value: {
        isSessionSupported: async (mode) => mode === 'immersive-vr',
        requestSession: async () => session,
      },
    });
  });
});

test('T4 VR: entering VR starts with seated mode and vignette on', async ({ page }) => {
  await page.goto('/session');
  await page.getByRole('button', { name: 'Enter VR' }).click();
  await expect(page.locator('body')).toHaveAttribute('data-vr', 'true');
  await expect(page.locator('body')).toHaveAttribute('data-seated', 'on');
  await expect(page.locator('body')).toHaveAttribute('data-vignette', 'on');
});

test('T4 VR: the Enter VR button is hidden when VR is not supported', async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(navigator, 'xr', { configurable: true, value: undefined });
  });
  await page.goto('/session');
  await expect(page.getByRole('button', { name: 'Enter VR' })).toHaveCount(0);
});

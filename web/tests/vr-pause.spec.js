// T2 (VR): pause stays reachable in VR, and the vignette is drawn on screen.
// Uses the stub navigator.xr from vr-comfort.spec.js. Written first, expected to FAIL.
import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => {
    const session = { end: async () => {}, addEventListener() {}, removeEventListener() {} };
    Object.defineProperty(navigator, 'xr', {
      configurable: true,
      value: {
        isSessionSupported: async (mode) => mode === 'immersive-vr',
        requestSession: async () => session,
      },
    });
  });
});

test('T2 VR: pause is reachable inside VR', async ({ page }) => {
  await page.goto('/session');
  await page.getByRole('button', { name: 'Enter VR' }).click();
  await expect(page.getByTestId('vr-pause')).toBeVisible();
});

test('T4 VR: the vignette is drawn on screen in VR', async ({ page }) => {
  await page.goto('/session');
  await page.getByRole('button', { name: 'Enter VR' }).click();
  await expect(page.getByTestId('vignette')).toBeVisible();
});

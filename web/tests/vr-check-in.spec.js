// T4 (comfort, VR): a discomfort check appears five minutes into a VR session.
// Uses the stub navigator.xr from vr-comfort.spec.js and Playwright's fake clock.
// Written first, expected to FAIL until the prompt exists.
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

test('T4 VR: a discomfort check appears five minutes into VR and can be answered', async ({ page }) => {
  await page.clock.install();
  await page.goto('/session');
  await page.getByRole('button', { name: 'Enter VR' }).click();
  await expect(page.getByText('Quick check: how is your body feeling?')).toBeHidden();
  await page.clock.fastForward('05:00');
  await expect(page.getByText('Quick check: how is your body feeling?')).toBeVisible();
  await page.getByRole('button', { name: '1', exact: true }).click();
  await expect(page.getByText('Thank you. You can stop at any time.')).toBeVisible();
});

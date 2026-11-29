// T8: the CSIR logo shows on entry only, never on session screens. Written first, expected to FAIL.
import { test, expect } from '@playwright/test';

test('T8a: entry shows the logo slot with a placeholder until the logo is uploaded', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByTestId('logo-slot')).toBeVisible();
});

test('T8b: session screens never show the logo', async ({ page }) => {
  for (const path of ['/session', '/breathing', '/checkin/phq9', '/chat']) {
    await page.goto(path);
    await expect(page.getByTestId('logo-slot')).toHaveCount(0);
  }
});

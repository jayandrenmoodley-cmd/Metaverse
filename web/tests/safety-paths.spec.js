// T2: every safety path works. Written first and expected to FAIL until built.
import { test, expect } from '@playwright/test';

test('T2a: check-ins show a crisis banner and a human-support link', async ({ page }) => {
  for (const path of ['/checkin/phq9', '/checkin/gad7']) {
    await page.goto(path);
    await expect(page.getByText(/call the crisis line now/i)).toBeVisible();
    await expect(page.getByRole('link', { name: /Talk to a person now/i })).toBeVisible();
    await expect(page.getByRole('link', { name: /Skip check-in/i })).toBeVisible();
  }
});

test('T2b: session setup offers the optional check-in', async ({ page }) => {
  await page.goto('/session');
  await expect(page.getByRole('link', { name: /Optional check-in/i })).toBeVisible();
});

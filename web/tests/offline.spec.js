// T3: the app still opens and runs with no network. Written first and expected to FAIL.
import { test, expect } from '@playwright/test';

test('T3: app reloads offline and reaches session setup', async ({ page, context }) => {
  await page.goto('/');
  await page.waitForLoadState('networkidle');
  await context.setOffline(true);

  await page.reload();
  await expect(page.getByRole('link', { name: 'Begin' })).toBeVisible();

  await page.getByRole('link', { name: 'Begin' }).click();
  await page.getByRole('button', { name: 'I agree and continue' }).click();
  await page.getByRole('button', { name: 'Continue' }).click();
  await page.getByRole('button', { name: 'Confirm and continue' }).click();
  await expect(page.getByRole('heading', { name: 'Set up your session' })).toBeVisible();
});

test('T3b: offline practitioner screen is labelled Scripted, not live AI', async ({ page, context }) => {
  await page.goto('/practitioner');
  await page.waitForLoadState('networkidle');
  await context.setOffline(true);
  await page.reload();
  await expect(page.getByText(/Scripted, not live AI/i)).toBeVisible();
});

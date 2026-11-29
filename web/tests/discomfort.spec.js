// T4 (comfort): a discomfort rating from 0 (none) to 3 (strong), offered during a session.
// Written first, expected to FAIL until the screen exists.
import { test, expect } from '@playwright/test';

test('T4: discomfort rating offers 0 to 3 and thanks the user', async ({ page }) => {
  await page.goto('/discomfort');
  await expect(page.getByRole('heading', { name: 'How is your body feeling?' })).toBeVisible();
  for (const n of ['0', '1', '2', '3']) {
    await expect(page.getByRole('button', { name: n, exact: true })).toBeVisible();
  }
  await page.getByRole('button', { name: '2', exact: true }).click();
  await expect(page.getByText('Thank you. You can stop at any time.')).toBeVisible();
});

test('T4: discomfort rating is reachable from session setup', async ({ page }) => {
  await page.goto('/session');
  await expect(page.getByRole('link', { name: 'Rate discomfort' })).toBeVisible();
});

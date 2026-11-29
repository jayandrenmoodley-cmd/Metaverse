// T5: scripted practitioner replies work offline and are labelled Scripted. Written first, expected to FAIL.
import { test, expect } from '@playwright/test';

test('T5: scripted practitioner replies to a message with no network', async ({ page, context }) => {
  await page.goto('/chat');
  await page.waitForLoadState('networkidle');
  await context.setOffline(true);
  await page.getByLabel('Your message').fill('I feel stressed');
  await page.getByRole('button', { name: 'Send' }).click();
  await expect(page.getByText(/Scripted/i).first()).toBeVisible();
  await expect(page.getByText(/breath/i).first()).toBeVisible();
});

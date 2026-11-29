// T4: comfort options are on the consent screen with the mockup defaults. Written first, expected to FAIL.
import { test, expect } from '@playwright/test';

test('T4: comfort defaults are seated, vignette and captions on; reduced motion off', async ({ page }) => {
  await page.goto('/consent');
  await expect(page.getByRole('checkbox', { name: 'Seated mode' })).toBeChecked();
  await expect(page.getByRole('checkbox', { name: 'Vignette' })).toBeChecked();
  await expect(page.getByRole('checkbox', { name: 'Reduced motion' })).not.toBeChecked();
  await expect(page.getByRole('checkbox', { name: 'Captions' })).toBeChecked();
});

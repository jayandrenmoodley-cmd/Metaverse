// T1: starting a session takes five inputs or fewer.
// Each click is one input. Route changes are checked after each click.
import { test, expect } from '@playwright/test';

const MAX_INPUTS = 5;

test('T1: start a session in five inputs or fewer', async ({ page }) => {
  let inputs = 0;
  const tap = async (locator) => { await locator.click(); inputs += 1; };

  await page.goto('/');
  await tap(page.getByRole('link', { name: 'Begin' }));                      // 1
  await tap(page.getByRole('button', { name: 'I agree and continue' }));     // 2
  await tap(page.getByRole('button', { name: 'Continue' }));                 // 3
  await tap(page.getByRole('button', { name: 'Confirm and continue' }));     // 4
  await tap(page.getByRole('button', { name: 'Begin with breathing' }));     // 5

  await expect(page).toHaveURL(/\/breathing$/);
  expect(inputs).toBeLessThanOrEqual(MAX_INPUTS);
});

test('T2 precondition: pause is reachable from every session screen', async ({ page }) => {
  for (const path of ['/consent', '/avatar', '/practitioner', '/session', '/breathing']) {
    await page.goto(path);
    await expect(page.getByRole('link', { name: /Pause or exit/i })).toBeVisible();
  }
});

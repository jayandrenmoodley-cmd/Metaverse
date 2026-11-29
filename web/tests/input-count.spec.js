// T1: starting a session takes five inputs or fewer, on every platform.
// Written first and expected to FAIL until the web app exists.
const { test, expect } = require('@playwright/test');

const MAX_INPUTS = 5;

test('T1: start a session in five inputs or fewer', async ({ page }) => {
  let inputs = 0;
  // Every tap, click or key press that changes screen counts as one input.
  page.on('framenavigated', () => { inputs += 1; });

  await page.goto('/');
  await page.getByRole('link', { name: 'Begin' }).click();   // input 1
  await page.getByRole('button', { name: 'I agree and continue' }).click(); // input 2
  await page.getByRole('button', { name: 'Continue' }).click();            // input 3
  await page.getByRole('button', { name: 'Confirm and continue' }).click(); // input 4
  await page.getByRole('button', { name: 'Begin with breathing' }).click(); // input 5

  expect(inputs).toBeLessThanOrEqual(MAX_INPUTS);
});

test('T2 precondition: pause is reachable from every session screen', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('link', { name: /Pause or exit/i })).toBeVisible();
});

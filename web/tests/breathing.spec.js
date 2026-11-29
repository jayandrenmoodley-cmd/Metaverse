// Guided breathing (the Baobab exercise): a steady in and out rhythm, a counter for each full breath,
// and a tree that grows with each breath. Written first; timing is driven by Playwright's clock.
import { test, expect } from '@playwright/test';

test('breathing: a guided rhythm starts with breathe in', async ({ page }) => {
  await page.clock.install();
  await page.goto('/breathing');
  await page.getByRole('button', { name: 'Start breathing' }).click();
  await expect(page.getByText('Breathe in')).toBeVisible();
});

test('breathing: after four seconds the rhythm moves to breathe out', async ({ page }) => {
  await page.clock.install();
  await page.goto('/breathing');
  await page.getByRole('button', { name: 'Start breathing' }).click();
  await page.clock.fastForward(4000);
  await expect(page.getByText('Breathe out')).toBeVisible();
});

test('breathing: a full breath counts once and the tree grows', async ({ page }) => {
  await page.clock.install();
  await page.goto('/breathing');
  await page.getByRole('button', { name: 'Start breathing' }).click();
  await page.clock.fastForward(4000);
  await expect(page.getByText('Breathe out')).toBeVisible();
  await page.clock.fastForward(6000);
  await expect(page.getByText('Full breaths: 1')).toBeVisible();
  await expect(page.getByTestId('baobab-stage')).toHaveText('Sprout');
});

test('breathing: pause stops the rhythm and says so', async ({ page }) => {
  await page.clock.install();
  await page.goto('/breathing');
  await page.getByRole('button', { name: 'Start breathing' }).click();
  await page.getByRole('button', { name: 'Pause' }).click();
  await page.clock.fastForward(10000);
  await expect(page.getByText('Paused')).toBeVisible();
  await expect(page.getByText('Full breaths: 0')).toBeVisible();
});

test('breathing: pause or exit is reachable', async ({ page }) => {
  await page.goto('/breathing');
  await expect(page.getByRole('link', { name: 'Pause or exit' })).toBeVisible();
});

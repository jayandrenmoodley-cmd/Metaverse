// T1 and T4 (group): joining, leaving and staying safe in a group session.
// Group members are anonymous, and check-ins stay private. No live sync yet (mock).
// Written first, expected to FAIL until the group screen exists.
import { test, expect } from '@playwright/test';

test('T1 group: a group session can be joined from session setup', async ({ page }) => {
  await page.goto('/session');
  await expect(page.getByRole('link', { name: 'Join a group session' })).toBeVisible();
});

test('T4 group: leaving a group session takes one input', async ({ page }) => {
  await page.goto('/group');
  await expect(page.getByRole('heading', { name: 'Group session' })).toBeVisible();
  await page.getByRole('button', { name: 'Leave group session' }).click();
  await expect(page.getByRole('heading', { name: 'Set up your session' })).toBeVisible();
});

test('T2 group: pause or exit is reachable in a group session', async ({ page }) => {
  await page.goto('/group');
  await expect(page.getByRole('link', { name: 'Pause or exit' })).toBeVisible();
});

test('T4 group: members are anonymous and check-in scores are never shown', async ({ page }) => {
  await page.goto('/group');
  await expect(page.getByText('Member A')).toBeVisible();
  await expect(page.getByText(/PHQ|GAD|mood score|score/i)).toHaveCount(0);
});

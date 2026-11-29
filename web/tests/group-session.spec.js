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

// Voice in group sessions (decided): members stay anonymous by default and can opt in to their profile name.
// Voice is not recorded. Mute, report and leave are always reachable in one input.
test('T4 group voice: mute, report and leave are each one input', async ({ page }) => {
  await page.goto('/group');
  await expect(page.getByRole('button', { name: 'Mute microphone' })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Report a member' })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Leave group session' })).toBeVisible();
});

test('T4 group voice: the app says voice is not recorded', async ({ page }) => {
  await page.goto('/group');
  await expect(page.getByText(/voice is live and is not recorded/i)).toBeVisible();
});

test('T4 group voice: profile name is off by default', async ({ page }) => {
  await page.goto('/group');
  const optIn = page.getByRole('checkbox', { name: 'Show my profile name to the group' });
  await expect(optIn).toBeVisible();
  await expect(optIn).not.toBeChecked();
});

test('T2 group voice: a crisis line is reachable while voice is on', async ({ page }) => {
  await page.goto('/group');
  await expect(page.getByRole('link', { name: 'Talk to a person now (human support)' })).toBeVisible();
});

// Host role (decided): the host can end the session, mute or remove a member, and close the group.
// Host controls are shown on the group screen. Members cannot see check-in scores (see above).
test('T1 host: the host can end the session for everyone', async ({ page }) => {
  await page.goto('/group');
  await page.getByRole('button', { name: 'End session for everyone' }).click();
  await expect(page.getByRole('status')).toContainText('The session has ended for everyone');
});

test('T1 host: the host can mute a member', async ({ page }) => {
  await page.goto('/group');
  await page.getByRole('button', { name: 'Mute Member B' }).click();
  await expect(page.getByText('Member B (muted by host)')).toBeVisible();
});

test('T1 host: the host can remove a member', async ({ page }) => {
  await page.goto('/group');
  await page.getByRole('button', { name: 'Remove Member B' }).click();
  await expect(page.getByText('Member B')).toHaveCount(0);
});

test('T1 host: the host can close the group', async ({ page }) => {
  await page.goto('/group');
  await page.getByRole('button', { name: 'Close group' }).click();
  await expect(page.getByRole('heading', { name: 'Set up your session' })).toBeVisible();
});

// Host controls are shown only to the host. In this mock, /group?role=member is a member's view.
test('T1 host: a member does not see host controls', async ({ page }) => {
  await page.goto('/group?role=member');
  await expect(page.getByRole('button', { name: 'End session for everyone' })).toHaveCount(0);
  await expect(page.getByRole('button', { name: 'Close group' })).toHaveCount(0);
  await expect(page.getByRole('button', { name: 'Mute Member B' })).toHaveCount(0);
});

// Joining by invite code (decided): a person joins with a code shared by a member. Codes expire.
// Mock: the code "DEMO01" is valid. Any other code is refused with a plain message.
test('T1 join: a valid invite code opens the group', async ({ page }) => {
  await page.goto('/group/join');
  await page.getByLabel('Invite code').fill('DEMO01');
  await page.getByRole('button', { name: 'Join group' }).click();
  await expect(page.getByRole('heading', { name: 'Group session' })).toBeVisible();
});

test('T1 join: an invalid or expired code is refused', async ({ page }) => {
  await page.goto('/group/join');
  await page.getByLabel('Invite code').fill('WRONG1');
  await page.getByRole('button', { name: 'Join group' }).click();
  await expect(page.getByRole('status')).toContainText('That code is not valid or has expired');
});

// Group size cap (decided in the design note: 6 members). A full group refuses a new join with a plain message.
// Mock: the current size comes from ?members=N on the join screen.
test('T1 cap: a full group (6 members) refuses a new join', async ({ page }) => {
  await page.goto('/group/join?members=6');
  await page.getByLabel('Invite code').fill('DEMO01');
  await page.getByRole('button', { name: 'Join group' }).click();
  await expect(page.getByRole('status')).toContainText('This group is full. The limit is 6 members');
});

test('T1 cap: a group with room (5 members) still accepts a valid code', async ({ page }) => {
  await page.goto('/group/join?members=5');
  await page.getByLabel('Invite code').fill('DEMO01');
  await page.getByRole('button', { name: 'Join group' }).click();
  await expect(page.getByRole('heading', { name: 'Group session' })).toBeVisible();
});

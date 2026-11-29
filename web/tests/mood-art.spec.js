// 2D-004 (emotion faces) and 2D-003 (breathing art): files served from the 2D asset folder.
// Written first, expected to FAIL until the SVG files exist.
import { test, expect } from '@playwright/test';

const MOODS = ['calm', 'low', 'anxious', 'okay', 'good'];
const RINGS = ['breath-ring-1', 'breath-ring-2', 'breath-ring-3', 'breath-ring-4'];

test('T9: five emotion faces are in the 2D asset manifest', async ({ request }) => {
  const res = await request.get('/api/assets/manifest');
  const manifest = await res.json();
  for (const m of MOODS) {
    expect(manifest['2d'] || []).toContain(`mood-${m}.svg`);
  }
});

test('T9: each emotion face is served as an SVG image', async ({ request }) => {
  for (const m of MOODS) {
    const res = await request.get(`/api/assets/file/2d/mood-${m}.svg`);
    expect(res.status()).toBe(200);
    expect(await res.text()).toContain('<svg');
  }
});

test('T9: breathing art has four growth states served as SVG', async ({ request }) => {
  for (const r of RINGS) {
    const res = await request.get(`/api/assets/file/2d/${r}.svg`);
    expect(res.status()).toBe(200);
    expect(await res.text()).toContain('<svg');
  }
});

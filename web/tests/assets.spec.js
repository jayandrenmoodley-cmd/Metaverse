// T7: the app lists and serves 3D, 2D and audio assets from the project folder. Written first, expected to FAIL.
import { test, expect } from '@playwright/test';

test('T7: manifest lists the three asset categories', async ({ request }) => {
  const res = await request.get('/api/assets/manifest');
  expect(res.status()).toBe(200);
  const body = await res.json();
  for (const cat of ['3d', '2d', 'audio']) {
    expect(Array.isArray(body[cat])).toBe(true);
  }
});

test('T7b: files outside the asset folders are refused', async ({ request }) => {
  const res = await request.get('/api/assets/file/3d/..%2F..%2Fpackage.json');
  expect(res.status()).toBe(404);
});

test('T7c: an unknown category is refused', async ({ request }) => {
  const res = await request.get('/api/assets/file/video/x.mp4');
  expect(res.status()).toBe(404);
});

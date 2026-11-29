// T6: the app reads local data from the project folder through the dev server. Written first, expected to FAIL.
import { test, expect } from '@playwright/test';

for (const name of ['consent_records', 'sessions', 'scripted_dialogue']) {
  test(`T6: ${name} is served as a JSON list`, async ({ request }) => {
    const res = await request.get(`/api/local/${name}`);
    expect(res.status()).toBe(200);
    const body = await res.json();
    expect(Array.isArray(body)).toBe(true);
  });
}

test('T6b: an unknown collection is refused', async ({ request }) => {
  const res = await request.get('/api/local/not_a_collection');
  expect(res.status()).toBe(404);
});

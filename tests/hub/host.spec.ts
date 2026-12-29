import { expect, test } from '@playwright/test';
import examples from '../../contracts/preview.json' with { type: 'json' };

test('the Rust hub serves the browser build and only handles preview reads', async ({ page, request }) => {
  const health = await request.get('/api/v1/health');
  expect(health.ok()).toBe(true);
  expect(await health.json()).toEqual(examples.hub);
  expect((await request.post('/api/v1/health')).status()).toBe(405);
  await page.goto('/');
  await expect(page.getByRole('status')).toHaveText('Local hub');
  expect(await page.evaluate(() => '__TAURI_INTERNALS__' in window)).toBe(false);
  const requests: string[] = [];
  page.on('request', request => { requests.push(request.url()); });
  await page.getByRole('button', { name: 'Say hello' }).click();
  await expect(page.getByRole('log')).toContainText('No AI model is connected');
  expect(requests).toEqual([]);
});

test('the page rejects an unexpected host identity', async ({ page }) => {
  await page.route('**/api/v1/health', route => route.fulfill({ json: examples.desktop }));
  await page.goto('/');
  await expect(page.getByRole('status')).toHaveText('Host unavailable');
});

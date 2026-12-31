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
  await expect(page.getByRole('combobox', { name: 'Test profile' })).toHaveCount(0);
  await expect(page.getByRole('button', { name: '+ Reminder' })).toHaveCount(0);
  expect(await page.evaluate(() => localStorage.length)).toBe(0);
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

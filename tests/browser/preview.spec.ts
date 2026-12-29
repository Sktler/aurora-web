import { expect, test } from '@playwright/test';

test('the browser has no native bridge and sends no conversation requests', async ({ page }) => {
  const requests: string[] = [];
  await page.goto('/');
  await expect(page.getByRole('status')).toHaveText('Browser');
  expect(await page.evaluate(() => '__TAURI_INTERNALS__' in window)).toBe(false);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  page.on('request', request => { requests.push(request.url()); });
  await page.getByRole('button', { name: 'Say hello' }).click();
  await expect(page.getByRole('log')).toContainText('No AI model is connected');
  expect(requests).toEqual([]);
  await page.reload();
  await expect(page.getByRole('log')).toHaveCount(0);
});

test('stopping a reply leaves no delayed response in a fresh chat', async ({ page }) => {
  await page.goto('/');
  const input = page.getByRole('textbox');
  await input.fill('   ');
  await expect(page.getByRole('button', { name: 'Send message' })).toBeDisabled();
  await input.fill('Synthetic question');
  await input.press('Enter');
  await page.getByRole('button', { name: 'Stop reply' }).click();
  await expect(page.getByRole('log')).toContainText('Reply stopped.');
  await page.getByRole('button', { name: 'Clear chat' }).click();
  await page.getByRole('button', { name: 'Is this chat saved?' }).click();
  await expect(page.getByRole('log')).toContainText('stays in memory');
  await expect(page.getByRole('log')).not.toContainText('Synthetic question');
  await expect(page.locator('article')).toHaveCount(2);
});

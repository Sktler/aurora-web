import { expect, test } from '@playwright/test';

test('switching profiles and simulated models never redirects a pending reply', async ({ page }) => {
  await page.goto('/');
  const profile = page.getByRole('combobox', { name: 'Test profile' });
  const model = page.getByRole('combobox', { name: 'Simulated model on this device' });
  const input = page.getByRole('textbox');
  const thread = page.getByRole('log');
  await expect(page.getByRole('heading')).toHaveText('How can I help you today?');
  await input.fill('River question');
  await input.press('Enter');
  await expect(page.getByRole('button', { name: 'Stop reply' })).toBeVisible();
  await input.fill('Unsent River draft');
  await profile.selectOption('jules');
  await expect(input).toHaveValue('');
  await expect(thread).toHaveCount(0);
  await model.selectOption('brief');
  await page.getByRole('button', { name: 'Say hello' }).click();
  await expect(thread).toContainText('Brief simulator');
  await expect(thread).not.toContainText('River');
  await expect(page.locator('article')).toHaveCount(2);
  await profile.selectOption('river');
  await expect(thread).toContainText('River question');
  await expect(thread).toContainText('Reply stopped.');
  await expect(thread).not.toContainText('simulator');
  await expect(model).toHaveValue('standard');
  await profile.selectOption('jules');
  await expect(model).toHaveValue('brief');
  await input.fill('Second question');
  await input.press('Enter');
  await model.selectOption('standard');
  await expect(thread).toContainText('Reply stopped.');
  await expect(thread).toContainText('Brief simulator');
  await expect(page.getByRole('button', { name: 'Stop reply' })).toHaveCount(0);
  expect(await page.evaluate(() => JSON.stringify(localStorage))).not.toContain('question');
});

test('a missed reminder returns to its own profile, announces once and stays dismissed', async ({ page }) => {
  await page.clock.install();
  await page.goto('/');
  const profile = page.getByRole('combobox', { name: 'Test profile' });
  const add = page.getByRole('button', { name: '+ Reminder' });
  const dismiss = page.getByRole('button', { name: 'Dismiss' });
  await add.click();
  await page.getByRole('button', { name: '10 seconds' }).click();
  await expect(page.getByRole('dialog')).toContainText('local time');
  await page.getByRole('button', { name: 'Save reminder' }).click();
  await expect(page.getByRole('button', { name: 'Cancel reminder' })).toBeVisible();
  await profile.selectOption('jules');
  await expect(add).toBeEnabled();
  await page.clock.fastForward(12_000);
  await expect(page.getByRole('alert')).toHaveCount(0);
  await page.reload();
  await expect(page.getByRole('alert')).toContainText('Time for a stretch break');
  await expect(dismiss).toBeVisible();
  await page.reload();
  await expect(dismiss).toBeVisible();
  await expect(page.getByRole('alert')).toHaveCount(0);
  await dismiss.click();
  await expect(add).toBeEnabled();
  await page.reload();
  await expect(add).toBeEnabled();
  await expect(page.getByRole('alert')).toHaveCount(0);
});

test('previewing or cancelling a schedule leaves no alert', async ({ page }) => {
  await page.clock.install();
  await page.goto('/');
  const add = page.getByRole('button', { name: '+ Reminder' });
  await add.click();
  await page.keyboard.press('Escape');
  await expect(page.getByRole('dialog')).toHaveCount(0);
  await add.click();
  await page.getByRole('button', { name: '10 seconds' }).click();
  await page.clock.fastForward(12_000);
  await page.getByRole('button', { name: 'Save reminder' }).click();
  await expect(page.getByRole('alert')).toContainText('time has passed');
  await page.getByRole('button', { name: '1 min' }).click();
  await page.getByRole('button', { name: 'Save reminder' }).click();
  await page.getByRole('button', { name: 'Cancel reminder' }).click();
  await expect(add).toBeEnabled();
  await page.clock.fastForward(65_000);
  await expect(page.getByRole('alert')).toHaveCount(0);
});

test('Escape in a reminder dialog closes only that dialog', async ({ page }) => {
  await page.clock.install();
  await page.goto('/');
  await page.getByRole('button', { name: 'Say hello' }).click();
  await page.getByRole('button', { name: '+ Reminder' }).click();
  await page.keyboard.press('Escape');
  await expect(page.getByRole('dialog')).toHaveCount(0);
  await page.clock.fastForward(2000);
  await expect(page.getByRole('log')).toContainText('No AI model is connected');
  await expect(page.getByRole('log')).not.toContainText('Reply stopped.');
});

test('unavailable storage leaves the simulated chat usable', async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(window, 'localStorage', {
      get() { throw new DOMException('Disabled for this test', 'SecurityError'); },
    });
  });
  await page.goto('/');
  await expect(page.getByRole('alert')).toContainText('verify the reminder');
  await page.getByRole('button', { name: 'Say hello' }).click();
  await expect(page.getByRole('log')).toContainText('No AI model is connected');
});

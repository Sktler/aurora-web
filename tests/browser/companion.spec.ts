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

test('every menu item opens its own page and moves focus to it', async ({ page }, info) => {
  await page.goto('/');
  const phone = info.project.name === 'narrow';
  for (const name of ['Create', 'Tools', 'Projects', 'Settings', 'Premium', 'Files', 'Memory', 'Plugins', 'Help']) {
    if (phone) await page.getByRole('button', { name: 'Menu', exact: true }).click();
    await page.getByRole('button', { name, exact: true }).first().click();
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(name);
    await expect(page.getByRole('heading', { level: 1 })).toBeFocused();
    await expect(page.getByRole('dialog')).toHaveCount(0);
  }
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
});

test('the phone menu is keyboard usable and its controls are large enough', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 640 });
  await page.goto('/');
  await page.getByRole('button', { name: 'Say hello' }).click();
  const open = page.getByRole('button', { name: 'Menu', exact: true });
  await open.focus();
  await page.keyboard.press('Enter');
  await expect(page.getByRole('dialog', { name: 'Menu' })).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.getByRole('dialog')).toHaveCount(0);
  await expect(open).toBeFocused();
  await expect(page.getByRole('log')).not.toContainText('Reply stopped.');
  for (const control of await page.locator('button:visible, select:visible').all()) {
    expect((await control.boundingBox())!.height).toBeGreaterThanOrEqual(44);
  }
  await expect(page.getByRole('textbox')).toBeInViewport();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  await page.getByRole('button', { name: 'New chat' }).click();
  await expect(page.getByRole('log')).toHaveCount(0);
});

async function fakeVoice(page: import('@playwright/test').Page, local: boolean) {
  await page.addInitScript(localService => {
    const spoken: string[] = [];
    Object.assign(window, {
      spoken,
      SpeechSynthesisUtterance: class { constructor(public text: string) {} },
    });
    Object.defineProperty(window, 'speechSynthesis', { value: {
      getVoices: () => [{ localService, lang: 'en-US' }],
      speak: (utterance: { text: string }) => { spoken.push(utterance.text); },
      cancel: () => { spoken.push('(cancel)'); },
    } });
  }, local);
}

const spoken = (page: import('@playwright/test').Page) =>
  page.evaluate(() => (window as unknown as { spoken: string[] }).spoken.filter(text => text !== '(cancel)'));

test('replies are read aloud only when turned on, and only for that profile', async ({ page }) => {
  await fakeVoice(page, true);
  await page.goto('/');
  const toggle = page.getByRole('button', { name: /Read aloud/ });
  await page.getByRole('button', { name: 'Say hello' }).click();
  await expect(page.getByRole('log')).toContainText('No AI model is connected');
  expect(await spoken(page)).toEqual([]);
  await toggle.click();
  await expect(toggle).toHaveAttribute('aria-pressed', 'true');
  await page.getByRole('textbox').fill('Say hello');
  await page.getByRole('textbox').press('Enter');
  await expect.poll(async () => (await spoken(page)).length).toBe(2);
  expect((await spoken(page))[1]).toContain('No AI model is connected');
  await page.getByRole('combobox', { name: 'Test profile' }).selectOption('jules');
  expect(await page.evaluate(() => (window as unknown as { spoken: string[] }).spoken.at(-1))).toBe('(cancel)');
  await expect(toggle).toHaveAttribute('aria-pressed', 'false');
});

test('online-only voices are not used', async ({ page }) => {
  await fakeVoice(page, false);
  await page.goto('/');
  const toggle = page.getByRole('button', { name: /Read aloud/ });
  await toggle.click();
  await expect(toggle).toHaveAttribute('aria-pressed', 'false');
  await expect(page.getByText('No on-device voice')).toBeVisible();
  expect(await spoken(page)).toEqual([]);
});

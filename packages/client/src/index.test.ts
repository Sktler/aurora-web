import { describe, it, expect, vi, afterEach } from 'vitest';
import examples from '../../../contracts/preview.json';
import { parsePreviewInfo, parseReminder, simulatedClient } from './index';

describe('preview contract', () => {
  it('accepts the Rust examples only for their intended host', () => {
    expect(parsePreviewInfo(examples.desktop, 'desktop')).toBe('desktop');
    expect(parsePreviewInfo(examples.hub, 'hub')).toBe('hub');
    for (const invalid of [null, {}, examples.desktop,
      { ...examples.hub, simulated: false }, { ...examples.hub, protocolVersion: 2 }]) {
      expect(() => parsePreviewInfo(invalid, 'hub')).toThrow();
    }
  });
});

describe('test reminder response', () => {
  it('accepts empty slots and rejects invalid times and contradictory states', () => {
    const reminder = { at: 1000, raised: true, announce: true };
    expect(parseReminder(null)).toBeNull();
    expect(parseReminder(reminder)).toEqual(reminder);
    for (const invalid of [undefined, {}, { ...reminder, at: 0 }, { ...reminder, at: Infinity },
      { ...reminder, at: 1.5 }, { ...reminder, raised: false }, { ...reminder, announce: 'yes' }]) {
      expect(() => parseReminder(invalid)).toThrow();
    }
  });
});

describe('simulated conversation', () => {
  afterEach(() => { vi.useRealTimers(); });

  it('clears pending work when cancelled', async () => {
    vi.useFakeTimers();
    const controller = new AbortController();
    const pending = simulatedClient.reply('Hello', controller.signal);
    controller.abort();
    await expect(pending).rejects.toMatchObject({ name: 'AbortError' });
    expect(vi.getTimerCount()).toBe(0);
  });

  it('handles cancellation before dispatch', async () => {
    await expect(simulatedClient.reply('Hello', AbortSignal.abort())).rejects.toMatchObject({ name: 'AbortError' });
  });

  it('does not echo submitted content', async () => {
    vi.useFakeTimers();
    const pending = simulatedClient.reply('synthetic private text', new AbortController().signal);
    await vi.runAllTimersAsync();
    await expect(pending).resolves.not.toContain('synthetic private text');
  });
});

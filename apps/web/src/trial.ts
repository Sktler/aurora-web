import { parseReminder, type ReminderStore } from '@aurora/client';

// Vite-only test stand-in. Never store chat text or use the hub as a personal store.
export const browserTrial: ReminderStore = (profile, action) => {
  const key = 'aurora.stretch-trial.v1.' + profile;
  return navigator.locks.request(key, () => {
    const raw = localStorage.getItem(key);
    const stored = raw === null ? null : parseReminder(JSON.parse(raw));
    const record = stored && { ...stored, announce: false };
    const now = Date.now();
    switch (action.kind) {
      case 'read':
        return record;
      case 'schedule': {
        if (record || !Number.isSafeInteger(action.at) || action.at <= now || action.at > now + 300_000) {
          throw new Error('Refresh the schedule.');
        }
        const next = { at: action.at, raised: false, announce: false };
        localStorage.setItem(key, JSON.stringify(next));
        return next;
      }
      case 'claim':
        if (!record || record.at !== action.at || record.raised || action.at > now) return record;
        localStorage.setItem(key, JSON.stringify({ ...record, raised: true }));
        return { ...record, raised: true, announce: true };
      case 'clear':
        if (record?.at !== action.at) throw new Error('Reminder changed.');
        localStorage.removeItem(key);
        return null;
    }
  });
};

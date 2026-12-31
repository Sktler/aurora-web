export const profiles = ['river', 'jules'] as const;
export type TestProfile = typeof profiles[number];
export type TestModel = 'standard' | 'brief';

export type Reminder = { at: number; raised: boolean; announce: boolean };
export type Action = { kind: 'read' } | { kind: 'schedule' | 'claim' | 'clear'; at: number };
export type ReminderStore = (profile: TestProfile, action: Action) => Promise<Reminder | null>;

export function parseReminder(value: unknown): Reminder | null {
  if (value === null) return null;
  if (typeof value !== 'object' || !('at' in value) || typeof value.at !== 'number' ||
      !Number.isSafeInteger(value.at) || value.at <= 0 || value.at > 8_640_000_000_000_000 ||
      !('raised' in value) || typeof value.raised !== 'boolean' ||
      !('announce' in value) || typeof value.announce !== 'boolean' ||
      (value.announce && !value.raised)) {
    throw new Error('Invalid test reminder response.');
  }
  return { at: value.at, raised: value.raised, announce: value.announce };
}

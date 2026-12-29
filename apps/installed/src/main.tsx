import { createRoot } from 'react-dom/client';
import { invoke } from '@tauri-apps/api/core';
import { parsePreviewInfo, parseReminder, simulatedClient, type ReminderStore } from '@aurora/client';
import { Preview } from '@aurora/ui';

const host = invoke<unknown>('preview_info').then(value => parsePreviewInfo(value, 'desktop'));

const reminders: ReminderStore = async (profile, action) =>
  parseReminder(await invoke<unknown>('trial_reminder', { profile, action }));

createRoot(document.getElementById('root')!).render(
  <Preview host={host} client={simulatedClient} reminders={reminders} />,
);

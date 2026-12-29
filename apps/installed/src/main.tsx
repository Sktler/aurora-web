import { createRoot } from 'react-dom/client';
import { invoke } from '@tauri-apps/api/core';
import { parsePreviewInfo, simulatedClient } from '@aurora/client';
import { Preview } from '@aurora/ui';

const host = invoke<unknown>('preview_info').then(value => parsePreviewInfo(value, 'desktop'));

createRoot(document.getElementById('root')!).render(
  <Preview host={host} client={simulatedClient} />,
);

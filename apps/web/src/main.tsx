import { createRoot } from 'react-dom/client';
import { parsePreviewInfo, simulatedClient, type PreviewHost } from '@aurora/client';
import { Preview } from '@aurora/ui';
import { browserTrial } from './trial';

async function host(): Promise<PreviewHost> {
  if (import.meta.env.DEV) return 'browser';
  const response = await fetch('/api/v1/health', {
    redirect: 'error', credentials: 'omit', signal: AbortSignal.timeout(3000),
  });
  if (!response.ok) throw new Error('Unable to confirm the development host.');
  return parsePreviewInfo(await response.json(), 'hub');
}

createRoot(document.getElementById('root')!).render(
  <Preview host={host()} client={simulatedClient} reminders={import.meta.env.DEV ? browserTrial : undefined} />,
);

import type { TestModel } from './trial';
export * from './trial';

export type PreviewHost = 'browser' | 'desktop' | 'hub';

export function parsePreviewInfo(value: unknown, expected: 'hub' | 'desktop'): PreviewHost {
  if (typeof value !== 'object' || value === null ||
      !('protocolVersion' in value) || value.protocolVersion !== 1 ||
      !('simulated' in value) || value.simulated !== true ||
      !('host' in value) || value.host !== expected) {
    throw new Error('Unexpected preview host or protocol.');
  }
  return expected;
}

export interface ConversationClient {
  reply(message: string, signal: AbortSignal, model?: TestModel): Promise<string>;
}

// The fixture deliberately has no network, credentials, persistence or tool access.
export const simulatedClient: ConversationClient = {
  reply(message, signal, model = 'standard') {
    return new Promise((resolve, reject) => {
      signal.throwIfAborted();
      const timeout = setTimeout(() => {
        signal.removeEventListener('abort', cancel);
        const text = message.toLowerCase();
        if (model === 'brief') {
          resolve(text.includes('saved') || text.includes('private')
            ? 'Chat stays in memory until reload.'
            : 'Hello! Brief simulator here. No AI model is connected.');
        } else if (text.includes('saved') || text.includes('private')) {
          resolve('This conversation stays in memory. Clear it here or reload the page to start fresh.');
        } else if (text.includes('test') || text.includes('try')) {
          resolve('Try sending a message, then stop the reply. You can also clear this conversation or reload to reset it.');
        } else {
          resolve('Hello! You’re talking to Aurora’s local simulator. No AI model is connected in this preview.');
        }
      }, 1100);
      function cancel() {
        clearTimeout(timeout);
        reject(signal.reason);
      }
      signal.addEventListener('abort', cancel, { once: true });
    });
  },
};

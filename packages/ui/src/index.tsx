 
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type FormEvent,
} from 'react';

import {
  profiles,
  type ConversationClient,
  type PreviewHost,
  type TestModel,
  type TestProfile,
  type ReminderStore,
} from '@aurora/client';

import { StretchReminder } from './StretchReminder';
import mark from './mark.svg';
import './style.css';
import './trial.css';

type Props = {
  client: ConversationClient;
  host: Promise<PreviewHost>;
  reminders?: ReminderStore;
};

type Message = {
  speaker: 'Aurora' | 'You' | 'Preview';
  text: string;
};

type Session = {
  messages: Message[];
  model: TestModel;
  aloud: boolean;
  micAllowed: boolean;
};

// The part of the browser's speech recognition that is used here.
type Recognizer = {
  lang: string;
  onresult: (event: { results: { transcript: string }[][] }) => void;
  onerror: (event: { error: string }) => void;
  onend: () => void;
  start: () => void;
  abort: () => void;
};

function recognition() {
  const scope = window as unknown as {
    SpeechRecognition?: new () => Recognizer;
    webkitSpeechRecognition?: new () => Recognizer;
  };
  return scope.SpeechRecognition ?? scope.webkitSpeechRecognition;
}

type Page =
  | 'Home'
  | 'Chat'
  | 'Create'
  | 'Tools'
  | 'Projects'
  | 'Settings'
  | 'Premium'
  | 'Files'
  | 'Memory'
  | 'Plugins'
  | 'Help';

const navItems: Page[] = [
  'Home',
  'Chat',
  'Create',
  'Tools',
  'Projects',
  'Settings',
  'Premium',
];

const repository = 'https://github.com/Sktler/aurora-web';

const systems = {
  Windows: {
    needs: 'For the Windows app you also need Rust and the Microsoft C++ build tools.',
    tested: 'The desktop app builds in our automated checks.',
  },
  macOS: {
    needs: 'For the Mac app you also need Rust and the Apple developer tools.',
    tested: 'Aurora has not been tested on a Mac yet.',
  },
  Linux: {
    needs: 'For the Linux app you also need Rust, WebKitGTK and the Tauri system libraries.',
    tested: 'The web version is tested on Linux. The desktop app is not yet.',
  },
};

const platforms = ['Windows', 'macOS', 'Linux', 'Phone'] as const;

const workspaceItems: Page[] = ['Projects', 'Files', 'Memory'];
const moreItems: Page[] = ['Plugins', 'Help'];

const upcoming: Record<Exclude<Page, 'Home' | 'Chat' | 'Help'>, string> = {
  Create: 'Making images, documents and other things is not built yet.',
  Tools: 'Tools that Aurora can use for you are not built yet.',
  Projects: 'Keeping related chats and work together is not built yet.',
  Settings: 'Settings are not built yet.',
  Premium: 'There is no paid plan, and nothing to buy.',
  Files: 'Adding and browsing files is not built yet.',
  Memory: 'Aurora does not remember anything between visits yet.',
  Plugins: 'Plugins are not built yet.',
};

const names = {
  river: 'River',
  jules: 'Jules',
};

const examples = [
  'Say hello',
  'What can I test?',
  'Is this chat saved?',
];

const hosts = {
  browser: 'Browser',
  desktop: 'Desktop',
  hub: 'Local hub',
};

// Only voices that run on this device, so reply text is not sent to a speech service.
function localVoice() {
  const voices = window.speechSynthesis
    ?.getVoices()
    .filter(voice => voice.localService) ?? [];
  const language = navigator.language.slice(0, 2);
  return voices.find(voice => voice.lang.startsWith(language)) ?? voices[0];
}

function speak(text: string, done?: () => void) {
  const voice = localVoice();
  if (!voice) return false;
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.voice = voice;
  utterance.lang = voice.lang;
  if (done) utterance.onend = done;
  window.speechSynthesis.speak(utterance);
  return true;
}

function hush() {
  window.speechSynthesis?.cancel();
}

export function Preview({
  client,
  host,
  reminders,
}: Props) {
  const [page, setPage] = useState<Page>('Home');
  const [connection, setConnection] = useState('Connecting');

  const [profile, setProfile] =
    useState<TestProfile>('river');

  const [sessions, setSessions] = useState<
    Record<TestProfile, Session>
  >({
    river: {
      messages: [],
      model: 'standard',
      aloud: false,
      micAllowed: false,
    },
    jules: {
      messages: [],
      model: 'standard',
      aloud: false,
      micAllowed: false,
    },
  });

  const { messages, model, aloud, micAllowed } = sessions[profile];
  const canSpeak = 'speechSynthesis' in window;
  // Read at reply time, so turning it off during a reply is respected.
  const readAloud = useRef(false);
  const [listening, setListening] = useState(false);
  const [voiceChat, setVoiceChat] = useState(false);
  const recognizer = useRef<Recognizer | null>(null);
  const talking = useRef(false);

  const [pending, setPending] = useState(false);
  const [draft, setDraft] = useState('');
  const [notice, setNotice] = useState('');

  const current = useRef<AbortController | null>(null);
  const input = useRef<HTMLInputElement>(null);
  const log = useRef<HTMLDivElement>(null);
  const menu = useRef<HTMLDialogElement>(null);
  const downloads = useRef<HTMLDialogElement>(null);
  const [system, setSystem] = useState<(typeof platforms)[number]>('Windows');
  const [choosing, setChoosing] = useState(false);
  const heading = useRef<HTMLHeadingElement>(null);
  const moveFocus = useRef(false);

  const chatting = page === 'Chat' && messages.length > 0;

  function update(
    change: (session: Session) => Session
  ) {
    setSessions(previous => ({
      ...previous,
      [profile]: change(previous[profile]),
    }));
  }

  function append(message: Message) {
    update(session => ({
      ...session,
      messages: [...session.messages, message],
    }));
  }

  useEffect(() => {
    readAloud.current = aloud;
  }, [aloud]);

  const stopListening = useCallback(() => {
    const active = recognizer.current;
    recognizer.current = null;
    setListening(false);
    active?.abort();
  }, []);

  const endVoice = useCallback(() => {
    talking.current = false;
    setVoiceChat(false);
    stopListening();
    hush();
  }, [stopListening]);

  useEffect(() => {
    // Some browsers load the voice list only after the first request.
    window.speechSynthesis?.getVoices();
    // Never keep the microphone open in a hidden page.
    const hidden = () => {
      if (document.hidden) endVoice();
    };
    document.addEventListener('visibilitychange', hidden);
    return () => {
      document.removeEventListener('visibilitychange', hidden);
      endVoice();
    };
  }, [endVoice]);

  function listen() {
    const Recognition = recognition();
    if (!Recognition) return;
    const active = new Recognition();
    active.lang = navigator.language;
    // Events from a recognizer that was stopped or replaced are ignored, so
    // speech never reaches a different profile.
    active.onresult = event => {
      if (recognizer.current !== active) return;
      recognizer.current = null;
      setListening(false);
      void send(event.results[0]?.[0]?.transcript ?? '');
    };
    active.onerror = event => {
      if (recognizer.current !== active) return;
      endVoice();
      setNotice(
        event.error === 'not-allowed'
          ? 'The microphone is blocked. Allow it in your browser settings.'
          : 'Aurora could not hear you. Press the button to try again.'
      );
    };
    active.onend = () => {
      if (recognizer.current !== active) return;
      endVoice();
      setNotice('Listening stopped. Press the button to try again.');
    };
    recognizer.current = active;
    setListening(true);
    setNotice('');
    try {
      active.start();
    } catch {
      endVoice();
      setNotice('The microphone could not start.');
    }
  }

  // Returns true when the microphone can be used now.
  function microphoneReady() {
    if (!window.isSecureContext || !recognition()) {
      input.current?.focus();
      setNotice(
        'This browser or connection cannot use the microphone here. Tap the microphone on your keyboard instead.'
      );
      return false;
    }
    if (!micAllowed) {
      update(session => ({ ...session, micAllowed: true }));
      setNotice(
        'Speaking uses your browser’s speech service, which may send audio online. Press the button again to allow it.'
      );
      return false;
    }
    return true;
  }

  function toggleSpeak() {
    if (listening) {
      endVoice();
      return;
    }
    hush();
    if (microphoneReady()) listen();
  }

  function toggleVoiceChat() {
    setNotice('');
    if (voiceChat) {
      endVoice();
      return;
    }
    stopListening();
    if (!microphoneReady()) return;
    talking.current = true;
    // Listen only after Aurora stops talking, so it does not hear itself.
    if (!speak('Voice chat is on.', () => { if (talking.current) listen(); })) {
      talking.current = false;
      setNotice('No on-device voice is ready in this browser. Try again in a moment.');
      return;
    }
    setVoiceChat(true);
  }

  function toggleAloud() {
    setNotice('');
    if (aloud) {
      endVoice();
    } else if (!speak('Reading replies aloud.')) {
      setNotice('No on-device voice is ready in this browser. Try again in a moment.');
      return;
    }
    readAloud.current = !aloud;
    update(session => ({ ...session, aloud: !aloud }));
  }

  useEffect(() => {
    let active = true;

    host.then(
      value => {
        if (active) {
          setConnection(hosts[value]);
        }
      },
      () => {
        if (active) {
          setConnection('Host unavailable');
        }
      }
    );

    return () => {
      active = false;
      current.current?.abort();
    };
  }, [host]);

  useEffect(() => {
    if (log.current) {
      log.current.scrollTop =
        log.current.scrollHeight;
    }
  }, [messages, pending, page]);

  useEffect(() => {
    if (moveFocus.current) {
      moveFocus.current = false;
      heading.current?.focus();
    }
  }, [page]);

  useEffect(() => {
    const wide = window.matchMedia('(min-width: 851px)');
    const close = () => {
      if (wide.matches) menu.current?.close();
    };
    wide.addEventListener('change', close);
    return () => wide.removeEventListener('change', close);
  }, []);

  function go(next: Page) {
    menu.current?.close();
    setNotice('');
    if (next === page) {
      heading.current?.focus();
    } else {
      moveFocus.current = true;
      setPage(next);
    }
  }

  function download(name: (typeof platforms)[number]) {
    setChoosing(false);
    menu.current?.close();
    setSystem(name);
    downloads.current?.showModal();
  }

  useEffect(() => {
    if (!choosing) return;
    const outside = (event: PointerEvent) => {
      if (!(event.target instanceof Element && event.target.closest('.aura-downloads'))) {
        setChoosing(false);
      }
    };
    document.addEventListener('pointerdown', outside);
    return () => document.removeEventListener('pointerdown', outside);
  }, [choosing]);

  function downloadMenu() {
    return (
      <div
        className="aura-downloads"
        onKeyDown={event => {
          if (event.key === 'Escape' && choosing) {
            event.preventDefault();
            event.stopPropagation();
            setChoosing(false);
            event.currentTarget.querySelector('button')?.focus();
          }
        }}
      >
        <button
          type="button"
          className="aura-download"
          aria-expanded={choosing}
          onClick={() => setChoosing(open => !open)}
        >
          Download App <span aria-hidden="true">▾</span>
        </button>

        {choosing && (
          <ul aria-label="Download for">
            {platforms.map(name => (
              <li key={name}>
                <button type="button" onClick={() => download(name)}>
                  {name}
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    );
  }

  function navButton(item: Page, className: string, label: string = item) {
    return (
      <button
        key={label}
        type="button"
        className={className}
        aria-current={label === item && page === item ? 'page' : undefined}
        onClick={() => go(item)}
      >
        {label}
      </button>
    );
  }

  function stop(clear = false) {
    endVoice();
    current.current?.abort();
    current.current = null;
    setPending(false);

    if (clear) {
      setDraft('');
      update(session => ({
        ...session,
        messages: [],
      }));
    } else {
      append({
        speaker: 'Preview',
        text: 'Reply stopped.',
      });
    }

    input.current?.focus();
  }

  function switchProfile(next: TestProfile) {
    if (next === profile) return;

    endVoice();

    if (current.current) {
      stop();
    }

    setDraft('');
    setProfile(next);
  }

  function switchModel(next: TestModel) {
    if (next === model) return;

    endVoice();

    if (current.current) {
      stop();
    }

    update(session => ({
      ...session,
      model: next,
    }));
  }

  async function send(value: string) {
    const text = value.trim();

    if (!text || current.current) return;

    stopListening();
    hush();

    const request = new AbortController();
    current.current = request;

    setDraft('');
    setPage('Chat');

    append({
      speaker: 'You',
      text,
    });

    setPending(true);
    input.current?.focus();

    try {
      const reply = await client.reply(
        text,
        request.signal,
        model
      );

      if (!request.signal.aborted) {
        append({
          speaker: 'Aurora',
          text: reply,
        });
        if (talking.current) {
          speak(reply, () => { if (talking.current) listen(); });
        } else if (readAloud.current) {
          speak(reply);
        }
      }
    } catch {
      if (!request.signal.aborted) {
        append({
          speaker: 'Preview',
          text: 'Could not complete this reply.',
        });
      }
    } finally {
      if (current.current === request) {
        current.current = null;
        setPending(false);
      }
    }
  }

  function submit(event: FormEvent) {
    event.preventDefault();
    void send(draft);
  }

  function newChat() {
    menu.current?.close();
    stop(true);
    setPage('Chat');
    setNotice('');
  }

  return (
    <div
      className="aura-app"
      onKeyDown={event => {
        if (event.key === 'Escape') {
          endVoice();
        }
        if (
          event.key === 'Escape' &&
          current.current &&
          !(event.target instanceof Element &&
            event.target.closest('dialog'))
        ) {
          stop();
        }
      }}
    >
      <style>{`
        * {
          box-sizing: border-box;
        }

        body {
          margin: 0;
          background: #09090d;
        }

        .aura-app {
          min-height: 100vh;
          color: #f5f2ff;
          background:
            radial-gradient(
              ellipse at 50% 40%,
              #191326 0%,
              #0c0b11 45%,
              #09090d 85%
            );
          font-family: Inter, system-ui, sans-serif;
        }

        .aura-topbar {
          min-height: 70px;
          padding: 12px 24px;
          display: flex;
          align-items: center;
          gap: 24px;
          background: #09090df5;
          border-bottom: 1px solid #292638;
          position: sticky;
          top: 0;
          z-index: 20;
        }

        .aura-brand {
          display: flex;
          align-items: center;
          gap: 9px;
          font-size: 20px;
          font-weight: 800;
          white-space: nowrap;
        }

        .aura-brand img {
          width: 30px;
          height: 30px;
          object-fit: contain;
        }

        .aura-brand span {
          color: #a47aff;
        }

        .aura-nav {
          display: flex;
          align-items: center;
          flex: 1;
          gap: 5px;
          overflow-x: auto;
        }

        .aura-nav button {
          padding: 10px 12px;
          border: 0;
          border-radius: 8px;
          background: transparent;
          color: #aaa3b9;
          font-size: 13px;
          white-space: nowrap;
          cursor: pointer;
        }

        .aura-nav button:hover,
        .aura-nav button.active {
          background: #211a31;
          color: white;
        }

        .aura-download {
          padding: 11px 16px;
          border: 0;
          border-radius: 9px;
          background: #8755e8;
          color: white;
          font-weight: 700;
          white-space: nowrap;
          cursor: pointer;
        }

        .aura-download:hover {
          background: #a077ff;
        }

        .aura-layout {
          display: grid;
          grid-template-columns: 235px minmax(0, 1fr);
          min-height: calc(100vh - 70px);
        }

        .aura-sidebar {
          padding: 22px 14px;
          background: #0c0b11;
          border-right: 1px solid #292638;
        }

        .aura-new-chat {
          width: 100%;
          padding: 13px;
          border: 1px solid #44335c;
          border-radius: 10px;
          background: #211a31;
          color: white;
          text-align: left;
          cursor: pointer;
        }

        .aura-side-heading {
          margin: 27px 10px 10px;
          color: #817a92;
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 1px;
          text-transform: uppercase;
        }

        .aura-side-link {
          width: 100%;
          display: block;
          padding: 11px 10px;
          border: 0;
          border-radius: 8px;
          background: transparent;
          color: #aaa3b9;
          text-align: left;
          cursor: pointer;
        }

        .aura-side-link:hover {
          background: #211a31;
          color: white;
        }

        .aura-main {
          display: flex;
          flex-direction: column;
          align-items: center;
          padding: 48px 22px;
        }

        .aura-intro {
          width: 100%;
          max-width: 760px;
          text-align: center;
          margin: auto 0 25px;
        }

        .aura-orb {
          width: 145px;
          height: 145px;
          margin: 15px auto 30px;
          display: grid;
          place-items: center;
          position: relative;
          border-radius: 50%;
          background:
            radial-gradient(
              circle at 35% 25%,
              #eee0ff,
              #b18aff 18%,
              #7543c7 48%,
              #25143f 82%
            );
          border: 1px solid #c6a7ff88;
          box-shadow:
            0 0 35px #8b5cf677,
            0 0 75px #743fc933,
            inset -12px -16px 30px #160d2c;
        }

        .aura-orb::before,
        .aura-orb::after {
          content: "";
          position: absolute;
          width: 185px;
          height: 58px;
          border: 1px solid #b99aff88;
          border-radius: 50%;
          transform: rotate(-24deg);
        }

        .aura-orb::after {
          width: 200px;
          height: 75px;
          transform: rotate(48deg);
        }

        .aura-face {
          z-index: 1;
          color: #21143d;
          font-size: 54px;
          font-weight: 800;
          transform: translateY(-7px);
        }

        .aura-intro h1 {
          font-size: clamp(30px, 5vw, 43px);
          margin-bottom: 10px;
        }

        .aura-subtitle {
          color: #aaa3b9;
          margin-bottom: 28px;
        }

        .aura-examples {
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          gap: 10px;
        }

        .aura-examples button {
          padding: 11px 15px;
          border: 1px solid #332a43;
          border-radius: 25px;
          background: #171421;
          color: white;
          cursor: pointer;
        }

        .aura-examples button:hover {
          border-color: #a47aff;
        }

        .aura-thread {
          width: 100%;
          max-width: 760px;
          flex: 1;
          overflow-y: auto;
          padding: 15px;
        }

        .aura-thread article {
          margin-bottom: 20px;
          padding: 15px;
          border: 1px solid #292638;
          border-radius: 12px;
          background: #111118;
        }

        .aura-thread article[data-speaker="You"] {
          border-color: #574079;
        }

        .aura-thread strong {
          color: #b18aff;
        }

        .aura-thread p {
          white-space: pre-wrap;
          line-height: 1.6;
        }

        .aura-composer {
          width: 100%;
          max-width: 760px;
          margin-top: auto;
        }

        .aura-composer form {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 10px;
          border: 1px solid #40334f;
          border-radius: 15px;
          background: #14131b;
        }

        .aura-composer input {
          flex: 1;
          min-width: 0;
          padding: 12px;
          border: 0;
          outline: none;
          background: transparent;
          color: white;
          font-size: 15px;
        }

        .aura-composer input::placeholder {
          color: #817a91;
        }

        .aura-composer form button {
          width: 42px;
          height: 42px;
          border: 0;
          border-radius: 10px;
          background: #7546c9;
          color: white;
          cursor: pointer;
        }

        .aura-composer form button:disabled {
          opacity: .45;
          cursor: not-allowed;
        }

        .aura-composer small {
          display: block;
          margin-top: 10px;
          color: #817a92;
          text-align: center;
        }

        .aura-trial {
          display: flex;
          align-items: center;
          flex-wrap: wrap;
          gap: 10px;
          margin-bottom: 12px;
        }

        .aura-trial select,
        .aura-clear {
          padding: 8px 11px;
          border: 1px solid #40334f;
          border-radius: 8px;
          background: #171421;
          color: white;
        }

        .aura-skip {
          position: absolute;
          left: 8px;
          top: -100px;
          z-index: 30;
          padding: 12px 16px;
          border-radius: 8px;
          background: white;
          color: #09090d;
          font-weight: 700;
        }

        .aura-skip:focus {
          top: 8px;
        }

        .aura-hidden {
          position: absolute;
          width: 1px;
          height: 1px;
          overflow: hidden;
          clip-path: inset(50%);
          white-space: nowrap;
        }

        .aura-app h1:focus-visible,
        .aura-thread:focus-visible {
          outline: 2px solid #8af6dc;
          outline-offset: 4px;
        }

        .aura-composer form:focus-within {
          border-color: #8af6dc;
          box-shadow: 0 0 0 1px #8af6dc;
        }

        .aura-app button,
        .aura-app select {
          min-height: 44px;
        }

        .aura-app .aura-composer form button {
          width: 44px;
          height: 44px;
          flex: none;
        }

        .aura-app [aria-current="page"] {
          background: #211a31;
          color: white;
          box-shadow: inset 3px 0 #a47aff;
        }

        .aura-app .aura-composer form button.aura-voice {
          background: transparent;
          border: 1px solid #40334f;
          font-size: 18px;
        }

        .aura-app .aura-composer form button.aura-voice[aria-pressed="true"] {
          background: #211a31;
          border: 2px solid #8af6dc;
        }

        @media (max-width: 560px) {
          .aura-composer form {
            flex-wrap: wrap;
            justify-content: flex-end;
          }

          .aura-composer input {
            flex-basis: 100%;
          }
        }

        .aura-downloads {
          position: relative;
        }

        .aura-downloads ul {
          position: absolute;
          right: 0;
          top: calc(100% + 6px);
          z-index: 25;
          min-width: 100%;
          margin: 0;
          padding: 6px;
          list-style: none;
          border: 1px solid #44335c;
          border-radius: 10px;
          background: #14131b;
        }

        .aura-downloads li button {
          width: 100%;
          padding: 0 14px;
          border-radius: 7px;
          text-align: left;
          color: white;
        }

        .aura-downloads li button:hover {
          background: #211a31;
        }

        .aura-menu .aura-downloads ul {
          position: static;
          margin-top: 6px;
        }

        .aura-app dialog.aura-get {
          width: min(460px, 100% - 24px);
          max-height: calc(100dvh - 24px);
          overflow-y: auto;
        }

        .aura-get p,
        .aura-get ol {
          margin: 0 0 14px;
          line-height: 1.5;
        }

        .aura-systems {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          margin-bottom: 14px;
        }

        .aura-links a {
          display: flex;
          align-items: center;
          min-height: 44px;
          color: #c6a7ff;
        }

        .aura-clear[aria-pressed="true"] {
          border-color: #8af6dc;
        }

        .aura-subtitle p {
          margin-bottom: 10px;
        }

        .aura-side-heading,
        .aura-composer small {
          color: #9d96ad;
        }

        .aura-app .aura-menu-button,
        .aura-app .aura-header-new {
          display: none;
          padding: 0 12px;
          border: 1px solid #514266;
          border-radius: 10px;
          background: #171421;
          color: white;
          font-size: 16px;
          white-space: nowrap;
        }

        .aura-app dialog.aura-menu {
          width: min(320px, 100% - 48px);
          height: 100dvh;
          max-height: 100dvh;
          margin: 0 auto 0 0;
          padding: 16px;
          padding-bottom: max(16px, env(safe-area-inset-bottom));
          overflow-y: auto;
          border: 0;
          border-right: 1px solid #44335c;
          border-radius: 0;
          background: #0c0b11;
          color: #f5f2ff;
        }

        .aura-app .aura-menu .aura-side-link {
          min-height: 48px;
          padding: 12px;
          font-size: 17px;
          color: #f5f2ff;
        }

        .aura-menu nav {
          margin: 12px 0;
        }

        .aura-menu-close {
          width: 100%;
          border: 1px solid #514266;
          border-radius: 10px;
          font-size: 16px;
        }

        .aura-menu .aura-download {
          width: 100%;
        }

        @media (max-width: 850px) {
          .aura-layout {
            grid-template-columns: minmax(0, 1fr);
          }

          .aura-sidebar,
          .aura-topbar .aura-nav,
          .aura-topbar .aura-download,
          .aura-topbar .aura-downloads {
            display: none;
          }

          .aura-app .aura-menu-button,
          .aura-app .aura-header-new {
            display: block;
          }

          .aura-topbar {
            justify-content: space-between;
            flex-wrap: wrap;
            gap: 8px;
          }

          .aura-main {
            padding: 24px 14px max(16px, env(safe-area-inset-bottom));
          }

          .aura-composer input,
          .aura-app select {
            font-size: 16px;
          }

          .aura-composer small,
          .aura-thread {
            font-size: 16px;
          }

          .aura-orb {
            width: 96px;
            height: 96px;
            margin-bottom: 20px;
          }

          .aura-orb::before {
            width: 120px;
            height: 38px;
          }

          .aura-orb::after {
            width: 130px;
            height: 48px;
          }
        }

        /* Tall phones keep the message box on screen. Short or zoomed
           screens scroll the whole page so nothing gets squeezed. */
        @media (max-width: 850px) and (min-height: 500px) {
          .aura-app {
            height: 100dvh;
            min-height: 0;
            display: flex;
            flex-direction: column;
          }

          .aura-layout {
            flex: 1;
            min-height: 0;
            grid-template-rows: minmax(0, 1fr);
          }

          .aura-app .aura-main {
            width: 100%;
            margin: 0;
            min-height: 0;
            overflow-y: auto;
          }

          .aura-thread {
            flex: 1 1 0;
            min-height: 180px;
          }
        }

        @media (max-width: 850px) and (max-height: 499px) {
          .aura-topbar {
            position: static;
          }
        }

        @media (max-width: 420px) {
          .aura-topbar {
            padding: 10px 8px;
          }

          .aura-brand {
            font-size: 14px;
          }

          .aura-app .aura-menu-button,
          .aura-app .aura-header-new {
            padding: 0 8px;
            font-size: 15px;
          }

          .aura-brand img {
            display: none;
          }
        }
      `}</style>

      <a
        className="aura-skip"
        href="#aura-main"
        onClick={event => {
          event.preventDefault();
          heading.current?.focus();
        }}
      >
        Skip to content
      </a>

      <header className="aura-topbar">
        <button
          type="button"
          className="aura-menu-button"
          aria-haspopup="dialog"
          onClick={() => menu.current?.showModal()}
        >
          <span aria-hidden="true">☰</span> Menu
        </button>

        <div className="aura-brand">
          <img src={mark} alt="" />
          <div>AURORA<span>-WEB</span></div>
        </div>

        <nav className="aura-nav" aria-label="Main">
          {navItems.map(item => navButton(item, ''))}
        </nav>

        {downloadMenu()}

        <button
          type="button"
          className="aura-header-new"
          onClick={newChat}
        >
          <span aria-hidden="true">+</span> New chat
        </button>
      </header>

      <dialog ref={menu} className="aura-menu" aria-label="Menu">
        <button
          type="button"
          className="aura-menu-close"
          onClick={() => menu.current?.close()}
        >
          <span aria-hidden="true">✕</span> Close menu
        </button>

        <nav aria-label="All pages">
          {[...navItems, 'Files' as const, 'Memory' as const, ...moreItems].map(
            item => navButton(item, 'aura-side-link')
          )}
        </nav>

        {downloadMenu()}
      </dialog>

      <dialog
        ref={downloads}
        className="aura-get"
        aria-labelledby="aura-get-title"
      >
        <h2 id="aura-get-title">Get Aurora for {system === 'Phone' ? 'your phone' : system}</h2>

        {system === 'Phone' ? (
          <>
            <p>Aurora is not in an app store yet, so there is nothing to install.</p>
            <div className="aura-systems">
              <button type="button" className="aura-clear" disabled>
                Google Play: not listed yet
              </button>
              <button type="button" className="aura-clear" disabled>
                Apple App Store: not listed yet
              </button>
            </div>
            <p>For now, use Aurora in your phone’s web browser.</p>
          </>
        ) : (
          <>
            <p>
              There is no installer yet. You can download the project from
              GitHub and run it yourself.
            </p>
            <ol>
              <li>Download the project and unzip it.</li>
              <li>Install Node.js 26.15.1.</li>
              <li>In the project folder, run <code>npm ci</code>, then <code>npm run dev</code>.</li>
            </ol>
            <p>{systems[system].needs} Then run <code>npm run dev:desktop</code>.</p>
            <p>{systems[system].tested}</p>
            <p className="aura-links">
              <a href={`${repository}/archive/refs/heads/main.zip`}>Download from GitHub (.zip)</a>
              <a href={`${repository}/blob/main/docs/development.md`} target="_blank" rel="noreferrer">Setup guide</a>
              <a href={repository} target="_blank" rel="noreferrer">GitHub repository</a>
            </p>
          </>
        )}

        <button
          type="button"
          className="aura-clear"
          onClick={() => downloads.current?.close()}
        >
          Close
        </button>
      </dialog>

      <div className="aura-layout">
        <aside className="aura-sidebar" aria-label="Sidebar">
          <button
            type="button"
            className="aura-new-chat"
            onClick={newChat}
          >
            + New Chat
          </button>

          <nav aria-label="Workspace">
            <div className="aura-side-heading">
              Workspace
            </div>

            {navButton('Chat', 'aura-side-link', 'Chat History')}
            {workspaceItems.map(item => navButton(item, 'aura-side-link'))}

            <div className="aura-side-heading">
              More
            </div>

            {moreItems.map(item => navButton(item, 'aura-side-link'))}
          </nav>
        </aside>

        <main className="aura-main" id="aura-main">
          {page !== 'Home' && page !== 'Chat' ? (
            <section className="aura-intro">
              <h1 ref={heading} tabIndex={-1}>{page}</h1>

              {page === 'Help' ? (
                <div className="aura-subtitle">
                  <p>Type a message below and press the send button.</p>
                  <p>Replies come from a test simulator. No AI model is connected.</p>
                  <p>To stop a reply or the reading voice, press the Escape key.</p>
                  <p>Press Read aloud to hear replies. Press it again to stop.</p>
                  <p>Press Speak to say a message. Press Voice chat to talk and hear replies in turn.</p>
                  <p>Speech is turned into text by your browser, which may send audio online. If the microphone is not available, use the one on your keyboard.</p>
                  <p>Chats are kept only while this page is open.</p>
                  {reminders && (
                    <p>Use test data only. Reminders are saved unencrypted on this device.</p>
                  )}
                </div>
              ) : (
                <p className="aura-subtitle">{upcoming[page]}</p>
              )}

              <div className="aura-examples">
                <button type="button" onClick={() => go('Chat')}>
                  Back to chat
                </button>
              </div>
            </section>
          ) : !chatting ? (
            <section className="aura-intro">
              <div
                className="aura-orb"
                aria-hidden="true"
              >
                <span className="aura-face">◡</span>
              </div>

              <h1 ref={heading} tabIndex={-1}>
                {page === 'Home'
                  ? 'How can I help you today?'
                  : page}
              </h1>

              <p className="aura-subtitle">
                Hello, I'm Aurora. Your AI assistant.
                Ask a question, explore an idea,
                or start something new.
              </p>

              <div className="aura-examples">
                {examples.map(value => (
                  <button
                    key={value}
                    onClick={() => void send(value)}
                  >
                    {value}
                  </button>
                ))}
              </div>
            </section>
          ) : (
            <>
            <h1 ref={heading} tabIndex={-1} className="aura-hidden">Chat</h1>
            <div
              className="aura-thread"
              ref={log}
              role="log"
              aria-label="Aurora conversation"
              tabIndex={0}
            >
              {messages.map(({ speaker, text }, index) => (
                <article
                  key={index}
                  data-speaker={speaker}
                >
                  <strong>
                    {speaker}
                  </strong>

                  <p>{text}</p>
                </article>
              ))}

              {pending && (
                <p className="waiting">
                  Aurora is preparing a reply...
                </p>
              )}
            </div>
            </>
          )}

          <div className="aura-composer">
            {reminders && (
              <div className="aura-trial">
                <select
                  aria-label="Test profile"
                  value={profile}
                  onChange={event =>
                    switchProfile(
                      event.target.value as TestProfile
                    )
                  }
                >
                  {profiles.map(id => (
                    <option key={id} value={id}>
                      {names[id]} · Test
                    </option>
                  ))}
                </select>

                <select
                  aria-label="Simulated model on this device"
                  value={model}
                  onChange={event =>
                    switchModel(
                      event.target.value as TestModel
                    )
                  }
                >
                  <option value="standard">
                    Standard · Local
                  </option>

                  <option value="brief">
                    Brief · Local
                  </option>
                </select>

                {(connection === hosts.desktop ||
                  connection === hosts.browser) && (
                  <StretchReminder
                    key={profile}
                    store={reminders}
                    profile={profile}
                  />
                )}

                {messages.length > 0 && (
                  <button
                    className="aura-clear"
                    onClick={() => stop(true)}
                  >
                    Clear chat
                  </button>
                )}
              </div>
            )}

            {!reminders && messages.length > 0 && (
              <button
                className="aura-clear"
                onClick={() => stop(true)}
              >
                Clear chat
              </button>
            )}

            <form onSubmit={submit}>
              <input
                ref={input}
                aria-label="Message Aurora"
                autoComplete="off"
                maxLength={2000}
                placeholder="Message Aurora..."
                value={draft}
                onChange={event =>
                  setDraft(event.target.value)
                }
              />

              <button
                type="button"
                className="aura-voice"
                aria-label="Speak"
                title="Speak"
                aria-pressed={listening}
                disabled={pending}
                onClick={toggleSpeak}
              >
                <span aria-hidden="true">🎤</span>
              </button>

              {canSpeak && (
                <>
                  <button
                    type="button"
                    className="aura-voice"
                    aria-label="Read aloud"
                    title="Read aloud"
                    aria-pressed={aloud}
                    onClick={toggleAloud}
                  >
                    <span aria-hidden="true">{aloud ? '🔊' : '🔈'}</span>
                  </button>

                  <button
                    type="button"
                    className="aura-voice"
                    aria-label="Voice chat"
                    title="Voice chat: speak and hear replies"
                    aria-pressed={voiceChat}
                    onClick={toggleVoiceChat}
                  >
                    <span aria-hidden="true">💬</span>
                  </button>
                </>
              )}

              {pending ? (
                <button
                  type="button"
                  aria-label="Stop reply"
                  onClick={() => stop()}
                >
                  ■
                </button>
              ) : (
                <button
                  type="submit"
                  disabled={!draft.trim()}
                  aria-label="Send message"
                >
                  ↑
                </button>
              )}
            </form>

            {(listening || voiceChat) && (
              <small>
                {listening ? 'Listening… press the microphone to stop.' : 'Voice chat is on.'}
              </small>
            )}

            <small>
              Aurora-Web · <span role="status">{connection}</span>
            </small>

            {notice && (
              <small role="status">
                {notice}
              </small>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}

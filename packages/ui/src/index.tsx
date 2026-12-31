 
import {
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
};

type Page =
  | 'Home'
  | 'Chat'
  | 'Create'
  | 'Tools'
  | 'Projects'
  | 'Settings'
  | 'Premium';

const navItems: Page[] = [
  'Home',
  'Chat',
  'Create',
  'Tools',
  'Projects',
  'Settings',
  'Premium',
];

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
    },
    jules: {
      messages: [],
      model: 'standard',
    },
  });

  const { messages, model } = sessions[profile];

  const [pending, setPending] = useState(false);
  const [draft, setDraft] = useState('');
  const [notice, setNotice] = useState('');

  const current = useRef<AbortController | null>(null);
  const input = useRef<HTMLInputElement>(null);
  const log = useRef<HTMLDivElement>(null);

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
  }, [messages, pending]);

  function stop(clear = false) {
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

    if (current.current) {
      stop();
    }

    setDraft('');
    setProfile(next);
  }

  function switchModel(next: TestModel) {
    if (next === model) return;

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
    stop(true);
    setPage('Chat');
    setNotice('');
  }

  return (
    <div
      className="aura-app"
      onKeyDown={event => {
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

        @media (max-width: 850px) {
          .aura-layout {
            grid-template-columns: minmax(0, 1fr);
          }

          .aura-sidebar {
            display: none;
          }

          .aura-topbar {
            flex-wrap: wrap;
            gap: 12px;
          }

          .aura-nav {
            order: 3;
            flex-basis: 100%;
          }
        }

        @media (max-width: 560px) {
          .aura-topbar {
            padding: 12px;
          }

          .aura-main {
            padding: 35px 14px;
          }

          .aura-orb {
            width: 120px;
            height: 120px;
          }

          .aura-examples {
            gap: 7px;
          }
        }
      `}</style>

      <header className="aura-topbar">
        <div className="aura-brand">
          <img src={mark} alt="" />
          <div>AURORA<span>-WEB</span></div>
        </div>

        <nav className="aura-nav">
          {navItems.map(item => (
            <button
              key={item}
              className={page === item ? 'active' : ''}
              onClick={() => {
                setPage(item);
                setNotice('');
              }}
            >
              {item}
            </button>
          ))}
        </nav>

        <button
          className="aura-download"
          onClick={() =>
            setNotice(
              'The Aurora-Web app download has not been configured yet.'
            )
          }
        >
          Download App
        </button>
      </header>

      <div className="aura-layout">
        <aside className="aura-sidebar">
          <button
            className="aura-new-chat"
            onClick={newChat}
          >
            + New Chat
          </button>

          <div className="aura-side-heading">
            Workspace
          </div>

          <button
            className="aura-side-link"
            onClick={() => setPage('Chat')}
          >
            Chat History
          </button>

          <button
            className="aura-side-link"
            onClick={() => setPage('Projects')}
          >
            Projects
          </button>

          <button className="aura-side-link">
            Files
          </button>

          <button className="aura-side-link">
            Memory
          </button>

          <div className="aura-side-heading">
            More
          </div>

          <button className="aura-side-link">
            Plugins
          </button>

          <button className="aura-side-link">
            Help
          </button>
        </aside>

        <main className="aura-main">
          {messages.length === 0 ? (
            <section className="aura-intro">
              <div
                className="aura-orb"
                aria-label="Aurora AI orb"
              >
                <span className="aura-face">◡</span>
              </div>

              <h1>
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
            <div
              className="aura-thread"
              ref={log}
              role="log"
              aria-label="Aurora conversation"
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

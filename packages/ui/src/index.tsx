import { useEffect, useRef, useState, type FormEvent } from 'react';
import { profiles, type ConversationClient, type PreviewHost, type TestModel,
  type TestProfile, type ReminderStore } from '@aurora/client';
import { StretchReminder } from './StretchReminder';
import mark from './mark.svg';
import './style.css';
import './trial.css';

type Props = { client: ConversationClient; host: Promise<PreviewHost>; reminders?: ReminderStore };
type Message = { speaker: 'Aurora' | 'You' | 'Preview'; text: string };

type Session = { messages: Message[]; model: TestModel };
const names = { river: 'River', jules: 'Jules' };

const examples = ['Say hello', 'What can I test?', 'Is this chat saved?'];
const hosts = { browser: 'Browser', desktop: 'Desktop', hub: 'Local hub' };

export function Preview({ client, host, reminders }: Props) {
  const [connection, setConnection] = useState('Connecting');
  const [profile, setProfile] = useState<TestProfile>('river');
  const [sessions, setSessions] = useState<Record<TestProfile, Session>>({
    river: { messages: [], model: 'standard' },
    jules: { messages: [], model: 'standard' },
  });
  const { messages, model } = sessions[profile];
  const [pending, setPending] = useState(false);
  const [draft, setDraft] = useState('');
  const current = useRef<AbortController | null>(null);
  const input = useRef<HTMLInputElement>(null);
  const log = useRef<HTMLDivElement>(null);

  // A reply's callback always refers to the profile that started the request.
  function update(change: (session: Session) => Session) {
    setSessions(previous => ({ ...previous, [profile]: change(previous[profile]) }));
  }

  function append(message: Message) {
    update(session => ({ ...session, messages: [...session.messages, message] }));
  }

  useEffect(() => {
    let active = true;
    host.then(value => { if (active) setConnection(hosts[value]); },
      () => { if (active) setConnection('Host unavailable'); });
    return () => { active = false; current.current?.abort(); };
  }, [host]);

  useEffect(() => {
    if (log.current) log.current.scrollTop = log.current.scrollHeight;
  }, [messages, pending]);

  function stop(clear = false) {
    current.current?.abort();
    current.current = null;
    setPending(false);
    if (clear) {
      setDraft('');
      update(session => ({ ...session, messages: [] }));
    } else {
      append({ speaker: 'Preview', text: 'Reply stopped.' });
    }
    input.current?.focus();
  }

  function switchProfile(next: TestProfile) {
    if (next === profile) return;
    if (current.current) stop();
    setDraft('');
    setProfile(next);
  }

  function switchModel(next: TestModel) {
    if (next === model) return;
    if (current.current) stop();
    update(session => ({ ...session, model: next }));
  }

  async function send(value: string) {
    const text = value.trim();
    if (!text || current.current) return;
    const request = new AbortController();
    current.current = request;
    setDraft('');
    append({ speaker: 'You', text });
    setPending(true);
    input.current?.focus();
    try {
      const reply = await client.reply(text, request.signal, model);
      if (!request.signal.aborted) append({ speaker: 'Aurora', text: reply });
    } catch {
      if (!request.signal.aborted) {
        append({ speaker: 'Preview', text: 'Could not complete this reply.' });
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

  return (
    <div className="app" onKeyDown={event => {
      if (event.key === 'Escape' && current.current &&
          !(event.target instanceof Element && event.target.closest('dialog'))) stop();
    }}>
      <header>
        <div className="brand"><img src={mark} alt="" />Aurora</div>
        <div className="context">
          <span className="host" role="status" data-ready={Object.values(hosts).includes(connection)}>{connection}</span>
          {reminders && (
            <select aria-label="Test profile" value={profile} onChange={e => switchProfile(e.target.value as TestProfile)}>
              {profiles.map(id => <option key={id} value={id}>{names[id]} · Test</option>)}
            </select>
          )}
          {!reminders && messages.length > 0 &&
            <button className="clear" onClick={() => stop(true)}>Clear chat</button>}
        </div>
      </header>
      <main>
        {messages.length === 0 ? (
          <section className="intro">
            <div className="orb" aria-hidden="true"><span /></div>
            <h1>{reminders ? <>Hello, {names[profile]}.</> : <>Hello, I’m Aurora.</>}</h1>
            <p>Try a conversation with the local simulator.</p>
            <div className="examples">
              {examples.map(value => <button key={value} onClick={() => void send(value)}>{value}</button>)}
            </div>
          </section>
        ) : (
          <div className="thread" ref={log} role="log" aria-label="Preview conversation">
            {messages.map(({ speaker, text }, index) =>
              <article key={index} data-speaker={speaker}><strong>{speaker}</strong><p>{text}</p></article>)}
            {pending && <p className="waiting">Preparing a simulated reply…</p>}
          </div>
        )}
        <div className="composer">
          {reminders && (
            <div className="trial">
              <select aria-label="Simulated model on this device" value={model}
                onChange={e => switchModel(e.target.value as TestModel)}>
                <option value="standard">Standard · Local</option>
                <option value="brief">Brief · Local</option>
              </select>
              {(connection === hosts.desktop || connection === hosts.browser) &&
                <StretchReminder key={profile} store={reminders} profile={profile} />}
              {messages.length > 0 && <button className="clear" onClick={() => stop(true)}>Clear chat</button>}
            </div>
          )}
          <form onSubmit={submit}>
            <input ref={input} aria-label="Message Aurora" autoComplete="off" maxLength={2000}
              placeholder="Message Aurora" value={draft} onChange={e => setDraft(e.target.value)} />
            {pending
              ? <button key="stop" type="button" aria-label="Stop reply" onClick={() => stop()}><span className="stop" /></button>
              : <button key="send" type="submit" disabled={!draft.trim()} aria-label="Send message">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 20V4m-7 7 7-7 7 7" /></svg>
                </button>}
          </form>
          <small>Simulated replies · Test data only · Chat clears on reload</small>
        </div>
      </main>
    </div>
  );
}

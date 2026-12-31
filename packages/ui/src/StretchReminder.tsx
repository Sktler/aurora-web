import { useCallback, useEffect, useRef, useState } from 'react';
import type { Action, Reminder, ReminderStore, TestProfile } from '@aurora/client';

function time(at: number) {
  return new Date(at).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit', second: '2-digit' });
}

export function StretchReminder({ profile, store }: { profile: TestProfile; store: ReminderStore }) {
  const [record, setRecord] = useState<Reminder | null>(null);
  const [busy, setBusy] = useState(true);
  const [error, setError] = useState(false);
  const [at, setAt] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const running = useRef(false);

  const run = useCallback(async (action: Action) => {
    if (running.current) return;
    running.current = true;
    setBusy(true);
    setError(false);
    try {
      const next = await store(profile, action);
      setRecord(next);
    } catch {
      setError(true);
    } finally {
      running.current = false;
      setBusy(false);
    }
  }, [profile, store]);

  useEffect(() => { void run({ kind: 'read' }); }, [run]);

  useEffect(() => {
    if (busy || error || !record || record.raised) return;
    // Recheck the wall clock on resume. Only the active profile can raise an alert.
    const check = () => {
      if (!document.hidden && record.at <= Date.now()) void run({ kind: 'claim', at: record.at });
    };
    const interval = setInterval(check, 500);
    document.addEventListener('visibilitychange', check);
    return () => {
      clearInterval(interval);
      document.removeEventListener('visibilitychange', check);
    };
  }, [busy, error, record, run]);

  function open() {
    setAt(Date.now() + 60_000);
    dialog.current?.showModal();
  }

  return (
    <>
      {error ? (
        <div className="reminder error" role="alert">
          Couldn’t verify the reminder.
          <button onClick={() => void run({ kind: 'read' })}>Retry</button>
        </div>
      ) : record ? (
        <div className="reminder" data-due={record.raised}>
          <span role={record.announce ? 'alert' : undefined}>
            {record.raised ? 'Time for a stretch break' : 'Stretch break'} · {time(record.at)}
          </span>
          <button disabled={busy} onClick={() => void run({ kind: 'clear', at: record.at })}>
            {record.raised ? 'Dismiss' : 'Cancel reminder'}
          </button>
        </div>
      ) : (
        <button className="pill" disabled={busy} onClick={open}>+ Reminder</button>
      )}
      <dialog ref={dialog} aria-labelledby="reminder-title">
        <p className="eyebrow">One-time test reminder</p>
        <h2 id="reminder-title">Take a stretch break</h2>
        <p>Appears here when this test profile is open. If Aurora is closed, check back after reopening it.</p>
        <div className="delays">
          {([10, 60, 300] as const).map(seconds => (
            <button key={seconds} className="pill" onClick={() => setAt(Date.now() + seconds * 1000)}>
              {seconds === 10 ? '10 seconds' : seconds / 60 + ' min'}
            </button>
          ))}
        </div>
        {at ? <p>Remind me at <strong>{time(at)}</strong> local time.</p>
          : <p role="alert">That time has passed. Choose a new time.</p>}
        <div className="actions">
          <button className="pill" onClick={() => dialog.current?.close()}>Back</button>
          <button className="pill primary" onClick={() => {
            if (at <= Date.now()) {
              setAt(0);
              return;
            }
            dialog.current?.close();
            void run({ kind: 'schedule', at });
          }} disabled={!at}>Save reminder</button>
        </div>
      </dialog>
    </>
  );
}

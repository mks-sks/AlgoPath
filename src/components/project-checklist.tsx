'use client';
import { useCallback, useEffect, useRef, useState } from 'react';
import { useSession } from 'next-auth/react';
import { CheckCircle2 } from 'lucide-react';
export function ProjectChecklist({ id, items }: { id: string; items: string[] }) {
  const { data: session, status } = useSession();
  const owner = session?.user?.id || 'guest';
  const key = `algopath:project:${owner}:${id}`;
  const [steps, setSteps] = useState<boolean[]>([]);
  const [ready, setReady] = useState(false);
  const [notice, setNotice] = useState('');
  const [error, setError] = useState(false);
  const queue = useRef<Promise<void>>(Promise.resolve());
  const activeKey = useRef(key);
  const generation = useRef(0);
  const persist = useCallback(
    (value: boolean[], dirty: boolean) => {
      try {
        localStorage.setItem(key, JSON.stringify({ steps: value, dirty }));
      } catch {
        setError(true);
        setNotice(
          'Device storage is unavailable. Keep this page open until your account save completes.',
        );
      }
    },
    [key],
  );
  const sync = useCallback(
    (value: boolean[]) => {
      const version = ++generation.current;
      if (owner === 'guest') {
        persist(value, false);
        setNotice('Checklist saved on this device.');
        return;
      }
      persist(value, true);
      setNotice('Saving checklist…');
      queue.current = queue.current
        .catch(() => {})
        .then(async () => {
          if (activeKey.current !== key) return;
          try {
            const r = await fetch('/api/projects', {
              method: 'PUT',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ id, steps: value }),
            });
            const data = await r.json();
            if (!r.ok) throw new Error(data.error?.message || 'Could not sync this checklist.');
            if (activeKey.current === key && generation.current === version) {
              persist(value, false);
              setError(false);
              setNotice('Checklist saved to your account.');
            }
          } catch (e) {
            if (activeKey.current === key && generation.current === version) {
              setError(true);
              setNotice(
                `${e instanceof Error ? e.message : 'Could not sync.'} Your changes are retained on this device.`,
              );
            }
          }
        });
    },
    [id, key, owner, persist],
  );
  useEffect(() => {
    if (status === 'loading') return;
    let active = true;
    activeKey.current = key;
    setReady(false);
    setError(false);
    let local: { steps: boolean[]; dirty: boolean } = { steps: [], dirty: false };
    try {
      local = JSON.parse(localStorage.getItem(key) || '{"steps":[],"dirty":false}');
      if (!Array.isArray(local.steps)) local = { steps: [], dirty: false };
    } catch {}
    const normalized = items.map((_, i) => local.steps[i] === true);
    setSteps(normalized);
    if (owner === 'guest') {
      setReady(true);
      setNotice('Checklist saved on this device.');
      return;
    }
    fetch(`/api/projects?id=${encodeURIComponent(id)}`, { cache: 'no-store' })
      .then(async (r) => {
        const d = await r.json();
        if (!r.ok) throw new Error(d.error?.message || 'Could not load account checklist.');
        return d;
      })
      .then((data) => {
        if (!active) return;
        const next = local.dirty ? normalized : items.map((_, i) => data.steps?.[i] === true);
        setSteps(next);
        if (local.dirty) sync(next);
        else {
          persist(next, false);
          setNotice('Checklist saved to your account.');
        }
      })
      .catch((e) => {
        if (active) {
          setError(true);
          setNotice(`${e.message} You can keep working on this device.`);
        }
      })
      .finally(() => {
        if (active) setReady(true);
      });
    return () => {
      active = false;
    };
  }, [id, key, owner, status, items, persist, sync]);
  return (
    <>
      <div className="project-checklist" style={{ marginTop: 22 }}>
        {items.map((s, i) => (
          <label key={s}>
            <input
              type="checkbox"
              checked={steps[i] || false}
              disabled={!ready}
              onChange={(e) => {
                const next = items.map((_, j) => (i === j ? e.target.checked : steps[j] || false));
                setSteps(next);
                sync(next);
              }}
            />
            <span>{s}</span>
          </label>
        ))}
      </div>
      <p className="small muted" role="status" style={{ marginTop: 15 }}>
        {ready ? notice : 'Loading your checklist…'}
      </p>
      {error && owner !== 'guest' && (
        <button className="text-link" onClick={() => sync(steps)}>
          Retry checklist sync
        </button>
      )}
      {items.length > 0 && items.every((_, i) => steps[i]) && (
        <div className="form-success" style={{ marginTop: 20 }}>
          <CheckCircle2 size={17} /> Checklist complete. Test your edge cases and explain the
          tradeoffs in your notes.
        </div>
      )}
    </>
  );
}

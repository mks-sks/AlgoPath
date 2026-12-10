'use client';
import { useMemo, useState, type ComponentType } from 'react';
import { extraRealWorldDemos } from './real-world-extras';
import {
  Check,
  Package,
  Play,
  Plus,
  RotateCcw,
  RotateCw,
  Search,
  ShoppingBag,
  Zap,
} from 'lucide-react';
import {
  allowRequest,
  autocomplete,
  editDistance,
  findBudgetPairs,
  MinHeap,
  shortestGridPath,
  type PriorityJob,
} from '@/lib/demo-algorithms';
import { buildTrace } from '@/lib/traces';
import './learning-tools.css';

const products = [
  { name: 'Notebook', price: 8, icon: '📓' },
  { name: 'Desk plant', price: 12, icon: '🪴' },
  { name: 'Coffee mug', price: 16, icon: '☕' },
  { name: 'Cable organizer', price: 4, icon: '🔌' },
  { name: 'Reading lamp', price: 24, icon: '💡' },
  { name: 'Pencil set', price: 6, icon: '✏️' },
];
function PairFinder() {
  const [budget, setBudget] = useState(20),
    [selected, setSelected] = useState(products.map((_, i) => i));
  const active = selected.map((i) => products[i]);
  const pairs = findBudgetPairs(
    active.map((p) => p.price),
    budget,
  );
  return (
    <>
      <div className="demo-toolbar">
        <label>
          Your budget{' '}
          <span className="demo-currency">
            $
            <input
              type="number"
              min={0}
              max={1000}
              value={budget}
              onChange={(e) => setBudget(Number(e.target.value))}
            />
          </span>
        </label>
        <span className="muted">Select products to include</span>
      </div>
      <div className="product-grid">
        {products.map((p, i) => (
          <button
            key={p.name}
            className={`product-item ${selected.includes(i) ? 'selected' : ''}`}
            aria-pressed={selected.includes(i)}
            onClick={() =>
              setSelected((s) =>
                s.includes(i) ? s.filter((j) => j !== i) : [...s, i].sort((a, b) => a - b),
              )
            }
          >
            <span className="product-emoji" aria-hidden="true">
              {p.icon}
            </span>
            <b>{p.name}</b>
            <span>${p.price}</span>
            <span className="product-check">{selected.includes(i) && <Check size={12} />}</span>
          </button>
        ))}
      </div>
      <div className="demo-result" aria-live="polite">
        <ShoppingBag size={19} />
        <div>
          <b>
            {pairs.length
              ? `${pairs.length} ${pairs.length === 1 ? 'pair fits' : 'pairs fit'} your budget`
              : 'No pair fits this budget'}
          </b>
          {pairs.length ? (
            pairs.map(([i, j]) => (
              <p key={`${i}-${j}`}>
                {active[i].name} + {active[j].name} = ${budget}
              </p>
            ))
          ) : (
            <p>Adjust your budget or select more products.</p>
          )}
        </div>
      </div>
      <p className="demo-footnote">
        A hash map looks up the missing price in one pass. Results exclude pairing an item with
        itself. Prices are whole dollars in this teaching demo.
      </p>
    </>
  );
}
function UndoDemo() {
  const [value, setValue] = useState('A small idea.'),
    [undo, setUndo] = useState<string[]>([]),
    [redo, setRedo] = useState<string[]>([]);
  function change(next: string) {
    setUndo((s) => [...s, value]);
    setValue(next);
    setRedo([]);
  }
  return (
    <>
      <label className="demo-label">
        Your note
        <textarea
          className="field demo-note"
          value={value}
          onChange={(e) => change(e.target.value)}
          maxLength={500}
        />
      </label>
      <div className="demo-actions">
        <button
          className="button button-secondary"
          disabled={!undo.length}
          onClick={() => {
            setRedo((s) => [...s, value]);
            setValue(undo.at(-1)!);
            setUndo((s) => s.slice(0, -1));
          }}
        >
          <RotateCcw size={16} />
          Undo
        </button>
        <button
          className="button button-secondary"
          disabled={!redo.length}
          onClick={() => {
            setUndo((s) => [...s, value]);
            setValue(redo.at(-1)!);
            setRedo((s) => s.slice(0, -1));
          }}
        >
          <RotateCw size={16} />
          Redo
        </button>
        <span className="muted">
          Undo stack: {undo.length} · Redo stack: {redo.length}
        </span>
      </div>
      <p className="demo-footnote">
        Every edit pushes the previous text onto a stack. Undo pops it. A new edit clears the redo
        stack. Production editors usually store compact operations and group keystrokes.
      </p>
    </>
  );
}
function QueueDemo() {
  const [queue, setQueue] = useState([
      'Resize profile image',
      'Send welcome email',
      'Generate report',
    ]),
    [name, setName] = useState(''),
    [done, setDone] = useState<string[]>([]);
  return (
    <>
      <div className="demo-toolbar">
        <label className="grow">
          New background task
          <input
            className="field"
            value={name}
            maxLength={70}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Export invoices"
          />
        </label>
        <button
          className="button button-secondary"
          disabled={!name.trim() || queue.length >= 12}
          onClick={() => {
            setQueue((q) => [...q, name.trim()]);
            setName('');
          }}
        >
          <Plus size={16} />
          Enqueue
        </button>
      </div>
      <ol className="demo-queue">
        {queue.map((task, i) => (
          <li key={`${task}-${i}`}>
            <Package size={18} />
            <span>{task}</span>
            <span className="badge">{i === 0 ? 'Next' : 'Waiting'}</span>
          </li>
        ))}
      </ol>
      {!queue.length && <p className="demo-empty">The queue is empty. Add another task.</p>}
      <button
        className="button"
        disabled={!queue.length}
        onClick={() => {
          setDone((d) => [...d, queue[0]]);
          setQueue((q) => q.slice(1));
        }}
      >
        <Play size={16} />
        Process next task
      </button>
      <p className="demo-result" aria-live="polite">
        {done.length
          ? `Completed in order: ${done.join(' → ')}`
          : 'Tasks will be processed in the order they arrived.'}
      </p>
      <p className="demo-footnote">
        This queue demonstrates FIFO ordering. Real job systems also need retries, durable storage,
        workers, and idempotency.
      </p>
    </>
  );
}
function RateLimiter() {
  const [time, setTime] = useState(0),
    [requests, setRequests] = useState<number[]>([]),
    [history, setHistory] = useState<{ time: number; allowed: boolean }[]>([]);
  const active = requests.filter((t) => t > time - 10);
  return (
    <>
      <div className="demo-metrics">
        <div>
          <small>Virtual clock</small>
          <b>{time}s</b>
        </div>
        <div>
          <small>Requests in window</small>
          <b>{active.length} / 3</b>
        </div>
        <div>
          <small>Rolling window</small>
          <b>10 seconds</b>
        </div>
      </div>
      <div className="rate-window">
        {Array.from({ length: 3 }, (_, i) => (
          <div key={i} className={i < active.length ? 'filled' : ''}>
            <Zap size={20} />
            <span>{i < active.length ? `${active[i]}s` : 'Available'}</span>
          </div>
        ))}
      </div>
      <div className="demo-actions">
        <button
          className="button"
          onClick={() => {
            const next = allowRequest(requests, time);
            setRequests(next.requests);
            setHistory((h) => [...h.slice(-7), { time, allowed: next.allowed }]);
          }}
        >
          Send request
        </button>
        <button className="button button-secondary" onClick={() => setTime((t) => t + 1)}>
          Advance 1 second
        </button>
        <button
          className="tool-icon-button"
          aria-label="Reset rate limiter"
          onClick={() => {
            setTime(0);
            setRequests([]);
            setHistory([]);
          }}
        >
          <RotateCcw size={17} />
        </button>
      </div>
      <div className="rate-events" aria-live="polite">
        {history.map((e, i) => (
          <span key={i} className={e.allowed ? 'allowed' : 'rejected'}>
            {e.time}s · {e.allowed ? 'Accepted' : 'Rate limited'}
          </span>
        ))}
      </div>
      <p className="demo-footnote">
        Requests exactly 10 seconds old expire. The clock advances only when you press the button.
        This is a single-process model; distributed limiters need shared state and atomic
        operations.
      </p>
    </>
  );
}
function BinaryDemo() {
  const ids = [101, 118, 126, 139, 145, 162, 178, 184, 193, 207, 218, 230];
  const [target, setTarget] = useState(178),
    [searched, setSearched] = useState<number | null>(null);
  const trace = searched === null ? [] : buildTrace('binary-search', ids, searched);
  const inspected = trace.filter((s) => s.line === 2).flatMap((s) => s.active);
  const result = trace.at(-1)?.variables.result;
  return (
    <>
      <div className="demo-toolbar">
        <label className="grow">
          Look up a product ID
          <input
            className="field"
            type="number"
            value={target}
            onChange={(e) => setTarget(Number(e.target.value))}
          />
        </label>
        <button className="button" onClick={() => setSearched(target)}>
          <Search size={16} />
          Search records
        </button>
      </div>
      <div className="record-grid">
        {ids.map((id, i) => (
          <div
            key={id}
            className={`${inspected.includes(i) ? 'inspected' : ''} ${result === i ? 'found' : ''}`}
          >
            <Package size={18} />
            <b>#{id}</b>
            <small>{result === i ? 'Found' : inspected.includes(i) ? 'Checked' : 'Skipped'}</small>
          </div>
        ))}
      </div>
      <p className="demo-result" aria-live="polite">
        {searched === null
          ? 'The records are already sorted by product ID.'
          : result === -1
            ? `Product #${searched} was not found after ${inspected.length} comparisons.`
            : `Found product #${searched} after ${inspected.length} comparisons.`}
      </p>
      <p className="demo-footnote">
        Binary search works on ordered, randomly accessible data. Databases normally use suitable
        indexes, such as B-trees, rather than binary-searching all table rows.
      </p>
    </>
  );
}
const words = [
  'Apple',
  'Apricot',
  'Avocado',
  'Banana',
  'Blackberry',
  'Blueberry',
  'Cherry',
  'Clementine',
  'Date',
  'Dragonfruit',
  'Grape',
  'Grapefruit',
  'Guava',
  'Kiwi',
  'Lemon',
  'Lime',
  'Mango',
  'Orange',
  'Papaya',
  'Peach',
  'Pear',
  'Pineapple',
  'Plum',
  'Raspberry',
  'Strawberry',
];
function AutocompleteDemo() {
  const [prefix, setPrefix] = useState('ap');
  const matches = autocomplete(words, prefix);
  return (
    <>
      <label className="demo-label">
        Search the produce catalog
        <div className="search-demo-input">
          <Search size={18} />
          <input
            className="field"
            value={prefix}
            maxLength={30}
            onChange={(e) => setPrefix(e.target.value)}
            placeholder="Try ap, gr, or pe"
          />
        </div>
      </label>
      <div className="prefix-path">
        <span>root</span>
        {prefix
          .toLowerCase()
          .split('')
          .map((letter, i) => (
            <span key={i}>{letter}</span>
          ))}
      </div>
      <ul className="autocomplete-results" aria-label="Prefix matches">
        {matches.slice(0, 8).map((word) => (
          <li key={word}>
            <button onClick={() => setPrefix(word)}>
              <b>{word.slice(0, prefix.length)}</b>
              {word.slice(prefix.length)}
            </button>
          </li>
        ))}
      </ul>
      <p className="demo-result" aria-live="polite">
        {matches.length
          ? `${matches.length} words share this prefix${matches.length > 8 ? ' (first 8 shown)' : ''}.`
          : 'No catalog entries share this prefix.'}
      </p>
      <p className="demo-footnote">
        A trie follows one edge for each prefix character, then visits matching words. Real search
        may add ranking, typo correction, locale handling, and usage limits.
      </p>
    </>
  );
}
const sessions = new Map([
  ['demo_7a2', { name: 'Maya', role: 'Learner' }],
  ['demo_9f4', { name: 'Sam', role: 'Learner' }],
  ['demo_3c1', { name: 'Aria', role: 'Editor' }],
]);
function SessionDemo() {
  const [token, setToken] = useState('demo_7a2'),
    [looked, setLooked] = useState('demo_7a2');
  const session = sessions.get(looked);
  return (
    <>
      <p className="muted">Fictional identifiers for a keyed-lookup demonstration.</p>
      <div className="demo-toolbar">
        <label className="grow">
          Session identifier
          <input
            className="field"
            value={token}
            maxLength={60}
            onChange={(e) => setToken(e.target.value)}
          />
        </label>
        <button className="button" onClick={() => setLooked(token.trim())}>
          Look up
        </button>
      </div>
      <div className="demo-actions">
        {[...sessions.keys()].map((key) => (
          <button
            className="demo-chip"
            key={key}
            onClick={() => {
              setToken(key);
              setLooked(key);
            }}
          >
            {key}
          </button>
        ))}
      </div>
      <div className="demo-result" aria-live="polite">
        {session ? (
          <>
            <Check size={19} />
            <div>
              <b>{session.name}</b>
              <p>{session.role} · Entry found with Map.get()</p>
            </div>
          </>
        ) : (
          <p>No entry exists for this identifier.</p>
        )}
      </div>
      <p className="demo-footnote">
        This demonstrates average O(1) keyed lookup, not authentication. Real sessions require
        cryptographically secure tokens, expiry, revocation, secure cookies, and server-side
        verification.
      </p>
    </>
  );
}
function PriorityDemo() {
  const [jobs, setJobs] = useState<PriorityJob[]>([
      { id: 1, name: 'Daily report', priority: 3 },
      { id: 2, name: 'Password reset email', priority: 1 },
      { id: 3, name: 'Image thumbnail', priority: 2 },
    ]),
    [name, setName] = useState(''),
    [priority, setPriority] = useState(2),
    [counter, setCounter] = useState(4),
    [last, setLast] = useState('');
  const ordered = useMemo(() => {
    const heap = new MinHeap();
    jobs.forEach((j) => heap.push(j));
    const sorted: PriorityJob[] = [];
    while (heap.items.length) sorted.push(heap.pop()!);
    return sorted;
  }, [jobs]);
  return (
    <>
      <div className="demo-toolbar">
        <label className="grow">
          Job name
          <input
            className="field"
            value={name}
            maxLength={60}
            onChange={(e) => setName(e.target.value)}
          />
        </label>
        <label>
          Priority
          <select
            className="field"
            value={priority}
            onChange={(e) => setPriority(Number(e.target.value))}
          >
            <option value={1}>1 · Urgent</option>
            <option value={2}>2 · Normal</option>
            <option value={3}>3 · Low</option>
          </select>
        </label>
        <button
          className="button button-secondary"
          disabled={!name.trim() || jobs.length >= 12}
          onClick={() => {
            setJobs((j) => [...j, { id: counter, name: name.trim(), priority }]);
            setCounter((c) => c + 1);
            setName('');
          }}
        >
          <Plus size={16} />
          Add job
        </button>
      </div>
      <ol className="demo-queue">
        {ordered.map((j) => (
          <li key={j.id}>
            <span className="priority-number">{j.priority}</span>
            <span>{j.name}</span>
            {ordered[0].id === j.id && <span className="badge">Next</span>}
          </li>
        ))}
      </ol>
      <button
        className="button"
        disabled={!jobs.length}
        onClick={() => {
          const heap = new MinHeap();
          jobs.forEach((j) => heap.push(j));
          const next = heap.pop()!;
          setJobs(heap.items);
          setLast(next.name);
        }}
      >
        Process highest priority
      </button>
      <p className="demo-result" aria-live="polite">
        {last
          ? `Last processed: ${last}`
          : 'Lower numbers run first. Equal priorities use arrival order.'}
      </p>
      <p className="demo-footnote">
        A min-heap supports insertion and removing the minimum in O(log n). The displayed list is
        ordered for readability. Production schedulers also need fairness to prevent starvation.
      </p>
    </>
  );
}
function PathDemo() {
  const [walls, setWalls] = useState(new Set([8, 9, 10, 16, 22, 28])),
    [path, setPath] = useState<number[]>([]),
    [searched, setSearched] = useState(false);
  return (
    <>
      <p className="muted">Tap a cell to add or remove a wall, then find a route from S to E.</p>
      <div className="path-grid" role="group" aria-label="6 by 6 unweighted path grid">
        {Array.from({ length: 36 }, (_, i) => (
          <button
            key={i}
            aria-label={`Row ${Math.floor(i / 6) + 1}, column ${(i % 6) + 1}: ${i === 0 ? 'start' : i === 35 ? 'end' : walls.has(i) ? 'wall' : path.includes(i) ? 'path' : 'open'}`}
            disabled={i === 0 || i === 35}
            className={`${walls.has(i) ? 'wall' : ''} ${path.includes(i) ? 'path' : ''} ${i === 0 || i === 35 ? 'endpoint' : ''}`}
            onClick={() => {
              setWalls((w) => {
                const next = new Set(w);
                if (next.has(i)) next.delete(i);
                else next.add(i);
                return next;
              });
              setPath([]);
              setSearched(false);
            }}
          >
            {i === 0 ? 'S' : i === 35 ? 'E' : path.includes(i) ? '·' : ''}
          </button>
        ))}
      </div>
      <div className="demo-actions">
        <button
          className="button"
          onClick={() => {
            setPath(shortestGridPath(6, 6, walls));
            setSearched(true);
          }}
        >
          Find shortest path
        </button>
        <button
          className="button button-secondary"
          onClick={() => {
            setWalls(new Set());
            setPath([]);
            setSearched(false);
          }}
        >
          Clear walls
        </button>
      </div>
      <p className="demo-result" aria-live="polite">
        {!searched
          ? 'Each move up, down, left, or right has equal cost.'
          : path.length
            ? `Shortest route: ${path.length - 1} moves. BFS explores distance one level at a time.`
            : 'No route exists. Remove a wall and try again.'}
      </p>
      <p className="demo-footnote">
        BFS gives shortest paths only when every edge has equal cost. Weighted travel times need a
        suitable algorithm such as Dijkstra’s.
      </p>
    </>
  );
}
function DistanceDemo() {
  const [a, setA] = useState('cat'),
    [b, setB] = useState('cart');
  const table = editDistance(a, b);
  return (
    <>
      <div className="demo-toolbar">
        <label className="grow">
          Original word
          <input
            className="field"
            value={a}
            maxLength={10}
            onChange={(e) => setA(e.target.value)}
          />
        </label>
        <label className="grow">
          New word
          <input
            className="field"
            value={b}
            maxLength={10}
            onChange={(e) => setB(e.target.value)}
          />
        </label>
      </div>
      <div className="dp-overflow">
        <table className="dp-table">
          <caption>Edit distance between every pair of prefixes</caption>
          <thead>
            <tr>
              <th scope="col">Prefix</th>
              <th scope="col">∅</th>
              {b.split('').map((c, i) => (
                <th key={i} scope="col">
                  {c}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {table.map((row, i) => (
              <tr key={i}>
                <th scope="row">{i ? a[i - 1] : '∅'}</th>
                {row.map((value, j) => (
                  <td key={j} className={i === a.length && j === b.length ? 'final' : ''}>
                    {value}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="demo-result" aria-live="polite">
        Minimum edits: <b>{table[a.length][b.length]}</b>. Each insertion, deletion, or substitution
        costs 1.
      </p>
      <p className="demo-footnote">
        Each cell reuses neighboring answers. This O(mn) table models simple character edits; full
        text comparison and human language matching need additional rules.
      </p>
    </>
  );
}

function ConnectivityDemo() {
  const [edges, setEdges] = useState<[number, number][]>([]),
    [a, setA] = useState(0),
    [b, setB] = useState(1);
  const parent = [0, 1, 2, 3, 4, 5],
    sizes = parent.map(() => 1);
  const find = (i: number) => {
    while (parent[i] !== i) i = parent[i];
    return i;
  };
  for (const [u, v] of edges) {
    let x = find(u),
      y = find(v);
    if (x !== y) {
      if (sizes[x] < sizes[y]) [x, y] = [y, x];
      parent[y] = x;
      sizes[x] += sizes[y];
    }
  }
  const roots = parent.map((_, i) => find(i));
  return (
    <>
      <p>Choose two stations and add a cable.</p>
      <div className="library-tools">
        {[a, b].map((v, i) => (
          <label key={i}>
            Station {i + 1}{' '}
            <select
              className="field"
              value={v}
              onChange={(e) => (i === 0 ? setA : setB)(Number(e.target.value))}
            >
              {parent.map((_, n) => (
                <option key={n}>{n}</option>
              ))}
            </select>
          </label>
        ))}
        <button className="button" onClick={() => setEdges([...edges, [a, b]])}>
          Add cable
        </button>
        <button className="button button-outline" onClick={() => setEdges([])}>
          Reset
        </button>
      </div>
      <div aria-live="polite">
        <strong>{new Set(roots).size} connected groups</strong>
        {[...new Set(roots)].map((r) => (
          <p key={r}>Stations {roots.flatMap((v, i) => (v === r ? [i] : [])).join(', ')}</p>
        ))}
      </div>
    </>
  );
}
export function RealWorldDemo({ applicationId }: { applicationId: string }) {
  const demos: Record<string, ComponentType> = {
    'network-connectivity': ConnectivityDemo,
    'product-pairs': PairFinder,
    'undo-redo': UndoDemo,
    'task-queue': QueueDemo,
    'rate-limiter': RateLimiter,
    'binary-search': BinaryDemo,
    autocomplete: AutocompleteDemo,
    'session-lookup': SessionDemo,
    'priority-scheduler': PriorityDemo,
    'shortest-path': PathDemo,
    'edit-distance': DistanceDemo,
    ...extraRealWorldDemos,
  };
  const Demo = demos[applicationId];
  return (
    <section className="real-world-demo" aria-label="Interactive real-world application">
      <div className="tool-heading">
        <span className="eyebrow">TRY IT IN PRACTICE</span>
        <span className="badge">
          <span className="live-dot" />
          Interactive demo
        </span>
      </div>
      {Demo ? (
        <Demo />
      ) : (
        <p className="muted">Explore the implementation example and project steps below.</p>
      )}
    </section>
  );
}

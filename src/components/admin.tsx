'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { LockKeyhole, FilePenLine, CheckCircle2, Eye, Plus, RefreshCw } from 'lucide-react';
type Kind = 'module' | 'topic' | 'lesson' | 'problem' | 'application' | 'project' | 'glossary';
type Item = {
  id: string;
  title?: string;
  term?: string;
  status: string;
  content?: Record<string, unknown>;
  definition?: string;
  topicId?: string;
  moduleId?: string;
  applicationId?: string;
};
const plural: Record<Kind, string> = {
  module: 'modules',
  topic: 'topics',
  lesson: 'lessons',
  problem: 'problems',
  application: 'applications',
  project: 'projects',
  glossary: 'glossary',
};
export function AdminPage() {
  const [data, setData] = useState<Record<string, Item[]> | null>(null);
  const [kind, setKind] = useState<Kind>('lesson');
  const [selected, setSelected] = useState<Item | null>(null);
  const [title, setTitle] = useState(''),
    [id, setId] = useState(''),
    [parentId, setParentId] = useState(''),
    [content, setContent] = useState('{}'),
    [error, setError] = useState(''),
    [message, setMessage] = useState('');
  const [busy, setBusy] = useState(false),
    [preview, setPreview] = useState(false),
    [creating, setCreating] = useState(false);
  const [testJson, setTestJson] = useState('');
  async function load() {
    try {
      const r = await fetch('/api/admin');
      const d = await r.json();
      if (!r.ok) throw new Error(d.error?.message || 'Administrator access is required.');
      setData(d);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Could not load curriculum administration.');
    }
  }
  useEffect(() => {
    void load();
  }, []);
  function select(item: Item) {
    setSelected(item);
    setTitle(item.title || item.term || '');
    setId(item.id);
    setContent(JSON.stringify(item.content || { definition: item.definition || '' }, null, 2));
    setParentId(item.topicId || item.moduleId || item.applicationId || '');
    setCreating(false);
    setPreview(false);
    setError('');
    setMessage('');
    setTestJson('');
  }
  async function save(status?: string) {
    setBusy(true);
    setError('');
    setMessage('');
    try {
      const parsed = JSON.parse(content);
      const r = await fetch('/api/admin', {
        method: creating ? 'POST' : 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          kind,
          id,
          title,
          parentId: parentId || undefined,
          content: parsed,
          ...(!creating ? { status: status || 'DRAFT' } : {}),
        }),
      });
      const d = await r.json();
      if (!r.ok) throw new Error(d.error?.message || 'Content could not be saved.');
      setSelected(d.item);
      setCreating(false);
      setMessage(
        d.item.status === 'PUBLISHED'
          ? 'Published. The updated content is available to learners on their next page load.'
          : `Saved as ${d.item.status.toLowerCase()}.`,
      );
      await load();
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Could not save this content.');
    } finally {
      setBusy(false);
    }
  }
  async function loadTests() {
    const r = await fetch(`/api/admin?kind=problem&id=${encodeURIComponent(id)}`);
    const d = await r.json();
    if (!r.ok) {
      setError(d.error?.message || 'Could not load tests.');
      return;
    }
    setTestJson(
      JSON.stringify(
        d.item?.testCases?.map((t: { input: string; expected: string; hidden: boolean }) => ({
          input: t.input,
          expected: t.expected,
          hidden: t.hidden,
        })) || [],
        null,
        2,
      ),
    );
  }
  async function saveTests() {
    setBusy(true);
    setError('');
    try {
      const r = await fetch('/api/admin/tests', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ problemId: id, tests: JSON.parse(testJson) }),
      });
      const d = await r.json();
      if (!r.ok) throw new Error(d.error?.message || 'Could not save tests.');
      setMessage('Tests validated and saved. The problem is now a draft for review.');
      await load();
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Could not save tests.');
    } finally {
      setBusy(false);
    }
  }
  if (!data)
    return (
      <section className="card empty-state">
        <LockKeyhole size={32} />
        <h1>
          {error
            ? 'This space is for content administrators.'
            : 'Opening curriculum administration…'}
        </h1>
        <p>{error || 'Checking your account permissions.'}</p>
        {error && (
          <>
            <Link href="/auth/signin" className="button">
              Sign in
            </Link>
            <button
              className="text-link"
              onClick={() => {
                setError('');
                void load();
              }}
            >
              Retry
            </button>
          </>
        )}
      </section>
    );
  const parentItems =
    kind === 'topic'
      ? data.modules
      : kind === 'lesson' || kind === 'problem'
        ? data.topics
        : kind === 'project'
          ? data.applications
          : [];
  return (
    <>
      <div className="page-head">
        <div>
          <span className="eyebrow">CURRICULUM STUDIO</span>
          <h1>Thoughtful content. Reviewed carefully.</h1>
          <p>Author a draft, check its content, then publish it for learners.</p>
        </div>
        <button className="button button-outline button-sm" onClick={() => void load()}>
          <RefreshCw size={14} />
          Refresh
        </button>
      </div>
      <div className="callout" style={{ marginBottom: 25 }}>
        <strong>Draft → Review → Published</strong>
        <p>
          Published edits affect the live curriculum. Saving an edit as a draft removes it from the
          public curriculum until it is reviewed and published again. Test cases are visible only
          here and on the server.
        </p>
      </div>
      <div className="admin-grid">
        <section className="card">
          <div className="section-head">
            <label className="field" style={{ flex: 1 }}>
              Content type
              <select
                value={kind}
                onChange={(e) => {
                  setKind(e.target.value as Kind);
                  setSelected(null);
                  setCreating(false);
                  setMessage('');
                }}
              >
                {Object.entries(plural).map(([k, v]) => (
                  <option key={k} value={k}>
                    {v[0].toUpperCase() + v.slice(1)}
                  </option>
                ))}
              </select>
            </label>
            <button
              className="button button-secondary button-sm"
              style={{ alignSelf: 'flex-end' }}
              onClick={() => {
                setCreating(true);
                setSelected(null);
                setId('');
                setTitle('');
                setContent('{}');
                setParentId('');
                setMessage('');
                setError('');
              }}
            >
              <Plus size={14} />
              Create draft
            </button>
          </div>
          <div className="admin-list">
            {data[plural[kind]].map((item) => (
              <button
                className="admin-item"
                style={{ width: '100%', textAlign: 'left' }}
                onClick={() => select(item)}
                key={item.id}
              >
                <div>
                  <h3>{item.title || item.term}</h3>
                  <small>{item.id}</small>
                </div>
                <span
                  className={`badge ${item.status === 'PUBLISHED' ? 'badge-green' : item.status === 'REVIEW' ? 'badge-gold' : ''}`}
                >
                  {item.status.toLowerCase()}
                </span>
              </button>
            ))}
          </div>
        </section>
        <section className="card">
          {selected || creating ? (
            <>
              <div className="section-head">
                <h3>{creating ? 'New content draft' : 'Edit content'}</h3>
                <button className="text-link" onClick={() => setPreview((v) => !v)}>
                  <Eye size={14} />
                  {preview ? 'Edit' : 'Preview'}
                </button>
              </div>
              {preview ? (
                <div className="stack">
                  <span className="badge">Content preview</span>
                  <h2>{title}</h2>
                  <pre className="lesson-code">{content}</pre>
                  <p className="small muted">
                    Verify the original examples, question answers, language templates, and
                    prerequisites before publishing. Public lesson and problem schemas are validated
                    on publication.
                  </p>
                </div>
              ) : (
                <div className="form-stack">
                  <label className="field">
                    Stable ID
                    <input
                      value={id}
                      onChange={(e) => setId(e.target.value)}
                      readOnly={!creating}
                      pattern="[a-z0-9][a-z0-9-]*"
                      placeholder="a-clear-content-id"
                    />
                  </label>
                  <label className="field">
                    Title
                    <input
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      maxLength={200}
                    />
                  </label>
                  {parentItems.length > 0 && (
                    <label className="field">
                      Parent
                      <select
                        value={parentId}
                        disabled={!creating}
                        onChange={(e) => setParentId(e.target.value)}
                      >
                        <option value="">Select parent</option>
                        {parentItems.map((p) => (
                          <option key={p.id} value={p.id}>
                            {p.title}
                          </option>
                        ))}
                      </select>
                    </label>
                  )}
                  <label className="field">
                    Structured content (JSON)
                    <textarea
                      value={content}
                      onChange={(e) => setContent(e.target.value)}
                      spellCheck={false}
                      style={{ minHeight: 320, fontFamily: 'monospace', fontSize: 12 }}
                    />
                    <small>
                      Use an existing entry as the schema reference. Include all required teaching
                      sections and language examples.
                    </small>
                  </label>
                </div>
              )}
              <div className="button-row" style={{ marginTop: 22 }}>
                <button
                  className="button button-secondary button-sm"
                  disabled={busy || !id || !title}
                  onClick={() => void save('DRAFT')}
                >
                  <FilePenLine size={14} />
                  {busy ? 'Saving…' : 'Save draft'}
                </button>
                {!creating && (
                  <>
                    <button
                      className="button button-outline button-sm"
                      disabled={busy}
                      onClick={() => void save('REVIEW')}
                    >
                      Submit for review
                    </button>
                    <button
                      className="button button-sm"
                      disabled={busy || selected?.status !== 'REVIEW'}
                      onClick={() => void save('PUBLISHED')}
                    >
                      <CheckCircle2 size={14} />
                      Publish
                    </button>
                  </>
                )}
              </div>
              {kind === 'problem' && !creating && (
                <details style={{ marginTop: 25 }}>
                  <summary className="text-link">Public and hidden test cases</summary>
                  <p className="small muted" style={{ marginTop: 12 }}>
                    Input and expected output must be valid JSON. Include at least one public and
                    one hidden test.
                  </p>
                  <button
                    className="button button-outline button-sm"
                    style={{ marginTop: 12 }}
                    onClick={() => void loadTests()}
                  >
                    Load test cases
                  </button>
                  {testJson && (
                    <div className="form-stack" style={{ marginTop: 15 }}>
                      <label className="field">
                        Test cases (JSON)
                        <textarea
                          value={testJson}
                          onChange={(e) => setTestJson(e.target.value)}
                          style={{ minHeight: 220, fontFamily: 'monospace', fontSize: 12 }}
                        />
                      </label>
                      <button
                        className="button button-secondary"
                        disabled={busy}
                        onClick={() => void saveTests()}
                      >
                        Validate and save tests
                      </button>
                    </div>
                  )}
                </details>
              )}
            </>
          ) : (
            <div className="empty-state">
              <FilePenLine size={29} />
              <h3>Choose something to shape.</h3>
              <p>
                Open an existing entry or create a new draft. Nothing becomes public until you
                publish it.
              </p>
            </div>
          )}
          {error && (
            <p className="form-error" role="alert" style={{ marginTop: 18 }}>
              {error}
            </p>
          )}
          {message && (
            <p className="form-success" role="status" style={{ marginTop: 18 }}>
              {message}
            </p>
          )}
        </section>
      </div>
    </>
  );
}

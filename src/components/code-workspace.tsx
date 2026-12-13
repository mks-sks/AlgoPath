'use client';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import { useEffect, useMemo, useRef, useState } from 'react';
import { javascript } from '@codemirror/lang-javascript';
import { python } from '@codemirror/lang-python';
import { EditorView } from '@codemirror/view';
import { oneDark } from '@codemirror/theme-one-dark';
import {
  Check,
  CheckCircle2,
  Clock3,
  Code2,
  LoaderCircle,
  Maximize2,
  Minimize2,
  Play,
  RotateCcw,
  Send,
  Terminal,
  XCircle,
} from 'lucide-react';
import { useLearner } from './learner-provider';
import { blindStarter } from '@/lib/blind';
import { cppSupport } from '@/lib/cpp-editor';
import type { Language, Problem } from '@/lib/types';
import './learning-tools.css';

const DraftEditor = dynamic(() => import('./draft-editor'), {
  ssr: false,
  loading: () => <div className="editor-loading">Loading the code editor…</div>,
});

interface TestResult {
  position: number;
  status: string;
  hidden: boolean;
  input?: string;
  expected?: string;
  actual?: string;
  error?: string;
  runtime?: number;
  memory?: number;
}

export interface JudgeResponse {
  independent?: boolean;
  submissionId: string;
  source?: string;
  language?: Language;
  status: 'queued' | 'running' | 'completed';
  verdict: string | null;
  passed: number;
  total: number;
  results?: TestResult[];
  error?: { code: string; message: string };
}

export interface EditorAssessment {
  id: string;
  drafts: Record<string, string>;
  save: (language: Language, source: string) => void;
  refresh: () => void;
}

export function CodeWorkspace({
  problem,
  blind = false,
  locked = false,
  boss = false,
  assessment,
  onSubmitted,
}: {
  problem: Problem;
  blind?: boolean;
  boss?: boolean;
  locked?: boolean;
  assessment?: EditorAssessment;
  onSubmitted?: (result: JudgeResponse) => void;
}) {
  const {
    state,
    saveDraft,
    rememberLanguage,
    recordSubmission,
    theme,
    syncStatus,
    ready,
    focus,
    setFocus,
  } = useLearner();
  const draftScope = boss ? 'boss' : blind ? 'shuffle' : undefined;
  const languageKey = (draftScope ?? 'practice') + ':' + problem.id;
  const [selection, setSelection] = useState<{ key: string; language: Language }>();
  const sessionKey = assessment?.id ?? languageKey;
  const drafts =
    assessment?.drafts ?? (draftScope ? state.practiceData?.blindDrafts : state.drafts);
  const prefix = !assessment && draftScope ? draftScope + ':' : '';
  const draftFor = (lang: Language) => drafts?.[prefix + problem.id + ':' + lang];
  // Older drafts predate the per-problem language preference.
  const previous = state.submissions.find((s) => s.problemId === problem.id)?.language;
  const fallback = [state.preferences.language, 'cpp', 'python', 'javascript'] as const;
  const language =
    (selection?.key === sessionKey ? selection.language : undefined) ??
    (!assessment ? state.practiceData?.draftLanguages?.[languageKey] : undefined) ??
    (previous && draftFor(previous) !== undefined ? previous : undefined) ??
    fallback.find(
      (lang) =>
        draftFor(lang) !== undefined &&
        draftFor(lang) !== (blind ? blindStarter(problem, lang) : problem.starter[lang]),
    ) ??
    state.preferences.language;
  function selectLanguage(next: Language) {
    setSelection({ key: sessionKey, language: next });
    if (!assessment) rememberLanguage(languageKey, next);
  }
  const [customInput, setCustomInput] = useState(problem.examples[0]?.input ?? '');
  const [activeCase, setActiveCase] = useState<'custom' | number>(0);
  const [busy, setBusy] = useState(false);
  const [mode, setMode] = useState<'run' | 'submit'>('run');
  const [result, setResult] = useState<JudgeResponse | null>(null);
  const [error, setError] = useState('');
  const [authRequired, setAuthRequired] = useState(false);
  const [tab, setTab] = useState<'tests' | 'console' | 'history'>('tests');
  const controller = useRef<AbortController | null>(null);

  const starterCode = blind ? blindStarter(problem, language) : problem.starter[language];
  const key = problem.id + ':' + language;
  const save = (value: string) => {
    if (selection?.key !== sessionKey) selectLanguage(language);
    if (assessment) assessment.save(language, value);
    else saveDraft(problem.id, language, value, draftScope);
  };
  const source = draftFor(language) ?? starterCode;

  useEffect(() => () => controller.current?.abort(), []);
  useEffect(() => {
    controller.current?.abort();
    setResult(null);
    setError('');
    setActiveCase(0);
    setCustomInput(problem.examples[0]?.input ?? '');
  }, [problem.id, problem.examples]);

  const extensions = useMemo(() => {
    const langExt =
      language === 'python' ? [python()] : language === 'cpp' ? cppSupport() : [javascript()];
    return [
      ...langExt,
      EditorView.contentAttributes.of({ 'aria-label': `${language} solution code` }),
    ];
  }, [language]);

  const useCustom = activeCase === 'custom';

  async function execute(nextMode: 'run' | 'submit') {
    controller.current?.abort();
    controller.current = new AbortController();
    const signal = controller.current.signal;
    setBusy(true);
    setMode(nextMode);
    setError('');
    setAuthRequired(false);
    setResult(null);
    setTab('tests');
    try {
      const response = await fetch('/api/judge', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          problemId: problem.id,
          language,
          source,
          mode: nextMode,
          assessmentId: assessment?.id,
          practiceSession: blind || undefined,
          boss: boss || undefined,
          ...(useCustom && nextMode === 'run' ? { customInput } : {}),
        }),
        signal,
      });
      let data: JudgeResponse = await response.json();
      if (!response.ok) {
        setAuthRequired(response.status === 401);
        throw new Error(
          data.error?.message || 'The code execution service is unavailable. Your draft is saved.',
        );
      }
      setResult(data);
      if (nextMode === 'submit')
        recordSubmission({
          id: data.submissionId,
          problemId: problem.id,
          language,
          verdict: 'Pending',
          passed: 0,
          total: data.total,
          createdAt: new Date().toISOString(),
        });
      for (let attempt = 0; data.status !== 'completed' && attempt < 100; attempt++) {
        await new Promise<void>((resolve, reject) => {
          const abort = () => {
            clearTimeout(timer);
            reject(new DOMException('Aborted', 'AbortError'));
          };
          const timer = setTimeout(() => {
            signal.removeEventListener('abort', abort);
            resolve();
          }, 1200);
          signal.addEventListener('abort', abort, { once: true });
        });
        const poll = await fetch(
          `/api/judge?id=${encodeURIComponent(data.submissionId)}${blind ? '&arena=1' : ''}`,
          {
            signal,
          },
        );
        data = await poll.json();
        if (!poll.ok)
          throw new Error(
            data.error?.message ||
              'Could not retrieve the execution result. Retry from submission history.',
          );
        setResult(data);
      }
      if (data.status !== 'completed')
        throw new Error(
          'The judge is taking longer than expected. Your submission is still processing; check again shortly.',
        );
      assessment?.refresh();
      if (nextMode === 'submit' && data.verdict) {
        recordSubmission({
          id: data.submissionId,
          problemId: problem.id,
          language,
          verdict: data.verdict,
          independent: data.independent,
          passed: data.passed,
          total: data.total,
          createdAt: new Date().toISOString(),
        });
        onSubmitted?.(data);
      }
    } catch (e) {
      if (e instanceof Error && e.name !== 'AbortError') setError(e.message);
    } finally {
      setBusy(false);
    }
  }

  async function inspectSubmission(
    id: string,
    savedLanguage: Language = language,
    savedMode: 'run' | 'submit' = 'submit',
  ) {
    setBusy(true);
    setError('');
    setTab('tests');
    setMode(savedMode);
    setResult(null);
    controller.current?.abort();
    const request = new AbortController();
    controller.current = request;
    try {
      const response = await fetch(
        `/api/judge?id=${encodeURIComponent(id)}&code=1${blind ? '&arena=1' : ''}`,
        {
          signal: AbortSignal.any([request.signal, AbortSignal.timeout(20000)]),
          cache: 'no-store',
        },
      );
      const data: JudgeResponse = await response.json();
      if (request.signal.aborted) return;
      if (!response.ok) throw new Error(data.error?.message || 'Could not load this submission.');
      setResult(data);
      if (
        savedMode === 'submit' &&
        state.submissions.find((s) => s.id === id)?.verdict === 'Pending' &&
        data.status === 'completed' &&
        data.verdict
      )
        recordSubmission({
          id: data.submissionId,
          problemId: problem.id,
          language: savedLanguage,
          verdict: data.verdict,
          independent: data.independent,
          passed: data.passed,
          total: data.total,
          createdAt:
            state.submissions.find((item) => item.id === id)?.createdAt ?? new Date().toISOString(),
        });
    } catch (e) {
      if (!request.signal.aborted)
        setError(e instanceof Error ? e.message : 'Could not load this submission.');
    } finally {
      setBusy(false);
    }
  }

  const history = state.submissions.filter((s) => s.problemId === problem.id);
  const accepted = result?.verdict === 'Accepted';
  const executed = result?.verdict === 'Executed';
  const ext = language === 'python' ? 'py' : language === 'cpp' ? 'cpp' : 'js';
  const formatLabel =
    problem.format === 'function'
      ? 'Function'
      : problem.format === 'stdio'
        ? 'Standard I/O'
        : 'JSON';

  const firstCompileOrRuntimeError = result?.results?.find(
    (r) =>
      !r.hidden &&
      r.error &&
      [
        'Compilation Error',
        'Runtime Error',
        'Memory Limit Exceeded',
        'Time Limit Exceeded',
      ].includes(r.status),
  );

  const selectedTestResult =
    typeof activeCase === 'number'
      ? result?.results?.find((r) => !r.hidden && r.position === activeCase)
      : result?.results?.[0];

  const maxRuntime =
    result?.results?.reduce<number | null>(
      (best, r) => (typeof r.runtime === 'number' ? Math.max(best ?? 0, r.runtime) : best),
      null,
    ) ?? null;
  const maxMemory =
    result?.results?.reduce<number | null>(
      (best, r) => (typeof r.memory === 'number' ? Math.max(best ?? 0, r.memory) : best),
      null,
    ) ?? null;

  return (
    <section
      className={`code-workspace ${focus ? 'code-workspace-focus' : ''}`}
      aria-label="Coding workspace"
    >
      <div className="editor-toolbar">
        <div className="editor-file">
          <Code2 size={17} />
          <span>solution.{ext}</span>
          <span className="badge">{formatLabel}</span>
          <span className="draft-saved">
            {syncStatus !== 'error' && <Check size={13} />}{' '}
            {syncStatus === 'error'
              ? 'Check save status'
              : syncStatus === 'saving'
                ? 'Syncing…'
                : 'Autosaved'}
          </span>
        </div>
        <div className="editor-options">
          <label className="sr-only" htmlFor={`language-${problem.id}`}>
            Programming language
          </label>
          <select
            id={`language-${problem.id}`}
            value={language}
            disabled={!ready || busy}
            onChange={(e) => selectLanguage(e.target.value as Language)}
          >
            <option value="cpp">C++17</option>
            <option value="python">Python</option>
            <option value="javascript">JavaScript</option>
          </select>
          <button
            className="tool-icon-button"
            aria-label="Reset to starter code"
            title="Reset to starter code"
            disabled={!ready || busy}
            onClick={() => {
              if (
                source !== starterCode &&
                window.confirm('Replace your current draft with the starter code?')
              ) {
                save(starterCode);
              }
            }}
          >
            <RotateCcw size={16} />
          </button>
          <button
            className="tool-icon-button"
            aria-label={focus ? 'Exit focus mode' : 'Focus mode'}
            title={focus ? 'Exit focus mode' : 'Focus mode'}
            onClick={() => setFocus(!focus)}
          >
            {focus ? <Minimize2 size={16} /> : <Maximize2 size={16} />}
          </button>
        </div>
      </div>

      <div className="editor-surface">
        {ready ? (
          <DraftEditor
            key={`${assessment?.id ?? draftScope ?? 'practice'}:${key}`}
            source={source}
            height={focus ? '58vh' : '440px'}
            theme={theme === 'dark' ? oneDark : 'light'}
            extensions={extensions}
            onSave={save}
          />
        ) : (
          <div className="editor-loading">Loading your saved drafts…</div>
        )}
      </div>

      <div className="editor-actions sticky-actions">
        <div className="case-pills" role="tablist" aria-label="Test cases">
          {problem.examples.map((_, i) => {
            const caseRes = result?.results?.find((r) => !r.hidden && r.position === i);
            return (
              <button
                key={i}
                role="tab"
                aria-selected={activeCase === i}
                className={`case-pill ${activeCase === i ? 'active' : ''} ${caseRes ? (caseRes.status === 'Accepted' ? 'pass' : 'fail') : ''}`}
                onClick={() => setActiveCase(i)}
              >
                Case {i + 1}
              </button>
            );
          })}
          <button
            role="tab"
            aria-selected={useCustom}
            className={`case-pill ${useCustom ? 'active' : ''}`}
            onClick={() => setActiveCase('custom')}
          >
            Custom
          </button>
        </div>
        <div className="action-buttons">
          <button
            className="button button-secondary"
            disabled={busy || !ready}
            onClick={() => execute('run')}
          >
            {busy && mode === 'run' ? (
              <LoaderCircle className="spin" size={16} />
            ) : (
              <Play size={16} />
            )}
            Run code
          </button>
          <button className="button" disabled={busy || !ready} onClick={() => execute('submit')}>
            {busy && mode === 'submit' ? (
              <LoaderCircle className="spin" size={16} />
            ) : (
              <Send size={16} />
            )}
            Submit solution
          </button>
        </div>
      </div>

      {useCustom && (
        <div className="custom-input-box">
          <div className="custom-input-head">
            <label htmlFor={`custom-in-${problem.id}`}>Custom input (Run code only)</label>
            <div className="button-row" style={{ gap: 8 }}>
              {problem.examples.map((ex, i) => (
                <button
                  key={i}
                  type="button"
                  className="text-link small"
                  onClick={() => setCustomInput(ex.input)}
                >
                  Load Case {i + 1}
                </button>
              ))}
            </div>
          </div>
          <textarea
            id={`custom-in-${problem.id}`}
            className="field"
            value={customInput}
            onChange={(e) => setCustomInput(e.target.value)}
            maxLength={10000}
            spellCheck={false}
            rows={3}
          />
          <span className="muted small">
            {problem.format === 'function'
              ? 'Enter JSON object fields (e.g. {"nums":[1,2]}) or one argument per line.'
              : 'Passed directly to standard input (cin / sys.stdin).'}
          </span>
        </div>
      )}

      <div className="result-tabs" role="tablist" aria-label="Code execution results">
        {(locked
          ? (['tests', 'console'] as const)
          : (['tests', 'console', 'history'] as const)
        ).map((item) => (
          <button
            key={item}
            role="tab"
            id={`result-tab-${problem.id}-${item}`}
            aria-controls={`code-result-panel-${problem.id}`}
            tabIndex={tab === item ? 0 : -1}
            aria-selected={tab === item}
            onKeyDown={(event) => {
              if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
                event.preventDefault();
                const tabs: ('tests' | 'console' | 'history')[] = locked
                  ? ['tests', 'console']
                  : ['tests', 'console', 'history'];
                const next =
                  tabs[
                    (tabs.indexOf(item) + (event.key === 'ArrowRight' ? 1 : tabs.length - 1)) %
                      tabs.length
                  ];
                setTab(next);
                document.getElementById(`result-tab-${problem.id}-${next}`)?.focus();
              }
            }}
            onClick={() => setTab(item)}
          >
            {item === 'tests' ? (
              <CheckCircle2 size={15} />
            ) : item === 'console' ? (
              <Terminal size={15} />
            ) : (
              <Clock3 size={15} />
            )}
            {{ tests: 'Test results', console: 'Console', history: 'Submissions' }[item]}
            {item === 'history' && history.length > 0 && <span>{history.length}</span>}
          </button>
        ))}
      </div>

      <div
        className="result-panel"
        aria-busy={busy || !ready}
        id={`code-result-panel-${problem.id}`}
        role="tabpanel"
        aria-labelledby={`result-tab-${problem.id}-${tab}`}
      >
        {error && (
          <div className="execution-error" role="alert">
            <XCircle size={19} />
            <div>
              <b>{authRequired ? 'Sign in to run code' : 'Execution could not complete'}</b>
              <p>{error}</p>
              {authRequired && <Link href="/auth/signin">Sign in to your account</Link>}
              <small>
                Your code remains saved on this device. No test verdict has been awarded.
              </small>
            </div>
          </div>
        )}

        {tab === 'tests' && (
          <>
            {!ready && (
              <p role="status" className="muted">
                Loading your saved drafts…
              </p>
            )}
            {ready &&
              !result &&
              !error &&
              typeof activeCase === 'number' &&
              problem.examples[activeCase] && (
                <div className="case-preview">
                  <dl>
                    <dt>Sample Input (Case {activeCase + 1})</dt>
                    <dd>
                      <pre>{problem.examples[activeCase].input}</pre>
                    </dd>
                    <dt>Expected Output</dt>
                    <dd>
                      <pre>{problem.examples[activeCase].output}</pre>
                    </dd>
                  </dl>
                </div>
              )}
            {ready && !result && !error && useCustom && (
              <div className="result-empty">
                <Terminal size={22} />
                <b>Custom test ready</b>
                <p>Click Run code to execute against your custom input.</p>
              </div>
            )}
            {result && (
              <>
                <div
                  className={`verdict ${accepted ? 'accepted' : executed ? 'executed' : result.verdict ? 'failed' : ''}`}
                >
                  {busy ? (
                    <LoaderCircle className="spin" size={20} />
                  ) : accepted || executed ? (
                    <CheckCircle2 size={20} />
                  ) : result.verdict ? (
                    <XCircle size={20} />
                  ) : (
                    <Clock3 size={20} />
                  )}
                  <div style={{ flex: 1 }}>
                    <b>
                      {result.verdict ||
                        (result.status === 'queued' ? 'Queued for execution' : 'Running tests…')}
                    </b>
                    <span>
                      {result.status !== 'completed'
                        ? 'Waiting for the judge'
                        : executed
                          ? 'Custom input executed · no correctness verdict'
                          : `${result.passed} of ${result.total} tests passed${mode === 'run' ? ' · Sample run' : ' · Submission'}`}
                    </span>
                  </div>
                  {(maxRuntime !== null || maxMemory !== null) && (
                    <div className="verdict-metrics">
                      {maxRuntime !== null && (
                        <span className="badge">{Math.round(maxRuntime * 1000)} ms</span>
                      )}
                      {maxMemory !== null && <span className="badge">{maxMemory} KB</span>}
                    </div>
                  )}
                </div>

                {result.source !== undefined && result.language && (
                  <section className="submitted-code" aria-label="Submitted code">
                    <strong>
                      {mode === 'submit' ? 'Submitted code' : 'Run code'} ·{' '}
                      {result.language === 'cpp'
                        ? 'C++17'
                        : result.language === 'python'
                          ? 'Python'
                          : 'JavaScript'}
                    </strong>
                    <pre tabIndex={0}>
                      <code>{result.source}</code>
                    </pre>
                    {!assessment && (
                      <button
                        className="button button-outline button-sm"
                        disabled={!ready || busy}
                        onClick={() => {
                          const { language: lang, source: code } = result;
                          if (!lang || code === undefined) return;
                          const draft = draftFor(lang);
                          if (
                            draft !== undefined &&
                            draft !== code &&
                            !window.confirm(
                              'Replace your current ' + lang + ' draft with this code?',
                            )
                          )
                            return;
                          selectLanguage(lang);
                          saveDraft(problem.id, lang, code, draftScope);
                        }}
                      >
                        Load into editor
                      </button>
                    )}
                  </section>
                )}
                {firstCompileOrRuntimeError && (
                  <pre className="tool-error" style={{ marginBottom: 12 }}>
                    {firstCompileOrRuntimeError.error}
                  </pre>
                )}

                {selectedTestResult && !selectedTestResult.hidden && (
                  <div className="case-comparison">
                    <dl>
                      <dt>Input</dt>
                      <dd>
                        <pre>{selectedTestResult.input ?? '—'}</pre>
                      </dd>
                      <dt>Expected</dt>
                      <dd>
                        <pre>{selectedTestResult.expected ?? 'Custom run: no expected output'}</pre>
                      </dd>
                      <dt>Your output</dt>
                      <dd>
                        <pre
                          className={
                            selectedTestResult.status === 'Accepted'
                              ? 'output-match'
                              : selectedTestResult.status === 'Wrong Answer'
                                ? 'output-mismatch'
                                : ''
                          }
                        >
                          {selectedTestResult.actual || '(no output)'}
                        </pre>
                      </dd>
                    </dl>
                  </div>
                )}

                {result.results?.map((test) => (
                  <details className="test-result" key={test.position}>
                    <summary>
                      <span>
                        Test {test.position + 1}
                        {test.hidden ? ' · Hidden' : ''}
                      </span>
                      <span>
                        {test.status}
                        {typeof test.runtime === 'number'
                          ? ` · ${Math.round(test.runtime * 1000)}ms`
                          : ''}
                      </span>
                    </summary>
                    {!test.hidden && (
                      <>
                        <dl>
                          <dt>Input</dt>
                          <dd>
                            <pre>{test.input ?? '—'}</pre>
                          </dd>
                          <dt>Expected</dt>
                          <dd>
                            <pre>{test.expected ?? 'Custom run: no expected output'}</pre>
                          </dd>
                          <dt>Your output</dt>
                          <dd>
                            <pre>{test.actual ?? '(no output)'}</pre>
                          </dd>
                        </dl>
                        {test.error && <pre className="tool-error">{test.error}</pre>}
                      </>
                    )}
                    {test.hidden && (
                      <p className="muted">
                        This test’s data stays private so the assessment measures your solution.
                      </p>
                    )}
                    <p className="muted">
                      {typeof test.runtime === 'number' ? `${test.runtime}s` : ''}
                      {typeof test.memory === 'number' ? ` · ${test.memory} KB` : ''}
                    </p>
                  </details>
                ))}
                {result.status !== 'completed' && !busy && (
                  <button
                    className="button button-secondary"
                    onClick={() => inspectSubmission(result.submissionId, language, mode)}
                  >
                    Check execution status
                  </button>
                )}
                {result.verdict && !accepted && !executed && (
                  <p className="debug-suggestion">
                    Try tracing the first failing example by hand. Compare the expected output with
                    what your program actually returned.
                  </p>
                )}
              </>
            )}
          </>
        )}

        {tab === 'console' && (
          <pre className="console-output">
            {result?.results
              ?.filter((r) => !r.hidden)
              .map((r) =>
                [
                  r.actual ? `stdout: ${r.actual}` : '',
                  r.error ? `stderr/compiler:\n${r.error}` : '',
                ]
                  .filter(Boolean)
                  .join('\n'),
              )
              .filter(Boolean)
              .join('\n\n') ||
              'Console output and compiler diagnostics will appear after running your code.'}
          </pre>
        )}

        {tab === 'history' &&
          (history.length ? (
            <div className="submission-list">
              {history.map((s) => (
                <div key={s.id}>
                  <b className={s.verdict === 'Accepted' ? 'success-text' : ''}>{s.verdict}</b>
                  <span>
                    {s.language === 'cpp' ? 'C++17' : s.language} · {s.passed}/{s.total}
                  </span>
                  <time dateTime={s.createdAt}>
                    {new Date(s.createdAt).toLocaleDateString(undefined, {
                      month: 'short',
                      day: 'numeric',
                    })}
                  </time>
                  <button
                    className="submission-view"
                    disabled={busy}
                    onClick={() => inspectSubmission(s.id, s.language)}
                  >
                    View code
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <p className="muted">
              No submitted solutions yet. Running sample code does not create a formal submission.
            </p>
          ))}
      </div>
    </section>
  );
}

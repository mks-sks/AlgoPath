'use client';
import { useEffect, useState } from 'react';
import {
  BookOpen,
  ChevronDown,
  Lightbulb,
  LoaderCircle,
  MessageCircle,
  Send,
  Sparkles,
} from 'lucide-react';
import { useLearner } from './learner-provider';
import type { Language } from '@/lib/types';
import './learning-tools.css';
const modes = [
  ['explain', 'Explain simply'],
  ['think', 'Help me think'],
  ['hint', 'Give a hint'],
  ['debug', 'Debug with me'],
  ['code', 'Explain my code'],
  ['complexity', 'Complexity analysis'],
  ['example', 'Another example'],
  ['real-world', 'Real-world explanation'],
] as const;
export function Mentor({
  contextId,
  code,
  error,
  language,
}: {
  contextId: string;
  code?: string;
  error?: string;
  language?: Language;
}) {
  const { state, recordHint, ready } = useLearner();
  const [open, setOpen] = useState(false),
    [mode, setMode] = useState<string>('hint'),
    [message, setMessage] = useState(''),
    [loading, setLoading] = useState(false),
    [failure, setFailure] = useState('');
  const [responses, setResponses] = useState<
    { source: string; message: string; question: string }[]
  >([]);
  const [level, setLevel] = useState(1);
  useEffect(() => {
    setResponses([]);
    setLevel(1);
    setFailure('');
    setMessage('');
  }, [contextId]);
  async function ask() {
    setLoading(true);
    setFailure('');
    const question = message.trim() || modes.find((m) => m[0] === mode)?.[1] || 'Help me think';
    try {
      const response = await fetch('/api/mentor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contextId,
          mode,
          message: message.trim() || undefined,
          code: code?.slice(0, 20000),
          error: error?.slice(0, 5000),
          language: language ?? state.preferences.language,
          hintLevel: level,
        }),
        signal: AbortSignal.timeout(25000),
      });
      const data = await response.json();
      if (!response.ok)
        throw new Error(
          data.error?.message ||
            'The mentor is unavailable. You can still use the lesson examples and authored problem hints.',
        );
      setResponses((r) => [...r, { source: data.source, message: data.message, question }]);
      setMessage('');
      if (mode === 'hint') {
        setLevel((n) => Math.min(n + 1, 5));
        recordHint(contextId);
      }
    } catch (e) {
      setFailure(e instanceof Error ? e.message : 'Could not connect to the mentor.');
    } finally {
      setLoading(false);
    }
  }
  return (
    <aside className="mentor">
      <button className="mentor-toggle" onClick={() => setOpen(!open)} aria-expanded={open}>
        <span className="mentor-symbol">
          <Sparkles size={19} />
        </span>
        <span>
          <b>Your learning companion</b>
          <small>A little guidance, when you need it.</small>
        </span>
        <ChevronDown size={18} className={open ? 'rotated' : ''} />
      </button>
      {open && (
        <div className="mentor-body">
          <p className="muted">
            Start with a question or a small hint. Authored guidance is available when AI isn’t
            connected.
          </p>
          <label className="demo-label">
            How can I help?
            <select className="field" value={mode} onChange={(e) => setMode(e.target.value)}>
              {modes.map(([value, label]) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </select>
          </label>
          <div className="mentor-conversation" aria-live="polite">
            {responses.map((r, i) => (
              <div className="mentor-response" key={i}>
                <p className="mentor-question">
                  <MessageCircle size={15} />
                  {r.question}
                </p>
                <span className="mentor-source">
                  {r.source === 'ai' ? <Sparkles size={13} /> : <BookOpen size={13} />}{' '}
                  {r.source === 'ai'
                    ? 'AI guidance · verify with tests'
                    : 'Authored learning guidance'}
                </span>
                <p>{r.message}</p>
              </div>
            ))}
          </div>
          <label className="sr-only" htmlFor={`mentor-question-${contextId}`}>
            Your question
          </label>
          <textarea
            id={`mentor-question-${contextId}`}
            className="field"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            maxLength={2000}
            placeholder="What part feels unclear? (optional)"
          />
          {failure && (
            <p role="alert" className="tool-error">
              {failure}
            </p>
          )}
          <button className="button button-secondary" disabled={loading || !ready} onClick={ask}>
            {loading ? (
              <LoaderCircle size={16} className="spin" />
            ) : mode === 'hint' ? (
              <Lightbulb size={16} />
            ) : (
              <Send size={16} />
            )}{' '}
            {loading ? 'Thinking…' : mode === 'hint' ? 'Get a small hint' : 'Get guidance'}
          </button>
          {code && code.length > 20000 && (
            <p className="demo-footnote">
              The mentor sees the first 20,000 characters of this draft. Shorten the example for
              focused help.
            </p>
          )}
          <p className="demo-footnote">
            Guidance helps your reasoning. Only deterministic tests can judge a submitted solution.
          </p>
        </div>
      )}
    </aside>
  );
}

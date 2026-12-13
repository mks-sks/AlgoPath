'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Check,
  ChevronLeft,
  ChevronRight,
  Code2,
  Flag,
  Lightbulb,
  StickyNote,
  Trash2,
} from 'lucide-react';
import { pathStages, topicEvidence } from '@/lib/practice-engine';
import { lessonHref } from '@/lib/progress';
import type { Language, Question } from '@/lib/types';
import { CodeWorkspace } from './code-workspace';
import { useCurriculum } from './curriculum-provider';
import { useLearner } from './learner-provider';
import { Mentor } from './mentor';
import { RealWorldDemo } from './real-world-demo';
import { Visualizer } from './visualizer';

const applicationForTopic: Record<string, string> = {
  'programming-basics': 'task-queue',
  'cpp-fundamentals': 'priority-scheduler',
  complexity: 'binary-search',
  arrays: 'product-pairs',
  matrices: 'shortest-path',
  strings: 'autocomplete',
  'two-sum': 'session-lookup',
  'linked-lists': 'lru-cache',
  stacks: 'undo-redo',
  'monotonic-stacks': 'sensor-analytics',
  queues: 'task-queue',
  'linear-search': 'product-pairs',
  sorting: 'priority-scheduler',
  'binary-search': 'binary-search',
  recursion: 'file-traversal',
  'bit-manipulation': 'session-lookup',
  'two-pointers': 'product-pairs',
  'sliding-window': 'sensor-analytics',
  'prefix-sums': 'rate-limiter',
  greedy: 'priority-scheduler',
  backtracking: 'file-traversal',
  trees: 'binary-search',
  heaps: 'priority-scheduler',
  tries: 'autocomplete',
  'graph-traversal': 'shortest-path',
  'shortest-paths': 'shortest-path',
  'union-find': 'network-connectivity',
  'dynamic-programming': 'resource-allocation',
  'advanced-graphs': 'network-connectivity',
  'range-trees': 'range-dashboard',
  'advanced-strings': 'autocomplete',
  'interview-patterns': 'lru-cache',
  'oa-readiness': 'priority-scheduler',
};

export function QuestionCheck({
  question,
  buttonLabel = 'Check my understanding',
  onAnswer,
}: {
  question: Question;
  buttonLabel?: string;
  onAnswer: (correct: boolean) => void;
}) {
  const [selection, setSelection] = useState<number | null>(null);
  const [result, setResult] = useState<boolean | null>(null);
  return (
    <div>
      <h3>{question.prompt}</h3>
      <div className="question-options" role="group" aria-label="Answer choices">
        {question.options.map((option, i) => (
          <button
            key={option}
            className={`question-option ${selection === i ? 'selected' : ''} ${
              result !== null && selection === i ? (result ? 'correct' : 'incorrect') : ''
            }`}
            aria-pressed={selection === i}
            onClick={() => {
              setSelection(i);
              setResult(null);
            }}
          >
            <span>{String.fromCharCode(65 + i)}</span>
            {option}
          </button>
        ))}
      </div>
      <button
        className="button button-secondary"
        disabled={selection === null || result === true}
        onClick={() => {
          const correct = selection === question.answer;
          setResult(correct);
          onAnswer(correct);
        }}
      >
        {buttonLabel}
      </button>
      {result !== null && (
        <div
          className={result ? 'form-success' : 'form-error'}
          role="status"
          style={{ marginTop: 18 }}
        >
          <strong>{result ? 'You’ve got it.' : 'Let’s think this through.'}</strong>
          <p>{question.explanation}</p>
          {!result && <p>Choose another answer and try again.</p>}
        </div>
      )}
    </div>
  );
}

export function NotesPanel({ contextId }: { contextId: string }) {
  const { state, ready, addNote, deleteNote } = useLearner();
  const [text, setText] = useState('');
  const [saved, setSaved] = useState(false);
  return (
    <section className="card side-card">
      <div className="section-head" style={{ marginBottom: 0 }}>
        <h3>My learning notes</h3>
        <StickyNote size={17} className="muted" />
      </div>
      <p style={{ marginTop: 10 }}>A thought in your own words is worth keeping.</p>
      <div className="note-editor">
        <label className="sr-only" htmlFor={`note-${contextId}`}>
          Your learning note
        </label>
        <textarea
          id={`note-${contextId}`}
          className="input"
          placeholder="Something clicked when…"
          value={text}
          maxLength={5000}
          onChange={(e) => {
            setText(e.target.value);
            setSaved(false);
          }}
        />
        <button
          className="button button-secondary button-sm"
          disabled={!ready || !text.trim()}
          onClick={() => {
            addNote(contextId, text);
            setText('');
            setSaved(true);
          }}
        >
          Save note
        </button>
        {saved && (
          <p className="small" style={{ color: 'var(--accent)', marginTop: 10 }} role="status">
            Note saved.
          </p>
        )}
      </div>
      {state.notes
        .filter((n) => n.contextId === contextId)
        .slice(0, 5)
        .map((n) => (
          <div className="saved-note" key={n.id}>
            <div className="note-head">
              <small>
                {new Date(n.updatedAt).toLocaleDateString(undefined, {
                  month: 'short',
                  day: 'numeric',
                })}
              </small>
              <button aria-label="Delete note" disabled={!ready} onClick={() => deleteNote(n.id)}>
                <Trash2 size={13} />
              </button>
            </div>
            <p>{n.text}</p>
          </div>
        ))}
    </section>
  );
}

function langLabel(lang: Language) {
  return lang === 'cpp' ? 'C++17' : lang === 'python' ? 'Python' : 'JavaScript';
}

export function LessonReader({
  topicId,
  lessonId,
}: {
  topicId: string;
  lessonId: string;
  initialMission?: number;
}) {
  const { lessons, topics, problems, applications, glossary, loading } = useCurriculum();
  const { state, ready, savePosition, recordAnswer, completeLesson } = useLearner();

  const topic = topics.find((t) => t.id === topicId);
  const topicLessons = topic
    ? topic.lessonIds.flatMap((id) => lessons.filter((l) => l.id === id))
    : [];
  const lesson = lessons.find((l) => l.id === lessonId && l.topicId === topicId);

  const [codeLang, setCodeLang] = useState<Language>(state.preferences.language);
  const [openTool, setOpenTool] = useState<'none' | 'glossary' | 'notes' | 'companion'>('none');
  const [celebrate, setCelebrate] = useState(false);

  useEffect(() => {
    setCodeLang(state.preferences.language);
  }, [state.preferences.language]);

  useEffect(() => {
    setCelebrate(false);
    setOpenTool('none');
  }, [lessonId]);

  const record = state.lessons[lessonId];

  useEffect(() => {
    if (ready && !record) savePosition(lessonId, 0);
  }, [ready, record, lessonId, savePosition]);

  if (!lesson || !topic) {
    return (
      <div className="card empty-state" role="status">
        <BookOpen size={29} />
        <h1>{loading ? 'Opening this topic…' : 'Topic not found.'}</h1>
        <Link href="/learn" className="button">
          Back to Learn
        </Link>
      </div>
    );
  }

  const orderedTopics = pathStages(topics).flatMap((s) => s.topics);
  const topicPos = orderedTopics.findIndex((t) => t.id === topicId);
  const prevTopic = topicPos > 0 ? orderedTopics[topicPos - 1] : undefined;
  const nextTopic =
    topicPos >= 0 && topicPos + 1 < orderedTopics.length ? orderedTopics[topicPos + 1] : undefined;

  const subtopicIndex = topicLessons.findIndex((l) => l.id === lessonId);
  const prevSubtopic = subtopicIndex > 0 ? topicLessons[subtopicIndex - 1] : undefined;
  const nextSubtopic =
    subtopicIndex >= 0 && subtopicIndex + 1 < topicLessons.length
      ? topicLessons[subtopicIndex + 1]
      : undefined;

  const prevTargetLesson =
    prevSubtopic ??
    (prevTopic?.lessonIds.length
      ? lessons.find((l) => l.id === prevTopic.lessonIds[prevTopic.lessonIds.length - 1])
      : undefined);

  const ev = topicEvidence(topic, problems, state);
  const problem =
    problems.find((p) => p.id === lesson.problemId) ??
    ev.tasks[0] ??
    problems.find((p) => p.topicId === topic.id);

  const solvedIds = new Set(
    state.submissions.filter((s) => s.verdict === 'Accepted').map((s) => s.problemId),
  );
  const practiceProblems = ev.tasks.filter((p) => !p.isBoss);
  const mappedAppId =
    problem?.applicationId ||
    ev.tasks.find((p) => p.applicationId)?.applicationId ||
    applicationForTopic[topic.id];
  const app = applications.find((a) => a.id === mappedAppId);

  const completed = Boolean(record?.completed);
  const doneInTopic = topicLessons.filter((l) => state.lessons[l.id]?.completed).length;
  const lessonNotesCount = state.notes.filter((n) => n.contextId === lessonId).length;
  const codeText = lesson.example[codeLang] || lesson.example.cpp || lesson.example.python || '';

  return (
    <div className="simple-topic-page">
      <div className="topic-page-top">
        <Link href="/learn" className="back-link" style={{ margin: 0 }}>
          <ChevronLeft size={15} />
          Learn
        </Link>
        <div className="topic-tools-inline">
          {lesson.glossary.length > 0 && (
            <button
              type="button"
              className={`button button-outline button-sm ${openTool === 'glossary' ? 'is-active' : ''}`}
              onClick={() => setOpenTool(openTool === 'glossary' ? 'none' : 'glossary')}
            >
              <BookOpen size={14} />
              Terms ({lesson.glossary.length})
            </button>
          )}
          <button
            type="button"
            className={`button button-outline button-sm ${openTool === 'notes' ? 'is-active' : ''}`}
            onClick={() => setOpenTool(openTool === 'notes' ? 'none' : 'notes')}
          >
            <StickyNote size={14} />
            Notes{lessonNotesCount ? ` (${lessonNotesCount})` : ''}
          </button>
          <button
            type="button"
            className={`button button-outline button-sm ${openTool === 'companion' ? 'is-active' : ''}`}
            onClick={() => setOpenTool(openTool === 'companion' ? 'none' : 'companion')}
          >
            <Lightbulb size={14} />
            Help
          </button>
        </div>
      </div>

      {openTool === 'glossary' && (
        <section className="card compact-drawer" aria-label="Terminology">
          <div className="glossary-terms">
            {lesson.glossary.map((term) => (
              <details className="glossary-term" key={term}>
                <summary>{term}</summary>
                <p>{glossary[term] || 'Explore this term in the lesson example.'}</p>
              </details>
            ))}
          </div>
        </section>
      )}
      {openTool === 'notes' && <NotesPanel contextId={lessonId} />}
      {openTool === 'companion' && <Mentor contextId={lessonId} />}

      <header className="topic-flow-header">
        <span className="eyebrow">
          STAGE {topic.stage ?? 1} · {topic.title.toUpperCase()}
        </span>
        <h1>{lesson.title}</h1>
        <p className="muted">{lesson.subtitle}</p>

        {topicLessons.length > 1 && (
          <details className="subtopic-accordion" style={{ marginTop: 12 }}>
            <summary>
              Subtopics in {topic.title} ({doneInTopic}/{topicLessons.length} completed)
            </summary>
            <ul className="topic-sublist" style={{ marginTop: 10 }}>
              {topicLessons.map((sub, i) => {
                const isDone = Boolean(state.lessons[sub.id]?.completed);
                const isCurrent = sub.id === lessonId;
                return (
                  <li key={sub.id}>
                    <Link
                      href={lessonHref(sub)}
                      className={`${isDone ? 'done' : ''} ${isCurrent ? 'current' : ''}`}
                    >
                      {isDone ? <Check size={12} /> : <ChevronRight size={12} />}
                      <span>
                        {i + 1}. {sub.title}
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </details>
        )}
      </header>

      <article className="card topic-flow-article">
        <section className="topic-section">
          <h2>Concept</h2>
          <p className="muted" style={{ marginBottom: 10 }}>
            <strong>Goal:</strong> {lesson.objective}
          </p>
          {lesson.explanation.map((p) => (
            <p key={p}>{p}</p>
          ))}
          <div className="callout" style={{ marginTop: 14 }}>
            <strong>Intuition</strong>
            <p>{lesson.analogy}</p>
          </div>
        </section>

        {lesson.visualizer && (
          <section className="topic-section">
            <h2>Interactive Visualization</h2>
            <Visualizer kind={lesson.visualizer} defaultLanguage={state.preferences.language} />
          </section>
        )}

        <section className="topic-section">
          <div className="lesson-code-header">
            <h2 style={{ margin: 0 }}>Implementation ({langLabel(codeLang)})</h2>
            <div className="lang-pill-group" role="group" aria-label="Example language">
              {(['cpp', 'python', 'javascript'] as const).map((l) => (
                <button
                  key={l}
                  type="button"
                  className={codeLang === l ? 'active' : ''}
                  onClick={() => setCodeLang(l)}
                >
                  {langLabel(l)}
                </button>
              ))}
            </div>
          </div>
          <pre className="lesson-code">{codeText}</pre>
          <details className="workspace-help" style={{ marginTop: 10 }}>
            <summary>Step-by-step walkthrough</summary>
            <ol style={{ marginTop: 8, paddingLeft: 20 }}>
              {lesson.walkthrough.map((w) => (
                <li key={w}>{w}</li>
              ))}
            </ol>
          </details>
        </section>

        {problem?.complexity && (
          <section className="topic-section">
            <h2>Complexity</h2>
            <div className="button-row" style={{ gap: 8, marginBottom: 8 }}>
              <span className="badge badge-green">Time: {problem.complexity.time}</span>
              <span className="badge">Space: {problem.complexity.space}</span>
            </div>
            {problem.complexity.explanation && (
              <p className="muted">{problem.complexity.explanation}</p>
            )}
          </section>
        )}

        <section className="topic-section">
          <h2>Quick Check &amp; Exercise</h2>
          {lesson.predict && (
            <details className="workspace-help" style={{ marginBottom: 14 }}>
              <summary>Prediction check: {lesson.predict.prompt}</summary>
              <pre className="lesson-code" style={{ marginTop: 8 }}>
                {lesson.predict.code[codeLang] ??
                  lesson.predict.code.cpp ??
                  lesson.predict.code.python}
              </pre>
              <p style={{ marginTop: 6 }}>
                <strong>Expected output:</strong> <code>{lesson.predict.expectedOutput}</code> —{' '}
                {lesson.predict.explanation}
              </p>
            </details>
          )}
          <QuestionCheck
            key={lesson.id}
            question={lesson.question}
            onAnswer={(correct) => recordAnswer(lessonId, correct)}
          />
          {!completed && (
            <div style={{ marginTop: 14 }}>
              <button
                type="button"
                className="button"
                disabled={!record?.correct}
                onClick={() => {
                  completeLesson(lessonId, topicId, true);
                  setCelebrate(true);
                }}
              >
                Complete lesson
              </button>
              {!record?.correct && (
                <p className="small muted" style={{ marginTop: 6 }}>
                  Answer the quick check above to mark this lesson complete.
                </p>
              )}
            </div>
          )}
          {(celebrate || completed) && (
            <p style={{ color: 'var(--accent)', fontWeight: 600, marginTop: 12 }}>
              Your lesson is complete. A review is scheduled to help it stick.
            </p>
          )}

          {problem && (
            <div style={{ marginTop: 22 }}>
              <h3 style={{ marginBottom: 6 }}>Try it: {problem.title}</h3>
              <p className="muted small" style={{ marginBottom: 10 }}>
                {problem.description}
              </p>
              <CodeWorkspace problem={problem} />
            </div>
          )}
        </section>

        {practiceProblems.length > 0 && (
          <section className="topic-section">
            <h2>
              Practice Questions ({ev.passed}/{practiceProblems.length} solved)
            </h2>
            <div className="simple-list">
              {practiceProblems.map((p) => {
                const isSolved = solvedIds.has(p.id);
                return (
                  <Link key={p.id} href={`/practice/${p.id}`}>
                    <Code2 size={15} />
                    <span>
                      {p.title}{' '}
                      {isSolved && (
                        <span className="badge badge-green" style={{ marginLeft: 8 }}>
                          Solved
                        </span>
                      )}
                    </span>
                    <small>{p.difficulty}</small>
                    <ChevronRight size={14} />
                  </Link>
                );
              })}
            </div>
          </section>
        )}

        {app && (
          <section className="topic-section">
            <div className="section-head">
              <h2>Real-World Application: {app.title}</h2>
              <Link className="text-link small" href={`/connect/${app.id}`}>
                Open full demo <ArrowRight size={13} />
              </Link>
            </div>
            <p className="muted" style={{ marginBottom: 12 }}>
              {app.why}
            </p>
            <RealWorldDemo applicationId={app.id} />
          </section>
        )}

        {ev.boss && (
          <section className="topic-section topic-boss-row">
            <div>
              <h2>Optional Mastery Challenge</h2>
              <p className="muted small">
                Solve <strong>{ev.boss.title}</strong> independently without hints to test topic
                mastery.
              </p>
            </div>
            <Link className="button button-outline button-sm" href={`/challenge/${ev.boss.id}`}>
              <Flag size={14} />
              {ev.placed ? 'Replay Challenge' : 'Take Challenge'}
            </Link>
          </section>
        )}
      </article>

      <nav className="lesson-bottom simple-prev-next" aria-label="Topic navigation">
        {prevTargetLesson ? (
          <Link className="button button-outline button-sm" href={lessonHref(prevTargetLesson)}>
            <ChevronLeft size={14} />
            Previous: {prevSubtopic ? prevSubtopic.title : prevTopic?.title}
          </Link>
        ) : (
          <Link className="button button-outline button-sm" href="/learn">
            <ChevronLeft size={14} />
            Back to Learn
          </Link>
        )}

        {nextSubtopic ? (
          <Link className="button button-sm" href={lessonHref(nextSubtopic)}>
            Next: {nextSubtopic.title}
            <ArrowRight size={14} />
          </Link>
        ) : nextTopic ? (
          <Link className="button button-sm" href={`/learn/${nextTopic.id}`}>
            Next Topic: {nextTopic.title}
            <ArrowRight size={14} />
          </Link>
        ) : (
          <Link className="button button-sm" href="/shuffle">
            Practice in Shuffle
            <ArrowRight size={14} />
          </Link>
        )}
      </nav>
    </div>
  );
}

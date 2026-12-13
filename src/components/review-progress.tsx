'use client';

import { achievements, poolFor, rewards, stageNames } from '@/lib/practice-engine';
import Link from 'next/link';
import { useEffect, useRef, useState, type FormEvent } from 'react';
import {
  Award,
  BookOpen,
  CalendarDays,
  CheckCircle2,
  Clock3,
  Flag,
  Lightbulb,
  NotebookPen,
  RotateCcw,
  Sprout,
  StickyNote,
  Target,
  Trash2,
  X,
} from 'lucide-react';
import { useLearner } from './learner-provider';
import { useCurriculum } from './curriculum-provider';
import { QuestionCheck, NotesPanel } from './lesson-reader';
import { TopicIcon } from './topic-icon';
import { lessonHref, recommendedLesson, topicMastery } from '@/lib/progress';
import type { Lesson, Mastery, ReviewRecord } from '@/lib/types';

const masteryLabels: Record<Mastery, string> = {
  'not-started': 'Not started',
  learning: 'Learning',
  practicing: 'Practicing',
  proficient: 'Proficient',
  mastered: 'Mastered',
};

function useReviewClock() {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 60_000);
    return () => clearInterval(timer);
  }, []);
  return now;
}

function dateLabel(value: string) {
  return new Date(value).toLocaleDateString(undefined, {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

interface ActiveReview {
  reviewId: string;
  lessonId: string;
  dueAt: string;
  graded: boolean;
}

function ReviewActivity({
  session,
  lesson,
  onRecord,
  onClose,
}: {
  session: ActiveReview;
  lesson: Lesson;
  onRecord: (correct: boolean) => void;
  onClose: () => void;
}) {
  const firstAnswer = useRef<boolean | null>(null);
  const [result, setResult] = useState<boolean | null>(null);
  return (
    <section className="card side-card review-active" aria-label={`Review ${lesson.title}`}>
      <div className="section-head">
        <div>
          <span className="eyebrow">
            {session.graded ? 'RECALL, BEFORE YOU RE-READ' : 'AN OPTIONAL EARLY REFRESHER'}
          </span>
          <h2 style={{ marginTop: 8 }}>{lesson.title}</h2>
        </div>
        <button className="icon-button" aria-label="Close review activity" onClick={onClose}>
          <X size={18} />
        </button>
      </div>
      <p className="muted" style={{ marginBottom: 22 }}>
        {session.graded
          ? 'Try recalling the idea on your own. Your first answer guides when you see this concept again.'
          : 'You can practice now. This preview does not move your review date or add delayed-review evidence.'}
      </p>
      <QuestionCheck
        question={lesson.question}
        onAnswer={(correct) => {
          if (firstAnswer.current !== null) return;
          firstAnswer.current = correct;
          setResult(correct);
          if (session.graded) onRecord(correct);
        }}
      />
      {result !== null && (
        <div className="callout" style={{ marginTop: 22 }} role="status">
          <strong>
            {session.graded ? 'Your first response is recorded.' : 'A little extra practice, done.'}
          </strong>
          <p>
            {session.graded
              ? result
                ? 'This concept will return after a longer interval. Keep explaining it in your own words.'
                : 'We’ll bring this idea back tomorrow. You can retry above to understand the explanation; additional tries do not change this review result.'
              : 'Your original review date stays the same. Come back then to see what you remember after a break.'}
          </p>
        </div>
      )}
      <div className="button-row" style={{ marginTop: 22 }}>
        <Link className="button button-outline button-sm" href={lessonHref(lesson)}>
          Revisit the lesson
        </Link>
        <button className="button button-secondary button-sm" onClick={onClose}>
          {result === null ? 'Return to my reviews' : 'Finish this review'}
        </button>
      </div>
    </section>
  );
}

export function ReviewPage() {
  const { state, ready, completeReview, addNote, deleteNote } = useLearner();
  const { lessons, topics, modules, problems, loading } = useCurriculum();
  const now = useReviewClock();
  const [tab, setTab] = useState<'due' | 'upcoming'>('due');
  const [active, setActive] = useState<ActiveReview | null>(null);
  const [noteFilter, setNoteFilter] = useState<'all' | 'reflections'>('all');
  const [contextId, setContextId] = useState('journal');
  const [category, setCategory] = useState('Understanding the problem');
  const [assumption, setAssumption] = useState('');
  const [correction, setCorrection] = useState('');
  const [saved, setSaved] = useState(false);
  const available = state.reviews.filter((review) =>
    lessons.some((lesson) => lesson.id === review.lessonId),
  );
  const due = available
    .filter((review) => new Date(review.dueAt).getTime() <= now)
    .sort((a, b) => a.dueAt.localeCompare(b.dueAt));
  const upcoming = available
    .filter((review) => new Date(review.dueAt).getTime() > now)
    .sort((a, b) => a.dueAt.localeCompare(b.dueAt));
  const displayed = tab === 'due' ? due : upcoming;
  const activeLesson = active ? lessons.find((lesson) => lesson.id === active.lessonId) : undefined;
  const next = recommendedLesson(lessons, state, modules);
  const notes = state.notes.filter(
    (note) => noteFilter === 'all' || note.text.startsWith('Mistake reflection\n'),
  );

  function startReview(review: ReviewRecord) {
    setActive({
      reviewId: review.id,
      lessonId: review.lessonId,
      dueAt: review.dueAt,
      graded: new Date(review.dueAt).getTime() <= now,
    });
  }

  function noteContext(id: string) {
    const lesson = lessons.find((item) => item.id === id);
    if (lesson) return { title: lesson.title, href: lessonHref(lesson) };
    const problem = problems.find((item) => item.id === id);
    if (problem) return { title: problem.title, href: `/practice/${problem.id}` };
    const topic = topics.find((item) => item.id === id);
    if (topic) return { title: topic.title, href: `/learn/${topic.id}` };
    return {
      title: id === 'journal' ? 'My learning journal' : 'Saved learning context',
      href: undefined,
    };
  }

  function saveReflection(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!assumption.trim() || !correction.trim()) return;
    addNote(
      contextId,
      `Mistake reflection\nCategory: ${category}\n\nI first thought:\n${assumption.trim()}\n\nWhat I understand now / will try next:\n${correction.trim()}`,
    );
    setAssumption('');
    setCorrection('');
    setSaved(true);
    setNoteFilter('reflections');
  }

  if (!ready || loading)
    return (
      <div className="card empty-state" role="status">
        <RotateCcw size={26} />
        <h1>Gathering your learning notes…</h1>
        <p>Your review schedule will be ready in a moment.</p>
      </div>
    );

  return (
    <>
      <div className="page-head">
        <div>
          <span className="eyebrow">MAKE YOUR UNDERSTANDING LAST</span>
          <h1>A little recall goes a long way.</h1>
          <p>Revisit an idea, notice what clicked, and give the tricky parts another try.</p>
        </div>
        <span className="badge badge-green">
          <RotateCcw size={14} />
          {due.length} {due.length === 1 ? 'review ready' : 'reviews ready'}
        </span>
      </div>
      <div className="review-grid">
        <div>
          <section className="card side-card">
            <div className="section-head">
              <div>
                <h2>Your review queue</h2>
                <p>Short check-ins, scheduled around what you learn.</p>
              </div>
              <CalendarDays size={21} className="muted" />
            </div>
            <div className="track-tabs" role="group" aria-label="Review schedule">
              <button
                className={tab === 'due' ? 'active' : ''}
                aria-pressed={tab === 'due'}
                onClick={() => setTab('due')}
              >
                Ready now ({due.length})
              </button>
              <button
                className={tab === 'upcoming' ? 'active' : ''}
                aria-pressed={tab === 'upcoming'}
                onClick={() => setTab('upcoming')}
              >
                Coming up ({upcoming.length})
              </button>
            </div>
            {displayed.length ? (
              displayed.map((review) => {
                const lesson = lessons.find((item) => item.id === review.lessonId)!;
                const topic = topics.find((item) => item.id === review.topicId);
                return (
                  <div className="review-row" key={review.id}>
                    <span className="topic-icon" aria-hidden="true">
                      <TopicIcon id={review.topicId} size={20} />
                    </span>
                    <div style={{ minWidth: 0 }}>
                      <h3>{lesson.title}</h3>
                      <p>
                        {topic?.title} ·{' '}
                        {tab === 'due' ? 'Ready when you are' : `Due ${dateLabel(review.dueAt)}`}
                      </p>
                      {review.lastCorrect === false && (
                        <p style={{ color: 'var(--gold)' }}>
                          A helpful refresher after your last attempt
                        </p>
                      )}
                    </div>
                    <button
                      className="button button-outline button-sm"
                      onClick={() => startReview(review)}
                      aria-label={`${tab === 'due' ? 'Review' : 'Preview'} ${lesson.title}`}
                    >
                      {tab === 'due' ? 'Review' : 'Preview'}
                    </button>
                  </div>
                );
              })
            ) : (
              <div className="empty-state" style={{ padding: '35px 12px' }}>
                {available.length ? (
                  <CheckCircle2 size={31} style={{ color: 'var(--accent)' }} />
                ) : (
                  <Sprout size={31} style={{ color: 'var(--accent)' }} />
                )}
                <h3>
                  {available.length
                    ? tab === 'due'
                      ? 'You have room for something new.'
                      : 'Nothing scheduled ahead yet.'
                    : 'Your first review starts with a lesson.'}
                </h3>
                <p>
                  {available.length
                    ? tab === 'due'
                      ? 'No reviews are due right now. You can continue learning or preview a coming review.'
                      : 'Complete a lesson or finish a due review to build your next check-in.'
                    : 'Complete an understanding check and finish a lesson. We’ll bring the idea back after a day, so you can see what stays with you.'}
                </p>
                <Link
                  className="button button-secondary button-sm"
                  href={next ? lessonHref(next) : '/learn'}
                  style={{ marginTop: 18 }}
                >
                  {available.length ? 'Continue learning' : 'Start a lesson'}
                </Link>
              </div>
            )}
          </section>
          {active && activeLesson && (
            <ReviewActivity
              key={`${active.reviewId}:${active.dueAt}`}
              session={active}
              lesson={activeLesson}
              onClose={() => setActive(null)}
              onRecord={(correct) => {
                const current = state.reviews.find((review) => review.id === active.reviewId);
                if (
                  current &&
                  current.dueAt === active.dueAt &&
                  new Date(current.dueAt).getTime() <= now
                )
                  completeReview(active.reviewId, correct);
              }}
            />
          )}
          <section className="card side-card" style={{ marginTop: 24 }}>
            <div className="section-head">
              <div>
                <h2>Your notes & reflections</h2>
                <p>A place for the ideas you want to keep.</p>
              </div>
              <NotebookPen size={21} className="muted" />
            </div>
            <div className="track-tabs" role="group" aria-label="Note type">
              <button
                className={noteFilter === 'all' ? 'active' : ''}
                aria-pressed={noteFilter === 'all'}
                onClick={() => setNoteFilter('all')}
              >
                All notes ({state.notes.length})
              </button>
              <button
                className={noteFilter === 'reflections' ? 'active' : ''}
                aria-pressed={noteFilter === 'reflections'}
                onClick={() => setNoteFilter('reflections')}
              >
                Mistake reflections
              </button>
            </div>
            {notes.length ? (
              notes.map((note) => {
                const context = noteContext(note.contextId);
                return (
                  <article key={note.id} className="saved-note" style={{ paddingTop: 18 }}>
                    <div className="note-head">
                      <div>
                        {context.href ? (
                          <Link className="text-link" href={context.href}>
                            {context.title}
                          </Link>
                        ) : (
                          <strong className="small">{context.title}</strong>
                        )}
                        <p className="small muted" style={{ marginTop: 4 }}>
                          <time dateTime={note.updatedAt}>{dateLabel(note.updatedAt)}</time>
                        </p>
                      </div>
                      <button
                        className="icon-button"
                        aria-label={`Delete note about ${context.title}`}
                        onClick={() => deleteNote(note.id)}
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                    <p style={{ marginTop: 13 }}>{note.text}</p>
                  </article>
                );
              })
            ) : (
              <div className="empty-state" style={{ padding: '28px 10px' }}>
                <StickyNote size={26} className="muted" />
                <h3>
                  {noteFilter === 'all'
                    ? 'A blank page for your next insight.'
                    : 'Mistakes can become useful reminders.'}
                </h3>
                <p>
                  {noteFilter === 'all'
                    ? 'Save a note inside any lesson, or add a reflection here. Everything stays connected to its learning context.'
                    : 'Use the reflection form to capture an assumption and what you would try differently next time.'}
                </p>
              </div>
            )}
          </section>
        </div>
        <aside className="stack">
          <section className="card side-card">
            <span className="eyebrow">SPACED PRACTICE</span>
            <h3 style={{ marginTop: 10 }}>Let time help you learn.</h3>
            <p style={{ marginTop: 12 }}>
              Recall becomes more useful after a break. Correct reviews stretch the interval; tricky
              ones return sooner. Missing a day carries no penalty.
            </p>
            <div className="review-calendar" aria-label="Initial review intervals">
              <div>
                <strong>1</strong>
                <span>day</span>
              </div>
              <div>
                <strong>3</strong>
                <span>days</span>
              </div>
              <div>
                <strong>7</strong>
                <span>days</span>
              </div>
              <div>
                <strong>14</strong>
                <span>days</span>
              </div>
            </div>
            <p className="small muted" style={{ marginTop: 15 }}>
              Intervals adapt to your first response. Early previews are practice only.
            </p>
          </section>
          {activeLesson ? (
            <NotesPanel contextId={activeLesson.id} />
          ) : (
            <section className="card side-card">
              <Lightbulb size={21} style={{ color: 'var(--gold)' }} />
              <h3 style={{ marginTop: 12 }}>Explain it without the example.</h3>
              <p style={{ marginTop: 10 }}>
                Before reopening a lesson, try saying what the idea does, when it helps, and one
                mistake to avoid.
              </p>
            </section>
          )}
          <section className="card side-card">
            <h3>Turn a mistake into a reminder</h3>
            <p style={{ marginTop: 10 }}>
              Write what changed in your thinking. This is your notebook, not a score.
            </p>
            <form onSubmit={saveReflection} style={{ marginTop: 20 }}>
              <div className="field">
                <label htmlFor="reflection-context">Related lesson or problem</label>
                <select
                  id="reflection-context"
                  className="input"
                  value={contextId}
                  onChange={(event) => {
                    setContextId(event.target.value);
                    setSaved(false);
                  }}
                >
                  <option value="journal">General learning journal</option>
                  <optgroup label="Lessons">
                    {lessons.map((lesson) => (
                      <option key={lesson.id} value={lesson.id}>
                        {lesson.title}
                      </option>
                    ))}
                  </optgroup>
                  <optgroup label="Problems">
                    {problems.map((problem) => (
                      <option key={problem.id} value={problem.id}>
                        {problem.title}
                      </option>
                    ))}
                  </optgroup>
                </select>
              </div>
              <div className="field">
                <label htmlFor="reflection-category">What felt tricky?</label>
                <select
                  id="reflection-category"
                  className="input"
                  value={category}
                  onChange={(event) => setCategory(event.target.value)}
                >
                  {[
                    'Understanding the problem',
                    'Boundary or empty input',
                    'Tracing values',
                    'Language syntax',
                    'Choosing an approach',
                    'Something else',
                  ].map((value) => (
                    <option key={value}>{value}</option>
                  ))}
                </select>
              </div>
              <div className="field">
                <label htmlFor="reflection-assumption">What did you first assume?</label>
                <textarea
                  id="reflection-assumption"
                  className="input"
                  rows={3}
                  maxLength={1500}
                  required
                  value={assumption}
                  onChange={(event) => {
                    setAssumption(event.target.value);
                    setSaved(false);
                  }}
                  placeholder="I thought the last index was the length…"
                />
              </div>
              <div className="field">
                <label htmlFor="reflection-correction">What would you explain or try now?</label>
                <textarea
                  id="reflection-correction"
                  className="input"
                  rows={3}
                  maxLength={2000}
                  required
                  value={correction}
                  onChange={(event) => {
                    setCorrection(event.target.value);
                    setSaved(false);
                  }}
                  placeholder="I’ll count from zero and test a one-item list."
                />
              </div>
              <button
                type="submit"
                className="button button-secondary button-sm"
                disabled={!assumption.trim() || !correction.trim()}
              >
                Save reflection
              </button>
              {saved && (
                <p
                  className="small"
                  role="status"
                  style={{ color: 'var(--accent)', marginTop: 12 }}
                >
                  Reflection saved in your notebook.
                </p>
              )}
            </form>
          </section>
        </aside>
      </div>
    </>
  );
}

export function ProgressPage() {
  const { state, ready } = useLearner();
  const { lessons, topics, modules, problems, loading } = useCurriculum();
  const now = useReviewClock();
  const completed = lessons.filter((lesson) => state.lessons[lesson.id]?.completed);
  const solved = new Set(
    state.submissions
      .filter(
        (submission) =>
          submission.verdict === 'Accepted' &&
          problems.some((problem) => problem.id === submission.problemId),
      )
      .map((submission) => submission.problemId),
  );
  const correctChecks = lessons.filter((lesson) => state.lessons[lesson.id]?.correct).length;
  const reviewed = state.reviews.filter(
    (review) => review.attempts > 0 && lessons.some((lesson) => lesson.id === review.lessonId),
  );
  const reviewAttempts = reviewed.reduce((sum, review) => sum + review.attempts, 0);
  const due = state.reviews.filter(
    (review) =>
      new Date(review.dueAt).getTime() <= now &&
      lessons.some((lesson) => lesson.id === review.lessonId),
  ).length;
  const recent = lessons
    .filter((lesson) => state.lessons[lesson.id])
    .sort((a, b) => state.lessons[b.id].updatedAt.localeCompare(state.lessons[a.id].updatedAt))
    .slice(0, 4);
  const next = recommendedLesson(lessons, state, modules);
  const badges = achievements(state, topics, problems);
  const game = rewards(state, new Date(now), topics, problems);
  const totalBosses = problems.filter((p) => p.isBoss).length;
  const weakPool = poolFor(problems, topics, state, 'weak', 'Mixed');
  const practice =
    weakPool.find((p) => !solved.has(p.id)) ??
    poolFor(problems, topics, state, 'smart', 'Mixed').find((p) => !solved.has(p.id));
  const started = recent.length > 0 || state.submissions.length > 0;
  const completedPercent = lessons.length
    ? Math.round((completed.length / lessons.length) * 100)
    : 0;

  if (!ready || loading)
    return (
      <div className="card empty-state" role="status">
        <Sprout size={26} />
        <h1>Opening your learning record…</h1>
        <p>Your progress comes from your own activity.</p>
      </div>
    );

  return (
    <>
      <div className="page-head">
        <div>
          <span className="eyebrow">UNDERSTANDING, ONE STEP AT A TIME</span>
          <h1>{started ? 'See how far you’ve come.' : 'Every path begins with one idea.'}</h1>
          <p>
            {started
              ? 'Your lessons, practice, and recall tell the story. There is no race to the finish.'
              : 'Your progress will grow as you learn, test your thinking, and return to what matters.'}
          </p>
        </div>
        <div className="button-row">
          <Link
            className="button button-secondary button-sm"
            href={next ? lessonHref(next) : '/practice'}
          >
            {next ? (started ? 'Continue learning' : 'Start learning') : 'Practice your skills'}
          </Link>
          <Link className="button button-outline button-sm" href="/arena#history">
            Assessment history
          </Link>
        </div>
      </div>
      <div className="progress-overview">
        <div className="stat-card">
          <span className="stat-icon">
            <Award size={19} />
          </span>
          <div>
            <strong>
              Level {game.level} · {game.xp} XP
            </strong>
            <p>
              {game.streak > 0
                ? `${game.streak}-day verified streak`
                : 'Earned from verified checks & solves'}
            </p>
          </div>
        </div>
        <div className="stat-card">
          <span className="stat-icon">
            <BookOpen size={19} />
          </span>
          <div>
            <strong>
              {completed.length}
              <small style={{ fontSize: 14, fontWeight: 400, color: 'var(--muted)' }}>
                {' '}
                / {lessons.length}
              </small>
            </strong>
            <p>Lessons completed · {game.masteredTopics} mastered topics</p>
          </div>
        </div>
        <div className="stat-card">
          <span className="stat-icon">
            <Flag size={19} />
          </span>
          <div>
            <strong>
              {solved.size} solved · {game.bossesCleared}/{totalBosses} bosses
            </strong>
            <p>Accepted by test suite ({reviewAttempts} reviews)</p>
          </div>
        </div>
      </div>
      <section className="card side-card achievements">
        <h2>Achievements</h2>
        <ul>
          {badges.map((b) => (
            <li key={b.name}>
              <strong>{b.name}</strong>
              <span>{b.goal}</span>
              <small>{b.earned ? 'Earned' : 'In progress'}</small>
            </li>
          ))}
        </ul>
        {practice && (
          <p>
            <strong>Recommended practice</strong> ·{' '}
            {weakPool.some((p) => p.id === practice.id)
              ? 'Revisit a topic you found difficult.'
              : 'Build on a topic you have learned.'}{' '}
            <Link className="text-link" href={'/practice/' + practice.id}>
              {practice.title}
            </Link>
          </p>
        )}
      </section>
      {!started && (
        <div className="callout" style={{ marginBottom: 25 }}>
          <strong>You’re starting with a clean slate.</strong>
          <p>
            Your first understanding check is a meaningful step. Complete a lesson to begin your
            review schedule; coding acceptance requires real tests from a configured execution
            service.
          </p>
        </div>
      )}
      <div className="review-grid">
        <div className="stack">
          <section className="card side-card">
            <div className="section-head">
              <div>
                <h2>Your skills, topic by topic</h2>
                <p>Lesson completion and mastery are different kinds of progress.</p>
              </div>
              <Target size={21} className="muted" />
            </div>
            {topics.length ? (
              topics.map((topic) => {
                const done = topic.lessonIds.filter((id) => state.lessons[id]?.completed).length;
                const mastery = topicMastery(topic, state, problems);
                const percent = topic.lessonIds.length
                  ? Math.round((done / topic.lessonIds.length) * 100)
                  : 0;
                return (
                  <div className="mastery-row" key={topic.id}>
                    <div>
                      <Link href={`/learn/${topic.id}`}>
                        <h3>{topic.title}</h3>
                      </Link>
                      <p>
                        {(topic.stage ? stageNames[Math.max(0, topic.stage - 1)] : 'Stage') ??
                          'Stage'}{' '}
                        · {done} of {topic.lessonIds.length} lessons completed
                      </p>
                    </div>
                    <div>
                      <div
                        className="progress-track"
                        role="progressbar"
                        aria-label={`${topic.title} lessons completed`}
                        aria-valuemin={0}
                        aria-valuemax={topic.lessonIds.length || 1}
                        aria-valuenow={done}
                      >
                        <span style={{ width: `${percent}%` }} />
                      </div>
                      <p className="small muted" style={{ marginTop: 6 }}>
                        {percent}% of lessons
                      </p>
                    </div>
                    <span
                      className={`badge ${mastery === 'mastered' || mastery === 'proficient' ? 'badge-green' : mastery === 'practicing' ? 'badge-gold' : ''}`}
                    >
                      {masteryLabels[mastery]}
                    </span>
                  </div>
                );
              })
            ) : (
              <div className="empty-state">
                <BookOpen size={26} />
                <h3>No topics are published yet.</h3>
                <p>Your learning record will appear here when curriculum is available.</p>
              </div>
            )}
            <div className="mastery-legend" aria-label="Mastery progression">
              {Object.entries(masteryLabels).map(([key, label]) => (
                <span className="badge" key={key}>
                  {label}
                </span>
              ))}
            </div>
          </section>
          <section className="card side-card">
            <div className="section-head">
              <div>
                <h2>Recently explored</h2>
                <p>Your latest saved lesson activity.</p>
              </div>
              <Clock3 size={20} className="muted" />
            </div>
            {recent.length ? (
              recent.map((lesson) => (
                <Link className="review-row" href={lessonHref(lesson)} key={lesson.id}>
                  <span className="topic-icon">
                    {state.lessons[lesson.id].completed ? (
                      <CheckCircle2 size={19} />
                    ) : (
                      <BookOpen size={19} />
                    )}
                  </span>
                  <div>
                    <h3>{lesson.title}</h3>
                    <p>
                      {state.lessons[lesson.id].completed ? 'Lesson complete' : 'In progress'} ·{' '}
                      <time dateTime={state.lessons[lesson.id].updatedAt}>
                        {dateLabel(state.lessons[lesson.id].updatedAt)}
                      </time>
                    </p>
                  </div>
                </Link>
              ))
            ) : (
              <div className="empty-state" style={{ padding: '25px 12px' }}>
                <Sprout size={27} className="muted" />
                <h3>Your first step belongs here.</h3>
                <p>
                  Open a lesson and explore at your own pace. Your saved place will be ready when
                  you return.
                </p>
              </div>
            )}
          </section>
        </div>
        <aside className="stack">
          <section className="card side-card">
            <span className="eyebrow">YOUR LEARNING RECORD</span>
            <h3 style={{ marginTop: 10 }}>{completedPercent}% of published lessons</h3>
            <div
              className="progress-track"
              role="progressbar"
              aria-label="Published lessons completed"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={completedPercent}
              style={{ margin: '18px 0' }}
            >
              <span style={{ width: `${completedPercent}%` }} />
            </div>
            <div className="setting-line">
              <span className="small">Correct understanding checks</span>
              <strong>{correctChecks}</strong>
            </div>
            <div className="setting-line">
              <span className="small">Concepts reviewed</span>
              <strong>{reviewed.length}</strong>
            </div>
            <div className="setting-line">
              <span className="small">Personal notes</span>
              <strong>{state.notes.length}</strong>
            </div>
            <div className="setting-line">
              <span className="small">Daily intention</span>
              <strong>{state.preferences.dailyMinutes} min</strong>
            </div>
            <p className="small muted" style={{ marginTop: 15 }}>
              Your daily intention is a preference, not a measured study-time total.
            </p>
          </section>
          <section className="card side-card">
            <Lightbulb size={22} style={{ color: 'var(--gold)' }} />
            <h3 style={{ marginTop: 12 }}>What does mastery mean?</h3>
            <p style={{ marginTop: 12 }}>
              Reading begins the journey. Correct explanations and practice build confidence.
              Independent accepted solutions and successful delayed reviews provide stronger
              evidence.
            </p>
            <p style={{ marginTop: 12 }}>
              Some topics currently have one practice problem. They can stay at Practicing until
              more independent exercises are available.
            </p>
            <details style={{ marginTop: 16 }}>
              <summary className="text-link" style={{ cursor: 'pointer' }}>
                See the evidence rules
              </summary>
              <ul className="objective-list">
                <li>Learning: you have opened a lesson.</li>
                <li>Practicing: a correct check or an accepted solution.</li>
                <li>Proficient: two distinct independent solves and a correct check.</li>
                <li>
                  Mastered: three independent solves, two correct checks, and repeated successful
                  delayed review evidence.
                </li>
              </ul>
            </details>
          </section>
          <section className="card side-card connect-teaser">
            <RotateCcw size={22} />
            <h3 style={{ marginTop: 12 }}>
              {due ? 'An idea is ready to revisit.' : 'Give your learning room to settle.'}
            </h3>
            <p style={{ marginTop: 10 }}>
              {due
                ? `${due} ${due === 1 ? 'concept is' : 'concepts are'} waiting for a short recall check.`
                : 'Reviews appear after completed lessons. Early previews stay separate from delayed recall.'}
            </p>
            <Link className="text-link" href="/review">
              Open my review notebook
            </Link>
          </section>
        </aside>
      </div>
    </>
  );
}

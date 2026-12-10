'use client';
import Link from 'next/link';
import { useState } from 'react';
import {
  ArrowRight,
  Check,
  ChevronDown,
  ChevronRight,
  Flag,
  Flame,
  Shuffle,
  Timer,
  Trophy,
} from 'lucide-react';
import {
  pathStages,
  rewards,
  topicEvidence,
  type Difficulty,
  type ShuffleMode,
} from '@/lib/practice-engine';
import { lessonHref } from '@/lib/progress';
import type { Topic } from '@/lib/types';
import { useCurriculum } from './curriculum-provider';
import { useLearner } from './learner-provider';
import { LessonReader } from './lesson-reader';

export function Roadmap() {
  const { topics, lessons, problems, loading } = useCurriculum(),
    { state, ready, skipTopics } = useLearner();
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});
  const [shuffleMode, setShuffleMode] = useState<ShuffleMode>('global');
  const [difficulty, setDifficulty] = useState<Difficulty>('Mixed');

  const stages = pathStages(topics);
  const all = stages.flatMap((s) => s.topics);
  const progress = (t: Topic) => topicEvidence(t, problems, state);
  const preferred = all.filter((t) =>
    state.preferences.track === 'advanced'
      ? (t.stage ?? 1) >= 5
      : state.preferences.track === 'foundations'
        ? t.id !== 'programming-basics'
        : true,
  );
  const current =
    preferred.find((t) => {
      const ev = progress(t);
      return !ev.skipped && !ev.placed && ev.completeLessons < t.lessonIds.length;
    }) ||
    all.find((t) => {
      const ev = progress(t);
      return !ev.skipped && !ev.placed && ev.completeLessons < t.lessonIds.length;
    }) ||
    all[0];

  const game = rewards(state, new Date(), topics, problems);
  const clearedCount = all.filter((t) => {
    const ev = progress(t);
    return ev.placed || ev.skipped || (t.lessonIds.length > 0 && ev.completeLessons >= t.lessonIds.length);
  }).length;
  const overallPercent = all.length ? Math.round((clearedCount / all.length) * 100) : 0;

  const basicsTopics = ['programming-basics', 'cpp-fundamentals'];
  const basicsSkipped = all
    .filter((t) => basicsTopics.includes(t.id))
    .every((t) => progress(t).skipped);

  const shuffleHref =
    shuffleMode === 'global' && difficulty === 'Mixed'
      ? '/shuffle'
      : `/shuffle?mode=${encodeURIComponent(shuffleMode)}&difficulty=${encodeURIComponent(difficulty)}`;

  let topicCounter = 0;

  return (
    <>
      <div className="path-top-bar">
        <div className="path-top-title">
          <div>
            <h1>Learning Path</h1>
            <p className="muted small">
              {clearedCount} of {all.length} topics completed · {overallPercent}%
            </p>
          </div>
          <div className="path-top-actions">
            <button
              type="button"
              className="text-link small"
              onClick={() => skipTopics(basicsTopics, !basicsSkipped)}
            >
              {basicsSkipped ? 'Restore beginner basics' : 'Skip beginner basics'}
            </button>
            <Link className="text-link small" href="/onboarding">
              Change track
            </Link>
          </div>
        </div>
        <div
          className="progress-track path-overall-bar"
          role="progressbar"
          aria-label="Overall curriculum completion"
          aria-valuemin={0}
          aria-valuemax={all.length || 1}
          aria-valuenow={clearedCount}
        >
          <span style={{ width: `${overallPercent}%` }} />
        </div>
      </div>

      <div className="path-layout simple-path-layout">
        <div className="path-rail">
          {loading && !ready ? (
            <p role="status" className="muted">
              Loading topics…
            </p>
          ) : (
            stages.map((stage) => {
              const stageLast = stage.topics[stage.topics.length - 1];
              const stageBoss = stageLast ? progress(stageLast).boss : undefined;
              const stageBossSolved = Boolean(
                stageBoss &&
                  state.submissions.some(
                    (s) => s.problemId === stageBoss.id && s.verdict === 'Accepted',
                  ),
              );

              return (
                <section className="stage-group" key={stage.title} aria-label={stage.title}>
                  <div className="stage-heading-simple">
                    <h2>{stage.title}</h2>
                    {stageBoss && (
                      <Link
                        href={`/challenge/${stageBoss.id}`}
                        className={`stage-challenge-link ${stageBossSolved ? 'cleared' : ''}`}
                      >
                        <Flag size={13} />
                        {stageBossSolved ? 'Stage challenge cleared' : 'Stage challenge'}
                      </Link>
                    )}
                  </div>

                  <ol className="topic-list">
                    {stage.topics.map((topic) => {
                      topicCounter += 1;
                      const num = topicCounter;
                      const ev = progress(topic);
                      const isDone =
                        ev.placed ||
                        (topic.lessonIds.length > 0 && ev.completeLessons >= topic.lessonIds.length);
                      const isCurrent = current?.id === topic.id;
                      const isExpanded = Boolean(expanded[topic.id]);
                      const topicLessons = topic.lessonIds.flatMap((lid) =>
                        lessons.filter((l) => l.id === lid),
                      );
                      const statusLabel = ev.skipped
                        ? 'Skipped'
                        : isDone
                          ? 'Completed'
                          : ev.completeLessons > 0
                            ? `${ev.completeLessons}/${topic.lessonIds.length}`
                            : isCurrent
                              ? 'Current'
                              : 'Not started';
                      const actionLabel = isDone ? 'Review' : ev.completeLessons > 0 || isCurrent ? 'Continue' : 'Open';

                      return (
                        <li
                          key={topic.id}
                          className={`topic-row ${isDone || ev.skipped ? 'is-done' : isCurrent ? 'is-current' : 'is-upcoming'}`}
                        >
                          <div className="topic-connector" aria-hidden="true">
                            <span className="topic-node">
                              {isDone ? <Check size={13} /> : num}
                            </span>
                          </div>

                          <div className="topic-row-card">
                            <div className="topic-row-main">
                              <div className="topic-row-title-wrap">
                                <Link className="topic-title-link" href={`/learn/${topic.id}`}>
                                  {topic.title}
                                </Link>
                                {topicLessons.length > 1 && (
                                  <button
                                    type="button"
                                    className="topic-expand-btn"
                                    aria-expanded={isExpanded}
                                    aria-label={`${topic.title} subtopics`}
                                    onClick={() =>
                                      setExpanded((prev) => ({
                                        ...prev,
                                        [topic.id]: !prev[topic.id],
                                      }))
                                    }
                                  >
                                    {isExpanded ? (
                                      <ChevronDown size={14} />
                                    ) : (
                                      <ChevronRight size={14} />
                                    )}
                                    <span>{topicLessons.length} subtopics</span>
                                  </button>
                                )}
                              </div>

                              <div className="topic-row-right">
                                <span
                                  className={`topic-status-label ${isDone ? 'done' : isCurrent ? 'current' : ''}`}
                                >
                                  {statusLabel}
                                </span>
                                <Link
                                  href={`/learn/${topic.id}`}
                                  className={
                                    isCurrent ? 'button button-sm' : 'button button-outline button-sm'
                                  }
                                >
                                  {actionLabel}
                                </Link>
                              </div>
                            </div>

                            {isExpanded && topicLessons.length > 0 && (
                              <ul className="topic-sublist">
                                {topicLessons.map((lesson) => {
                                  const lDone = Boolean(state.lessons[lesson.id]?.completed);
                                  return (
                                    <li key={lesson.id}>
                                      <Link
                                        href={lessonHref(lesson)}
                                        className={lDone ? 'done' : ''}
                                      >
                                        {lDone ? (
                                          <Check size={12} />
                                        ) : (
                                          <ChevronRight size={12} />
                                        )}
                                        <span>{lesson.title}</span>
                                      </Link>
                                    </li>
                                  );
                                })}
                              </ul>
                            )}
                          </div>
                        </li>
                      );
                    })}
                  </ol>
                </section>
              );
            })
          )}
        </div>

        <aside className="practice-panel card" aria-label="Quick practice">
          <div className="practice-panel-meta">
            <span>
              <Flame size={14} /> {game.streak}d streak
            </span>
            <span>
              <Trophy size={14} /> Lv {game.level} · {game.xp} XP
            </span>
          </div>

          <div className="practice-panel-actions">
            <Link className="button" href={shuffleHref}>
              <Shuffle size={15} />
              Shuffle Question
            </Link>
            <Link className="button button-outline" href="/shuffle?tab=oa">
              <Timer size={15} />
              Start Mock OA
            </Link>
          </div>

          <details className="workspace-help" style={{ marginTop: 12 }}>
            <summary>Shuffle preferences</summary>
            <div className="practice-panel-options">
              <label>
                Selection mode
                <select
                  className="field"
                  value={shuffleMode}
                  onChange={(e) => setShuffleMode(e.target.value as ShuffleMode)}
                >
                  <option value="global">Global Shuffle</option>
                  <option value="smart">Smart Shuffle</option>
                  <option value="weak">Weak Topic Shuffle</option>
                  <option value="unsolved">Unsolved Shuffle</option>
                </select>
              </label>
              <label>
                Difficulty
                <select
                  className="field"
                  value={difficulty}
                  onChange={(e) => setDifficulty(e.target.value as Difficulty)}
                >
                  <option value="Mixed">Mixed</option>
                  <option value="Starter">Starter</option>
                  <option value="Easy">Easy</option>
                  <option value="Medium">Medium</option>
                  <option value="Hard">Hard</option>
                </select>
              </label>
              <Link className="text-link small" href={shuffleHref}>
                Open with these settings <ArrowRight size={13} />
              </Link>
            </div>
          </details>
        </aside>
      </div>
    </>
  );
}

export function TopicOverview({ id }: { id: string }) {
  const { topics, loading } = useCurriculum();
  const { state } = useLearner();
  const topic = topics.find((t) => t.id === id);

  if (!topic) return <p>{loading ? 'Opening topic…' : 'This topic is unavailable.'}</p>;

  const activeLessonId =
    topic.lessonIds.find((lid) => lid === state.lastLessonId) ||
    topic.lessonIds.find((lid) => !state.lessons[lid]?.completed) ||
    topic.lessonIds[0];

  if (!activeLessonId) return <p>No lessons have been published for this topic yet.</p>;

  return <LessonReader topicId={id} lessonId={activeLessonId} />;
}

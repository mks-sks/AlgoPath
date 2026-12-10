'use client';
import Link from 'next/link';
import { useSession } from 'next-auth/react';
import {
  BookOpen,
  Clock3,
  CheckCircle2,
  Code2,
  ChevronRight,
  Leaf,
  Target,
  Globe2,
  RotateCcw,
  Sun,
} from 'lucide-react';
import { useLearner } from './learner-provider';
import { useCurriculum } from './curriculum-provider';
import { TopicIcon } from './topic-icon';
import { lessonHref, recommendedLesson } from '@/lib/progress';
export function Dashboard() {
  const { state } = useLearner();
  const { lessons, topics, modules } = useCurriculum();
  const { data: session } = useSession();
  const next = recommendedLesson(lessons, state, modules);
  const completed = lessons.filter((l) => state.lessons[l.id]?.completed);
  const recent = [...completed]
    .sort((a, b) => state.lessons[b.id].updatedAt.localeCompare(state.lessons[a.id].updatedAt))
    .slice(0, 3);
  const solved = new Set(
    state.submissions.filter((s) => s.verdict === 'Accepted').map((s) => s.problemId),
  ).size;
  const due = state.reviews.filter((r) => new Date(r.dueAt) <= new Date()).length;
  const currentModule = modules.find((m) => m.topicIds.includes(next?.topicId || ''));
  const moduleLessons = lessons.filter((l) => currentModule?.topicIds.includes(l.topicId));
  const moduleDone = moduleLessons.filter((l) => state.lessons[l.id]?.completed).length;
  return (
    <>
      <div className="page-head">
        <div>
          <span className="eyebrow">YOUR NEXT CHAPTER STARTS HERE</span>
          <h1>
            {completed.length ? 'Welcome back' : 'Welcome to your learning path'}
            {session?.user?.name ? `, ${session.user.name.split(' ')[0]}` : ''}
            <span style={{ color: 'var(--accent)' }}>.</span>
          </h1>
          <p>
            {completed.length
              ? 'Pick up where you left off. A little understanding goes a long way.'
              : 'You don’t need to know everything. You just need a place to begin.'}
          </p>
        </div>
        <span className="badge badge-green">
          <Sun size={14} /> At your own pace
        </span>
      </div>
      <div className="dashboard-grid">
        <div>
          <section className="continue-card">
            <span className="eyebrow">
              {completed.length ? 'KEEP YOUR MOMENTUM' : 'YOUR RECOMMENDED FIRST STEP'}
            </span>
            <span className="badge badge-green" style={{ marginBottom: 13 }}>
              {currentModule?.title || 'Your learning journey'}
            </span>
            <h2>{next?.title || 'You’ve explored every lesson.'}</h2>
            <p>
              {next?.subtitle ||
                'Put your understanding to work with independent problems and spaced review.'}
            </p>
            <div className="continue-meta">
              <span>
                <Clock3 size={14} />
                {next?.minutes || 10} min
              </span>
              <span>
                <BookOpen size={14} />
                {state.preferences.language === 'python'
                  ? 'Python'
                  : state.preferences.language === 'cpp'
                    ? 'C++17'
                    : 'JavaScript'}
              </span>
              <span>
                <Target size={14} />
                {state.preferences.track === 'beginner' ? 'Beginner friendly' : 'Foundations'}
              </span>
            </div>
            <div className="continue-bottom">
              <Link className="button" href={next ? lessonHref(next) : '/review'}>
                {next
                  ? state.lessons[next.id]
                    ? 'Continue learning'
                    : 'Start this lesson'
                  : 'Review what you learned'}
              </Link>
              <div>
                {moduleDone} of {moduleLessons.length} lessons completed
                <div className="progress-track">
                  <span
                    style={{
                      width: `${moduleLessons.length ? (moduleDone / moduleLessons.length) * 100 : 0}%`,
                    }}
                  />
                </div>
              </div>
            </div>
          </section>
          <div className="stats-row">
            <div className="stat-card">
              <span className="stat-icon">
                <BookOpen size={18} />
              </span>
              <div>
                <strong>{completed.length}</strong>
                <p>Lessons completed</p>
              </div>
            </div>
            <div className="stat-card">
              <span className="stat-icon">
                <Code2 size={18} />
              </span>
              <div>
                <strong>{solved}</strong>
                <p>Problems solved</p>
              </div>
            </div>
            <div className="stat-card">
              <span className="stat-icon">
                <RotateCcw size={18} />
              </span>
              <div>
                <strong>{due}</strong>
                <p>Ready to review</p>
              </div>
            </div>
          </div>
          <section>
            <div className="section-head">
              <div>
                <h2>Your learning path</h2>
                <p>Each step gives the next one a stronger foundation.</p>
              </div>
              <Link href="/learn" className="text-link">
                View roadmap
              </Link>
            </div>
            <div className="roadmap-list">
              {modules.slice(0, 3).map((m, i) => {
                const count = lessons.filter((l) => m.topicIds.includes(l.topicId)).length;
                const done = lessons.filter(
                  (l) => m.topicIds.includes(l.topicId) && state.lessons[l.id]?.completed,
                ).length;
                return (
                  <Link
                    href={m.topicIds[0] ? `/learn/${m.topicIds[0]}` : '/learn'}
                    className="roadmap-row"
                    key={m.id}
                  >
                    <span className="topic-icon">
                      <TopicIcon id={m.id} />
                    </span>
                    <div className="row-body">
                      <h3>{m.title}</h3>
                      <p>
                        {count} lessons ·{' '}
                        {i === 0
                          ? 'Start with the essentials'
                          : i === 1
                            ? 'Discover your first algorithms'
                            : 'Build your problem-solving toolkit'}
                      </p>
                    </div>
                    <span className={`badge ${done ? 'badge-green' : i === 0 ? 'badge-gold' : ''}`}>
                      {done === count && count
                        ? 'Completed'
                        : done
                          ? 'In progress'
                          : i === 0
                            ? 'Start here'
                            : 'Explore'}
                    </span>
                    <ChevronRight size={16} className="row-chevron" />
                  </Link>
                );
              })}
            </div>
          </section>
        </div>
        <aside className="dashboard-side stack">
          <section className="card side-card">
            <div className="section-head" style={{ marginBottom: 0 }}>
              <h3>Your daily intention</h3>
              <Leaf size={18} className="muted" />
            </div>
            <div className="daily-goal">
              <strong>
                {state.preferences.dailyMinutes}
                <small> min / day</small>
              </strong>
              <span className="goal-ring">
                <Target size={22} />
              </span>
            </div>
            <p>Make a little room for learning. Consistency matters more than speed.</p>
            <Link href="/settings" className="text-link">
              Adjust my learning goal
            </Link>
          </section>
          <section className="card side-card connect-teaser">
            <span className="eyebrow">BEYOND THE EXERCISE</span>
            <Globe2 size={25} />
            <h3>Ideas that live outside the editor.</h3>
            <p>See how two simple stacks bring undo and redo to a text editor.</p>
            <Link href="/projects/undo-redo" className="text-link">
              Explore Real-World Connect
            </Link>
          </section>
          <section className="card side-card">
            <h3>{recent.length ? 'Recently understood' : 'A note for your first day'}</h3>
            {recent.length ? (
              recent.map((l) => (
                <Link className="recent-item" href={lessonHref(l)} key={l.id}>
                  <CheckCircle2 size={16} />
                  <span>{l.title}</span>
                </Link>
              ))
            ) : (
              <>
                <p style={{ marginTop: 13 }}>
                  Getting stuck is part of learning. Every lesson comes with examples, small checks,
                  and hints when you need them.
                </p>
                <span className="badge" style={{ marginTop: 16 }}>
                  {topics.length} topics to explore
                </span>
              </>
            )}
          </section>
        </aside>
      </div>
    </>
  );
}

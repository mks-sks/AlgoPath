'use client';
import Link from 'next/link';
import { useState, useEffect } from 'react';
import { useSession, signOut } from 'next-auth/react';
import { Moon, Sun, Download, UserRound, LogOut, ShieldCheck, Cloud, Leaf } from 'lucide-react';
import { useLearner } from './learner-provider';
import { useCurriculum } from './curriculum-provider';
import { rewards } from '@/lib/practice-engine';
import { ReviewPage, ProgressPage } from './review-progress';
import { Arena } from './arena';
import type { Language, Track } from '@/lib/types';
export function SettingsPage() {
  const { state, ready, updatePreferences, theme, toggleTheme } = useLearner();
  const [message, setMessage] = useState('');
  function download() {
    const a = document.createElement('a');
    const url = URL.createObjectURL(
      new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' }),
    );
    a.href = url;
    a.download = 'algopath-learning-export.json';
    a.click();
    URL.revokeObjectURL(url);
    setMessage('Your learning data has been exported.');
  }
  return (
    <>
      <div className="page-head">
        <div>
          <span className="eyebrow">MAKE YOURSELF AT HOME</span>
          <h1>Your learning, your way.</h1>
          <p>A few thoughtful preferences to make this space feel like yours.</p>
        </div>
      </div>
      <div className="settings-grid">
        <div className="stack">
          <section className="card settings-card">
            <h2>Learning preferences</h2>
            <label className="field">
              Preferred programming language
              <select
                disabled={!ready}
                value={state.preferences.language}
                onChange={(e) => {
                  updatePreferences({ language: e.target.value as Language });
                  setMessage('Language preference saved.');
                }}
              >
                <option value="python">Python · recommended for beginners</option>
                <option value="cpp">C++17 · STL &amp; competitive DSA</option>
                <option value="javascript">JavaScript</option>
              </select>
              <small>Each language has its own saved code drafts.</small>
            </label>
            <label className="field">
              Learning track
              <select
                disabled={!ready}
                value={state.preferences.track}
                onChange={(e) => {
                  updatePreferences({ track: e.target.value as Track });
                  setMessage('Learning track saved.');
                }}
              >
                <option value="beginner">Absolute beginner</option>
                <option value="foundations">DSA foundations</option>
                <option value="advanced">Advanced DSA</option>
              </select>
            </label>
            <label className="field">
              My learning goal
              <select
                disabled={!ready}
                value={state.preferences.goal}
                onChange={(e) => {
                  updatePreferences({ goal: e.target.value });
                  setMessage('Learning goal saved.');
                }}
              >
                {[
                  'Build a strong foundation',
                  'Build websites and apps',
                  'Prepare for coding interviews',
                ].map((g) => (
                  <option key={g}>{g}</option>
                ))}
              </select>
            </label>
            <label className="field">
              Daily study intention
              <select
                disabled={!ready}
                value={state.preferences.dailyMinutes}
                onChange={(e) => {
                  updatePreferences({ dailyMinutes: Number(e.target.value) });
                  setMessage('Daily intention saved.');
                }}
              >
                {[10, 20, 40, 60].map((n) => (
                  <option value={n} key={n}>
                    {n} minutes a day
                  </option>
                ))}
              </select>
              <small>A gentle intention. Missing a day doesn’t erase your progress.</small>
            </label>
          </section>
          <section className="card settings-card">
            <h2>Your workspace</h2>
            <div className="setting-line">
              <div>
                <strong>Appearance</strong>
                <p>Choose the theme that feels comfortable.</p>
              </div>
              <button className="button button-outline button-sm" onClick={toggleTheme}>
                {theme === 'light' ? <Moon size={15} /> : <Sun size={15} />}Use{' '}
                {theme === 'light' ? 'dark' : 'light'} theme
              </button>
            </div>
            <div className="setting-line">
              <div>
                <strong>Take your learning with you</strong>
                <p>Export notes, drafts, preferences, and progress as JSON.</p>
              </div>
              <button className="button button-outline button-sm" onClick={download}>
                <Download size={15} />
                Export data
              </button>
            </div>
            <div className="setting-line">
              <div>
                <strong>Your account</strong>
                <p>Manage your profile and sign-in.</p>
              </div>
              <Link href="/profile" className="text-link">
                Manage profile
              </Link>
            </div>
          </section>
          {message && (
            <p className="settings-notice" role="status">
              {message}
            </p>
          )}
        </div>
        <aside className="stack">
          <section className="card side-card">
            <Leaf size={25} style={{ color: 'var(--accent)', marginBottom: 15 }} />
            <h3>Small steps work.</h3>
            <p style={{ marginTop: 14 }}>
              Choose a goal that fits your life. Understanding a concept thoroughly is more valuable
              than racing through a checklist.
            </p>
          </section>
          <section className="card side-card">
            <ShieldCheck size={23} style={{ color: 'var(--accent)', marginBottom: 15 }} />
            <h3>Your work stays yours.</h3>
            <p style={{ marginTop: 14 }}>
              Guest work is saved in this browser. Sign in to sync your learning across devices. You
              can export a copy whenever you like.
            </p>
          </section>
        </aside>
      </div>
    </>
  );
}
export function ProfilePage() {
  const { data: session, status, update } = useSession();
  const { state } = useLearner();
  const { topics, problems, lessons } = useCurriculum();
  const game = rewards(state, new Date(), topics, problems);
  const completedLessons = lessons.filter((l) => state.lessons[l.id]?.completed).length;
  const [section, setSection] = useState<
    'account' | 'settings' | 'progress' | 'review' | 'history'
  >('account');
  const [name, setName] = useState('');
  const [services, setServices] = useState<{ judge: boolean; ai: boolean; email: boolean } | null>(
    null,
  );
  const [role, setRole] = useState('');
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  useEffect(() => {
    setName(session?.user?.name || '');
    if (status === 'authenticated')
      fetch('/api/profile')
        .then((r) => r.json())
        .then((data) => {
          if (data.user) {
            setRole(data.user.role);
            setServices(data.services);
          }
        })
        .catch(() => {});
  }, [session?.user?.name, status]);
  async function save(event: React.FormEvent) {
    event.preventDefault();
    setBusy(true);
    setError('');
    try {
      const r = await fetch('/api/profile', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name }),
      });
      const data = await r.json();
      if (!r.ok) throw new Error(data.error?.message || 'Could not save your name.');
      await update({ name });
      setMessage('Your profile is saved.');
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Could not save your profile.');
    } finally {
      setBusy(false);
    }
  }
  return (
    <>
      <nav className="profile-links profile-tabs-nav" aria-label="Profile sections">
        <button
          type="button"
          className={section === 'account' ? 'active' : ''}
          onClick={() => setSection('account')}
        >
          Account
        </button>
        <button
          type="button"
          className={section === 'settings' ? 'active' : ''}
          onClick={() => setSection('settings')}
        >
          Preferences
        </button>
        <button
          type="button"
          className={section === 'progress' ? 'active' : ''}
          onClick={() => setSection('progress')}
        >
          Progress &amp; achievements
        </button>
        <button
          type="button"
          className={section === 'review' ? 'active' : ''}
          onClick={() => setSection('review')}
        >
          Revision &amp; notes
        </button>
        <button
          type="button"
          className={section === 'history' ? 'active' : ''}
          onClick={() => setSection('history')}
        >
          Assessment history
        </button>
        <Link href="/practice?saved=1">Bookmarked problems</Link>
      </nav>
      {section === 'settings' ? (
        <SettingsPage />
      ) : section === 'progress' ? (
        <ProgressPage />
      ) : section === 'review' ? (
        <ReviewPage />
      ) : section === 'history' ? (
        <Arena embedded />
      ) : (
        <>
          <div className="page-head">
            <div>
              <span className="eyebrow">YOUR PERSONAL SPACE</span>
              <h1>Your profile.</h1>
              <p>Keep your account, preferences, progress, notes, and assessments in one place.</p>
            </div>
          </div>
          {status === 'loading' ? (
            <p className="muted">Loading your profile…</p>
          ) : !session ? (
            <section className="card empty-state">
              <UserRound size={34} />
              <h2>Your account is the next connection.</h2>
              <p>
                You’re exploring as a guest. Create an account to sync your lessons, notes, and
                drafts across devices.
              </p>
              <div className="button-row">
                <Link className="button" href="/auth/signup">
                  Create an account
                </Link>
                <Link className="button button-outline" href="/auth/signin">
                  Sign in
                </Link>
              </div>
            </section>
          ) : (
            <div className="settings-grid">
              <section className="card settings-card">
                <div className="button-row" style={{ marginBottom: 28 }}>
                  <span className="avatar" style={{ height: 50, minWidth: 50, fontSize: 20 }}>
                    {name[0]?.toUpperCase() || 'L'}
                  </span>
                  <div>
                    <h2 style={{ marginBottom: 5 }}>{session.user?.name}</h2>
                    <p className="muted small">Your personal learning account</p>
                  </div>
                </div>
                <form className="form-stack" onSubmit={save}>
                  <label className="field">
                    Display name
                    <input
                      value={name}
                      maxLength={80}
                      required
                      onChange={(e) => setName(e.target.value)}
                      autoComplete="name"
                    />
                  </label>
                  <label className="field">
                    Email address
                    <input
                      type="email"
                      value={session.user?.email || ''}
                      readOnly
                      autoComplete="email"
                    />
                    <small>Your email identifies your account.</small>
                  </label>
                  <button className="button" disabled={busy} type="submit">
                    {busy ? 'Saving…' : 'Save profile'}
                  </button>
                </form>
                {message && (
                  <p role="status" className="form-success" style={{ marginTop: 18 }}>
                    {message}
                  </p>
                )}
                {error && (
                  <p role="alert" className="form-error" style={{ marginTop: 18 }}>
                    {error}
                  </p>
                )}
                <div className="divider" />
                <div className="button-row">
                  <Link className="text-link" href="/auth/forgot">
                    Reset password
                  </Link>
                  <button
                    className="button button-outline button-sm"
                    style={{ marginLeft: 'auto' }}
                    onClick={() => signOut({ callbackUrl: '/' })}
                  >
                    <LogOut size={14} />
                    Sign out
                  </button>
                </div>
                {role === 'ADMIN' && (
                  <Link className="button button-secondary" href="/admin" style={{ marginTop: 24 }}>
                    Open curriculum administration
                  </Link>
                )}
              </section>
              <aside className="stack">
                <section className="card side-card">
                  <Cloud size={24} style={{ color: 'var(--accent)', marginBottom: 15 }} />
                  <h3>Learning snapshot</h3>
                  <div className="setting-line">
                    <span className="small">Level &amp; XP</span>
                    <strong>
                      Lv {game.level} · {game.xp} XP
                    </strong>
                  </div>
                  <div className="setting-line">
                    <span className="small">Language</span>
                    <strong>
                      {state.preferences.language === 'cpp'
                        ? 'C++17'
                        : state.preferences.language === 'python'
                          ? 'Python'
                          : 'JavaScript'}
                    </strong>
                  </div>
                  <div className="setting-line">
                    <span className="small">Progress</span>
                    <strong>
                      {completedLessons} lessons · {game.solved} solved
                    </strong>
                  </div>
                  <div className="button-row" style={{ marginTop: 14 }}>
                    <Link className="text-link" href="/progress">
                      View detailed progress
                    </Link>
                    <Link className="text-link" href="/arena#history">
                      Assessment history
                    </Link>
                  </div>
                </section>
                {services && (
                  <section className="card side-card">
                    <h3>Learning tools</h3>
                    <div className="setting-line">
                      <strong>Code execution</strong>
                      <span className={`badge ${services.judge ? 'badge-green' : ''}`}>
                        {services.judge ? 'Configured' : 'Unavailable'}
                      </span>
                    </div>
                    <div className="setting-line">
                      <strong>AI mentor</strong>
                      <span className={`badge ${services.ai ? 'badge-green' : ''}`}>
                        {services.ai ? 'Configured' : 'Authored hints'}
                      </span>
                    </div>
                    <div className="setting-line">
                      <strong>Password reset</strong>
                      <span className={`badge ${services.email ? 'badge-green' : ''}`}>
                        {services.email ? 'Available' : 'Not configured'}
                      </span>
                    </div>
                    <p style={{ marginTop: 15 }}>
                      Lessons, visualizers, notes, and authored hints work independently of these
                      optional services.
                    </p>
                  </section>
                )}
              </aside>
            </div>
          )}
        </>
      )}
    </>
  );
}

'use client';
import Link from 'next/link';
import { useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { signIn } from 'next-auth/react';
import { BookOpen, Eye, Code2, Globe2, LoaderCircle } from 'lucide-react';
import { Logo } from './logo';
export function AuthForm({ mode, resetAvailable }: { mode: string; resetAvailable: boolean }) {
  const signup = mode === 'signup',
    forgot = mode === 'forgot',
    reset = mode === 'reset';
  const router = useRouter();
  const query = useSearchParams();
  const [busy, setBusy] = useState(false),
    [error, setError] = useState(''),
    [success, setSuccess] = useState('');
  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setError('');
    setSuccess('');
    const form = new FormData(event.currentTarget);
    const email = String(form.get('email') || '');
    const password = String(form.get('password') || '');
    try {
      if (signup || forgot || reset) {
        const endpoint = signup ? '/api/auth/register' : '/api/auth/reset';
        const payload = signup
          ? { name: form.get('name'), email, password }
          : reset
            ? { token: query.get('token'), password }
            : { email };
        const response = await fetch(endpoint, {
          method: reset ? 'PATCH' : 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });
        const data = await response.json();
        if (!response.ok)
          throw new Error(
            data.error?.message || 'We couldn’t complete that request. Please try again.',
          );
        if (forgot) {
          setSuccess('If that account exists, a reset link will be sent to its email address.');
          return;
        }
        if (reset) {
          setSuccess('Password updated. You can now sign in with your new password.');
          return;
        }
      }
      const result = await signIn('credentials', { email, password, redirect: false });
      if (result?.error) throw new Error('That email and password didn’t match. Please try again.');
      router.push(signup ? '/onboarding' : '/learn');
      router.refresh();
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Something went wrong. Please try again.');
    } finally {
      setBusy(false);
    }
  }
  return (
    <main className="auth-page">
      <section className="auth-story">
        <Logo />
        <div>
          <h1>
            A little curiosity.
            <br />A whole new way
            <br />
            to think.
          </h1>
          <p>
            Your next chapter starts with understanding. We’ll help you build it, one concept at a
            time.
          </p>
          <div className="auth-path">
            <span>
              <BookOpen size={22} />
            </span>
            <i />
            <span>
              <Eye size={22} />
            </span>
            <i />
            <span>
              <Code2 size={22} />
            </span>
            <i />
            <span>
              <Globe2 size={22} />
            </span>
          </div>
        </div>
        <footer>Learn. Understand. Code. Master.</footer>
      </section>
      <section className="auth-form-wrap">
        <div className="auth-form">
          <span className="eyebrow" style={{ marginBottom: 12 }}>
            YOUR LEARNING SPACE
          </span>
          <h2>
            {signup
              ? 'Start something good.'
              : forgot
                ? 'Let’s get you back in.'
                : reset
                  ? 'A fresh start.'
                  : 'Welcome back.'}
          </h2>
          <p className="muted">
            {signup
              ? 'Create an account to keep your learning, drafts, and discoveries together.'
              : forgot
                ? resetAvailable
                  ? 'Enter your email to request a password reset link.'
                  : 'Password reset email is unavailable. Contact the site administrator for help.'
                : reset
                  ? 'Choose a new password for your account.'
                  : 'Pick up your path, right where you left it.'}
          </p>
          {(!forgot || resetAvailable) && (
            <form className="form-stack" onSubmit={submit}>
              {signup && (
                <label className="field">
                  Your name
                  <input
                    name="name"
                    autoComplete="name"
                    required
                    maxLength={80}
                    placeholder="What should we call you?"
                  />
                </label>
              )}
              {!reset && (
                <label className="field">
                  Email address
                  <input
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    maxLength={254}
                    placeholder="you@example.com"
                  />
                </label>
              )}
              {!forgot && (
                <label className="field">
                  {reset ? 'New password' : 'Password'}
                  <input
                    name="password"
                    type="password"
                    autoComplete={signup || reset ? 'new-password' : 'current-password'}
                    minLength={signup || reset ? 12 : 1}
                    maxLength={72}
                    required
                    placeholder={signup || reset ? 'At least 12 characters' : 'Enter your password'}
                  />
                  {(signup || reset) && (
                    <small>Use at least 12 characters. A memorable passphrase works well.</small>
                  )}
                </label>
              )}
              {!signup && !forgot && !reset && (
                <div className="auth-extra">
                  <Link href="/auth/forgot">Forgot password?</Link>
                </div>
              )}
              {error && (
                <p role="alert" className="form-error">
                  {error}
                </p>
              )}
              {success && (
                <p role="status" className="form-success">
                  {success}
                </p>
              )}
              {(!reset || !success) && (
                <button
                  className="button"
                  type="submit"
                  disabled={busy || (reset && !query.get('token'))}
                >
                  {busy && <LoaderCircle size={16} />}{' '}
                  {busy
                    ? 'One moment…'
                    : signup
                      ? 'Create my account'
                      : forgot
                        ? 'Send reset link'
                        : reset
                          ? 'Update password'
                          : 'Sign in'}
                </button>
              )}
              {reset && !query.get('token') && (
                <p className="form-error">Open the reset link from your email to continue.</p>
              )}
            </form>
          )}
          <p className="auth-form-footer">
            {signup ? (
              <>
                Already have an account? <Link href="/auth/signin">Sign in</Link>
              </>
            ) : forgot || reset ? (
              <Link href="/auth/signin">Back to sign in</Link>
            ) : (
              <>
                New to AlgoPath? <Link href="/auth/signup">Create an account</Link>
              </>
            )}
          </p>
          {!forgot && !reset && (
            <>
              <div className="auth-divider">OR START WITH CURIOSITY</div>
              <Link className="button button-outline" href="/onboarding">
                Explore as a guest
              </Link>
              <p className="auth-form-footer small">
                Guest lessons and notes are saved on this device.
              </p>
            </>
          )}
        </div>
      </section>
    </main>
  );
}

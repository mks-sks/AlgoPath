'use client';
import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  Sprout,
  Code2,
  Braces,
  Target,
  Clock3,
  Globe2,
  Lightbulb,
  BookOpen,
  CheckCircle2,
} from 'lucide-react';
import { Logo } from './logo';
import { useLearner } from './learner-provider';
import type { Preferences } from '@/lib/types';
const stages = [
  {
    title: 'Let’s start with where you are.',
    description: 'There’s no right answer. We’ll shape your starting point around you.',
  },
  {
    title: 'Choose your first language.',
    description: 'The ideas are the same. Pick the language you’d like to explore them in.',
  },
  {
    title: 'What brings you to AlgoPath?',
    description: 'A little direction helps us make the learning feel relevant.',
  },
  {
    title: 'Make a little time for curiosity.',
    description: 'A gentle intention, not a deadline. You can change this whenever you like.',
  },
];
export function Onboarding() {
  const { state, ready, updatePreferences } = useLearner();
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [preferences, setPreferences] = useState<Preferences>(state.preferences);
  const [diagnostic, setDiagnostic] = useState(false);
  const [answer, setAnswer] = useState<number | null>(null);
  const [checked, setChecked] = useState(false);
  const initialized = useRef(false);
  useEffect(() => {
    if (ready && !initialized.current) {
      setPreferences(state.preferences);
      initialized.current = true;
    }
  }, [ready, state.preferences]);
  const choices =
    step === 0
      ? [
          {
            value: 'new',
            title: 'I’m starting from zero',
            text: 'I’m curious about coding, but haven’t written any yet.',
            Icon: Sprout,
          },
          {
            value: 'some',
            title: 'I know a little programming',
            text: 'Variables, loops, and functions sound familiar.',
            Icon: Code2,
          },
          {
            value: 'confident',
            title: 'I’m comfortable writing code',
            text: 'I’m here to strengthen my DSA and problem solving.',
            Icon: Braces,
          },
        ]
      : step === 1
        ? [
            {
              value: 'python',
              title: 'Python',
              text: 'Readable, approachable, and a great first language.',
              Icon: Code2,
            },
            {
              value: 'cpp',
              title: 'C++17',
              text: 'Fast, strongly typed, and standard for competitive programming and STL.',
              Icon: Braces,
            },
            {
              value: 'javascript',
              title: 'JavaScript',
              text: 'Bring ideas to life on the web.',
              Icon: Braces,
            },
          ]
        : step === 2
          ? [
              {
                value: 'Build a strong foundation',
                title: 'Build a strong foundation',
                text: 'Understand programming and solve problems with confidence.',
                Icon: BookOpen,
              },
              {
                value: 'Build websites and apps',
                title: 'Build websites and apps',
                text: 'Connect algorithms to practical software development.',
                Icon: Globe2,
              },
              {
                value: 'Prepare for coding interviews',
                title: 'Prepare for coding interviews',
                text: 'Develop structured thinking and explain my solutions.',
                Icon: Target,
              },
            ]
          : [
              {
                value: '10',
                title: '10 minutes',
                text: 'A small, focused step each day.',
                Icon: Sprout,
              },
              {
                value: '20',
                title: '20 minutes',
                text: 'Room for a lesson and a little practice.',
                Icon: Clock3,
              },
              {
                value: '40',
                title: '40 minutes',
                text: 'Time to learn, experiment, and reflect.',
                Icon: Target,
              },
            ];
  const selected =
    step === 0
      ? preferences.experience
      : step === 1
        ? preferences.language
        : step === 2
          ? preferences.goal
          : String(preferences.dailyMinutes);
  function choose(value: string) {
    if (step === 0) {
      setPreferences((p) => ({
        ...p,
        experience: value as Preferences['experience'],
        track: value === 'new' ? 'beginner' : 'foundations',
        language: value === 'new' ? 'python' : p.language,
      }));
    } else if (step === 1) {
      setPreferences((p) => ({ ...p, language: value as Preferences['language'] }));
    } else if (step === 2) {
      setPreferences((p) => ({ ...p, goal: value }));
    } else {
      setPreferences((p) => ({ ...p, dailyMinutes: Number(value) }));
    }
  }
  function finish() {
    if (!ready) return;
    updatePreferences({ ...preferences, onboardingComplete: true });
    router.push(
      preferences.track === 'beginner'
        ? preferences.language === 'cpp'
          ? '/learn/cpp-fundamentals'
          : '/learn/programming-basics/hello-programming'
        : '/learn/arrays',
    );
  }
  return (
    <main className="onboarding-page">
      <header className="onboarding-top">
        <Logo />
        <span>Your path, made personal.</span>
      </header>
      <div className="onboarding-content">
        <div className="onboarding-dots" aria-label={`Step ${step + 1} of 4`}>
          {stages.map((_, i) => (
            <span key={i} className={i <= step ? 'active' : ''} />
          ))}
        </div>
        <span className="eyebrow">LET’S GET TO KNOW YOUR LEARNING STYLE</span>
        <h1>{stages[step].title}</h1>
        <p className="muted">{stages[step].description}</p>
        <div className="choice-grid" role="group" aria-label={stages[step].title}>
          {choices.map(({ value, title, text, Icon }) => (
            <button
              key={value}
              aria-pressed={selected === value}
              onClick={() => choose(value)}
              className={`choice-card ${selected === value ? 'selected' : ''}`}
            >
              <span className="feature-icon">
                <Icon size={22} />
              </span>
              <span className="choice-body">
                <h3>
                  {title}{' '}
                  {step === 1 && value === 'python' && (
                    <span className="badge badge-green">Recommended</span>
                  )}
                </h3>
                <p>{text}</p>
              </span>
              <span className="choice-radio" />
            </button>
          ))}
        </div>
        {step === 0 && preferences.experience !== 'new' && (
          <div>
            <button className="text-link" onClick={() => setDiagnostic((v) => !v)}>
              <Lightbulb size={15} />
              {diagnostic ? 'Close quick check' : 'Optional: check my starting point'}
            </button>
            {diagnostic && (
              <div className="card" style={{ marginTop: 15 }}>
                <h3>A one-minute check</h3>
                <p className="small muted" style={{ marginTop: 12 }}>
                  A running total starts at 0. A loop adds 2, then 4, then 6. What is the final
                  total?
                </p>
                <div className="button-row" style={{ marginTop: 12 }}>
                  {[6, 12, 24].map((n, i) => (
                    <button
                      key={n}
                      className={`button ${answer === i ? '' : 'button-outline'}`}
                      onClick={() => {
                        setAnswer(i);
                        setChecked(false);
                      }}
                    >
                      {n}
                    </button>
                  ))}
                  <button
                    className="button button-secondary"
                    disabled={answer === null}
                    onClick={() => {
                      setChecked(true);
                      setPreferences((p) => ({
                        ...p,
                        track: answer === 1 ? 'foundations' : 'beginner',
                      }));
                    }}
                  >
                    Check answer
                  </button>
                </div>
                {checked && (
                  <p
                    className={answer === 1 ? 'form-success' : 'form-error'}
                    style={{ marginTop: 15 }}
                  >
                    {answer === 1
                      ? 'Exactly: 0 + 2 + 4 + 6 = 12. DSA foundations is a good starting point.'
                      : 'The total grows: 2, then 6, then 12. We recommend starting with a short programming refresher.'}
                  </p>
                )}
              </div>
            )}
          </div>
        )}
        {step === 3 && (
          <div className="callout">
            <strong>
              <CheckCircle2 size={15} style={{ display: 'inline', marginRight: 6 }} />
              Your starting point is ready
            </strong>
            <p>
              {preferences.track === 'beginner' ? 'Programming foundations' : 'Arrays and indexing'}{' '}
              ·{' '}
              {preferences.language === 'python'
                ? 'Python'
                : preferences.language === 'cpp'
                  ? 'C++17'
                  : 'JavaScript'}{' '}
              · {preferences.dailyMinutes} minutes a day
            </p>
          </div>
        )}
        <div className="onboarding-bottom">
          <button
            className="button button-ghost"
            onClick={() => (step ? setStep(step - 1) : router.push('/'))}
          >
            {step ? 'Back' : 'Maybe later'}
          </button>
          <button
            className="button"
            disabled={!ready}
            onClick={() => (step < 3 ? setStep(step + 1) : finish())}
          >
            {step === 3 ? 'Start my first lesson' : 'Continue'}
          </button>
        </div>
        {step > 0 && step < 3 && (
          <p className="auth-form-footer">
            <button onClick={() => setStep(step + 1)}>Skip this preference</button>
          </p>
        )}
        <p className="auth-form-footer">
          Exploring as a guest? Your progress stays in this browser.
          <br />
          <Link href="/auth/signup">Create an account</Link> whenever you’re ready to sync it.
        </p>
      </div>
    </main>
  );
}

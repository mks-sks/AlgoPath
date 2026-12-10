'use client';
import Link from 'next/link';
import { useState } from 'react';
import {
  BookOpen,
  Code2,
  GitBranch,
  Check,
  Play,
  RotateCcw,
  Eye,
  Target,
  Globe2,
  ShoppingBag,
  Headphones,
  Mouse,
  CheckCircle2,
  Sparkles,
} from 'lucide-react';
import { Logo } from './logo';
import { Button } from './ui/button';
export function Landing() {
  const [step, setStep] = useState(0);
  const values = [4, 8, 12, 16, 23, 42];
  return (
    <div className="landing">
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>
      <header className="landing-nav">
        <Logo />
        <nav aria-label="Public navigation" className="landing-links">
          <a href="#how-it-works">How it works</a>
          <Link href="/learn">Learning path</Link>
          <a href="#real-world">Real-world learning</a>
        </nav>
        <div className="landing-actions">
          <Link href="/auth/signin">Sign in</Link>
          <Link href="/onboarding" className="button">
            Start learning
          </Link>
        </div>
      </header>
      <main id="main-content" className="landing-main">
        <section className="hero">
          <div>
            <span className="hero-tag">
              <GitBranch size={14} /> A clearer path to confident coding
            </span>
            <h1>
              Learn DSA from
              <br />
              <span>Absolute Zero.</span>
            </h1>
            <p className="hero-description">
              From your very first line of code to your next big idea. Understand the concepts, see
              them in action, and build the confidence to solve problems.
            </p>
            <div className="button-row">
              <Button asChild className="button-large">
                <Link href="/onboarding">Start learning</Link>
              </Button>
              <Link href="/learn" className="button button-outline button-large">
                Explore the learning path
              </Link>
            </div>
            <p className="hero-fine">
              <Check size={14} /> No experience needed. Just a little curiosity.
            </p>
          </div>
          <div className="hero-visual">
            <div className="preview-window">
              <div className="window-chrome">
                <div className="window-dots">
                  <span />
                  <span />
                  <span />
                </div>
                <span>YOUR FIRST ALGORITHM</span>
                <Code2 size={14} />
              </div>
              <div className="preview-content">
                <div className="preview-title">
                  <h3>Find a number. Understand how.</h3>
                  <span className="badge badge-green">Live preview</span>
                </div>
                <p>
                  Let’s look for <strong>16</strong> in this list, one step at a time.
                </p>
                <div className="preview-array">
                  {values.map((v, i) => (
                    <div
                      key={v}
                      className={`array-cell ${i === step ? 'current' : ''} ${i < step ? 'checked' : ''}`}
                    >
                      <strong>{v}</strong>
                      <span>index {i}</span>
                    </div>
                  ))}
                </div>
                <div className="preview-note">
                  <Eye size={15} />
                  {step < 3
                    ? `${values[step]} isn’t 16. Let’s check the next number.`
                    : 'Found it! 16 is at index 3.'}
                </div>
                <div className="preview-controls">
                  <span>Step {step + 1} of 4 · Linear search</span>
                  <button
                    className="button button-secondary button-sm"
                    onClick={() => setStep((v) => (v === 3 ? 0 : v + 1))}
                  >
                    {step === 3 ? <RotateCcw size={13} /> : <Play size={12} />}{' '}
                    {step === 3 ? 'Try again' : 'Next step'}
                  </button>
                </div>
              </div>
              <div className="preview-code">
                <div>
                  <small>1</small>
                  <em>for</em> index, number <em>in</em> enumerate(numbers):
                </div>
                <div>
                  <small>2</small> <em>if</em> number == 16:
                </div>
                <div>
                  <small>3</small> print(index){' '}
                  <span style={{ color: '#789b86' }}># found it!</span>
                </div>
              </div>
            </div>
            <div className="floating-note">
              <span>
                <Check size={17} />
              </span>
              <div>
                <strong>See the why behind the code.</strong>
                <p>Understanding comes before memorizing.</p>
              </div>
            </div>
          </div>
        </section>
        <div className="learning-cycle">
          <span>
            ONE CONNECTED
            <br />
            LEARNING EXPERIENCE
          </span>
          <div className="cycle-items">
            {[
              { text: 'Learn', Icon: BookOpen },
              { text: 'Visualize', Icon: Eye },
              { text: 'Code', Icon: Code2 },
              { text: 'Practice', Icon: Target },
              { text: 'Apply', Icon: Globe2 },
              { text: 'Review', Icon: RotateCcw },
            ].map(({ text, Icon }) => (
              <div className="cycle-item" key={text}>
                <Icon size={18} />
                <span>{text}</span>
              </div>
            ))}
          </div>
        </div>
        <section id="how-it-works" className="landing-section">
          <div className="landing-section-head">
            <div>
              <span className="eyebrow">UNDERSTAND MORE. OVERWHELM LESS.</span>
              <h2>
                Everything you need.
                <br />
                One thoughtful learning path.
              </h2>
            </div>
            <p>
              No endless tabs. No guessing what to learn next. Just small, meaningful steps that
              build on each other.
            </p>
          </div>
          <div className="feature-grid">
            {[
              {
                Icon: GitBranch,
                title: 'Start exactly where you are.',
                text: 'Never written code? You’re in the right place. Build a solid foundation before moving on to data structures and algorithms.',
                href: '/learn',
                link: 'Explore your roadmap',
              },
              {
                Icon: Eye,
                title: 'Make the invisible visible.',
                text: 'Step through an algorithm. Watch values change. Turn abstract concepts into something you can see and understand.',
                href: '/learn/arrays',
                link: 'Try an interactive lesson',
              },
              {
                Icon: Code2,
                title: 'Learn it. Then make it work.',
                text: 'Move from small guided exercises to independent challenges, with a coding workspace that keeps your work in one place.',
                href: '/practice',
                link: 'Meet your coding workspace',
              },
            ].map(({ Icon, title, text, href, link }) => (
              <article className="feature-card" key={title}>
                <span className="feature-icon">
                  <Icon size={23} />
                </span>
                <h3>{title}</h3>
                <p>{text}</p>
                <Link className="text-link" href={href}>
                  {link}
                </Link>
              </article>
            ))}
          </div>
        </section>
        <div className="connect-band" id="real-world">
          <section className="landing-section connect-section">
            <div>
              <span className="eyebrow">REAL-WORLD CONNECT</span>
              <h2>
                “But when would
                <br />I actually use this?”
              </h2>
              <p>
                We’re glad you asked. Discover how the same ideas power shopping carts, search
                suggestions, undo buttons, and the software you use every day.
              </p>
              <p style={{ marginTop: 15 }}>
                Algorithms become a lot more interesting when you can build something with them.
              </p>
              <Link href="/projects/product-pairs" className="button button-outline">
                Explore a practical example
              </Link>
            </div>
            <div className="card">
              <div className="section-head">
                <h3>A perfect pair, within budget.</h3>
                <ShoppingBag size={20} className="muted" />
              </div>
              <span className="badge badge-green">Two Sum → Shopping pair finder</span>
              <div className="mini-shop">
                <div className="shop-product">
                  <Headphones size={35} />
                  <strong>Headphones</strong>
                  <span>$35</span>
                </div>
                <div className="shop-product">
                  <Mouse size={35} />
                  <strong>Wireless mouse</strong>
                  <span>$25</span>
                </div>
              </div>
              <div className="budget-result">
                <span>
                  Your budget <strong>$60</strong>
                </span>
                <span>
                  <CheckCircle2 size={15} style={{ display: 'inline', marginRight: 5 }} /> A
                  matching pair
                </span>
              </div>
              <p className="muted small" style={{ marginTop: 17 }}>
                A hash map finds the missing price while scanning the products once.
              </p>
            </div>
          </section>
        </div>
        <section className="landing-cta">
          <span className="feature-icon" style={{ marginBottom: 20 }}>
            <Sparkles size={22} />
          </span>
          <h2>Every expert started with a first step.</h2>
          <p>Yours can be a small one. Let’s write that first line.</p>
          <Link href="/onboarding" className="button button-large">
            Find my learning path
          </Link>
        </section>
      </main>
      <footer className="landing-footer">
        <Logo />
        <p>
          Learn. Understand. Code. Master. · Created by <strong>Manoj Sharma</strong>
          <br />
          Built for curiosity, at your own pace.
        </p>
        <Link href="/learn" className="text-link">
          Explore AlgoPath
        </Link>
      </footer>
    </div>
  );
}

'use client';
import './studio.css';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useSession } from 'next-auth/react';
import { useEffect, useRef, useState, useId, type ReactNode } from 'react';
import {
  Route,
  ListChecks,
  Activity,
  Globe2,
  Shuffle,
  UserRound,
  Menu,
  X,
  Moon,
  Sun,
  Cloud,
  CloudOff,
} from 'lucide-react';
import { Logo } from './logo';
import { useLearner } from './learner-provider';
const links = [
  ['/learn', 'Learn', Route],
  ['/practice', 'Problems', ListChecks],
  ['/visualizer', 'Visualizer', Activity],
  ['/connect', 'Real-World', Globe2],
] as const;
export function AppShell({ children }: { children: ReactNode }) {
  const path = usePathname(),
    { data: session } = useSession(),
    { theme, toggleTheme, syncStatus, syncError, retrySync, focus, setFocus } = useLearner();
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null),
    menu = useRef<HTMLElement>(null),
    navId = useId(),
    main = useId();
  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    if (!focus) return;
    const onEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setFocus(false);
    };
    window.addEventListener('keydown', onEscape);
    return () => window.removeEventListener('keydown', onEscape);
  }, [focus, setFocus]);
  useEffect(() => {
    if (!open) return;
    menu.current?.querySelector<HTMLAnchorElement>('a[aria-current]')?.focus();
    if (!menu.current?.contains(document.activeElement)) menu.current?.querySelector('a')?.focus();
    const escape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        button.current?.focus();
      }
    };
    const dismiss = (event: Event) => {
      if (
        event.target instanceof Node &&
        !menu.current?.contains(event.target) &&
        !button.current?.contains(event.target)
      )
        setOpen(false);
    };
    window.addEventListener('keydown', escape);
    document.addEventListener('pointerdown', dismiss);
    document.addEventListener('focusin', dismiss);
    return () => {
      window.removeEventListener('keydown', escape);
      document.removeEventListener('pointerdown', dismiss);
      document.removeEventListener('focusin', dismiss);
    };
  }, [open]);
  const status =
    syncStatus === 'local'
      ? 'Saved on this device'
      : syncStatus === 'saving'
        ? 'Saving…'
        : syncStatus === 'error'
          ? 'Sync paused'
          : 'All changes saved';
  return (
    <div className={'studio ' + (focus ? 'studio-focus' : '')}>
      <a className="skip-link" href={'#' + main}>
        Skip to content
      </a>
      <header className="studio-header">
        <div className="studio-bar">
          <Logo />
          <button
            ref={button}
            className="icon-button mobile-menu"
            aria-label={open ? 'Close navigation' : 'Open navigation'}
            aria-expanded={open}
            aria-controls={navId}
            onClick={() => setOpen(!open)}
          >
            {open ? <X size={19} /> : <Menu size={19} />}
          </button>
          <nav
            ref={menu}
            id={navId}
            className={'studio-nav ' + (open ? 'opened' : '')}
            aria-label="Primary navigation"
          >
            {links.map(([href, name, Icon]) => (
              <Link
                key={href}
                href={href}
                aria-current={
                  path.startsWith(href) || (href === '/connect' && path.startsWith('/projects'))
                    ? 'page'
                    : undefined
                }
                onClick={() => setOpen(false)}
              >
                <Icon size={16} />
                {name}
              </Link>
            ))}
          </nav>
          <div className="studio-controls">
            <Link
              className="shuffle-link"
              aria-label="Shuffle"
              href="/shuffle"
              aria-current={
                path.startsWith('/shuffle') || path.startsWith('/arena') ? 'page' : undefined
              }
            >
              <Shuffle size={16} />
              <span>Shuffle</span>
            </Link>
            <button
              className="icon-button"
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}
            >
              {theme === 'light' ? <Moon size={17} /> : <Sun size={17} />}
            </button>
            <Link
              className="avatar-link"
              aria-current={path === '/profile' ? 'page' : undefined}
              aria-label="Profile"
              href="/profile"
            >
              {session?.user?.name?.slice(0, 1).toUpperCase() || <UserRound size={17} />}
            </Link>
          </div>
        </div>
      </header>
      {syncError && (
        <div className="sync-banner" role="status">
          {syncError}
          <button onClick={retrySync}>Retry sync</button>
        </div>
      )}
      {focus && (
        <button className="focus-exit button button-outline" onClick={() => setFocus(false)}>
          Exit focus mode
        </button>
      )}
      <main className="studio-main" id={main} tabIndex={-1}>
        {children}
      </main>
      <footer className="studio-footer">
        <span className="studio-footer-brand">
          <strong>AlgoPath</strong>
          <span aria-hidden="true">·</span>
          <span className="footer-creator">Created by Manoj Sharma</span>
        </span>
        <span>
          {syncStatus === 'error' ? <CloudOff size={14} /> : <Cloud size={14} />} {status}
        </span>
        <Link href="/profile">Profile</Link>
      </footer>
    </div>
  );
}

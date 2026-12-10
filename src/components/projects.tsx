'use client';
import { useState } from 'react';
import Link from 'next/link';
import { ChevronLeft, Code2, Download, Globe2 } from 'lucide-react';
import { useLearner } from './learner-provider';
import { useCurriculum } from './curriculum-provider';
import { RealWorldDemo } from './real-world-demo';
import { ConnectPracticeCallout } from './real-world-extras';
import { NotesPanel } from './lesson-reader';
import { ProjectChecklist } from './project-checklist';
import type { Language } from '@/lib/types';
export function ApplicationDetail({
  id,
  project = false,
  standalone = false,
}: {
  id: string;
  project?: boolean;
  standalone?: boolean;
}) {
  const { applications } = useCurriculum();
  const { state } = useLearner();
  const [codeLang, setCodeLang] = useState<Language | null>(null);
  const activeLang = codeLang ?? state.preferences.language;
  const application = applications.find((a) => a.id === id);
  if (!application)
    return (
      <div className="card empty-state">
        <h2>This application is being prepared.</h2>
      </div>
    );
  return (
    <div className="application-detail stack">
      <section className="card">
        <div className="button-row" style={{ marginBottom: 16 }}>
          <span className="badge badge-green">
            <Globe2 size={13} />
            {application.domain}
          </span>
          <span className="badge">{application.technique}</span>
        </div>
        {standalone ? <h1>{application.title}</h1> : <h2>{application.title}</h2>}
        <p>{application.description}</p>
        <p style={{ marginTop: 14 }}>{application.why}</p>
      </section>
      <RealWorldDemo applicationId={id} />
      <section className="card">
        <h3>From the algorithm to the application</h3>
        <table className="mapping-table">
          <thead>
            <tr>
              <th>DSA idea</th>
              <th>Application logic</th>
            </tr>
          </thead>
          <tbody>
            {application.mapping.map((m) => (
              <tr key={m.concept}>
                <td>{m.concept}</td>
                <td>{m.application}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <h3>What does it cost?</h3>
        <p style={{ marginTop: 12 }}>{application.complexity}</p>
        <div className="callout callout-gold" style={{ marginTop: 23 }}>
          <strong>A teaching example, with real boundaries</strong>
          <p>{application.limitation}</p>
        </div>
      </section>
      <section className="card">
        <div className="section-head">
          <h3>A compact implementation</h3>
          <div className="seg-group" role="tablist" aria-label="Implementation language">
            {(
              [
                ['cpp', 'C++17'],
                ['python', 'Python'],
                ['javascript', 'JavaScript'],
              ] as const
            ).map(([lang, label]) => (
              <button
                key={lang}
                type="button"
                role="tab"
                aria-selected={activeLang === lang}
                className={activeLang === lang ? 'active' : ''}
                onClick={() => setCodeLang(lang)}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
        <pre className="lesson-code">{application.example[activeLang]}</pre>
        {!project && <ConnectPracticeCallout applicationId={id} />}
      </section>
    </div>
  );
}
export function ProjectPage({ id }: { id: string }) {
  const { applications, loading } = useCurriculum();
  const { state } = useLearner();
  const application = applications.find((a) => a.id === id);
  if (!application)
    return (
      <div className="card empty-state">
        <Globe2 size={29} />
        <h1>{loading ? 'Opening your project…' : 'This project isn’t available yet.'}</h1>
        <Link href="/learn" className="button">
          Back to learning
        </Link>
      </div>
    );
  function download() {
    if (!application) return;
    const language = state.preferences.language;
    const ext = language === 'python' ? 'py' : language === 'cpp' ? 'cpp' : 'js';
    const text = `${language === 'python' ? '#' : '//'} AlgoPath — ${application.title}\n${language === 'python' ? '#' : '//'} Educational example: ${application.limitation}\n\n${application.example[language]}\n`;
    const url = URL.createObjectURL(new Blob([text], { type: 'text/plain' }));
    const a = document.createElement('a');
    a.href = url;
    a.download = `${id}.${ext}`;
    a.click();
    URL.revokeObjectURL(url);
  }
  return (
    <>
      <Link href="/learn" className="back-link">
        <ChevronLeft size={14} />
        Back to the learning roadmap
      </Link>
      <div className="page-head">
        <div>
          <span className="eyebrow">REAL-WORLD CONNECT · OPTIONAL MINI-PROJECT</span>
          <h1>Understand it. Build with it.</h1>
          <p>
            Turn {application.technique.split(' · ')[0].toLowerCase()} into something you can use.
          </p>
        </div>
        <span className="badge badge-green">Optional exploration</span>
      </div>
      <div className="topic-layout">
        <ApplicationDetail id={id} project />
        <aside className="stack">
          <section className="card side-card">
            <span className="topic-icon" style={{ marginBottom: 18 }}>
              <Code2 size={22} />
            </span>
            <h3>Your build checklist</h3>
            <p style={{ marginTop: 12 }}>
              Take this beyond the demo, at your own pace. Your checklist saves as you go.
            </p>
            <ProjectChecklist id={id} items={application.projectSteps} />
            <button
              className="button button-secondary"
              style={{ marginTop: 23 }}
              onClick={download}
            >
              <Download size={15} />
              Export example code
            </button>
          </section>
          <section className="card side-card">
            <h3>Keep your main path simple.</h3>
            <p style={{ marginTop: 12 }}>
              This project is an optional way to apply what you’ve learned. It doesn’t affect
              required lesson completion.
            </p>
          </section>
          <NotesPanel contextId={id} />
        </aside>
      </div>
    </>
  );
}

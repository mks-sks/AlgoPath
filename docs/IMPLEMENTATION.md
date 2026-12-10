# Implementation status

The five primary sections share the existing code judge, learner accounts, published content and progress storage. The original lessons, guided lab, projects and practice URLs remain accessible.

## Complete and usable locally

| Area                    | Implemented behavior                                                                                                                                                                                                      |
| ----------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Phase 1                 | Five-section navigation, landing, accounts, onboarding, staged Learning Path, topic overview, 14 complete beginner lessons, lesson positions, account/guest progress, notes, themes, focus mode.                          |
| Coding foundation       | 36 original problems, two language editors, original statements/examples, autosave, filters, custom input, hints, resizable panels, persistent submission models and history.                                             |
| Code execution          | Local CPython/QuickJS WebAssembly execution and remote Judge0 adapter; server-side public/hidden tests; normalized deterministic grading; output/resource limits; distinct run/submit; explicit unavailable/error states. |
| Interactive education   | 25 trace kinds, a six-stage guided coding lab, prediction checks, glossary, rule-based recommendations, evidence-derived progress, scheduled reviews, mistake notes.                                                      |
| Real-World Connect      | 11 interactive demos using actual algorithms, explanations, application mappings, implementation examples, complexity and limitations.                                                                                    |
| Mini-project foundation | Project brief, build steps, demo, code example export, optional checklist; device/account persistence.                                                                                                                    |
| Contextual tutor        | Eight modes, progressive hints, current code/language/error context, server-only provider adapter, request limits/timeouts, labeled authored fallback.                                                                    |
| Content administration  | Server role checks, typed JSON authoring, parent selection, draft/review/publish, required-content validation, public and hidden test management. Published changes become visible after app reload.                      |
| Persistence             | PostgreSQL schema and migrations, idempotent seed, guest-to-account import, exact lesson step, code drafts by language, notes, reviews, optimistic revision checking, dirty-state conflict preservation.                  |
| Quality                 | Unit, mocked-adapter, real database, real HTTP/authentication, and browser journey tests; lint, strict TypeScript, production build.                                                                                      |

### Shuffle and OA Arena

Shuffle draws from the published problem catalog, optionally narrowed by difficulty, learning history, weak topics or unsolved status. The OA Arena stores timed question sets, draft revisions and deadlines in PostgreSQL. Its score is the percentage of questions with an accepted formal submission. The results include individual verdicts, elapsed time per question, explanations and suggested revision. An HttpOnly cookie binds guest sessions to their browser. Registration in that browser carries the guest’s assessment and judged submission history into the account.

## External setup still required

- **Production execution:** the local WebAssembly service runs Python and JavaScript. For external Judge0, configure the endpoint, verify its available languages and resource settings, and repeat the live grading checks against that deployment.
- **AI:** configure an OpenAI-compatible endpoint and model. Authored fallback works without it; real model output has not been verified.
- **Email:** configure a verified Resend sender and API key for password-reset delivery. The reset lifecycle is tested without sending email.
- **Production:** choose a Node.js host and managed PostgreSQL, configure HTTPS/secrets/backups, replace per-process rate limiting for multiple instances, and conduct independent security/accessibility checks.

## Deliberately unfinished capabilities

- The lab includes output prediction, a fill-in exercise, debugging, code modification, function writing and independent practice. Code reordering and a broader bank of unseen transfer assessments remain.
- Mini-projects are guided demos, checklists, and code export. They are not a general React project IDE, build system, file tree, or project test runner.
- Review grading uses first attempts and delayed reviews. Advanced remediation, cumulative mistake classification, adaptive difficulty calibration remain to be developed.
- Auth uses email/password and JWT sessions. OAuth, passkeys, email verification, account recovery beyond the configured reset provider, and user-managed active-session/device lists are not implemented.
- Submission completion is retrieved by polling. There is no Redis queue or always-running reconciliation worker; a delayed result can be checked again from the workspace. Pending records may remain pending until polled.
- The administration interface is a validated structured-content editor, not a rich block editor or independent two-person approval system. Full relational prerequisite editing, drag-and-drop ordering, audit history, rollback, soft deletion, and publish scheduling remain.
- The schema includes SkillProgress/UserLearningEvent/LessonActivity foundations. A comprehensive historical evidence pipeline and analytics dashboards are not yet wired to those tables.
- Some visualizers show a separate illustrative trace from a lesson’s worked code; they explicitly display their own input and algorithm. They do not execute arbitrary user code or claim to trace it.

## Exact next development steps

1. Deploy the external judge for multi-user staging, repeat grading and resource-limit tests there, and measure queue latency before launch.
2. Extend server-side learning events for comprehension, hint timing, independent solves, delayed review, and transfer questions. Build mastery snapshots from that evidence and record submission-time hint use.
3. Add a reconciliation worker/shared rate limiting once deployment topology requires it; keep the current single-application architecture until then.
4. Upgrade the admin experience with rendered lesson previews, relational prerequisite controls, version history, and an editorial audit trail.
5. Configure AI/email in staging, evaluate hint quality and recovery journeys, then deploy with measured monitoring, backups, and an accessibility review.

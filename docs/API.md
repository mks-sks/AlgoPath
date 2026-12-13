# AlgoPath API

Routes return JSON. Failures use `{ "error": { "code": "...", "message": "..." } }` with an appropriate HTTP status; validation errors may include field paths. Mutating requests require a same-origin request. Cookie sessions are managed by Auth.js. Learner and administrator identity always comes from the server session, never a client-supplied user ID.

## Authentication and profile

| Method and route          | Request                                   | Result                                                                                                                         |
| ------------------------- | ----------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| Auth.js `/api/auth/*`     | Auth.js CSRF/session/credentials protocol | Sign in, sign out, CSRF token, session. Prefer `next-auth/react` client helpers.                                               |
| `POST /api/auth/register` | `{name,email,password}`                   | HTTP 201 `{user:{id,name,email}}`. Password at least 12 characters and at most 72 UTF-8 bytes. Does not automatically sign in. |
| `POST /api/auth/reset`    | `{email}`                                 | Generic delivery acknowledgement. HTTP 503 when email delivery is not configured.                                              |
| `PATCH /api/auth/reset`   | `{token,password}`                        | One-use password reset; invalidates earlier sessions.                                                                          |
| `GET /api/profile`        | Signed-in session                         | `{user,services:{judge,ai,email}}`; never returns password hashes.                                                             |
| `PUT /api/profile`        | `{name}`                                  | Updates the current user's display name.                                                                                       |

## Curriculum

`GET /api/curriculum` returns `{modules,topics,lessons,problems,applications,glossary}` using the shared frontend content shapes. It reads published database content and filters unpublished parent modules/topics. Ordering is module → topic → lesson. No hidden tests or activity grading tables are joined into this response. Public lesson comprehension answers are part of the teaching content, not secret coding tests.

`GET /api/curriculum?kind=lesson&id=...` returns `{lesson}`; `kind=problem` returns `{problem}`. Missing or unpublished IDs return 404.

## Shuffle, placement and assessments

Shuffle selects from published curriculum problems. Learner preferences include bookmarks, recent draws, earned checks, activity dates and separate drafts for blind practice and placement. The database owns all signed-in submission verdicts.

| Request                       | Behavior                                                                                                                                                                                                                                          |
| ----------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `GET /api/arena`              | Load the current assessment and up to 50 completed runs for the requesting session. Add `?id=…` to reopen one owned run.                                                                                                                          |
| `POST /api/arena`             | Send `count` (1–4), `duration` (30, 60, 90 or 120 minutes), `difficulty` (Easy, Medium, Hard or Mixed) and `pool` (all or learned). Guest learned pools also accept an array of learned topic IDs. A small pool returns 422.                      |
| `PATCH /api/arena`            | Send `id`, `revision` and a draft, zero-based question index in `current`, or `finish: true`. A concurrent edit returns 409.                                                                                                                      |
| `POST /api/judge`             | Include `assessmentId` for mock questions. The server verifies the owner, question membership and deadline before accepting an execution. Standalone blind workspaces send `practiceSession: true`. Placement submissions also send `boss: true`. |
| `GET /api/judge?id=…&arena=1` | Poll a guest or signed-in execution with the owning browser session. Public and hidden result redaction uses the same rules as the regular workspace.                                                                                             |

An accepted formal submission earns one solved question. Sample executions and retries never increase the maximum score. The server records time when a learner changes questions or finishes and caps it at the deadline. A new registration keeps the guest session’s server-owned results. An existing account retains its own history.

## Learner state and concurrency

`GET /api/learner` requires authentication and returns:

```json
{
  "state": {
    "preferences": {},
    "lessons": {},
    "drafts": {},
    "reviews": [],
    "notes": [],
    "submissions": [],
    "hints": {},
    "lastLessonId": "hello-programming"
  },
  "revision": 0
}
```

See `src/lib/types.ts` for complete shapes. Draft keys use a problem ID followed by `:python`, `:javascript` or `:cpp`.

`PUT /api/learner` takes the complete `LearnerState` JSON body and requires `If-Match: <revision>` from the last successful read/write. Quoted integer values are accepted. The revision is atomically compared and incremented in the same transaction as normalized state writes. Missing revisions return 428. A stale revision returns HTTP 409:

```json
{
  "error": {
    "code": "REVISION_CONFLICT",
    "message": "Your progress changed in another tab or device. Merge the latest changes and retry."
  },
  "state": {},
  "revision": 2
}
```

The learner route accepts up to 3 MiB per write. Clients can set `draftMode` to `merge` to send only changed entries in `drafts` and `practiceData.blindDrafts`. Omitted draft keys are preserved. Other fields still follow the snapshot rules. The browser splits large draft imports into batches and retains pending edits until the last acknowledgement.

Merge pending local changes with that current state, then retry using the returned revision. Successful writes return `{state,revision}`. Snapshot reads use a repeatable-read transaction. Notes omitted from a successful full snapshot are deleted for that account; unrelated accounts are never affected. Client-supplied submission records are ignored. Formal outcomes always come from stored judge jobs. Hint evidence is append-only/monotonic; clients cannot remove previously recorded hints by sending a smaller number.

## Code execution

`POST /api/judge` requires a signed-in session:

```json
{
  "problemId": "budget-pair",
  "language": "python",
  "source": "... complete source that reads JSON stdin and prints JSON ...",
  "mode": "submit"
}
```

`mode` is `run` or `submit`. `run` evaluates public examples; optional `customInput` runs the provided bounded stdin without asserting correctness. `submit` evaluates all stored tests. The API sends source only to the configured isolated execution service.

HTTP 202 returns `{submissionId,status:"queued",passed:0,total}`. Poll `GET /api/judge?id=<submissionId>` with the same user's session:

```json
{
  "submissionId": "...",
  "status": "completed",
  "verdict": "Wrong Answer",
  "passed": 2,
  "total": 5,
  "results": [
    {
      "position": 0,
      "status": "Accepted",
      "hidden": false,
      "input": "...",
      "expected": "...",
      "actual": "...",
      "error": null,
      "runtime": 0.02,
      "memory": 4000
    }
  ]
}
```

Statuses are `queued`, `running`, and `completed`. Verdicts include Accepted, Wrong Answer, Compilation Error, Runtime Error, Time Limit Exceeded, Memory Limit Exceeded, Internal judge error, and Executed (custom run without a reference answer). Runtime is seconds and memory is KB when provided by the configured runtime. The local WebAssembly judge returns measured CPU time and null for memory. Hidden result entries omit input, expected output, actual output, and errors. Other users' submission IDs return 404.

Missing or failed external execution returns HTTP 503. The API never awards Accepted for an unavailable service or based on AI analysis.

## Mentor

`POST /api/mentor` takes `{mode,contextId?,lessonId?,problemId?,code?,error?,language?,message?,hintLevel?}`. Supported UI modes are `explain`, `think`, `hint`, `debug`, `code`, `complexity`, `example`, and `real-world`. The response is `{source:"ai"|"authored",message,available:boolean}`.

Guests receive authored guidance. Signed-in users use the configured provider when available, with an authored fallback on provider failures. Hint levels are recorded for signed-in users. This endpoint does not execute or grade source.

## Optional mini-project progress

`GET /api/projects?id=<applicationId>` returns `{steps:boolean[],completed:boolean}` for the signed-in account. `PUT /api/projects` accepts `{id:<applicationId>,steps:boolean[]}` and persists the checklist. The array must match the published project’s step count. Completion is a self-reported checklist state and does not grant algorithm mastery. Guest checklists remain local in the interface.

## Administration

Every administrator API verifies the current account's database-backed ADMIN role.

| Method and route                     | Request/result                                                                                                                                                                                    |
| ------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `GET /api/admin`                     | Lists modules, topics, lessons, problems, applications, projects, and glossary content, including draft state.                                                                                    |
| `GET /api/admin?kind=problem&id=...` | `{item}` including the problem's language templates and public/hidden tests.                                                                                                                      |
| `POST /api/admin`                    | `{kind,id,title,parentId?,content}` creates a DRAFT. Topic parent is a module; lesson/problem parent is a topic; project parent is an application.                                                |
| `PATCH /api/admin`                   | `{kind,id,title?,status?,content?}` edits an item. Status is DRAFT, REVIEW, or PUBLISHED. Content edits without an explicit status return to DRAFT.                                               |
| `PUT /api/admin/tests`               | `{problemId,tests:[{input,expected,hidden}]}` replaces tests transactionally and returns the problem to DRAFT. Inputs/expected outputs must be JSON; one public and one hidden case are required. |

Kinds are `module`, `topic`, `lesson`, `problem`, `application`, `project`, and `glossary`. Publishing structured lessons, problems, topics, and applications validates required fields. A problem also needs public and hidden tests. Language templates, comprehension activity records, prerequisite relationships, and application project checklists are synchronized transactionally when their content is edited. Circular prerequisites are rejected. Authored content uses the shared TypeScript shapes; no user-provided JavaScript is evaluated by the content system. Inspect the lesson/problem before publishing and validate reference outputs independently—the test editor validates format, not algorithmic truth.

## Tests and limitations

Unit and adapter tests cover mastery rules, spaced review, validation, origin checks, rate limits, deterministic verdicts, hidden-test redaction, unavailable execution, provider fallback, and protected route boundaries. Opt-in PostgreSQL tests exercise persistence, account isolation, forged outcome rejection, and stale revisions. Opt-in HTTP tests exercise registration, real Auth.js credentials sessions, authenticated progress, cross-device reads, unavailable services, authored guest assistance, real publication transitions, mini-project persistence, and one-use reset tokens with session revocation.

Limits are currently per Node.js process. See `DEPLOYMENT.md` before deploying multiple replicas. No polling daemon or distributed review scheduler is required for the present application; review due dates are retrieved when the learner opens the app.

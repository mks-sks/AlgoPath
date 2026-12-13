# AlgoPath

**[Open the live website](https://algopath.up.railway.app)**

**Learn. Understand. Code. Master.**  
_Created by Manoj Sharma_

A streamlined, full-stack Data Structures & Algorithms learning platform built with **Next.js 16 (App Router)**, **React 19**, **TypeScript**, **Tailwind CSS v4**, **CodeMirror 6**, **Auth.js**, **Prisma**, and **PostgreSQL**, paired with isolated **C++17**, **Python 3**, and **JavaScript** code execution.

---

## Core Capabilities

- **Guided Learning Path (`/learn`)**: **7 stages**, **33 topics**, and **81 lessons** ordered from programming basics and C++17/Python/JS foundations through trees, graphs, dynamic programming, and OA mastery, with collapsed subtopics and single-page flowing lessons.
- **Coding Workspace & Problem Library (`/practice`)**: **336 original problems** supporting both typed interview function signatures (`class Solution` / typed functions) and competitive stdin/stdout programs, complete with autosaved per-language drafts, public/hidden test cases, custom inputs, and complexity explanations.
- **Algorithm Visualizer (`/visualizer`)**: **33 deterministic step-by-step visualizers** organized into **11 searchable categories**, synced with C++17, Python 3, and JavaScript implementations.
- **Real-World Connect (`/connect`)**: **16 interactive production system simulations** (LRU cache, GPS routing, rate limiting, trie autocomplete, segment-tree dashboards, dependency traversal, and more) showing internals, code, complexity, and trade-offs.
- **Shuffle & Mock OA (`/shuffle`)**: Instant blind random practice (`Global`, `Smart`, `Weak Topic`, and `Unsolved` pools) alongside server-timed multi-question Mock OA assessments with draft recovery, grading, and assessment history.
- **Unified Profile (`/profile`)**: Account security, language/track preferences, progression & achievement metrics, spaced-repetition revision & notes, assessment history, and bookmarked problems.
- **Isolated Code Execution**: Runs C++17 (YoWASP Clang and Wasmtime, language ID `54`), CPython 3.11 WASI (`71`), and QuickJS WASI (`63`) via the included sandboxed local/Docker judge ([scripts/local_judge](scripts/local_judge)) or any Judge0 CE-compatible endpoint.

---

## Architecture Overview

```text
src/
  app/
    (workspace)/        Shared studio navigation shell (/learn, /practice, /visualizer, /connect, /shuffle, /profile, /admin, /lab)
    api/                Route handlers (/auth, /curriculum, /judge, /learner, /arena, /mentor, /profile, /projects, /admin)
    welcome/            Public interactive landing page
    onboarding/         4-step preference & diagnostic setup
  components/           Client workspace UI, CodeMirror 6 workspace, visualizers, real-world demos
  content/              Typed V3 curriculum, lessons, 336 problems, 16 real-world applications, 90 glossary terms
  lib/
    traces.ts           Deterministic algorithm execution traces & Complexity/C++/Python/JS step sync
    harness.ts / server/ Auto-harness wrapping, Auth.js guards, Prisma DB access, Judge0/WASI adapter, hidden tests
scripts/
  setup-local.mjs       Local PostgreSQL cluster bootstrap on 127.0.0.1:55439
  local_judge/          WebAssembly C++17, Python and QuickJS HTTP judge (127.0.0.1:55440 or container)
prisma/
  schema.prisma         PostgreSQL schema (users, curriculum, test cases, drafts, submissions, assessments, reviews)
  migrations/           Versioned SQL migrations
  seed.ts               Idempotent curriculum & problem seeder
tests/                  Vitest unit/DB/HTTP integration tests + Playwright E2E suite
Dockerfile.judge        Standalone Linux container for deploying the C++17/Python/JS execution judge
```

---

## Run Locally

Install Node.js `22.12+` (or `24 LTS`), PostgreSQL `16+` tools (`brew install postgresql@16` on macOS), and Python `3.12+`. The judge setup installs its own pinned WebAssembly compiler.

```sh
export PATH="$(brew --prefix postgresql@16)/bin:$PATH"
npm ci
npm run setup:local
npm run judge:setup    # Installs local C++17 + Python/JS WebAssembly judge on port 55440
npm run dev
```

Open [http://127.0.0.1:3000](http://127.0.0.1:3000). To restart or stop services later:

```sh
npm run db:dev         # Start local PostgreSQL cluster (port 55439)
npm run judge:start    # Start local code judge (port 55440)
npm run judge:stop
npm run db:stop
```

---

## Deploying to production

The [Railway configuration](.railway/railway.ts) defines the web app, PostgreSQL and a private judge in one project. Follow the [Railway release steps](docs/DEPLOYMENT.md#railway-release) to deploy a verified commit. The steps below cover hosting the components separately.

### Separate web, database and judge providers

AlgoPath consists of three runtime pieces: the **Next.js App**, **PostgreSQL**, and an **isolated Judge service**.

### 1. Database (Neon or Supabase PostgreSQL)

1. Provision a PostgreSQL database and copy its TLS connection string.
2. From your local machine (targeting the cloud DB URL), apply schema migrations and seed all 336 problems and 7 stages:
   ```sh
   DATABASE_URL="postgresql://..." npx prisma migrate deploy
   DATABASE_URL="postgresql://..." npm run db:seed
   ```

### 2. Code Execution Judge (Railway / Render / Fly.io via `Dockerfile.judge`)

Host the judge container separately. Its build runs C++17, Python and JavaScript programs as the unprivileged service user. A failed smoke test stops the image build.

1. Create a new **Railway** or **Render** service from your GitHub repo using **`Dockerfile.judge`** as the Dockerfile path.
2. Set environment variables on the Judge service:
   - `JUDGE_API_KEY`: a strong random secret (`openssl rand -hex 32`)
   - `JUDGE_HOST`: `0.0.0.0` (preset in `Dockerfile.judge`)
3. Deploy and copy the service's HTTPS URL (verify `GET https://<judge-host>/health` returns `{"service":"algopath-wasi","status":"ok"}`).

### 3. Next.js Web App (Vercel)

1. Push this repository to GitHub and import it in **Vercel** (`npm run build` runs `prisma generate && next build --webpack` automatically).
2. Add environment variables in Vercel Project Settings:
   - `DATABASE_URL` — your Neon/Supabase PostgreSQL URL
   - `AUTH_SECRET` — random 32-byte base64 secret (`openssl rand -base64 32`)
   - `AUTH_URL` — `https://your-app.vercel.app`
   - `APP_URL` — `https://your-app.vercel.app`
   - `AUTH_TRUST_HOST` — `true`
   - `JUDGE0_URL` — `https://<judge-host>` (from Step 2, or an external Judge0 CE endpoint)
   - `JUDGE0_API_KEY` — must match the Judge service's `JUDGE_API_KEY`
   - Optional: `AI_BASE_URL`, `AI_API_KEY`, `AI_MODEL` for AI mentor; `EMAIL_API_KEY`, `EMAIL_FROM` for Resend password-reset emails.
3. Deploy from Vercel.

Run `npm run check:deploy` with production variables injected or stored in the ignored `.env.production.local` file. Add `-- --require-email --require-ai` to check both optional services. Keep the judge on a single replica until its in-memory job queue is replaced with shared storage.

Full operational and security guidance lives in [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md).

---

## Verification

```sh
npm run format:check
npm run lint
npm run typecheck
npm test
npm run build
# Start the migrated test database, judge and production server first.
npm run test:integration
PLAYWRIGHT_BASE_URL=http://127.0.0.1:3000 npm run test:e2e
```

> Keep `.env`, `.env.*` (except `.env.example`), and `.data/` out of Git. They are blocked by `.gitignore`.

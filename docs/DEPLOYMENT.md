# Deploying AlgoPath

AlgoPath runs a Next.js server and PostgreSQL. The local setup uses a project-owned PostgreSQL cluster and can run a separate WebAssembly judge on the same development machine.

## Local development

Install Node.js 22.12+ or 24 LTS, npm and PostgreSQL 16+. On macOS, install `postgresql@16` with Homebrew and add `$(brew --prefix postgresql@16)/bin` to PATH. On Linux, install the PostgreSQL server tools and ensure `initdb` and `pg_ctl` are on PATH. Run the application as your normal user.

```sh
npm ci
npm run setup:local
npm run judge:setup    # Requires Python 3.12+, optional
npm run dev
```

The setup script generates a random `AUTH_SECRET` if needed and starts PostgreSQL at `127.0.0.1:55439` with password authentication. It generates Prisma Client, applies migrations and seeds the curriculum. Cluster files and generated credentials live under `.data/`. Run `npm run db:dev` to restart the cluster and `npm run db:stop` to stop it. For an existing managed database, set `DATABASE_URL` in `.env` before running setup. To migrate a previous Prisma development database, keep the original instance running while setup imports and verifies its application tables.

The seed is idempotent and preserves existing edited content. During intentional curriculum maintenance, `REFRESH_AUTHORED_CONTENT=true npm run db:seed` replaces authored content fields for known seed IDs; review and back up administrator edits before using that flag. It does not erase user progress or accounts.

## Railway release

The [Railway project definition](../.railway/railway.ts) provisions PostgreSQL, one private judge and a Next.js web service. Railway generates the session secret and judge key for each environment. The web service uses TLS for PostgreSQL and reaches the judge over [Railway's encrypted private network](https://docs.railway.com/networking/private-networking/how-it-works). Only the web service needs a public domain.

1. Install dependencies with `npm ci`. Sign in with the [Railway CLI](https://docs.railway.com/infrastructure-as-code) and link the intended AlgoPath environment. For a first deployment, create an empty project. The file manages a whole environment, so always review the plan for unexpected changes or removals.
2. Run `railway config plan` and then `railway config apply` for the initial setup or infrastructure changes. On first setup run `railway domain --service web` before uploading the app. This supplies the public hostname for session cookies and origin checks. Leave public networking off for the judge and database.
3. After GitHub Actions passes on the selected commit, upload the tracked files from that revision. For a web-only release, skip the judge upload to preserve in-flight jobs. The CLI release process does not automatically deploy later pushes.

```sh
set -e
revision=$(git rev-parse HEAD)
release=$(mktemp -d)
git archive "$revision" | tar -x -C "$release"
railway up "$release" --path-as-root --service judge --message "$revision"
railway up "$release" --path-as-root --service web --message "$revision"
```

The web pre-deploy command validates the production settings, migrates the schema and seeds missing curriculum records. It preserves existing edits by default. Check `railway service list` for successful deployments. Verify the public curriculum, login and a sample submission before announcing a release. The production origin is pinned to `https://algopath.up.railway.app` in the original project. Update that value if the domain changes. Other environments use their own generated domain. Set optional email and AI variables directly on the web service. Review backups, usage limits and the trial end date in Railway.

## Production deployment

1. Provision a managed PostgreSQL database and a Node.js host capable of running Next.js server routes. A static export cannot run this application.
2. Configure the environment variables below in the host's secret manager. Do not commit `.env` or use `NEXT_PUBLIC_` variables for credentials.
3. Run `npm ci`, `npm run check:deploy` and `npm run build` in the build environment. The configuration check reads injected variables and the optional ignored `.env.production.local` file. It prints no credentials. Add `-- --require-email --require-ai` to require live provider settings. Check delivery and model access separately in staging.
4. Apply migrations using a direct PostgreSQL connection: `npx prisma migrate deploy`. For a provider with separate pooled and direct URLs, set `DATABASE_URL` to the direct URL for this command and use the provider's supported pooled URL in the running application.
5. Run `npm run db:seed` once against the target database. No account passwords are seeded.
6. Start with `npm run start` behind the host's HTTPS reverse proxy. The default start command binds loopback; configure the host's equivalent `next start --hostname 0.0.0.0` command if its networking requires it.
7. Register an administrator account, set `ADMIN_EMAIL` to that existing account, and run the seed again to promote it. Remove `ADMIN_EMAIL` afterward. There is no public role-promotion endpoint.
8. Check registration, login, cross-device progress, publication changes, service failure states, and backups in the deployed environment before inviting learners.

Required configuration:

| Variable          | Purpose                                                                                                                      |
| ----------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| `DATABASE_URL`    | PostgreSQL connection string; use TLS in production and provider-specific pool settings.                                     |
| `AUTH_SECRET`     | High-entropy session signing/encryption secret; generate at least 32 random bytes.                                           |
| `AUTH_URL`        | Canonical public HTTPS origin.                                                                                               |
| `APP_URL`         | Same public origin, used in password-reset links and origin checks.                                                          |
| `AUTH_TRUST_HOST` | Set only when the deployment proxy controls the host headers reaching the app. The example is enabled for local development. |

Auth.js uses HTTP-only session cookies, signed/encrypted JWT sessions, bcrypt password hashes, and a database session version checked on session reads. Password reset invalidates existing sessions. Users can explore as guests; authenticated APIs enforce identity and administrator roles on the server.

## Isolated code execution

### Local WebAssembly judge

`npm run judge:setup` installs pinned Wasmtime and downloads CPython 3.11.3 and QuickJS WebAssembly builds from a pinned Runno revision. It checks each asset's SHA-256 digest and writes the local endpoint and a randomly generated access token to `.env`. Restart Next.js after installing. Start or stop the installed service with `npm run judge:start` and `npm run judge:stop`.

C++17 uses a pinned [YoWASP Clang](https://github.com/YoWASP/clang) WebAssembly toolchain with an in-memory filesystem. Only the compiler driver runs in Node.js. Submitted C++ runs as a WebAssembly module in Wasmtime without preopened directories. Compilation has a separate 25-second timeout and a 256 MiB WebAssembly linear memory ceiling. Budget additional memory for Node.js and the execution workers. Only compiled modules are cached and every case gets fresh state. The bundled C++ target uses 32-bit WASI and disables C++ exceptions. Use an independently isolated Judge0 service for native platform features.

The Docker image runs one worker by default so that compilation and test cases share the 1 GiB service budget. The local setup runs two workers and serializes compilation. Jobs execute in fresh WASI stores. Python and JavaScript receive read-only access to their temporary program directory. Python also receives the packaged standard library. Socket operations are denied. The worker enforces a linear-memory cap, a fuel budget, an execution deadline and a 32,000-byte combined output limit. It measures CPU time and omits unavailable memory metrics. The JavaScript runtime supports standard ECMAScript scripts and a narrow Node-style stdin reader. Native Node.js modules and Python native extensions require a suitable external service. Queued jobs live in memory until completion or service restart. Keep the local service on loopback. After upgrading, rerun `npm run judge:setup` to install the compiler and restart the local worker. The Docker build installs the same compiler from its own lockfile and runs `smoke.py` as the judge user. Run a single replica with an authenticated endpoint on the private network or over HTTPS and restrict outbound traffic. Replicas need a shared job queue or routing by job token. [Runno language runtimes](https://github.com/taybenlor/runno/tree/af05728f02d907210d28587b4c32a306e79e312e/langs) · [Wasmtime security model](https://docs.wasmtime.dev/security.html)

### Production Judge0 or containerized judge service

Set `JUDGE0_URL` to either a containerized deployment of AlgoPath's own isolated judge (`Dockerfile.judge` on Railway/Render/Fly.io with `JUDGE_API_KEY` matching `JUDGE0_API_KEY`) or a trusted Judge0 CE-compatible service on separate infrastructure. Optional `JUDGE0_API_KEY` uses `X-Auth-Token`; setting `JUDGE0_API_HOST` also supports RapidAPI headers. Configure `JUDGE0_CPU_SECONDS` (default 2, capped at 10) and `JUDGE0_MEMORY_KB` (default 128000, capped at 256000). Invalid or nonpositive configured limits fall back to safe defaults. Current language IDs are C++17 `54`, Python `71`, and JavaScript `63`; verify they exist in your Judge0 installation.

Each remote job requests a CPU limit, a 15-second wall limit, bounded memory, bounded processes/threads, a 64 KB file limit, and disabled networking. Source is limited to 50,000 characters; stdout exceeding 32,000 decoded bytes is rejected before grading. Displayed output and diagnostics are limited to 32,000 bytes. Also enforce output, network, process, storage, and resource limits at the execution service itself. Maintain its sandbox and images independently. Do not expose its administrative API to browsers, and never execute user source inside the Next.js process.

Submissions are asynchronous. The server stores Judge0 job tokens and retrieves outcomes when the client polls. Public sample runs and formal submissions are separate. Formal submissions include hidden tests, and correctness uses deterministic normalized JSON comparisons after successful execution. Hidden test input, output, errors, and expected answers are never sent to learner APIs. Pending jobs older than three minutes are marked as an internal judge error when polled; this release has no background polling worker.

When the execution service is unavailable, new runs return HTTP 503. The local service is exercised end to end with real programs. Test a chosen external Judge0 deployment separately before release.

## AI tutor

Set server-side `AI_BASE_URL`, `AI_API_KEY`, and `AI_MODEL` for a provider exposing an OpenAI-compatible `/chat/completions` endpoint. The provider receives the current educational context and user-supplied code/question/error only when a signed-in learner asks for guidance. Hidden tests and credentials are never included.

Requests time out after 20 seconds. Missing configuration, guests, network errors, invalid responses, and provider errors use clearly labeled authored guidance. AI does not grade code or change judge verdicts. The adapter is tested with mocked provider failures; no real model call was made without credentials. Check the configured provider's data-handling terms before production use.

## Password reset email

Set `EMAIL_API_KEY` to a Resend API key and `EMAIL_FROM` to a verified sender. Reset links use `APP_URL`, expire after 30 minutes, are stored as SHA-256 token hashes, and can be used once. Successful resets increment the account session version. Without email configuration, the reset UI receives an explicit unavailable state; no email delivery is claimed. Other email providers can replace the small HTTPS delivery call in the reset route.

## Operational limits and controls

- Request bodies are streamed with size bounds. State writes validate types and sizes, use optimistic revisions, and are transactional.
- Request limits use atomic PostgreSQL counters shared across app instances. Apply the rate limit migration before switching traffic. Expired keys are removed in bounded batches. The trusted proxy must overwrite forwarded client-IP headers.
- Administrator edits are rendered as text/React content, not executable HTML. Publishing lessons, problems, topics, and applications validates required content. Public curriculum excludes drafts and unpublished parents.
- PostgreSQL backups, restore drills, availability monitoring, retention policies, and production alerting remain deployment responsibilities. Capture request IDs and service status without logging secrets, submitted source, reset tokens, or hidden tests.
- Guest drafts are browser-local. Signed-in drafts and progress are saved to PostgreSQL. Concurrent devices use revision checks; inspect unresolved local changes before resetting browser storage.
- The codebase is a working first implementation, not a completed independent security or accessibility audit. Advanced curriculum and distributed job infrastructure are documented as follow-up work.

## Verification

```sh
npm run lint
npm run typecheck
npm test
DATABASE_INTEGRATION_TESTS=1 npx vitest run tests/integration/database.test.ts
ALGOPATH_HTTP_TESTS=1 npx vitest run tests/http.integration.test.ts
npm run build
```

The database suite needs the migrated, seeded database. The HTTP suite needs the local application running at `http://127.0.0.1:3000` (override with `ALGOPATH_TEST_URL` only when it targets the same test database). It creates a uniquely named test account and removes that exact account afterward. Default unit tests skip the opt-in database and HTTP suites. Do not aim destructive integration cleanup at a different database from the tested application.

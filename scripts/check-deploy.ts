import { existsSync } from 'node:fs';
import { emailConfigured, mentorConfigured } from '../src/lib/server/services';

// Check only the production file or explicitly injected environment variables.
// Never print URLs, addresses, tokens or provider keys, even on parse failure.
if (existsSync('.env.production.local')) process.loadEnvFile('.env.production.local');
const env = process.env;
const errors: string[] = [];
function externalUrl(value: string | undefined, protocols: string[]) {
  try {
    const url = new URL(value ?? '');
    return protocols.includes(url.protocol) &&
      !['localhost', '127.0.0.1', '[::1]'].includes(url.hostname) &&
      !/\.(localhost|example|invalid)$/.test(url.hostname)
      ? url
      : null;
  } catch {
    return null;
  }
}
const app = externalUrl(env.APP_URL, ['https:']);
if (!app || env.APP_URL !== app.origin || env.AUTH_URL !== app.origin)
  errors.push(
    'Use the same public HTTPS origin without a trailing slash for APP_URL and AUTH_URL.',
  );
if ((env.AUTH_SECRET?.trim().length ?? 0) < 32)
  errors.push(
    'Set AUTH_SECRET to a newly generated high-entropy secret of at least 32 characters.',
  );
const db = externalUrl(env.DATABASE_URL, ['postgresql:', 'postgres:']);
if (!db || !['require', 'verify-full', 'verify-ca'].includes(db.searchParams.get('sslmode') ?? ''))
  errors.push('Set DATABASE_URL to a managed PostgreSQL URL with TLS enabled.');
// Railway encrypts private service traffic over WireGuard. All public judges require HTTPS.
const privateJudge =
  env.RAILWAY_ENVIRONMENT_ID && env.JUDGE0_URL === 'http://judge.railway.internal:55440';
if ((!privateJudge && !externalUrl(env.JUDGE0_URL, ['https:'])) || !env.JUDGE0_API_KEY?.trim())
  errors.push('Configure an HTTPS or private Railway JUDGE0_URL and its JUDGE0_API_KEY.');
if (!emailConfigured(env)) {
  const message = 'Password reset needs EMAIL_API_KEY, a verified EMAIL_FROM and APP_URL.';
  if (env.EMAIL_API_KEY || process.argv.includes('--require-email')) errors.push(message);
  else console.warn(message);
}
if (!mentorConfigured(env)) {
  const message =
    'AI_API_KEY and AI_MODEL are missing or incomplete. Authored guidance will be used.';
  if (env.AI_API_KEY || env.AI_MODEL || process.argv.includes('--require-ai')) errors.push(message);
  else console.warn(message);
} else if (env.AI_BASE_URL && !externalUrl(env.AI_BASE_URL, ['https:'])) {
  errors.push('Set AI_BASE_URL to the HTTPS provider endpoint.');
}
for (const error of errors) console.error(error);
if (errors.length) process.exitCode = 1;
else console.log('Production configuration passed static checks. Verify live services in staging.');

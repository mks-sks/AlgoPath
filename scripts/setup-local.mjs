import fs from 'node:fs';
import path from 'node:path';
import { randomBytes } from 'node:crypto';
import { spawnSync } from 'node:child_process';
import { parseEnv } from 'node:util';
const dir = path.resolve('.data');
const cluster = path.join(dir, 'postgres');
const port = '55439';
const action = process.argv[2] || 'setup';
if (!['setup', 'start', 'stop'].includes(action)) throw new Error('Expected setup, start or stop.');
function run(command, args, options = {}) {
  const result = spawnSync(command, args, { stdio: 'inherit', ...options });
  if (result.error?.code === 'ENOENT')
    throw new Error('Install PostgreSQL 16+ and put its command-line tools on PATH (see README).');
  if (result.error || result.status !== 0)
    throw new Error(command + ' failed. Inspect the preceding message.');
}
function running() {
  return spawnSync('pg_ctl', ['-D', cluster, 'status'], { stdio: 'ignore' }).status === 0;
}
if (action === 'stop') {
  if (running()) run('pg_ctl', ['-D', cluster, '-m', 'fast', '-w', 'stop']);
  process.exit(0);
}
fs.mkdirSync(dir, { recursive: true, mode: 0o700 });
let envText = fs.readFileSync(fs.existsSync('.env') ? '.env' : '.env.example', 'utf8');
const previous = parseEnv(envText);
const configured = process.env.DATABASE_URL || previous.DATABASE_URL;
const old = configured ? new URL(configured) : null;
const legacy =
  old?.hostname === '127.0.0.1' && old.port === '51214' && old.pathname === '/template1';
const local =
  !old ||
  legacy ||
  (old.hostname === '127.0.0.1' && old.port === port && old.pathname === '/postgres');
let url = configured;
if (local) {
  const passwordFile = path.join(dir, 'postgres.password');
  if (!fs.existsSync(passwordFile)) {
    if (fs.existsSync(path.join(cluster, 'PG_VERSION')))
      throw new Error(
        'Restore .data/postgres.password from your backup before starting this cluster.',
      );
    fs.writeFileSync(passwordFile, randomBytes(32).toString('hex') + '\n', {
      mode: 0o600,
      flag: 'wx',
    });
  }
  const password = fs.readFileSync(passwordFile, 'utf8').trim();
  if (!fs.existsSync(path.join(cluster, 'PG_VERSION')))
    run('initdb', [
      '-D',
      cluster,
      '-U',
      'algopath',
      '--auth=scram-sha-256',
      '--pwfile=' + passwordFile,
      '--encoding=UTF8',
      '--locale=C',
    ]);
  if (!running())
    run('pg_ctl', [
      '-D',
      cluster,
      '-l',
      path.join(dir, 'postgres.log'),
      '-o',
      '-h 127.0.0.1 -p ' +
        port +
        " -c unix_socket_directories='' -c shared_buffers=32MB -c max_connections=35",
      '-w',
      'start',
    ]);
  url = 'postgresql://algopath:' + password + '@127.0.0.1:' + port + '/postgres?connection_limit=5';
} else if (action === 'start') {
  console.log(
    'DATABASE_URL selects an external PostgreSQL service. Start it with its own service manager.',
  );
  process.exit(0);
}
if (action === 'start' && !legacy && configured) process.exit(0);
const env = { ...process.env, DATABASE_URL: url };
const prisma = (...args) =>
  run(process.execPath, ['node_modules/prisma/build/index.js', ...args], { env });
prisma('generate');
prisma('migrate', 'deploy');
if (legacy) {
  if (!fs.existsSync(path.join(dir, 'legacy.env.backup')))
    fs.copyFileSync('.env', path.join(dir, 'legacy.env.backup'), fs.constants.COPYFILE_EXCL);
  const { importLegacy } = await import('./import-legacy.mjs');
  await importLegacy(configured, url);
}
if (local) envText = envText.replace(/^DATABASE_URL=.*$/m, 'DATABASE_URL="' + url + '"');
if (!previous.AUTH_SECRET)
  envText = envText.replace(
    /^AUTH_SECRET=.*$/m,
    'AUTH_SECRET="' + randomBytes(32).toString('base64') + '"',
  );
const tmp = '.env.algopath-tmp';
fs.writeFileSync(tmp, envText, { mode: 0o600 });
fs.renameSync(tmp, '.env');
prisma('db', 'seed');
console.log('Database ready. Run npm run dev.');

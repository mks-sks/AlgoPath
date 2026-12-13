import { spawnSync } from 'node:child_process';
import { createRailwayContext, project } from 'railway/iac';
import { expect, it } from 'vitest';
import railway from '../.railway/railway';

it('keeps the judge private and connects the web service using a generated key', async () => {
  const config = await railway(createRailwayContext({ environment: 'staging' }), project);
  const resources = config.resources?.flat() ?? [];
  const judge = resources.find((item) => item.address === 'service.judge');
  const web = resources.find((item) => item.address === 'service.web');
  expect(judge).not.toHaveProperty('networking');
  expect(judge).toMatchObject({
    build: { dockerfilePath: 'Dockerfile.judge' },
    deploy: { numReplicas: 1, healthcheckPath: '/health' },
    variables: { JUDGE_API_KEY: { value: { generator: expect.any(String) } } },
  });
  expect(web).toMatchObject({
    variables: {
      JUDGE0_API_KEY: { type: 'reference', resource: 'service.judge', output: 'JUDGE_API_KEY' },
      JUDGE0_URL: { value: 'http://judge.railway.internal:55440' },
      AUTH_SECRET: { value: { generator: expect.any(String), isSealed: true } },
    },
  });
});

it.each([
  ['https://judge.example.org', '', true],
  ['http://judge.railway.internal:55440', 'staging', true],
  ['http://judge.railway.internal:55440', '', false],
  ['http://judge.railway.internal.example.org:55440', 'staging', false],
  ['http://judge.example.org', 'staging', false],
] as const)('checks judge URL %s with Railway environment "%s"', (url, environment, valid) => {
  const check = spawnSync(process.execPath, ['--import', 'tsx', 'scripts/check-deploy.ts'], {
    encoding: 'utf8',
    env: {
      NODE_ENV: 'test',
      DATABASE_URL: 'postgresql://db.example.org/algopath?sslmode=require',
      AUTH_SECRET: 'x'.repeat(64),
      APP_URL: 'https://app.example.org',
      AUTH_URL: 'https://app.example.org',
      JUDGE0_API_KEY: 'temporary-test-key',
      JUDGE0_URL: url,
      RAILWAY_ENVIRONMENT_ID: environment,
      AI_API_KEY: '',
      AI_MODEL: '',
      EMAIL_API_KEY: '',
    },
  });
  expect(check.status, check.stderr).toBe(valid ? 0 : 1);
  if (!valid) expect(check.stderr).toContain('JUDGE0_URL');
});

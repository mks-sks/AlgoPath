import { defineRailway, postgres, project, service } from 'railway/iac';

export default defineRailway((ctx) => {
  // Upload a verified Git archive with railway up. No repository permission is required.
  const db = postgres('postgres');
  const judge = service('judge', {
    build: {
      builder: 'DOCKERFILE',
      dockerfilePath: 'Dockerfile.judge',
    },
    // Pending submissions belong to this process.
    replicas: 1,
    healthcheck: '/health',
    env: {
      PORT: '55440',
      JUDGE_API_KEY: { generator: '${{secret(64)}}' },
    },
  });
  // Railway can return a previous generated hostname after a domain rename.
  const origin =
    ctx.projectId === '91a1f211-f4bd-4183-8a91-76b1361891f9' && ctx.isEnvironment('production')
      ? 'https://algopath.up.railway.app'
      : 'https://${{RAILWAY_PUBLIC_DOMAIN}}';
  const web = service('web', {
    build: 'npm run build',
    preDeploy: 'npm run deploy:prepare',
    start: 'npm run start:host',
    healthcheck: '/api/curriculum',
    env: {
      RAILPACK_NODE_VERSION: '24',
      RAILPACK_PRUNE_DEPS: 'false',
      NEXT_TELEMETRY_DISABLED: '1',
      DATABASE_URL: '${{postgres.DATABASE_URL}}?sslmode=require',
      AUTH_SECRET: { generator: '${{secret(64)}}', isSealed: true },
      AUTH_URL: origin,
      APP_URL: origin,
      AUTH_TRUST_HOST: 'true',
      JUDGE0_URL: 'http://judge.railway.internal:55440',
      JUDGE0_API_KEY: judge.env.JUDGE_API_KEY,
    },
  });
  return project('AlgoPath', {
    resources: [db, judge, web],
    variables: { ignore: ['web/AI_*', 'web/EMAIL_*'] },
  });
});

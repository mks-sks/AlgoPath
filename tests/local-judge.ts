// Never send integration programs to a remote service loaded from a developer's .env.
export function localJudgeEnabled() {
  const url = process.env.JUDGE0_URL || '';
  return (
    url === 'http://127.0.0.1:55440' ||
    (process.env.ALGOPATH_LOCAL_JUDGE_TESTS === '1' && /^http:\/\/127\.0\.0\.1:\d+$/.test(url))
  );
}

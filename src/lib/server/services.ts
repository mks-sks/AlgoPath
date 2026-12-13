type Settings = Record<string, string | undefined>;

export function emailConfigured(env: Settings = process.env) {
  const from = env.EMAIL_FROM?.trim() ?? '';
  const address = from.match(/<([^<>]+)>$/)?.[1] ?? from;
  return Boolean(
    env.EMAIL_API_KEY?.trim() &&
    env.APP_URL &&
    /^[^\s<>@]+@[^\s<>@]+\.[^\s<>@]+$/.test(address) &&
    !/\.example$/i.test(address),
  );
}

export function mentorConfigured(env: Settings = process.env) {
  return Boolean(env.AI_API_KEY?.trim() && env.AI_MODEL?.trim());
}

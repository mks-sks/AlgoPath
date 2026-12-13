import { expect, test } from '@playwright/test';
import { PrismaClient } from '@prisma/client';
import { problems } from '../../src/content/curriculum';
import type { ArenaRun } from '../../src/lib/arena';

try {
  process.loadEnvFile('.env');
} catch {
  /* CI provides its own database URL. */
}

test('a blind mock survives refresh, accepts a judged solution and closes at its deadline', async ({
  page,
  browser,
}) => {
  const db = new PrismaClient();
  let guestId: string | undefined;
  try {
    await page.goto('/arena');
    await page.getByLabel('Topic pool').selectOption('learned');
    await page.getByRole('button', { name: 'Start mock assessment' }).click();
    await expect(page.getByRole('main').getByRole('alert')).toContainText('0 eligible problems');
    await page.getByLabel('Topic pool').selectOption('all');
    await page.getByLabel('Difficulty').selectOption('Hard');
    await page.getByLabel('Questions').selectOption('2');
    await page.getByLabel('Duration').selectOption('30');
    await page.getByRole('button', { name: 'Start mock assessment' }).click();
    await expect(page.getByRole('button', { name: 'Q1 · Unanswered' })).toBeVisible();
    const run = (await (await page.request.get('/api/arena')).json()).run as ArenaRun;
    const owned = await db.assessment.findUniqueOrThrow({
      where: { id: run.id },
      select: { user: { select: { id: true, role: true } } },
    });
    expect(owned.user.role).toBe('ARENA_GUEST');
    guestId = owned.user.id;
    expect(new Set(run.questionIds).size).toBe(2);
    const stranger = await browser.newContext({ baseURL: test.info().project.use.baseURL });
    try {
      expect((await (await stranger.request.get('/api/arena?id=' + run.id)).json()).run).toBeNull();
    } finally {
      await stranger.close();
    }
    await expect(page.getByText('Solution explanation', { exact: true })).toHaveCount(0);
    await expect(page.getByRole('button', { name: /Reveal topic/ })).toHaveCount(0);
    const code = problems.find((u) => u.id === run.questionIds[0])?.solution?.python;
    expect(code).toBeDefined();
    const editor = page.getByRole('textbox', { name: 'python solution code' });
    await editor.click();
    await editor.press('ControlOrMeta+A');
    await page.keyboard.insertText(code!);
    await page.getByRole('button', { name: 'Submit solution' }).click();
    await expect(page.getByRole('button', { name: 'Q1 · Solved' })).toBeVisible({ timeout: 45000 });
    // Hold the server acknowledgement until the first editor has been locked.
    let release!: () => void;
    const pendingSwitch = new Promise<void>((resolve) => {
      release = resolve;
    });
    await page.route('**/api/arena', async (route) => {
      if (route.request().method() === 'PATCH' && route.request().postDataJSON().current === 1) {
        await pendingSwitch;
      }
      await route.continue();
    });
    await page.getByRole('button', { name: 'Q2 · Unanswered' }).click();
    try {
      await expect(page.getByText('Switching questions…')).toBeVisible();
      await expect(editor).toHaveCount(0);
    } finally {
      release();
    }
    await expect(page.getByRole('button', { name: 'Q2 · Unanswered' })).toHaveAttribute(
      'aria-pressed',
      'true',
    );
    await editor.click();
    await editor.press('ControlOrMeta+A');
    await page.keyboard.insertText('# assessment draft survives refresh');
    await page.reload();
    await expect(editor).toContainText('assessment draft survives refresh');
    await expect(page.getByRole('button', { name: 'Q2 · Attempted' })).toHaveAttribute(
      'aria-pressed',
      'true',
    );
    await expect
      .poll(async () => {
        const saved = await db.assessment.findUniqueOrThrow({ where: { id: run.id } });
        return saved.drafts;
      })
      .toMatchObject({
        [run.questionIds[0] + ':python']: code,
        [run.questionIds[1] + ':python']: '# assessment draft survives refresh',
      });
    await db.assessment.update({
      where: { id: run.id },
      data: { endsAt: new Date(Date.now() + 3500) },
    });
    await page.reload();
    await expect(page.getByRole('heading', { name: /50%.*1 of 2 solved/ })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Recommended revision' })).toBeVisible();
    await page.locator('details').first().locator('summary').click();
    await expect(page.getByRole('heading', { name: 'Solution explanation' })).toBeVisible();
    await expect(page.getByText(/Submission · Accepted/)).toBeVisible();
    const ended = (await (await page.request.get('/api/arena?id=' + run.id)).json())
      .run as ArenaRun;
    expect(ended.finishedAt).toBeTruthy();
    expect(ended.seconds[run.questionIds[1]]).toBeGreaterThan(0);
    const late = await page.request.post('/api/judge', {
      data: {
        assessmentId: run.id,
        problemId: run.questionIds[0],
        mode: 'submit',
        source: code,
        language: 'python',
      },
    });
    expect(late.ok()).toBe(false);
    await page.getByRole('button', { name: 'Back to arena' }).click();
    await expect(page.getByRole('heading', { name: 'Assessment history' })).toBeVisible();
    await page.locator('.history-link').click();
    await expect(page.getByText('Completed assessment', { exact: true })).toBeVisible();
  } finally {
    if (guestId) await db.user.deleteMany({ where: { id: guestId, role: 'ARENA_GUEST' } });
    await db.$disconnect();
  }
});

test('shuffle, bookmarks and simplified primary sections work in both themes', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Learning Path');
  await expect(
    page.getByRole('navigation', { name: 'Primary navigation' }).getByRole('link'),
  ).toHaveCount(4);
  await page.getByRole('link', { name: 'Shuffle', exact: true }).click();
  const title = page.locator('.brief h2');
  await expect(title).toBeVisible();
  const first = await title.innerText();
  await expect(page.getByText('Solution explanation', { exact: true })).toHaveCount(0);
  await page.getByRole('button', { name: 'Next Random Problem' }).click();
  await expect(title).not.toHaveText(first);
  await page.getByRole('button', { name: 'Reveal topic and learning aids' }).click();
  await page.getByText('Solution explanation', { exact: true }).click();
  await expect(page.locator('.editorial')).toBeVisible();
  await page.getByRole('button', { name: 'Shuffle settings' }).click();
  await page.getByLabel('Selection mode').selectOption('smart');
  await expect(page.getByRole('heading', { name: 'No eligible problems' })).toBeVisible();
  await page.getByRole('button', { name: 'Use entire library' }).click();
  await expect(title).toBeVisible();
  await page.getByRole('link', { name: 'Problems', exact: true }).click();
  await page.getByRole('button', { name: 'Bookmark A Personal Greeting', exact: true }).click();
  await page.getByLabel('Bookmarks', { exact: true }).check();
  await expect(page.locator('.problem-row')).toHaveCount(1);
  await page.goto('/profile');
  await page.getByRole('link', { name: 'Bookmarked problems' }).click();
  await expect(page.locator('.problem-row')).toHaveCount(1);
  await page.getByRole('button', { name: 'Switch to dark theme' }).click();
  for (const [route, heading] of [
    ['/learn', 'Learning Path'],
    ['/practice', 'Problem Library'],
    ['/visualizer', 'Visualizer'],
    ['/connect', 'Real-World Connect'],
    ['/shuffle', 'Shuffle'],
  ]) {
    await page.goto(route);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(heading);
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
    await expect(page.getByRole('link', { name: 'Shuffle', exact: true })).toBeVisible();
    await page.setViewportSize({ width: 390, height: 844 });
    await expect
      .poll(() => page.evaluate(() => document.documentElement.scrollWidth))
      .toBeLessThanOrEqual(390);
  }
  await page.goto('/arena/quick');
  await expect(title).toBeVisible();
  await page.getByLabel('Timer').selectOption('10');
  await expect(page.locator('.library-tools strong')).toHaveText(/^(10:00|09:\d\d)$/);
});

test('a guest can earn placement through the editor and keep the judged result on registration', async ({
  page,
}) => {
  const db = new PrismaClient();
  let ownerId: string | undefined;
  const email = 'placement-' + crypto.randomUUID() + '@example.invalid';
  try {
    await page.goto('/practice/reverse-links');
    const editor = page.getByRole('textbox', { name: 'python solution code' });
    await editor.click();
    await editor.press('ControlOrMeta+A');
    await page.keyboard.insertText('# guided workspace only');
    await page.goto('/learn/linked-lists');
    await page.getByRole('link', { name: 'Take Challenge' }).click();
    const bossProblem = problems.find((p) => p.topicId === 'linked-lists' && p.isBoss);
    expect(bossProblem?.solution?.python).toBeDefined();
    await expect(editor).not.toContainText('guided workspace only');
    const source = bossProblem!.solution!.python;
    await editor.click();
    await editor.press('ControlOrMeta+A');
    await page.keyboard.insertText(source);
    const posted = page.waitForResponse(
      (r) => r.url().endsWith('/api/judge') && r.request().method() === 'POST',
    );
    await page.getByRole('button', { name: 'Submit solution' }).click();
    const { submissionId } = await (await posted).json();
    const sub = await db.submission.findUniqueOrThrow({
      where: { id: submissionId },
      select: { userId: true, independent: true },
    });
    ownerId = sub.userId;
    expect(sub.independent).toBe(true);
    await expect(page.getByText(/of \d+ tests passed · Submission/)).toBeVisible();
    await page.goto('/progress');
    const badge = page.locator('.achievements li').filter({ hasText: 'Independent solver' });
    await expect(badge).toContainText('Earned');
    await page.goto('/auth/signup');
    await page.getByLabel('Your name', { exact: true }).fill('Placement Tester');
    await page.getByLabel('Email address', { exact: true }).fill(email);
    await page.getByLabel('Password', { exact: false }).fill('secure-' + crypto.randomUUID());
    await page.getByRole('button', { name: 'Create my account' }).click();
    await expect(page).toHaveURL(/\/onboarding$/);
    await expect
      .poll(async () => {
        const response = await page.request.get('/api/learner');
        return (
          response.ok() &&
          (await response.json()).state.submissions.some(
            (s: { id: string; verdict: string; independent: boolean }) =>
              s.id === submissionId && s.independent && s.verdict === 'Accepted',
          )
        );
      })
      .toBe(true);
    expect(await db.user.findUnique({ where: { email }, select: { id: true } })).toEqual({
      id: ownerId,
    });
  } finally {
    if (ownerId)
      await db.user.deleteMany({
        where: { id: ownerId, OR: [{ role: 'ARENA_GUEST' }, { email }] },
      });
    await db.$disconnect();
  }
});

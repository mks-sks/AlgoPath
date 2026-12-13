import { test, expect, type Page } from '@playwright/test';
import type { LearnerState } from '../../src/lib/types';
import { problems } from '../../src/content/problems';
import { learnerStorageKey } from '../../src/lib/learner-state';

const firstLesson = '/learn/programming-basics/hello-programming';
const pythonDraft =
  'import json\nimport sys\n\ndef solve(data):\n    # My Python greeting draft\n    return "Hello, " + data["name"] + "!"\n\nprint(json.dumps(solve(json.loads(sys.stdin.read()))))\n';
const javascriptDraft =
  'function solve(data) {\n  // My JavaScript greeting draft\n  return "Hello, " + data.name + "!";\n}\nconst fs = require("fs");\nconsole.log(JSON.stringify(solve(JSON.parse(fs.readFileSync(0, "utf8")))));\n';

async function guestState(page: Page): Promise<LearnerState | null> {
  return page.evaluate(
    (key) => JSON.parse(localStorage.getItem(key) || 'null')?.state ?? null,
    learnerStorageKey('guest'),
  );
}

async function openGuest(page: Page, path: string) {
  await page.goto(path);
  await expect.poll(async () => !!(await guestState(page))).toBe(true);
}

async function editCode(page: Page, language: 'python' | 'javascript', code: string) {
  await page.getByLabel('Programming language', { exact: true }).selectOption(language);
  const editor = page.getByRole('textbox', { name: `${language} solution code`, exact: true });
  await expect(editor).toBeVisible();
  await editor.click();
  await editor.press('ControlOrMeta+A');
  await page.keyboard.insertText(code);
  await expect(editor).toContainText(
    language === 'python' ? 'My Python greeting draft' : 'My JavaScript greeting draft',
  );
  await expect
    .poll(async () => (await guestState(page))?.drafts[`greeting:${language}`])
    .toBe(code);
}

async function completeFirstLesson(page: Page) {
  await openGuest(page, firstLesson);
  await page.getByRole('button', { name: /The messages appear in the opposite order/ }).click();
  await page.getByRole('button', { name: 'Check my understanding', exact: true }).click();
  await expect(page.getByText('You’ve got it.', { exact: true })).toBeVisible();
  await page.getByRole('button', { name: 'Complete lesson', exact: true }).click();
  await expect(
    page.getByText('Your lesson is complete. A review is scheduled to help it stick.', {
      exact: true,
    }),
  ).toBeVisible();
  await expect
    .poll(async () => (await guestState(page))?.lessons['hello-programming']?.completed)
    .toBe(true);
}

test('beginner journey saves real lesson progress, separate drafts, and notes across reopening', async ({
  page,
  context,
}) => {
  const browserErrors: string[] = [];
  page.on('pageerror', (error) => browserErrors.push(error.message));
  await openGuest(page, '/welcome');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Learn DSA from');
  await page.getByRole('button', { name: 'Next step', exact: true }).click();
  await expect(page.getByText('Step 2 of 4 · Linear search', { exact: true })).toBeVisible();
  await page.getByRole('link', { name: 'Start learning', exact: true }).first().click();
  await expect(page).toHaveURL(/\/onboarding$/);
  await page.getByRole('button', { name: /I’m starting from zero/ }).click();
  await page.getByRole('button', { name: 'Continue', exact: true }).click();
  await page.getByRole('button', { name: /Python Recommended/ }).click();
  await page.getByRole('button', { name: 'Continue', exact: true }).click();
  await page.getByRole('button', { name: /Build websites and apps/ }).click();
  await page.getByRole('button', { name: 'Continue', exact: true }).click();
  await page.getByRole('button', { name: /20 minutes/ }).click();
  await page.getByRole('button', { name: 'Start my first lesson', exact: true }).click();
  await expect(page).toHaveURL(new RegExp(`${firstLesson}$`));
  await expect(
    page.getByRole('heading', { level: 1, name: 'Your first line of code' }),
  ).toBeVisible();
  await expect
    .poll(async () => (await guestState(page))?.preferences.onboardingComplete)
    .toBe(true);
  expect((await guestState(page))?.preferences).toMatchObject({
    experience: 'new',
    language: 'python',
    goal: 'Build websites and apps',
    dailyMinutes: 20,
  });

  await page.getByText('Step-by-step walkthrough').click();
  await expect(page.locator('.topic-section ol li').first()).toBeVisible();
  await page.getByRole('button', { name: /The messages appear in the opposite order/ }).click();
  await page.getByRole('button', { name: 'Check my understanding', exact: true }).click();
  await expect(page.getByText('You’ve got it.', { exact: true })).toBeVisible();

  const note = 'Instructions run in order. Swapping lines changes which message appears first.';
  await page.getByRole('button', { name: /^Notes/ }).click();
  await page.getByLabel('Your learning note', { exact: true }).fill(note);
  await page.getByRole('button', { name: 'Save note', exact: true }).click();
  await expect(page.getByText('Note saved.', { exact: true })).toBeVisible();
  await editCode(page, 'python', pythonDraft);
  await editCode(page, 'javascript', javascriptDraft);
  await page.getByLabel('Programming language', { exact: true }).selectOption('python');
  await expect(page.getByRole('textbox', { name: 'python solution code' })).toContainText(
    'My Python greeting draft',
  );
  await page.getByRole('button', { name: 'Run code', exact: true }).click();
  await expect(
    page.getByRole('region', { name: 'Coding workspace' }).getByRole('alert'),
  ).toContainText('Sign in to run code');
  await expect(
    page.getByRole('region', { name: 'Coding workspace' }).getByRole('alert'),
  ).toContainText('No test verdict has been awarded.');
  expect((await guestState(page))?.submissions).toHaveLength(0);

  await page.getByRole('button', { name: 'Complete lesson', exact: true }).click();
  await expect(
    page.getByText('Your lesson is complete. A review is scheduled to help it stick.', {
      exact: true,
    }),
  ).toBeVisible();
  await expect.poll(async () => (await guestState(page))?.reviews.length).toBe(1);
  const saved = await guestState(page);
  expect(saved?.lessons['hello-programming']).toMatchObject({
    correct: true,
    completed: true,
  });
  expect(saved?.reviews[0].attempts).toBe(0);
  expect(saved?.notes.some((item) => item.text === note)).toBe(true);

  const reopened = await context.newPage();
  await page.close();
  await openGuest(reopened, firstLesson);
  await expect(
    reopened.getByText('Your lesson is complete. A review is scheduled to help it stick.', {
      exact: true,
    }),
  ).toBeVisible();
  await reopened.getByRole('button', { name: /^Notes/ }).click();
  await expect(reopened.getByText(note, { exact: true })).toBeVisible();
  await expect(reopened.getByRole('textbox', { name: 'python solution code' })).toContainText(
    'My Python greeting draft',
  );
  await reopened.getByLabel('Programming language', { exact: true }).selectOption('javascript');
  await expect(reopened.getByRole('textbox', { name: 'javascript solution code' })).toContainText(
    'My JavaScript greeting draft',
  );
  await reopened.goto('/progress');
  await expect(reopened.getByRole('heading', { name: 'See how far you’ve come.' })).toBeVisible();
  const basics = reopened
    .locator('.mastery-row')
    .filter({ has: reopened.getByRole('heading', { name: 'Programming Basics', exact: true }) });
  await expect(basics).toContainText('1 of 14 lessons completed');
  await expect(basics).toContainText('Practicing');
  expect(browserErrors).toEqual([]);
});

test('practice search, topic, difficulty, solved status, and prerequisite filters are usable', async ({
  page,
}) => {
  await openGuest(page, '/practice');
  await expect(page.getByText(`${problems.length} problems`, { exact: true })).toBeVisible();
  await expect(page.locator('.problem-row')).toHaveCount(50);
  await page.getByLabel('Search problems').fill('A Pair Within the Budget');
  await expect(page.locator('.problem-row')).toHaveCount(1);
  await expect(page.locator('.problem-row')).toContainText('A Pair Within the Budget');
  await page.getByLabel('Filter by difficulty').selectOption('Hard');
  await expect(page.getByRole('heading', { name: 'No problems match just yet.' })).toBeVisible();
  await page.getByRole('button', { name: 'Clear filters' }).click();
  await page.getByLabel('Filter by topic').selectOption('binary-search');
  await expect(page.locator('.problem-row')).toHaveCount(
    problems.filter((p) => p.topicId === 'binary-search').length,
  );
  await expect(page.getByRole('link', { name: 'Find a Catalog Record' })).toBeVisible();
  await page.getByLabel('Filter by solved status').selectOption('solved');
  await expect(page.getByRole('heading', { name: 'No problems match just yet.' })).toBeVisible();
  await page.getByRole('button', { name: 'Clear filters' }).click();
  await page.getByLabel('Prerequisites completed', { exact: true }).check();
  const rows = page.locator('.problem-row');
  await expect(rows).toHaveCount(problems.filter((item) => !item.prerequisites.length).length);
  for (const row of await rows.all()) await expect(row).toContainText('Starter');
});

test('upcoming reviews are practice-only and due reviews record only the first response', async ({
  page,
}) => {
  await completeFirstLesson(page);
  await page.goto('/review');
  await page.getByRole('button', { name: 'Coming up (1)', exact: true }).click();
  await page.getByRole('button', { name: 'Preview Your first line of code', exact: true }).click();
  const before = (await guestState(page))!.reviews[0];
  const activity = page.getByRole('region', { name: 'Review Your first line of code' });
  await expect(activity).toContainText('This preview does not move your review date');
  await activity.getByRole('button', { name: /The messages appear in the opposite order/ }).click();
  await activity.getByRole('button', { name: 'Check my understanding' }).click();
  await expect(activity.getByText('A little extra practice, done.', { exact: true })).toBeVisible();
  expect((await guestState(page))!.reviews[0]).toEqual(before);

  // Simulate the passage of time; progress itself was earned through the actual UI.
  await page.clock.setFixedTime(new Date(new Date(before.dueAt).getTime() + 60_000));
  await page.goto('/review');
  await page.getByRole('button', { name: 'Review Your first line of code', exact: true }).click();
  const dueActivity = page.getByRole('region', { name: 'Review Your first line of code' });
  await dueActivity.getByRole('button', { name: /The program stops working/ }).click();
  await dueActivity.getByRole('button', { name: 'Check my understanding' }).click();
  await expect(dueActivity).toContainText('We’ll bring this idea back tomorrow.');
  await expect.poll(async () => (await guestState(page))!.reviews[0].attempts).toBe(1);
  expect((await guestState(page))!.reviews[0].lastCorrect).toBe(false);
  await dueActivity
    .getByRole('button', { name: /The messages appear in the opposite order/ })
    .click();
  await dueActivity.getByRole('button', { name: 'Check my understanding' }).click();
  await expect(dueActivity.getByText('You’ve got it.', { exact: true })).toBeVisible();
  expect((await guestState(page))!.reviews[0].attempts).toBe(1);
  expect((await guestState(page))!.reviews[0].lastCorrect).toBe(false);

  await page.getByLabel('Related lesson or problem').selectOption('hello-programming');
  await page
    .getByLabel('What did you first assume?')
    .fill('I assumed swapping two lines would be invalid.');
  await page
    .getByLabel('What would you explain or try now?')
    .fill('Both statements remain valid; their order changes the output order.');
  await page.getByRole('button', { name: 'Save reflection', exact: true }).click();
  await expect(page.getByText('Reflection saved in your notebook.', { exact: true })).toBeVisible();
  await page.reload();
  await expect(
    page.getByText('I assumed swapping two lines would be invalid.', { exact: false }),
  ).toBeVisible();
});

test('keyboard focus, focus mode, and dark theme remain accessible and persistent', async ({
  page,
}) => {
  await openGuest(page, firstLesson);
  await page.keyboard.press('Tab');
  const skip = page.getByRole('link', { name: 'Skip to content', exact: true });
  await expect(skip).toBeFocused();
  await expect(skip).toBeVisible();
  await page.keyboard.press('Enter');
  await expect
    .poll(() => page.evaluate(() => document.querySelector('main:focus')?.id))
    .toBe((await skip.getAttribute('href'))?.slice(1));
  const focus = page.getByRole('button', { name: 'Focus mode', exact: true });
  await focus.focus();
  await page.keyboard.press('Enter');
  await expect(
    page.getByRole('button', { name: 'Exit focus mode', exact: true }).first(),
  ).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(focus).toBeVisible();
  const theme = page.getByRole('button', { name: 'Switch to dark theme', exact: true });
  await theme.focus();
  const focusStyle = await theme.evaluate((element) => ({
    style: getComputedStyle(element).outlineStyle,
    width: getComputedStyle(element).outlineWidth,
  }));
  expect(focusStyle.style).not.toBe('none');
  expect(focusStyle.width).not.toBe('0px');
  await page.keyboard.press('Enter');
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await expect(page.getByRole('button', { name: 'Switch to light theme' })).toBeVisible();
});

test('mobile navigation works at 390px without horizontal page overflow', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await openGuest(page, '/learn');
  await page.getByRole('button', { name: 'Open navigation', exact: true }).click();
  await expect(page.getByRole('navigation', { name: 'Primary navigation' })).toBeVisible();
  await page
    .getByRole('navigation', { name: 'Primary navigation' })
    .getByRole('link', { name: 'Learn', exact: true })
    .click();
  await expect(page).toHaveURL(/\/learn$/);
  await expect(page.getByRole('navigation', { name: 'Primary navigation' })).not.toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
  await page.getByRole('link', { name: 'Profile', exact: true }).first().click();
  await page.getByRole('button', { name: 'Revision & notes' }).click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(
    'A little recall goes a long way.',
  );
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
  await page.goto('/practice/greeting');
  await expect(page.getByRole('textbox', { name: 'python solution code' })).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
  await page.getByRole('button', { name: 'Run code', exact: true }).click();
  await expect(
    page.getByRole('region', { name: 'Coding workspace' }).getByRole('alert'),
  ).toContainText('No test verdict has been awarded.');
});

test('authored mentor fallback and an explicitly simulated judge outage never fabricate a verdict', async ({
  page,
}) => {
  await openGuest(page, '/practice/greeting');
  await page
    .locator('.problem-left-extras button, .problem-left-extras summary')
    .filter({ hasText: 'Your learning companion' })
    .first()
    .click();
  await page
    .locator('.problem-left-extras')
    .getByRole('button', { name: 'Get a small hint', exact: true })
    .click();
  await expect(page.getByText('Authored learning guidance', { exact: true })).toBeVisible();
  await expect(
    page.getByText('The answer combines fixed text with one input value.', { exact: true }),
  ).toBeVisible();
  // This interception tests only the outage UI, not the real isolated execution infrastructure.
  await page.route('**/api/judge', (route) =>
    route.fulfill({
      status: 503,
      contentType: 'application/json',
      body: JSON.stringify({
        error: {
          code: 'JUDGE_UNAVAILABLE',
          message: 'Code execution is unavailable. Configure an isolated Judge0 service.',
        },
      }),
    }),
  );
  await page.getByRole('button', { name: 'Submit solution', exact: true }).click();
  await expect(
    page.getByRole('region', { name: 'Coding workspace' }).getByRole('alert'),
  ).toContainText('Code execution is unavailable.');
  await expect(
    page.getByRole('region', { name: 'Coding workspace' }).getByRole('alert'),
  ).toContainText('No test verdict has been awarded.');
  expect((await guestState(page))?.submissions).toHaveLength(0);
  await page.getByRole('tab', { name: /Submissions/ }).click();
  await expect(page.getByText(/No submitted solutions yet/)).toBeVisible();
});

test('a real-world connection can be explored directly from a problem and computes changed budgets', async ({
  page,
}) => {
  await openGuest(page, '/practice/budget-pair');
  const editor = page.getByRole('textbox', { name: 'python solution code', exact: true });
  await editor.click();
  await editor.press('ControlOrMeta+End');
  await page.keyboard.insertText('\n# I will compare each price with its missing complement.\n');
  await expect
    .poll(async () =>
      (await guestState(page))?.drafts['budget-pair:python']?.includes('missing complement'),
    )
    .toBe(true);
  await page.getByRole('link', { name: 'Real-world demo' }).click();
  const budget = page.getByRole('spinbutton', { name: /Your budget/ });
  await expect(budget).toHaveValue('20');
  await budget.fill('14');
  await expect(page.getByText('Notebook + Pencil set = $14', { exact: true })).toBeVisible();
  await budget.fill('1');
  await expect(page.getByText('No pair fits this budget', { exact: true })).toBeVisible();
  expect((await guestState(page))?.submissions).toHaveLength(0);
});

test('learners can trace a prediction, repair a draft and find advanced lessons', async ({
  page,
}) => {
  await openGuest(page, '/practice');
  await page.getByRole('link', { name: 'Open guided coding lab' }).click();
  await page.getByLabel('Your predicted output').fill('3');
  await page.getByRole('button', { name: 'Check prediction' }).click();
  await expect(page.getByText(/Trace the first addition/)).toBeVisible();
  await page.getByLabel('Your predicted output').fill('6');
  await page.getByRole('button', { name: 'Check prediction' }).click();
  await expect(page.getByText(/Correct. Adding 1/)).toBeVisible();
  await page
    .getByRole('navigation', { name: 'Lab activities' })
    .getByRole('link', { name: /Fix an index/ })
    .click();
  await expect(page.getByRole('textbox', { name: 'python solution code' })).toContainText(
    'values[len(values)]',
  );
  await page.goto('/learn');
  await page.getByRole('button', { name: 'Graph Traversal subtopics', exact: true }).click();
  await page.getByRole('link', { name: /Find the separate groups/ }).click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Find the separate groups');
  await expect(page.getByRole('img', { name: /Tree nodes/ })).toBeVisible();
});

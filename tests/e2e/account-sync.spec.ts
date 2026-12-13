import { localJudgeEnabled } from '../local-judge';
import { randomBytes, randomUUID } from 'node:crypto';
import { PrismaClient } from '@prisma/client';
import { test, expect, type Page, type Route } from '@playwright/test';
import { problems } from '../../src/content/curriculum';
import { learnerStorageKey, type PersistedLearner } from '../../src/lib/learner-state';

try {
  process.loadEnvFile('.env');
} catch {
  /* CI supplies its own configuration. */
}

const lessonPath = '/learn/programming-basics/hello-programming';
const createdAccounts: { id?: string; email: string }[] = [];
const originalDraft =
  'def solve(data):\n    # A draft carried from guest to account\n    return "Hello, " + data["name"] + "!"\n';
const offlineDraft =
  'def solve(data):\n    # A newer draft written while account sync was unavailable\n    greeting = "Hello, " + data["name"] + "!"\n    return greeting\n';

async function envelope(page: Page, owner: string): Promise<PersistedLearner | null> {
  return page.evaluate(
    (key) => JSON.parse(localStorage.getItem(key) || 'null'),
    learnerStorageKey(owner),
  );
}

async function expectSaved(page: Page, accountId: string) {
  await expect
    .poll(async () => {
      const value = await envelope(page, accountId);
      return Boolean(value && !value.dirty && typeof value.revision === 'number');
    })
    .toBe(true);
  await expect(page.getByText('All changes saved', { exact: true })).toBeVisible();
}

async function enterDraft(page: Page, code: string) {
  const editor = page.getByRole('textbox', { name: 'python solution code', exact: true });
  await expect(editor).toBeVisible();
  await expect(editor).toHaveAttribute('contenteditable', 'true');
  await editor.click();
  await editor.press('ControlOrMeta+A');
  await page.keyboard.insertText(code);
  await expect(editor).toContainText(code.includes('newer') ? 'A newer draft' : 'A draft carried');
}

async function signOutThroughUi(page: Page) {
  await page.goto('/profile');
  await page.getByRole('button', { name: 'Sign out', exact: true }).click();
  await expect(page).toHaveURL(/\/learn$/);
  await page.goto('/learn');
  await expect(page.getByText('Saved on this device', { exact: true })).toBeVisible();
}

// Account deletion is intentionally restricted to the exact randomly generated
// test accounts from this worker. Browser contexts are torn down before afterAll,
// so their progress requests cannot race this separate database connection.
test.afterAll(async () => {
  test.setTimeout(60_000);
  if (!createdAccounts.length) return;
  try {
    process.loadEnvFile('.env');
  } catch {
    /* CI may supply DATABASE_URL directly. */
  }
  const prisma = new PrismaClient();
  try {
    for (const account of createdAccounts) {
      const user = account.id
        ? await prisma.user.findUnique({
            where: { id: account.id },
            select: { id: true, email: true },
          })
        : await prisma.user.findUnique({
            where: { email: account.email },
            select: { id: true, email: true },
          });
      if (!user) continue;
      if (
        user.email !== account.email ||
        !/^algopath-e2e-[a-f0-9-]+@example\.invalid$/.test(user.email)
      ) {
        throw new Error('Refusing to clean up an account not created by this test.');
      }
      await prisma.user.delete({ where: { id: user.id } });
    }
  } finally {
    await prisma.$disconnect();
  }
});

test('real authentication imports guest work, isolates sign-out, and recovers unsynced edits after reload', async ({
  page,
}) => {
  test.setTimeout(150_000);
  const account = {
    id: undefined as string | undefined,
    email: `algopath-e2e-${randomUUID()}@example.invalid`,
  };
  const password = randomBytes(24).toString('base64url');
  const note = `A saved guest note about execution order ${randomUUID()}`;
  const visitorNote = `A different guest’s private note ${randomUUID()}`;
  const browserErrors: string[] = [];
  page.on('pageerror', (error) => browserErrors.push(error.message));

  await test.step('earn lesson progress and save a guest note and code draft through the UI', async () => {
    await page.goto(lessonPath);
    await expect.poll(async () => !!(await envelope(page, 'guest'))).toBe(true);
    await page.getByRole('button', { name: /The messages appear in the opposite order/ }).click();
    await page.getByRole('button', { name: 'Check my understanding', exact: true }).click();
    await expect(page.getByText('You’ve got it.', { exact: true })).toBeVisible();
    await page.getByRole('button', { name: 'Complete lesson', exact: true }).click();
    await page.getByRole('button', { name: /^Notes/ }).click();
    await page.getByLabel('Your learning note', { exact: true }).fill(note);
    await page.getByRole('button', { name: 'Save note', exact: true }).click();
    await expect
      .poll(
        async () => (await envelope(page, 'guest'))?.state.lessons['hello-programming']?.completed,
      )
      .toBe(true);
    await page.goto('/practice/greeting');
    await enterDraft(page, originalDraft);
    await expect
      .poll(async () => (await envelope(page, 'guest'))?.state.drafts['greeting:python'])
      .toBe(originalDraft);
  });

  await test.step('create an actual account and acknowledge the imported guest snapshot', async () => {
    createdAccounts.push(account);
    await page.goto('/auth/signup');
    await page.getByLabel('Your name', { exact: true }).fill('Account sync learner');
    await page.getByLabel('Email address', { exact: true }).fill(account.email);
    await page.getByLabel('Password', { exact: false }).fill(password);
    const registration = page.waitForResponse(
      (response) =>
        response.url().endsWith('/api/auth/register') && response.request().method() === 'POST',
    );
    await page.getByRole('button', { name: 'Create my account', exact: true }).click();
    const response = await registration;
    expect(response.status()).toBe(201);
    account.id = (await response.json()).user.id;
    expect(account.id).toBeTruthy();
    await expect(page).toHaveURL(/\/onboarding$/);
    await page.goto('/learn');
    await expectSaved(page, account.id!);
    const synced = await envelope(page, account.id!);
    expect(synced?.state.lessons['hello-programming'].completed).toBe(true);
    expect(synced?.state.notes.some((item) => item.text === note)).toBe(true);
    expect(synced?.state.drafts['greeting:python']).toBe(originalDraft);
    expect(await envelope(page, 'guest')).toBeNull();
    const persisted = await page.request.get('/api/learner');
    expect(persisted.ok()).toBe(true);
    const data = await persisted.json();
    expect(data.state.lessons['hello-programming'].completed).toBe(true);
    expect(data.state.notes.some((item: { text: string }) => item.text === note)).toBe(true);
    expect(data.state.drafts['greeting:python']).toBe(originalDraft);
  });

  await test.step('reload and retain authenticated progress, note, and draft', async () => {
    await page.reload();
    await expectSaved(page, account.id!);
    await page.goto(lessonPath);
    await expect(
      page.getByText('Your lesson is complete. A review is scheduled to help it stick.', {
        exact: true,
      }),
    ).toBeVisible();
    await page.getByRole('button', { name: /^Notes/ }).click();
    await expect(page.getByText(note, { exact: true })).toBeVisible();
    await page.goto('/practice/greeting');
    await expect(page.getByRole('textbox', { name: 'python solution code' })).toContainText(
      'A draft carried from guest to account',
    );
    await expectSaved(page, account.id!);
  });

  await test.step('sign-out starts a separate guest and signing back in does not import that guest into an existing account', async () => {
    await signOutThroughUi(page);
    await expect.poll(async () => !!(await envelope(page, 'guest'))).toBe(true);
    const guest = (await envelope(page, 'guest'))!.state;
    expect(guest.lessons).toEqual({});
    expect(guest.drafts).toEqual({});
    expect(guest.notes).toEqual([]);
    await page.goto(lessonPath);
    await page.getByRole('button', { name: /^Notes/ }).click();
    await page.getByLabel('Your learning note', { exact: true }).fill(visitorNote);
    await page.getByRole('button', { name: 'Save note', exact: true }).click();
    await expect
      .poll(async () =>
        (await envelope(page, 'guest'))?.state.notes.some((item) => item.text === visitorNote),
      )
      .toBe(true);
    await page.goto('/auth/signin');
    await page.getByLabel('Email address', { exact: true }).fill(account.email);
    await page.getByLabel('Password', { exact: true }).fill(password);
    await page.getByRole('button', { name: 'Sign in', exact: true }).click();
    await expect(page).toHaveURL(/\/learn$/);
    await expectSaved(page, account.id!);
    const signedIn = (await envelope(page, account.id!))!.state;
    expect(signedIn.notes.some((item) => item.text === note)).toBe(true);
    expect(signedIn.notes.some((item) => item.text === visitorNote)).toBe(false);
    expect(
      (await envelope(page, 'guest'))?.state.notes.some((item) => item.text === visitorNote),
    ).toBe(true);
  });

  await test.step('a failed sync and subsequent reload retain the newer local draft until recovery', async () => {
    await page.goto('/practice/greeting');
    await expect(page.getByRole('textbox', { name: 'python solution code' })).toContainText(
      'A draft carried from guest to account',
    );
    await expectSaved(page, account.id!);
    const failWrites = async (route: Route) => {
      if (route.request().method() !== 'PUT') return route.continue();
      return route.fulfill({
        status: 503,
        contentType: 'application/json',
        body: JSON.stringify({
          error: {
            code: 'TEST_SYNC_OUTAGE',
            message:
              'Account sync is unavailable in this simulated outage. Your pending work is saved on this device.',
          },
        }),
      });
    };
    // Only the transport failure is simulated; registration, authentication,
    // guest import, persistence, reload, and recovery use the real local backend.
    await page.route('**/api/learner', failWrites);
    await enterDraft(page, offlineDraft);
    await expect(page.getByText('Sync paused', { exact: true })).toBeVisible();
    await expect.poll(async () => (await envelope(page, account.id!))?.dirty).toBe(true);
    await page.reload();
    await expect(page.getByRole('textbox', { name: 'python solution code' })).toContainText(
      'A newer draft written while account sync was unavailable',
    );
    await expect(page.getByText('Sync paused', { exact: true })).toBeVisible();
    const pending = await envelope(page, account.id!);
    expect(pending?.state.drafts['greeting:python']).toBe(offlineDraft);
    expect(pending?.base.drafts['greeting:python']).toBe(originalDraft);
    expect(pending?.dirty).toBe(true);
    const beforeRecovery = await page.request.get('/api/learner');
    expect((await beforeRecovery.json()).state.drafts['greeting:python']).toBe(originalDraft);
    await page.unroute('**/api/learner', failWrites);
    await page.getByRole('button', { name: 'Retry sync', exact: true }).click();
    await expectSaved(page, account.id!);
    const recovered = await page.request.get('/api/learner');
    expect((await recovered.json()).state.drafts['greeting:python']).toBe(offlineDraft);
    await page.reload();
    await expectSaved(page, account.id!);
    await expect(page.getByRole('textbox', { name: 'python solution code' })).toContainText(
      'A newer draft written while account sync was unavailable',
    );
  });

  if (localJudgeEnabled()) {
    await test.step('complete a guided exercise using real code execution', async () => {
      await page.goto('/lab/fill');
      const editor = page.getByRole('textbox', { name: 'python solution code' });
      const source = problems.find((p) => p.id === 'round-bonus')?.solution?.python;
      expect(source).toBeTruthy();
      await editor.click();
      await editor.press('ControlOrMeta+A');
      await page.keyboard.insertText(source!);
      await page.getByRole('button', { name: 'Run code', exact: true }).click();
      await expect(page.getByText('2 of 2 tests passed · Sample run')).toBeVisible();
      await page.getByRole('button', { name: 'Submit solution', exact: true }).click();
      await expect(page.getByText('5 of 5 tests passed · Submission')).toBeVisible();
      await page.goto('/practice/round-bonus');
      await page.getByRole('tab', { name: /Submissions/ }).click();
      await expect(page.getByRole('tabpanel').getByText('Accepted', { exact: true })).toBeVisible();
      const original = await editor.innerText();
      await editor.click();
      await editor.press('ControlOrMeta+a');
      await page.keyboard.insertText('# New draft after submission');
      await page.getByRole('button', { name: 'View code', exact: true }).first().click();
      const submitted = page.getByRole('region', { name: 'Submitted code' });
      await expect(submitted.locator('code')).toHaveText(original.trim());
      await expect(editor).toContainText('# New draft after submission');
      page.once('dialog', (dialog) => dialog.dismiss());
      await submitted.getByRole('button', { name: 'Load into editor' }).click();
      await expect(editor).toContainText('# New draft after submission');
    });
  }

  expect(browserErrors).toEqual([]);
  await signOutThroughUi(page);
});

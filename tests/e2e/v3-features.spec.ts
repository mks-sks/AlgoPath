import { localJudgeEnabled } from '../local-judge';
import { expect, test } from '@playwright/test';
import { PrismaClient } from '@prisma/client';
import { problems } from '../../src/content/curriculum';

test.describe('AlgoPath simplified experience & C++17 support', () => {
  test('delivers streamlined Learning Path, right-side practice panel, and single-page topic flow', async ({
    page,
  }) => {
    await page.goto('/learn');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Learning Path');

    // Compact header links matching navigation spec
    const navLinks = page.getByRole('navigation', { name: 'Primary navigation' }).getByRole('link');
    await expect(navLinks).toHaveCount(4);
    await expect(page.getByRole('link', { name: 'Shuffle', exact: true })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Profile', exact: true }).first()).toBeVisible();

    // All 7 stages appear as clean section headings
    for (const stageTitle of [
      'Stage 1: Programming foundations',
      'Stage 2: Essential data structures',
      'Stage 3: Fundamental algorithms',
      'Stage 4: Problem-solving patterns',
      'Stage 5: Trees and graphs',
      'Stage 6: Advanced algorithms',
      'Stage 7: Interview and OA mastery',
    ]) {
      await expect(page.getByRole('heading', { name: stageTitle })).toBeVisible();
    }

    // Subtopics collapsed by default until expanded
    const expandBtn = page.getByRole('button', {
      name: 'Programming Basics subtopics',
      exact: true,
    });
    await expect(expandBtn).toHaveAttribute('aria-expanded', 'false');
    await expandBtn.click();
    await expect(expandBtn).toHaveAttribute('aria-expanded', 'true');

    // Beginner skip toggle works cleanly
    await page.getByRole('button', { name: /Skip beginner basics/ }).click();
    await expect(page.getByRole('button', { name: /Restore beginner basics/ })).toBeVisible();
    await page.getByRole('button', { name: /Restore beginner basics/ }).click();

    // Simple right-side panel has Shuffle Question and Start Mock OA
    const panel = page.getByRole('complementary', { name: 'Quick practice' });
    await expect(panel.getByRole('link', { name: 'Shuffle Question' })).toBeVisible();
    await expect(panel.getByRole('link', { name: 'Start Mock OA' })).toBeVisible();

    // Topic opens as one cohesive single flowing page without mission tabs
    await page.goto('/learn/cpp-fundamentals');
    await expect(page.getByRole('tablist', { name: 'Learning missions' })).toHaveCount(0);
    await expect(page.getByRole('heading', { name: 'Concept' })).toBeVisible();
    await expect(page.getByRole('heading', { name: /Implementation/ })).toBeVisible();
    await expect(page.getByRole('heading', { name: /Quick Check & Exercise/ })).toBeVisible();
    await expect(page.getByRole('textbox', { name: /solution code/ })).toBeVisible();

    // Continuous Next / Previous progression without returning to roadmap
    await page.getByRole('link', { name: /^Next:/ }).click();
    await expect(page).toHaveURL(/\/learn\/cpp-fundamentals\//);
  });

  test('combines Shuffle and Mock OA and consolidates Profile tabs', async ({ page }) => {
    await page.goto('/shuffle');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Shuffle');
    await expect(page.locator('.brief h2')).toBeVisible();

    // Switch to Mock OA tab seamlessly
    await page.getByRole('tab', { name: 'Mock OA' }).click();
    await expect(page.getByRole('button', { name: 'Start mock assessment' })).toBeVisible();

    // Profile consolidates Account, Preferences, Progress, Revision, Assessment history
    await page.goto('/profile');
    await page.getByRole('button', { name: 'Preferences' }).click();
    await expect(page.getByLabel('Preferred programming language')).toBeVisible();
    await page.getByRole('button', { name: 'Progress & achievements' }).click();
    await expect(page.getByRole('heading', { name: 'Achievements' })).toBeVisible();
    await page.getByRole('button', { name: 'Revision & notes' }).click();
    await expect(
      page.getByRole('heading', { name: 'A little recall goes a long way.' }),
    ).toBeVisible();
  });

  test('executes C++17 solutions against the local judge and supports custom test inputs', async ({
    page,
  }) => {
    test.skip(!localJudgeEnabled(), 'Requires running local C++17 judge');

    await page.goto('/settings');
    await page.getByLabel('Preferred programming language').selectOption('cpp');

    await page.goto('/practice/budget-pair');
    await expect(page.getByRole('textbox', { name: 'cpp solution code' })).toBeVisible();

    // Verify Case 1 / Case 2 / Custom input tabs exist
    await page.getByRole('tab', { name: 'Case 2' }).click();
    await page.getByRole('tab', { name: 'Custom' }).click();
    await expect(page.getByLabel(/Custom input/)).toBeVisible();
    await page.getByRole('tab', { name: 'Case 1' }).click();

    // Submit real C++17 solution cleanly against local C++17 judge on independent Boss Challenge
    await page.goto('/challenge/boss-cpp-inventory-stl');
    const editor = page.getByRole('textbox', { name: 'cpp solution code' });
    await expect(editor).toBeVisible();
    const cppSol = problems.find((p) => p.id === 'boss-cpp-inventory-stl')?.solution?.cpp;
    expect(cppSol).toBeTruthy();
    await editor.click();
    await editor.press('ControlOrMeta+A');
    await page.keyboard.insertText(cppSol!);
    const posted = page.waitForResponse(
      (r) => r.url().endsWith('/api/judge') && r.request().method() === 'POST',
    );
    await page.getByRole('button', { name: 'Submit solution', exact: true }).click();
    const { submissionId } = await (await posted).json();
    await expect(page.getByText(/tests passed · Submission/)).toBeVisible({ timeout: 30000 });
    await expect(page.getByText(/Boss challenge verified/)).toBeVisible();
    if (submissionId) {
      const db = new PrismaClient();
      const sub = await db.submission.findUnique({
        where: { id: submissionId },
        select: { userId: true },
      });
      if (sub) await db.user.deleteMany({ where: { id: sub.userId, role: 'ARENA_GUEST' } });
      await db.$disconnect();
    }
  });

  test('provides searchable categorized visualizers, direct real-world demos, and mobile responsiveness', async ({
    page,
  }) => {
    await page.goto('/visualizer');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Visualizer');
    await page.locator('.visual-filters input[type="search"]:visible').fill('Quick Sort');
    await page.getByRole('button', { name: /Quick Sort/ }).click();
    await page.getByRole('button', { name: 'C++17' }).click();
    await expect(page.locator('.trace-code')).toContainText('quickSort');

    await page.goto('/connect');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Real-World Connect');
    await expect(page.getByText('Keep hot pages one hop away')).toBeVisible();
    await page.getByRole('link', { name: /Keep hot pages one hop away/ }).click();
    await page.getByRole('button', { name: 'Get /feed' }).click();
    await expect(page.getByText(/Doubly linked list order/)).toBeVisible();
    await expect(page.getByRole('link', { name: /Solve related problem/ })).toBeVisible();

    await page.setViewportSize({ width: 390, height: 844 });
    for (const route of [
      '/learn',
      '/visualizer',
      '/connect/lru-cache',
      '/practice/budget-pair',
      '/shuffle',
    ]) {
      await page.goto(route);
      await expect
        .poll(() => page.evaluate(() => document.documentElement.scrollWidth))
        .toBeLessThanOrEqual(390);
    }
  });
});

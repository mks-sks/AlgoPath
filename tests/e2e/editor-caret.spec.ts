import { expect, test } from '@playwright/test';
import { learnerStorageKey } from '../../src/lib/learner-state';

for (const language of ['cpp', 'python', 'javascript']) {
  test(`${language} keeps the caret inside a line through draft updates`, async ({ page }) => {
    await page.goto('/practice/greeting');
    const select = page.getByLabel('Programming language', { exact: true });
    await select.selectOption(language);
    const editor = page.getByRole('textbox', { name: language + ' solution code' });
    await editor.click();
    await editor.press('ControlOrMeta+a');
    await page.keyboard.insertText('first\nleftRIGHT\nlast');
    for (let i = 0; i < 'RIGHT\nlast'.length; i++) await editor.press('ArrowLeft');
    await page.keyboard.type('abc');
    const saved = () =>
      page.evaluate(
        ([key, id]) => JSON.parse(localStorage.getItem(key) ?? '{}').state?.drafts[id],
        [learnerStorageKey('guest'), 'greeting:' + language],
      );
    await expect.poll(saved).toBe('first\nleftabcRIGHT\nlast');
    // Cross both the CodeMirror typing timeout and account autosave interval.
    await page.waitForTimeout(1100);
    await page.keyboard.type('xyz');
    await expect.poll(saved).toBe('first\nleftabcxyzRIGHT\nlast');
    await select.selectOption(language === 'python' ? 'cpp' : 'python');
    await select.selectOption(language);
    await expect(editor).toContainText('leftabcxyzRIGHT');
    await page.reload();
    await expect(select).toHaveValue(language);
    await expect(editor).toContainText('leftabcxyzRIGHT');
  });
}

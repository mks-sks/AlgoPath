import { test, expect } from '@playwright/test';
import path from 'node:path';
import fs from 'node:fs/promises';

test('desktop and mobile layouts remain within the viewport', async ({ page }) => {
  const output = path.resolve('docs/screenshots');
  await fs.mkdir(output, { recursive: true });
  await page.goto('/welcome');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Learn DSA from');
  await expect
    .poll(() => page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth))
    .toBe(true);
  await page.screenshot({ path: path.join(output, 'landing-desktop.png'), fullPage: true });
  await page.goto('/home');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Learning Path');
  await expect
    .poll(() => page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth))
    .toBe(true);
  await page.screenshot({ path: path.join(output, 'dashboard-desktop.png'), fullPage: false });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/projects/product-pairs');
  await expect(page.getByRole('heading', { name: 'Understand it. Build with it.' })).toBeVisible();
  await expect
    .poll(() => page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth))
    .toBe(true);
  await page.screenshot({ path: path.join(output, 'project-mobile.png'), fullPage: true });
  await page.getByRole('button', { name: 'Open navigation', exact: true }).click();
  await expect(page.getByRole('navigation', { name: 'Primary navigation' })).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.getByRole('navigation', { name: 'Primary navigation' })).not.toBeVisible();
  await expect(page.getByRole('button', { name: 'Open navigation', exact: true })).toBeFocused();
});

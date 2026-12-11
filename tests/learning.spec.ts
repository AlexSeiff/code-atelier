import { test, expect } from '@playwright/test';

test('completion survives reload, advances the next lesson, and stays language-specific', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByLabel('0 percent JavaScript progress')).toBeVisible();
  await page.getByRole('button', { name: 'Start learning' }).click();
  await page.getByRole('button', { name: 'Mark complete', exact: true }).click();
  await page.getByRole('button', { name: 'Close lesson' }).click();
  await expect(page.getByLabel('3 percent JavaScript progress')).toBeVisible();
  await expect(page.locator('.continue-text h3')).toHaveText('Values & expressions');
  await page.reload();
  await expect(page.getByLabel('3 percent JavaScript progress')).toBeVisible();
  await page.getByLabel('Learning language', { exact: true }).selectOption('Python');
  await expect(page.getByLabel('0 percent Python progress')).toBeVisible();
  await expect(page.locator('.continue-text h3')).toHaveText('What is a program?');
});

test('global lesson search opens the matching path and supports its shortcut', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'My notes', exact: false }).click();
  await page.keyboard.press('Control+k');
  await expect(page.getByLabel('Search lessons')).toBeFocused();
  await page.getByLabel('Search lessons').fill('Review an AI-generated diff');
  await page.getByRole('button', { name: /Review an AI-generated diff.*Professional practice/ }).click();
  await expect(page.getByRole('dialog')).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Review an AI-generated diff' })).toBeVisible();
  await expect(page.locator('.lesson-breadcrumb')).toContainText('PATH 04');
});

test('notes are editable, saved across reload, and displayed in My notes', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Start learning' }).click();
  await page.getByLabel('Your answer and notes').fill('The function returns a string; console.log displays it.');
  await page.keyboard.press('Escape');
  await page.reload();
  await page.getByRole('button', { name: /My notes/ }).click();
  await expect(page.locator('.note-card')).toContainText('The function returns a string');
  await page.getByRole('button', { name: 'Edit note' }).click();
  await expect(page.getByLabel('Your answer and notes', { exact: true })).toHaveText('The function returns a string; console.log displays it.');
});

test('corrupt saved progress is recoverable instead of crashing startup', async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('atelier-completed', '{broken'));
  await page.goto('/');
  await expect(page.getByRole('alert')).toContainText('Saved data could not');
  await page.getByRole('button', { name: 'Start learning' }).click();
  await expect(page.getByRole('dialog')).toBeVisible();
});

test('blocked storage keeps edits usable and reports the failure', async ({ page }) => {
  await page.addInitScript(() => {
    Storage.prototype.setItem = () => { throw new DOMException('Storage blocked', 'QuotaExceededError'); };
  });
  await page.goto('/');
  await page.getByRole('button', { name: 'Start learning' }).click();
  await page.getByRole('button', { name: 'Mark complete', exact: true }).click();
  await page.getByRole('button', { name: 'Close lesson' }).click();
  await expect(page.getByRole('alert')).toBeVisible();
  await expect(page.getByLabel('3 percent JavaScript progress')).toBeVisible();
});

test('dialog contains focus, closes with Escape, and restores the opener', async ({ page }) => {
  await page.goto('/');
  const opener = page.getByRole('button', { name: 'Start learning' });
  await opener.click();
  await expect(page.getByRole('button', { name: 'Close lesson' })).toBeFocused();
  await page.keyboard.press('Shift+Tab');
  await expect(page.getByRole('button', { name: 'Next lesson' })).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(page.getByRole('dialog')).not.toBeVisible();
  await expect(opener).toBeFocused();
});

test('last lesson finishes rather than wrapping around to the first', async ({ page }) => {
  await page.goto('/');
  await page.getByLabel('Search lessons').fill('Capstone');
  await page.getByRole('button', { name: /Capstone: ship a feature.*Professional practice/ }).click();
  await page.getByRole('button', { name: 'Finish review' }).click();
  await expect(page.getByRole('dialog')).not.toBeVisible();
});

test('AI review provides a relevant diff, saved response, and reference answer', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Open AI code review' }).click();
  await expect(page.getByRole('dialog')).toContainText('- if age >= 18: admit()');
  await page.getByLabel('Your answer and notes').fill('Age 18 is now rejected. Test the boundary.');
  await page.getByRole('button', { name: 'Compare with reference answer' }).click();
  await expect(page.getByRole('dialog')).toContainText('The change denies age 18');
  await page.getByRole('button', { name: 'Next lesson' }).click();
  await expect(page.getByRole('heading', { name: 'Refactor without changing behavior' })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Compare with reference answer' })).toBeVisible();
  await expect(page.getByLabel('Your answer and notes')).not.toContainText('Age 18 is now rejected');
  await expect(page.getByLabel('Your answer and notes').locator('.cm-placeholder')).toBeVisible();
});

test('mobile search and language selection remain available', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await page.getByLabel('Learning language', { exact: true }).selectOption('SQL');
  await page.getByLabel('Search lessons').fill('What is a program');
  await page.getByRole('button', { name: /What is a program/ }).click();
  await expect(page.getByRole('dialog')).toContainText('Rewrite the query to return inactive members');
  await expect(page.getByLabel('Your answer and notes')).toBeVisible();
});

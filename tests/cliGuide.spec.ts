import { test, expect } from '@playwright/test';
import { cliCommands, cliScenarios } from '../src/cliGuide/commands';
import { englishCliCommands, englishCliScenarios } from '../src/cliGuide/en';

// The app follows the browser language; pin German like the other specs.
test.use({ locale: 'de-DE' });

test.beforeEach(async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'CLI-Wörterbuch' }).click();
  await expect(page.getByRole('heading', { level: 1, name: 'CLI-Wörterbuch' })).toBeVisible();
});

test('lists sixteen commands and filters them by risk and text', async ({ page }) => {
  const cards = page.locator('.cli-card');
  await expect(cards).toHaveCount(16);
  const filters = page.getByRole('group', { name: 'Nach Risiko filtern' });
  const dangerous = cliCommands.filter(entry => entry.risk === 'danger').length;
  await expect(filters.getByRole('button', { name: 'Alle (16)' })).toHaveAttribute('aria-pressed', 'true');

  await filters.getByRole('button', { name: `Gefährlich (${dangerous})` }).click();
  await expect(filters.getByRole('button', { name: /^Gefährlich/ })).toHaveAttribute('aria-pressed', 'true');
  await expect(cards).toHaveCount(dangerous);
  await expect(cards.locator('.cli-badge')).toHaveText(Array(dangerous).fill('Gefährlich'));
  await expect(page.getByRole('button', { name: /git status/ })).toHaveCount(0);
  await expect(page.getByRole('button', { name: /git reset --hard/ })).toBeVisible();

  await page.getByRole('searchbox', { name: 'Befehle durchsuchen' }).fill('Remove-Item');
  await expect(cards).toHaveCount(1);
  await expect(cards.locator('code')).toHaveText('rm -rf <ordner>');
  await expect(filters.getByRole('button', { name: 'Alle (1)' })).toBeVisible();

  await page.getByRole('searchbox', { name: 'Befehle durchsuchen' }).fill('xyzzy');
  await expect(page.getByText('Kein Befehl passt zu deinem Filter.')).toBeVisible();
});

test('expands git reset --hard to show what to check first', async ({ page }) => {
  const toggle = page.getByRole('button', { name: /git reset --hard/ });
  await expect(toggle).toHaveAttribute('aria-expanded', 'false');
  await toggle.click();
  await expect(toggle).toHaveAttribute('aria-expanded', 'true');
  const panel = page.locator(`#${await toggle.getAttribute('aria-controls')}`);
  await expect(panel.getByRole('heading', { name: 'Erst prüfen' })).toBeVisible();
  await expect(panel).toContainText('git stash');
  await toggle.click();
  await expect(panel).toHaveCount(0);
});

test('scores a correct quiz answer, explains a wrong one and allows a retry', async ({ page }) => {
  const score = page.locator('.cli-score');
  await expect(score).toHaveText('0 von 5 richtig');

  const first = page.getByRole('group', { name: 'Deine Entscheidung zu Szenario 1' });
  await first.getByRole('button', { name: 'Erlauben' }).click();
  const firstItem = page.locator('.cli-scenario').nth(0);
  await expect(firstItem.locator('[aria-live="polite"]')).toContainText('Richtig.');
  await expect(firstItem.locator('[aria-live="polite"]')).toContainText('liest nur');
  await expect(score).toHaveText('1 von 5 richtig');

  const second = page.getByRole('group', { name: 'Deine Entscheidung zu Szenario 2' });
  await second.getByRole('button', { name: 'Erlauben' }).click();
  const secondItem = page.locator('.cli-scenario').nth(1);
  await expect(secondItem).toContainText('Nicht ganz.');
  await expect(secondItem).toContainText('Nicht committete Arbeit geht verloren');
  await expect(score).toHaveText('1 von 5 richtig');
  await secondItem.getByRole('button', { name: 'Nochmal versuchen' }).click();
  await expect(secondItem).not.toContainText('Nicht ganz.');
  await second.getByRole('button', { name: 'Ablehnen' }).click();
  await expect(secondItem).toContainText('Richtig.');
  await expect(score).toHaveText('2 von 5 richtig');
});

test('shows the guide in English', async ({ page }) => {
  await page.locator('.topbar .locale-switch').getByRole('button', { name: 'English' }).click();
  await expect(page.getByRole('heading', { level: 1, name: 'CLI guide' })).toBeVisible();
  await expect(page.getByRole('group', { name: 'Filter by risk' }).getByRole('button', { name: 'Dangerous (6)' })).toBeVisible();
  await expect(page.locator('.cli-card').first()).toContainText(englishCliCommands[cliCommands[0].id].does);
  await expect(page.getByRole('heading', { name: 'Would you allow this?' })).toBeVisible();
});

test('every command and scenario has an English overlay', () => {
  expect(cliCommands).toHaveLength(16);
  expect(cliScenarios).toHaveLength(5);
  expect(Object.keys(englishCliCommands).sort()).toEqual(cliCommands.map(entry => entry.id).sort());
  expect(Object.keys(englishCliScenarios).sort()).toEqual(cliScenarios.map(entry => entry.id).sort());
  for (const entry of cliCommands) expect(Boolean(englishCliCommands[entry.id].windows)).toBe(Boolean(entry.windows));
  expect(new Set(cliScenarios.map(entry => entry.answer))).toEqual(new Set(['allow', 'check', 'deny']));
});

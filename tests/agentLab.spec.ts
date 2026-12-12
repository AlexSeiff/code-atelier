import { test, expect } from '@playwright/test';
import { sessions } from '../src/agentLab/sessions';
import { patterns } from '../src/agentLab/patterns';
import { englishPatterns, englishSessions } from '../src/agentLab/en';

// The app follows the browser language; these specs pin German explicitly.
test.use({ locale: 'de-DE' });

test('steps through the deleted-tests session, answers a check and reaches the wrap-up', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Agent-Labor' }).click();
  await expect(page.getByRole('heading', { level: 1, name: 'Agent-Labor' })).toBeVisible();
  await expect(page.getByRole('tab', { name: 'Sitzungen' })).toHaveAttribute('aria-selected', 'true');

  const panel = page.getByRole('tabpanel', { name: 'Sitzungen' });
  await expect(panel.getByRole('heading', { name: 'Rabattcodes im Warenkorb' })).toBeVisible();
  await expect(panel.getByText('Schritt 1 von 7')).toBeVisible();
  await expect(panel.getByRole('button', { name: 'Schritt zurück' })).toBeDisabled();

  const next = panel.getByRole('button', { name: 'Nächster Schritt' });
  await next.click();
  await next.click();
  await expect(panel.getByText('Schritt 3 von 7')).toBeVisible();
  const failing = panel.locator('.agent-step[aria-current="step"]');
  await expect(failing.locator('.agent-command')).toHaveText('$ npm test');
  await expect(failing.locator('.agent-output')).toContainText('✗ 3 failed, 41 passed');

  await failing.getByRole('button', { name: 'Die Tests sind veraltet und können weg.' }).click();
  await expect(failing.locator('.agent-feedback')).toContainText('Nicht ganz.');
  const right = failing.getByRole('button', { name: /bestehendes Verhalten gebrochen/ });
  await right.click();
  await expect(right).toHaveAttribute('aria-pressed', 'true');
  await expect(failing.locator('.agent-feedback')).toHaveAttribute('aria-live', 'polite');
  await expect(failing.locator('.agent-feedback')).toContainText('Richtig.');

  await panel.getByRole('button', { name: 'Schritt zurück' }).click();
  await expect(panel.getByText('Schritt 2 von 7')).toBeVisible();
  await next.click();
  await expect(panel.locator('.agent-step[aria-current="step"] .agent-feedback')).toContainText('Richtig.');

  for (let step = 4; step <= 7; step++) {
    await next.click();
    await expect(panel.getByText(`Schritt ${step} von 7`)).toBeVisible();
  }
  await expect(panel.locator('.agent-step[aria-current="step"] .agent-output')).toContainText('All tests pass.');
  await next.click();

  await expect(panel.getByText('Auswertung', { exact: true })).toBeVisible();
  await expect(panel.getByRole('heading', { name: 'Was hat der Agent übersehen?' })).toBeVisible();
  await expect(panel.getByRole('heading', { name: 'Das hätte ein Review verlangen müssen' })).toBeVisible();
  await expect(panel.getByText('1 von 3 Prüffragen richtig beantwortet.')).toBeVisible();
  await expect(next).toHaveCount(0);
  await panel.getByRole('button', { name: 'Von vorn beginnen' }).click();
  await expect(panel.getByText('Schritt 1 von 7')).toBeVisible();
});

test('switches sessions and resets the step', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Agent-Labor' }).click();
  const panel = page.getByRole('tabpanel', { name: 'Sitzungen' });
  await panel.getByRole('button', { name: 'Nächster Schritt' }).click();
  await panel.getByRole('button', { name: /Lint-Fehler im API-Client/ }).click();
  await expect(panel.getByRole('button', { name: /Lint-Fehler im API-Client/ })).toHaveAttribute('aria-pressed', 'true');
  await expect(panel.getByRole('heading', { name: 'Lint-Fehler im API-Client' })).toBeVisible();
  await expect(panel.getByText('Schritt 1 von 8')).toBeVisible();
});

test('opens a pattern card in the Muster tab and shows highlighted snippets', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Agent-Labor' }).click();
  const sessionsTab = page.getByRole('tab', { name: 'Sitzungen' });
  await sessionsTab.focus();
  await page.keyboard.press('ArrowRight');
  const patternsTab = page.getByRole('tab', { name: 'Muster' });
  await expect(patternsTab).toHaveAttribute('aria-selected', 'true');
  await expect(patternsTab).toBeFocused();
  await expect(page.getByRole('tabpanel', { name: 'Sitzungen' })).toHaveCount(0);

  const panel = page.getByRole('tabpanel', { name: 'Muster' });
  const cards = panel.locator('details.agent-pattern');
  await expect(cards).toHaveCount(8);
  const before = panel.getByLabel('Vorher: Gelöschte Tests');
  await expect(before).toBeHidden();

  await panel.getByText('Gelöschte Tests', { exact: true }).click();
  await expect(before).toBeVisible();
  await expect(before).toContainText("it.skip('returns 0 for an empty cart'");
  await expect(before.locator('.hljs-string').first()).toBeVisible();
  await expect(panel.getByLabel('Nachher: Gelöschte Tests')).toContainText('toBe(5)');
  await expect(panel.getByRole('heading', { name: 'So erkennst du es' })).toBeVisible();
});

test('shows the agent lab in English', async ({ page }) => {
  await page.goto('/');
  await page.locator('.topbar .locale-switch').getByRole('button', { name: 'English' }).click();
  await page.getByRole('button', { name: 'Agent lab', exact: true }).click();
  const panel = page.getByRole('tabpanel', { name: 'Sessions' });
  await expect(panel.getByRole('heading', { name: 'Discount codes in the cart' })).toBeVisible();
  await panel.getByRole('button', { name: 'Next step' }).click();
  await expect(panel.getByText('Step 2 of 7')).toBeVisible();
  await page.getByRole('tab', { name: 'Patterns' }).click();
  await page.getByText('Hallucinated API', { exact: true }).click();
  await expect(page.getByRole('heading', { name: 'How to spot it' })).toBeVisible();
  await page.locator('.topbar .locale-switch').getByRole('button', { name: 'Deutsch' }).click();
});

test('keeps the agent lab content complete in both languages', () => {
  expect(sessions.map(session => session.id)).toEqual(['deleted-tests', 'extra-dependency', 'destructive-reset']);
  for (const session of sessions) {
    expect(session.steps.length).toBeGreaterThanOrEqual(6);
    expect(session.steps.length).toBeLessThanOrEqual(9);
    expect(session.steps.some(step => step.check)).toBe(true);
    const english = englishSessions[session.id];
    expect(english, session.id).toBeTruthy();
    expect(Object.keys(english.steps).sort()).toEqual(session.steps.map(step => step.id).sort());
    expect(english.missed.length).toBe(session.missed.length);
    expect(english.demand.length).toBe(session.demand.length);
    for (const step of session.steps) {
      expect(Boolean(english.steps[step.id].check), `${session.id}:${step.id}`).toBe(Boolean(step.check));
      if (step.check) expect(step.check.choices[step.check.answer]).toBeTruthy();
    }
  }
  expect(patterns).toHaveLength(8);
  for (const pattern of patterns) {
    expect(englishPatterns[pattern.id], pattern.id).toBeTruthy();
    expect(englishPatterns[pattern.id].signs.length).toBe(pattern.signs.length);
    expect(pattern.signs.length).toBeGreaterThanOrEqual(2);
    expect(pattern.signs.length).toBeLessThanOrEqual(3);
    for (const code of [pattern.before, pattern.after]) {
      expect(code.split('\n').length, pattern.id).toBeGreaterThanOrEqual(5);
      expect(code.split('\n').length, pattern.id).toBeLessThanOrEqual(8);
    }
  }
});

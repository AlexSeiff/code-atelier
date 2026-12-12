import { test, expect, type Page } from '@playwright/test';
import { decks } from '../src/vocab/decks';
import { englishVocab } from '../src/vocab/en';

// The app follows the browser language; pin German like the other specs.
test.use({ locale: 'de-DE' });

const openVocab = (page: Page) => page.locator('.main-nav').getByRole('button', { name: 'Vokabeln', exact: true }).click();
const savedVocab = (page: Page) => page.evaluate(() => JSON.parse(localStorage.getItem('atelier-vocab') ?? 'null'));
const isoDate = (offset: number) => {
  const date = new Date();
  date.setDate(date.getDate() + offset);
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
};

test('every deck has 12 to 16 cards with unique ids and an English overlay', () => {
  const ids = Object.values(decks).flat().map(card => card.id);
  expect(new Set(ids).size).toBe(ids.length);
  expect(Object.keys(decks)).toEqual(['JavaScript', 'TypeScript', 'Python', 'Java', 'Rust', 'C#', 'Go', 'SQL']);
  for (const [language, cards] of Object.entries(decks)) {
    expect(cards.length, language).toBeGreaterThanOrEqual(12);
    expect(cards.length, language).toBeLessThanOrEqual(16);
    for (const card of cards) {
      expect(card.term && card.explanation && card.example, card.id).toBeTruthy();
      expect(englishVocab[language][card.id]?.explanation, card.id).toBeTruthy();
    }
    expect(Object.keys(englishVocab[language]).every(id => cards.some(card => card.id === id)), language).toBe(true);
  }
});

test('reveals a card, rates it, keeps the progress after reloading and switches decks with the language', async ({ page }) => {
  await page.goto('/');
  await openVocab(page);
  await expect(page.getByRole('heading', { name: 'Syntax-Vokabeln' })).toBeVisible();
  await expect(page.getByText('Heute fällig: 14 von 14 Karten')).toBeVisible();
  await expect(page.getByText(/Leertaste oder Enter zeigt die Antwort/)).toBeVisible();
  const card = page.locator('.vocab-card');
  await expect(card.locator('.vocab-badge')).toHaveText('JavaScript');
  await expect(card.getByRole('heading', { level: 2 })).toHaveText('const');

  await page.getByRole('button', { name: 'Antwort zeigen' }).click();
  await expect(card.getByText('Legt einen Namen an, dem du später keinen neuen Wert zuweisen kannst.')).toBeVisible();
  await expect(page.getByRole('button', { name: 'Gewusst' })).toBeFocused();
  await page.getByRole('button', { name: 'Gewusst' }).click();

  await expect(page.getByText('Heute fällig: 13 von 14 Karten')).toBeVisible();
  await expect(card.getByRole('heading', { level: 2 })).toHaveText('let');
  await expect(page.getByRole('button', { name: 'Antwort zeigen' })).toBeFocused();
  await expect(page.getByRole('list', { name: 'Karten pro Box' }).getByRole('listitem')).toHaveText(['Box 113', 'Box 21', 'Box 30', 'Box 40', 'Box 50']);
  expect(await savedVocab(page)).toEqual({ JavaScript: { 'js-const': { box: 2, due: isoDate(2) } } });

  await page.reload();
  await openVocab(page);
  await expect(page.getByText('Heute fällig: 13 von 14 Karten')).toBeVisible();
  await expect(card.getByRole('heading', { level: 2 })).toHaveText('let');

  await page.getByLabel('Programmiersprache wählen', { exact: true }).selectOption('SQL');
  await expect(card.locator('.vocab-badge')).toHaveText('SQL');
  await expect(card.getByRole('heading', { level: 2 })).toHaveText('SELECT');
  await expect(page.getByText('Heute fällig: 14 von 14 Karten')).toBeVisible();
  await page.getByRole('button', { name: 'Antwort zeigen' }).click();
  await page.getByRole('button', { name: 'Gewusst' }).click();
  await expect(page.getByText('Heute fällig: 13 von 14 Karten')).toBeVisible();
  expect(Object.keys(await savedVocab(page))).toEqual(['JavaScript', 'SQL']);
});

test('works with the keyboard and ignores shortcuts while typing', async ({ page }) => {
  await page.goto('/');
  await openVocab(page);
  const card = page.locator('.vocab-card');
  await page.locator('.vocab-help').click();

  await page.keyboard.press('Space');
  await expect(page.getByRole('button', { name: 'Nochmal' })).toBeVisible();
  await page.keyboard.press('2');
  await expect(card.getByRole('heading', { level: 2 })).toHaveText('let');
  expect(await savedVocab(page)).toEqual({ JavaScript: { 'js-const': { box: 1, due: isoDate(1) } } });

  await page.locator('.vocab-help').click();
  await page.keyboard.press('Enter');
  await expect(page.getByRole('button', { name: 'Gewusst' })).toBeVisible();
  await page.getByLabel('Lektionen suchen', { exact: true }).focus();
  await page.keyboard.press('1');
  await expect(card.getByRole('heading', { level: 2 })).toHaveText('let');
  await page.locator('.vocab-help').click();
  await page.keyboard.press('1');
  await expect(card.getByRole('heading', { level: 2 })).toHaveText('typeof');
  await expect(page.getByText('Heute fällig: 12 von 14 Karten')).toBeVisible();
});

test('falls back gracefully on damaged progress and shows the done state', async ({ page }) => {
  await page.goto('/');
  await page.evaluate(() => localStorage.setItem('atelier-vocab', '{not json'));
  await page.reload();
  await openVocab(page);
  await expect(page.getByRole('alert')).toContainText('Lernstand');
  await expect(page.getByText('Heute fällig: 14 von 14 Karten')).toBeVisible();

  const future = isoDate(3);
  const go = Object.fromEntries(decks.Go.map(card => [card.id, { box: 3, due: future }]));
  await page.evaluate(value => localStorage.setItem('atelier-vocab', JSON.stringify(value)), {
    Go: { ...go, 'go-defer': { box: 9, due: 'tomorrow' } },
    Rust: 'broken',
  });
  await page.reload();
  await openVocab(page);
  await page.getByLabel('Programmiersprache wählen', { exact: true }).selectOption('Go');
  await expect(page.getByRole('alert')).toBeVisible();
  await expect(page.getByText('Heute fällig: 1 von 14 Karten')).toBeVisible();
  await expect(page.locator('.vocab-card h2')).toHaveText('defer');
  await page.getByRole('button', { name: 'Antwort zeigen' }).click();
  await page.getByRole('button', { name: 'Gewusst' }).click();
  await expect(page.getByRole('heading', { name: 'Für heute alles geschafft' })).toBeVisible();
  await expect(page.getByText(/Die nächste Karte ist am .+ wieder dran\./)).toBeVisible();
  await expect(page.getByText('Heute fällig: 0 von 14 Karten')).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Heute dran' })).toHaveCount(0);
});

test('shows the trainer in English', async ({ page }) => {
  await page.goto('/');
  await page.locator('.topbar .locale-switch').getByRole('button', { name: 'English' }).click();
  await page.locator('.main-nav').getByRole('button', { name: 'Vocabulary', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'Syntax vocabulary' })).toBeVisible();
  await page.getByLabel('Choose a programming language', { exact: true }).selectOption('Python');
  await page.getByRole('button', { name: 'Show answer' }).click();
  await expect(page.getByText('Starts a function definition.')).toBeVisible();
  await expect(page.getByRole('button', { name: 'Got it' })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Again' })).toBeVisible();
});

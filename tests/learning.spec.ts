import { test, expect } from '@playwright/test';
import { curricula } from '../src/curriculum/all';

// The app follows the browser language; these specs describe the German interface.
test.use({ locale: 'de-DE' });

test('completion survives reload, advances the next lesson, and stays language-specific', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByLabel('0 Prozent Fortschritt für JavaScript')).toBeVisible();
  await page.getByRole('button', { name: 'Erste Lektion starten' }).click();
  await page.getByRole('button', { name: 'Als abgeschlossen markieren', exact: true }).click();
  await page.getByRole('button', { name: 'Lektion schließen' }).click();
  await expect(page.getByLabel('3 Prozent Fortschritt für JavaScript')).toBeVisible();
  await expect(page.locator('.continue-text h3')).toHaveText(curricula.JavaScript[0].lessons[1].title);
  await page.reload();
  await expect(page.getByLabel('3 Prozent Fortschritt für JavaScript')).toBeVisible();
  await page.getByLabel('Programmiersprache wählen', { exact: true }).selectOption('Python');
  await expect(page.getByLabel('0 Prozent Fortschritt für Python')).toBeVisible();
  await expect(page.locator('.continue-text h3')).toHaveText(curricula.Python[0].lessons[0].title);
});

test('global lesson search opens the matching path and supports its shortcut', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Meine Notizen', exact: false }).click();
  await page.keyboard.press('Control+k');
  await expect(page.getByLabel('Lektionen suchen')).toBeFocused();
  const lesson = curricula.JavaScript[3].lessons[2];
  await page.getByLabel('Lektionen suchen').fill(lesson.title);
  await page.locator('.search-results button').filter({ hasText: lesson.title }).click();
  await expect(page.getByRole('dialog')).toBeVisible();
  await expect(page.getByRole('heading', { name: lesson.title })).toBeVisible();
  await expect(page.locator('.lesson-breadcrumb')).toContainText('LERNPFAD 04');
});

test('notes are editable, saved across reload, and displayed in My notes', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Erste Lektion starten' }).click();
  await page.getByRole('button', { name: 'Notizen oder Code bearbeiten' }).click();
  await page.getByLabel('Code lesen und Notizen festhalten').fill('The function returns a string; console.log displays it.');
  await page.keyboard.press('Escape');
  await page.reload();
  await page.getByRole('button', { name: /Meine Notizen/ }).click();
  await expect(page.locator('.note-card')).toContainText('The function returns a string');
  await page.getByRole('button', { name: 'Notiz bearbeiten' }).click();
  await expect(page.getByLabel('Code lesen und Notizen festhalten', { exact: true })).toContainText('The function returns a string; console.log displays it.');
});

test('corrupt saved progress is recoverable instead of crashing startup', async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('atelier-completed', '{broken'));
  await page.goto('/');
  await expect(page.getByRole('alert')).toContainText('Gespeicherte Daten konnten nicht');
  await page.getByRole('button', { name: 'Erste Lektion starten' }).click();
  await expect(page.getByRole('dialog')).toBeVisible();
});

test('blocked storage keeps edits usable and reports the failure', async ({ page }) => {
  await page.addInitScript(() => {
    Storage.prototype.setItem = () => { throw new DOMException('Storage blocked', 'QuotaExceededError'); };
  });
  await page.goto('/');
  await page.getByRole('button', { name: 'Erste Lektion starten' }).click();
  await page.getByRole('button', { name: 'Als abgeschlossen markieren', exact: true }).click();
  await page.getByRole('button', { name: 'Lektion schließen' }).click();
  await expect(page.getByRole('alert')).toBeVisible();
  await expect(page.getByLabel('3 Prozent Fortschritt für JavaScript')).toBeVisible();
});

test('dialog contains focus, closes with Escape, and restores the opener', async ({ page }) => {
  await page.goto('/');
  const opener = page.getByRole('button', { name: 'Erste Lektion starten' });
  await opener.click();
  await expect(page.getByRole('button', { name: 'Lektion schließen' })).toBeFocused();
  await page.keyboard.press('Shift+Tab');
  await expect(page.getByRole('button', { name: 'Nächste Lektion →' })).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(page.getByRole('dialog')).not.toBeVisible();
  await expect(opener).toBeFocused();
});

test('last lesson finishes rather than wrapping around to the first', async ({ page }) => {
  await page.goto('/');
  const last = curricula.JavaScript[3].lessons.at(-1)!;
  await page.getByLabel('Lektionen suchen').fill(last.title);
  await page.locator('.search-results button').filter({ hasText: last.title }).click();
  await page.getByRole('button', { name: 'Lernpfad beenden' }).click();
  await expect(page.getByRole('dialog')).not.toBeVisible();
});

test('AI review provides a relevant diff, saved response, and reference answer', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'KI-Code-Review-Lektion öffnen' }).click();
  await expect(page.getByRole('heading', { name: curricula.JavaScript[3].lessons[2].title })).toBeVisible();
  await page.getByRole('button', { name: 'Notizen oder Code bearbeiten' }).click();
  await page.getByLabel('Code lesen und Notizen festhalten').fill('Age 18 is now rejected. Test the boundary.');
  await page.getByRole('button', { name: 'Beispielerklärung ansehen' }).click();
  await expect(page.locator('.reference-answer')).toContainText(curricula.JavaScript[3].lessons[2].explanation);
  await page.getByRole('button', { name: 'Nächste Lektion →' }).click();
  await expect(page.getByRole('heading', { name: curricula.JavaScript[3].lessons[3].title })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Beispielerklärung ansehen' })).toBeVisible();
  await page.getByRole('button', { name: 'Notizen oder Code bearbeiten' }).click();
  await expect(page.getByLabel('Code lesen und Notizen festhalten')).toBeVisible();
  await expect(page.getByLabel('Code lesen und Notizen festhalten')).not.toContainText('Age 18 is now rejected');
  await expect(page.locator('.reference-answer')).not.toBeVisible();
});

test('lesson treats code edits as optional while keeping the language editor available', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Erste Lektion starten' }).click();
  await expect(page.getByText('CODE VERSTEHEN', { exact: true })).toBeVisible();
  await page.getByRole('button', { name: 'Notizen oder Code bearbeiten' }).click();
  await expect(page.getByText(/Kleine Änderungen zum Prüfen sind optional/)).toBeVisible();
  const editor = page.getByLabel('Code lesen und Notizen festhalten');
  await expect(editor).toBeVisible();
  await expect(editor).toHaveAttribute('data-language', 'javascript');
  await expect(editor).toContainText('const name');
});

test('variable mini-lesson updates its value and visible output', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Erste Lektion starten' }).click();
  // The first lesson asks for a prediction; skipping it reveals the result values.
  await page.locator('.beginner-playground').getByRole('button', { name: 'Überspringen' }).click();
  await page.getByRole('textbox', { name: 'Wert für name' }).fill('Mina');
  await expect(page.locator('.value-row')).toContainText('Mina');
  await expect(page.locator('.lab-output-value')).toHaveText('Mina');
});

test('loop walkthrough advances one iteration at a time', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Lernpfade' }).click();
  await page.getByRole('button', { name: /Eine Liste mit for durchlaufen/ }).click();
  await expect(page.locator('.lab-output-value')).toHaveText('Schleife läuft');
  await page.getByRole('button', { name: 'Nächster Durchlauf' }).click();
  await expect(page.locator('.lab-output-value')).toHaveText('Schleife läuft');
  await expect(page.locator('.value-row')).toContainText('Ada');
  await page.getByRole('button', { name: 'Nächster Durchlauf' }).click();
  await expect(page.locator('.value-row')).toContainText('Ada, Grace');
  await expect(page.locator('.lab-output-value')).toHaveText('Schleife beendet');
});

test('comparison and function mini-lessons let learners change one input and observe the effect', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Lernpfade' }).click();
  await page.getByRole('button', { name: /Werte vergleichen/ }).click();
  const age = page.getByRole('spinbutton', { name: 'Alter' });
  await age.fill('17');
  await expect(page.locator('.lab-output-value')).toContainText('falsch');
  await age.fill('18');
  await expect(page.locator('.lab-output-value')).toContainText('wahr');
  await page.getByRole('button', { name: 'Lektion schließen' }).click();
  await page.locator('.lesson-list').first().getByRole('button').nth(13).click();
  const input = page.getByRole('spinbutton', { name: 'Eingabewert' });
  await input.fill('6');
  await expect(page.locator('.call-flow')).toContainText('Rückgabe 12');
});

test('SQL value lesson shows a result row that responds to input', async ({ page }) => {
  await page.goto('/');
  await page.getByLabel('Programmiersprache wählen', { exact: true }).selectOption('SQL');
  await page.getByRole('button', { name: 'Erste Lektion starten' }).click();
  await page.locator('.beginner-playground').getByRole('button', { name: 'Überspringen' }).click();
  await page.getByRole('textbox', { name: 'Textwert' }).fill('Grace');
  await expect(page.locator('.result-table tbody tr')).toContainText('Grace');
  await expect(page.locator('.beginner-playground')).toContainText('Vorschau zum Nachvollziehen');
});

test('JavaScript error lesson distinguishes Preis from preis', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Lernpfade' }).click();
  await page.getByRole('button', { name: /Fehler lesen und eingrenzen/ }).click();
  await expect(page.locator('.lab-output-value')).toContainText('ReferenceError: Preis is not defined');
  await page.getByLabel('Name in console.log').selectOption('preis');
  await expect(page.locator('.lab-output-value')).toHaveText('12');
});

test('SQL combines only selected conditions and sorts before applying LIMIT', async ({ page }) => {
  await page.goto('/');
  await page.getByLabel('Programmiersprache wählen', { exact: true }).selectOption('SQL');
  await page.getByRole('button', { name: 'Lernpfade' }).click();
  await page.getByRole('button', { name: /Bedingungen verbinden/ }).click();
  const names = page.locator('.result-table tbody tr td:first-child');
  await page.getByLabel('Mindestens 9 Punkte').check();
  await expect(names).toHaveText(['Ada']);
  await page.getByLabel('Verknüpfung').selectOption('||');
  await expect(names).toHaveText(['Ada', 'Mina', 'Lin']);
  await page.getByLabel('Aktiv', { exact: true }).uncheck();
  await expect(names).toHaveText(['Ada', 'Mina']);
  await page.getByLabel('Mindestens 9 Punkte').uncheck();
  await expect(names).toHaveText(['Ada', 'Mina', 'Lin']);
  await page.getByRole('button', { name: 'Lektion schließen' }).click();
  await page.getByRole('button', { name: /Nur die ersten Treffer/ }).click();
  await expect(names).toHaveText(['Mina', 'Ada']);
  await page.getByLabel('Anzahl der Zeilen').fill('1');
  await expect(names).toHaveText(['Mina']);
  await expect(page.locator('.result-table tbody tr td:last-child')).toHaveText('12');
});

test('SQL table lesson lets a learner observe how an inserted row changes results', async ({ page }) => {
  await page.goto('/');
  await page.getByLabel('Programmiersprache wählen', { exact: true }).selectOption('SQL');
  await page.getByRole('button', { name: 'Lernpfade' }).click();
  await page.locator('.lesson-list').first().getByRole('button').nth(6).click();
  const rows = page.locator('.beginner-playground .result-table tbody tr');
  await expect(rows).toHaveCount(3);
  await page.getByRole('textbox', { name: 'Name für die neue Zeile' }).fill('Sam');
  await page.getByRole('button', { name: 'Zeile einfügen' }).click();
  await expect(rows).toHaveCount(4);
  await expect(rows.last()).toContainText('Sam');
});

test('mobile search and language selection remain available', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await page.getByLabel('Programmiersprache wählen', { exact: true }).selectOption('SQL');
  await page.getByLabel('Lektionen suchen').fill(curricula.SQL[0].lessons[0].title);
  await page.locator('.search-results button').filter({ hasText: curricula.SQL[0].lessons[0].title }).click();
  await expect(page.getByRole('dialog')).toContainText(curricula.SQL[0].lessons[0].task);
  await page.getByRole('button', { name: 'Notizen oder Code bearbeiten' }).click();
  await expect(page.getByLabel('Code lesen und Notizen festhalten')).toBeVisible();
});

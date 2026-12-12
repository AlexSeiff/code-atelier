import { test, expect, type Page } from '@playwright/test';
import { curricula } from '../src/curriculum/all';
import { englishCurriculum } from '../src/i18n/curriculum/en';
import { getTraceScript, predictionFor } from '../src/traceScripts';
import { traceScripts } from '../src/traceScripts/data';
import { englishTraceScripts } from '../src/traceScripts/en';

test.use({ locale: 'de-DE' });

async function openLesson(page: Page, language: string, index: number) {
  await page.goto('/');
  await page.getByLabel('Programmiersprache wählen', { exact: true }).selectOption(language);
  await page.getByRole('button', { name: 'Lernpfade' }).click();
  await page.locator('.lesson-list').first().getByRole('button').nth(index).click();
  await expect(page.getByRole('dialog')).toBeVisible();
}

const trackZeroIndex = (language: string, id: string) => curricula[language][0].lessons.findIndex(lesson => lesson.id === id);

test('trace scripts point at real lines of the German and English lesson code', () => {
  expect(Object.keys(englishTraceScripts).sort()).toEqual(Object.keys(traceScripts).sort());
  for (const [key, script] of Object.entries(traceScripts)) {
    const [language, lessonId] = key.split(':');
    const lesson = curricula[language]?.[0].lessons.find(item => item.id === lessonId);
    expect(lesson, `${key} is a track-0 lesson`).toBeTruthy();
    expect(englishTraceScripts[key].steps, `${key} English step count`).toHaveLength(script.steps.length);
    const codes = { de: lesson!.code, en: englishCurriculum[language].lessons[lessonId]!.code };
    for (const locale of ['de', 'en'] as const) {
      const lines = codes[locale].split('\n');
      const localized = getTraceScript(language, lessonId, locale)!;
      for (const [i, step] of localized.steps.entries()) {
        const where = `${key} ${locale} step ${i + 1}`;
        expect(lines[step.line]?.trim(), where).toBeTruthy();
        if (step.focus) expect(lines[step.line], where).toContain(step.focus);
        for (const skipped of step.skip ?? []) expect(lines[skipped]?.trim(), `${where} skip`).toBeTruthy();
        if (step.phase) expect(localized.phases, where).toContain(step.phase);
        expect(step.caption.trim(), where).not.toBe('');
      }
    }
  }
  // Every language traces a loop, a condition and a function call; SQL traces three queries.
  for (const language of Object.keys(curricula)) {
    expect(Object.keys(traceScripts).filter(key => key.startsWith(`${language}:`)), language).toHaveLength(3);
  }
});

test('the first five beginner lessons of every language ask for a prediction', () => {
  for (const [language, tracks] of Object.entries(curricula)) {
    for (const lesson of tracks[0].lessons.slice(0, 5)) {
      expect(predictionFor(language, lesson.id, 'de'), `${language}/${lesson.id}`).toBeTruthy();
      expect(predictionFor(language, lesson.id, 'en'), `${language}/${lesson.id} en`).toBeTruthy();
    }
  }
});

test('loop trace shows the counter advancing and keeps the first-lesson trace', async ({ page }) => {
  await openLesson(page, 'JavaScript', trackZeroIndex('JavaScript', 'for-loop'));
  const trace = page.getByRole('region', { name: 'Programmablauf' });
  await expect(trace.getByRole('heading')).toHaveText('Die Schleife Runde für Runde');
  await expect(trace.locator('.trace-iteration')).toHaveCount(0);
  await trace.getByRole('button', { name: 'Schritt weiter' }).click();
  await expect(trace.locator('.trace-iteration')).toContainText('i = 0');
  await expect(trace.locator('[aria-current="step"] code')).toContainText('for (let i = 0');
  await trace.getByRole('button', { name: 'Schritt weiter' }).click();
  await expect(trace.locator('[aria-current="step"] code')).toContainText('console.log(namen[i])');
  await expect(trace.locator('.trace-output')).toContainText('Ada');
  await trace.getByRole('button', { name: 'Schritt weiter' }).click();
  await expect(trace.locator('.trace-iteration')).toContainText('i = 1');
  await trace.getByRole('button', { name: 'Schritt zurück' }).click();
  await expect(trace.locator('.trace-iteration')).toContainText('i = 0');

  await page.getByRole('button', { name: 'Lektion schließen' }).click();
  await page.locator('.lesson-list').first().getByRole('button').nth(1).click();
  await expect(page.getByRole('region', { name: 'Programmablauf' })).toHaveCount(0);
  await page.getByRole('button', { name: '← Zurück' }).click();
  await expect(page.getByRole('region', { name: 'Programmablauf' }).getByRole('heading')).toHaveText('Wie kommt Ada ins Ergebnis?');
});

test('condition trace marks the taken branch and SQL trace follows evaluation order', async ({ page }) => {
  await openLesson(page, 'Python', trackZeroIndex('Python', 'conditional-else'));
  let trace = page.getByRole('region', { name: 'Programmablauf' });
  for (let i = 0; i < 3; i++) await trace.getByRole('button', { name: 'Schritt weiter' }).click();
  await expect(trace.locator('[aria-current="step"] code')).toContainText("print('Ausverkauft')");
  await expect(trace.locator('.trace-skipped code')).toContainText("print('Verfügbar')");

  await openLesson(page, 'SQL', trackZeroIndex('SQL', 'limit-results'));
  trace = page.getByRole('region', { name: 'Programmablauf' });
  const phase = trace.locator('.trace-phases [aria-current="step"]');
  await trace.getByRole('button', { name: 'Schritt weiter' }).click();
  await expect(phase).toHaveText('FROM');
  await expect(trace.locator('[aria-current="step"] mark')).toHaveText('FROM punkte');
  await trace.getByRole('button', { name: 'Schritt weiter' }).click();
  await expect(phase).toHaveText('SELECT');
  await trace.getByRole('button', { name: 'Schritt weiter' }).click();
  await expect(phase).toHaveText('ORDER BY');
  await trace.getByRole('button', { name: 'Schritt weiter' }).click();
  await expect(phase).toHaveText('LIMIT');
  await expect(trace.locator('.trace-output')).toContainText('Mira 10');
  await expect(trace.getByRole('button', { name: 'Schritt weiter' })).toBeDisabled();
});

test('English trace texts follow the interface language', async ({ page }) => {
  await page.goto('/');
  await page.locator('.topbar .locale-switch').getByRole('button', { name: 'English' }).click();
  await page.getByRole('button', { name: 'Learning paths', exact: true }).click();
  await page.locator('.lesson-list').first().getByRole('button').nth(trackZeroIndex('JavaScript', 'parameters-return')).click();
  const trace = page.getByRole('region', { name: 'Program flow' });
  await trace.getByRole('button', { name: 'Step forward' }).click();
  await expect(trace.locator('[aria-current="step"] mark')).toHaveText('double(4)');
  await expect(trace).toContainText('The call passes the argument 4.');
});

test('prediction gives wrong and correct feedback without hiding the controls', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Erste Lektion starten' }).click();
  const playground = page.locator('.beginner-playground');
  await expect(playground).toContainText('Was gibt das Programm aus?');
  await expect(page.getByRole('textbox', { name: 'Wert für name' })).toBeVisible();
  await expect(playground.getByRole('button', { name: 'Vorhersage prüfen' })).toBeDisabled();

  await page.getByRole('textbox', { name: 'Deine Vorhersage' }).fill('name');
  await playground.getByRole('button', { name: 'Vorhersage prüfen' }).click();
  await expect(playground.getByRole('status')).toHaveText('Nicht ganz — schau dir das Ergebnis an.');
  await expect(playground.locator('.predict-actual')).toHaveText('Ada');

  await playground.getByRole('button', { name: 'Neue Vorhersage' }).click();
  await page.getByRole('textbox', { name: 'Deine Vorhersage' }).fill(' ada ');
  await page.getByRole('textbox', { name: 'Deine Vorhersage' }).press('Enter');
  await expect(playground.getByRole('status')).toHaveText('Richtig — genau so.');

  // Lessons beyond the first five do not ask for a prediction.
  await page.getByRole('button', { name: 'Lektion schließen' }).click();
  await page.getByRole('button', { name: 'Lernpfade' }).click();
  await page.locator('.lesson-list').first().getByRole('button').nth(7).click();
  await expect(page.locator('.beginner-playground')).not.toContainText('Was gibt das Programm aus?');
});

test('JavaScript sandbox runs the snippet in an isolated frame and prints console.log', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Erste Lektion starten' }).click();
  await page.locator('.js-sandbox summary').click();
  const editor = page.getByRole('textbox', { name: 'Code zum Ausprobieren' });
  await expect(editor).toHaveValue(curricula.JavaScript[0].lessons[0].code);
  const output = page.locator('.js-sandbox-console pre');
  await page.getByRole('button', { name: 'Ausführen' }).click();
  await expect(output).toHaveText('Ada');
  await expect(page.locator('iframe')).toHaveCount(0);

  await editor.fill("console.log('Summe', 1 + 2);\nconsole.log([1, 2]);\nlocalStorage.getItem('atelier-notes');");
  await page.getByRole('button', { name: 'Ausführen' }).click();
  await expect(output).toContainText('Summe 3');
  await expect(output).toContainText('[1,2]');
  // The code runs in a worker of an opaque-origin frame, so this page's storage is out of reach.
  await expect(output.locator('.js-sandbox-error')).toContainText('ReferenceError');
  await expect(output.locator('.js-sandbox-error')).toContainText('ohne Webseite');

  await page.getByRole('button', { name: 'Code zurücksetzen' }).click();
  await expect(editor).toHaveValue(curricula.JavaScript[0].lessons[0].code);
  await expect(page.locator('.js-sandbox-note')).toContainText('isoliert');
});

test('the sandbox frame is created with allow-scripts only', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Erste Lektion starten' }).click();
  await page.evaluate(() => {
    (window as unknown as { sandboxes: string[] }).sandboxes = [];
    new MutationObserver(records => records.forEach(record => record.addedNodes.forEach(node => {
      if (node instanceof HTMLIFrameElement) (window as unknown as { sandboxes: string[] }).sandboxes.push(node.getAttribute('sandbox') ?? '');
    }))).observe(document.body, { childList: true });
  });
  await page.locator('.js-sandbox summary').click();
  await page.getByRole('button', { name: 'Ausführen' }).click();
  await expect(page.locator('.js-sandbox-console pre')).toHaveText('Ada');
  expect(await page.evaluate(() => (window as unknown as { sandboxes: string[] }).sandboxes)).toEqual(['allow-scripts']);
});

test('an endless loop in the sandbox times out and the frame is removed', async ({ page }) => {
  // The loop runs in a worker, so the page's timeout fires in every browser.
  await page.goto('/');
  await page.getByRole('button', { name: 'Erste Lektion starten' }).click();
  await page.locator('.js-sandbox summary').click();
  await page.getByRole('textbox', { name: 'Code zum Ausprobieren' }).fill('while (true) {}');
  await page.getByRole('button', { name: 'Ausführen' }).click();
  await expect(page.locator('.js-sandbox [role="alert"]')).toContainText('2 Sekunden', { timeout: 8000 });
  await expect(page.locator('iframe')).toHaveCount(0);
});

test('the sandbox only appears for JavaScript', async ({ page }) => {
  await page.goto('/');
  await page.getByLabel('Programmiersprache wählen', { exact: true }).selectOption('Python');
  await page.getByRole('button', { name: 'Erste Lektion starten' }).click();
  await expect(page.locator('.beginner-playground')).toBeVisible();
  await expect(page.locator('.js-sandbox')).toHaveCount(0);
});

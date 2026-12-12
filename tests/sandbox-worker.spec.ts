import { test, expect, type Page } from '@playwright/test';

test.use({ locale: 'de-DE' });

async function openSandbox(page: Page) {
  await page.goto('/');
  await page.getByRole('button', { name: 'Erste Lektion starten' }).click();
  await page.locator('.js-sandbox summary').click();
}

async function run(page: Page, code: string) {
  await page.getByRole('textbox', { name: 'Code zum Ausprobieren' }).fill(code);
  await page.getByRole('button', { name: 'Ausführen' }).click();
  return page.locator('.js-sandbox-console pre');
}

/** Milliseconds a 100 ms page timer is late; large values mean the page's event loop is blocked. */
async function timerDelay(page: Page) {
  return page.evaluate(() => new Promise<number>(resolve => {
    const start = performance.now();
    setTimeout(() => resolve(performance.now() - start - 100), 100);
  }));
}

test.describe('JavaScript sandbox worker', () => {
  test('an endless loop times out while the page stays responsive', async ({ page }) => {
    await openSandbox(page);
    await run(page, 'while (true) {}');
    await expect(page.locator('.js-sandbox-console pre')).toHaveText('Läuft …');
    // The loop runs on a worker thread, so this page keeps handling timers and clicks.
    const started = Date.now();
    expect(await timerDelay(page)).toBeLessThan(500);
    await page.getByRole('button', { name: 'Code zurücksetzen' }).click();
    await expect(page.getByRole('textbox', { name: 'Code zum Ausprobieren' })).not.toHaveValue('while (true) {}');
    expect(Date.now() - started).toBeLessThan(1500);
    await expect(page.locator('.js-sandbox [role="alert"]')).toContainText('2 Sekunden', { timeout: 4000 });
    await expect(page.locator('iframe')).toHaveCount(0);
  });

  test('a printing endless loop is cut off and still times out', async ({ page }) => {
    await openSandbox(page);
    const output = await run(page, "let n = 0;\nwhile (true) console.log('Zeile', n++);");
    await expect(page.locator('.js-sandbox [role="alert"]')).toContainText('2 Sekunden', { timeout: 4000 });
    expect(await timerDelay(page)).toBeLessThan(500);
    await expect(output.locator('span')).toHaveCount(1001);
    await expect(output.locator('.js-sandbox-error')).toHaveText('Ausgabe gekürzt: Nach 1000 Zeilen wird nichts mehr angezeigt.\n');
    await expect(page.locator('iframe')).toHaveCount(0);
  });

  test('prints sync, timer and promise output in order', async ({ page }) => {
    await openSandbox(page);
    const output = await run(page, [
      "console.log('eins', { a: 1 });",
      "console.warn('warnung');",
      "setTimeout((text) => console.info(text), 50, 'timer');",
      "Promise.resolve('promise').then(console.error);",
      "const id = setInterval(() => { console.log('intervall'); clearInterval(id); }, 10);",
    ].join('\n'));
    await expect(output).toHaveText('eins {"a":1}\nwarnung\npromise\nintervall\ntimer\n');
    await expect(page.locator('iframe')).toHaveCount(0);
  });

  test('reports a thrown error and a syntax error', async ({ page }) => {
    await openSandbox(page);
    let output = await run(page, "console.log('vorher');\nthrow new RangeError('zu groß');");
    await expect(output).toHaveText('vorher\nRangeError: zu groß\n');
    await expect(output.locator('.js-sandbox-error')).toHaveCount(1);
    output = await run(page, 'console.log(');
    await expect(output.locator('.js-sandbox-error')).toContainText('SyntaxError');
  });

  test('page globals give a readable error', async ({ page }) => {
    await openSandbox(page);
    const output = await run(page, "console.log('start');\nconsole.log(document.title);");
    await expect(output.locator('.js-sandbox-error')).toContainText('ReferenceError');
    await expect(output.locator('.js-sandbox-error')).toContainText('document');
    await expect(output.locator('.js-sandbox-error')).toContainText('Hinweis: Der Code läuft ohne Webseite');
    await expect(page.locator('.js-sandbox-note')).toContainText('document, window und localStorage fehlen');
  });

  test('cannot reach localStorage, cookies or the parent page', async ({ page }) => {
    await openSandbox(page);
    await page.evaluate(() => localStorage.setItem('sandbox-secret', 'geheim'));
    const output = await run(page, [
      "try { localStorage.getItem('sandbox-secret'); } catch (error) { console.log('storage', error.name); }",
      "console.log('parent', typeof parent, typeof top);",
      "console.log('origin', self.origin);",
    ].join('\n'));
    await expect(output).toContainText('storage ReferenceError');
    await expect(output).toContainText('parent undefined undefined');
    await expect(output).toContainText('origin null');
    await expect(output).not.toContainText('geheim');
  });

  test('the frame keeps only allow-scripts and is removed after each run', async ({ page }) => {
    await openSandbox(page);
    await page.evaluate(() => {
      (window as unknown as { sandboxes: string[] }).sandboxes = [];
      new MutationObserver(records => records.forEach(record => record.addedNodes.forEach(node => {
        if (node instanceof HTMLIFrameElement) (window as unknown as { sandboxes: string[] }).sandboxes.push(node.getAttribute('sandbox') ?? '');
      }))).observe(document.body, { childList: true });
    });
    const output = await run(page, "console.log('a')");
    await expect(output).toHaveText('a\n');
    await run(page, "console.log('b')");
    await expect(output).toHaveText('b\n');
    expect(await page.evaluate(() => (window as unknown as { sandboxes: string[] }).sandboxes)).toEqual(['allow-scripts', 'allow-scripts']);
    await expect(page.locator('iframe')).toHaveCount(0);
  });

  test('a new run replaces a running one and closing the lesson stops it', async ({ page }) => {
    await openSandbox(page);
    await run(page, 'while (true) {}');
    await expect(page.locator('iframe')).toHaveCount(1);
    const output = await run(page, "console.log('neu')");
    await expect(output).toHaveText('neu\n');
    await expect(page.locator('.js-sandbox [role="alert"]')).toHaveCount(0);
    await run(page, 'while (true) {}');
    await page.getByRole('button', { name: 'Lektion schließen' }).click();
    await expect(page.locator('iframe')).toHaveCount(0);
  });
});

import { test, expect, type Page } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { lessonKey } from '../src/curriculum';
import { curricula } from '../src/curriculum/all';

const wcagTags = ['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'];
const viewports = { desktop: { width: 1366, height: 900 }, mobile: { width: 390, height: 844 } };

type Copy = { start: string; skip: string; editor: string; sandbox: string };
const copy: Record<'de' | 'en', Copy> = {
  de: { start: 'Erste Lektion starten', skip: 'Überspringen', editor: 'Notizen oder Code bearbeiten', sandbox: 'Selbst ausprobieren' },
  en: { start: 'Start the first lesson', skip: 'Skip', editor: 'Edit notes or code', sandbox: 'Try it yourself' },
};

async function home(page: Page, lang: 'de' | 'en' = 'de') {
  await page.goto('/');
  await expect(page.getByRole('button', { name: copy[lang].start })).toBeVisible();
}

const nav = (page: Page, name: string) => page.locator('.main-nav').getByRole('button', { name: new RegExp(name) }).click();

async function openLesson(page: Page, lang: 'de' | 'en') {
  const text = copy[lang];
  await home(page, lang);
  await page.getByRole('button', { name: text.start }).click();
  const dialog = page.getByRole('dialog');
  await dialog.locator('.beginner-playground').getByRole('button', { name: text.skip }).click();
  await dialog.getByRole('button', { name: text.editor }).click();
  await expect(dialog.locator('.cm-editor, .notes-editor').first()).toBeVisible();
  await dialog.locator('summary', { hasText: text.sandbox }).click();
  await expect(dialog.locator('.js-sandbox')).toHaveAttribute('open', '');
}

/** Each state leaves the page in a configuration whose rendered content is audited. */
const states: Record<string, (page: Page) => Promise<void>> = {
  overview: page => home(page),
  paths: async page => { await home(page); await nav(page, 'Lernpfade'); await expect(page.locator('.lesson-list button').first()).toBeVisible(); },
  lab: async page => { await home(page); await nav(page, 'Übungslabor'); await expect(page.locator('.run-help')).toBeVisible(); },
  vocabCard: async page => {
    await home(page); await nav(page, 'Vokabeln');
    await expect(page.getByRole('button', { name: 'Antwort zeigen' })).toBeVisible();
  },
  vocab: async page => {
    await home(page); await nav(page, 'Vokabeln');
    await page.getByRole('button', { name: 'Antwort zeigen' }).click();
    await expect(page.getByRole('button', { name: 'Gewusst' })).toBeVisible();
  },
  diff: async page => {
    await home(page); await nav(page, 'Diff-Betrachter');
    await page.getByRole('button', { name: /^Zeile 3(?!\d)/ }).click();
    await page.getByRole('button', { name: 'Prüfen', exact: true }).click();
    await expect(page.getByRole('status')).toContainText('Änderungen richtig eingeordnet');
  },
  agentSessions: async page => { await home(page); await nav(page, 'Agent-Labor'); await expect(page.getByRole('tab', { name: 'Sitzungen' })).toHaveAttribute('aria-selected', 'true'); },
  agentPatterns: async page => {
    await home(page); await nav(page, 'Agent-Labor');
    await page.getByRole('tab', { name: 'Muster' }).click();
    await page.locator('.agent-pattern summary').first().click();
    await expect(page.locator('.agent-pattern[open]')).toHaveCount(1);
  },
  cli: async page => {
    await home(page); await nav(page, 'CLI-Wörterbuch');
    const toggle = page.getByRole('button', { name: /git reset --hard/ });
    await toggle.click();
    await expect(toggle).toHaveAttribute('aria-expanded', 'true');
  },
  notes: async page => {
    const key = lessonKey('JavaScript', curricula.JavaScript[0].lessons[0].id);
    await page.addInitScript(k => localStorage.setItem('atelier-notes', JSON.stringify({ [k]: 'Meine Notiz zu Variablen.' })), key);
    await home(page); await nav(page, 'Meine Notizen');
    await expect(page.locator('.note-card')).toHaveCount(1);
  },
  lesson: page => openLesson(page, 'de'),
};

const englishStates: Record<string, (page: Page) => Promise<void>> = {
  overview: page => home(page, 'en'),
  lesson: page => openLesson(page, 'en'),
};

async function axeViolations(page: Page) {
  const { violations } = await new AxeBuilder({ page }).withTags(wcagTags).analyze();
  return violations.flatMap(v => v.nodes.map(n => `${v.id}: ${n.target.join(' ')} — ${n.failureSummary?.split('\n').slice(1).join(' ').trim()}`));
}

/** Visible text rendered below 12px, as "tag.classes: size 'text'". */
function tinyText(page: Page) {
  return page.evaluate(() => {
    const found: string[] = [];
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    for (let node = walker.nextNode(); node; node = walker.nextNode()) {
      const text = node.textContent?.trim();
      const element = node.parentElement;
      if (!text || !element) continue;
      const size = parseFloat(getComputedStyle(element).fontSize);
      if (size >= 12) continue;
      const rect = element.getBoundingClientRect();
      if (!element.checkVisibility({ opacityProperty: true, visibilityProperty: true }) || rect.width <= 1 || rect.height <= 1) continue;
      found.push(`${element.tagName.toLowerCase()}.${[...element.classList].join('.')}: ${size}px '${text.slice(0, 30)}'`);
    }
    return found;
  });
}

const horizontalOverflow = (page: Page) => page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);

for (const [viewportName, viewport] of Object.entries(viewports)) {
  test.describe(`${viewportName} German`, () => {
    test.use({ viewport, locale: 'de-DE' });
    for (const [name, open] of Object.entries(states)) {
      test(`${name} has no WCAG 2.2 AA violations, no text below 12px and no horizontal scroll`, async ({ page }) => {
        await open(page);
        expect.soft(await axeViolations(page)).toEqual([]);
        expect.soft(await tinyText(page)).toEqual([]);
        expect.soft(await horizontalOverflow(page)).toBeLessThanOrEqual(0);
      });
    }
  });

  test.describe(`${viewportName} English`, () => {
    test.use({ viewport, locale: 'en-US' });
    for (const [name, open] of Object.entries(englishStates)) {
      test(`${name} has no WCAG 2.2 AA violations and no text below 12px`, async ({ page }) => {
        await open(page);
        expect.soft(await axeViolations(page)).toEqual([]);
        expect.soft(await tinyText(page)).toEqual([]);
        expect.soft(await horizontalOverflow(page)).toBeLessThanOrEqual(0);
      });
    }
  });
}

test.describe('tablet layout', () => {
  test.use({ viewport: { width: 768, height: 1024 }, locale: 'de-DE' });
  test('overview and paths fit without horizontal scrolling', async ({ page }) => {
    await home(page);
    expect(await horizontalOverflow(page)).toBeLessThanOrEqual(0);
    await nav(page, 'Lernpfade');
    expect(await horizontalOverflow(page)).toBeLessThanOrEqual(0);
  });
});

test.describe('keyboard and media preferences', () => {
  test.use({ locale: 'de-DE', viewport: viewports.desktop });

  test('the search field shows a visible focus ring when reached by keyboard', async ({ page }) => {
    await home(page);
    const box = page.locator('.search-box');
    const ring = () => box.evaluate(element => { const s = getComputedStyle(element); return { style: s.outlineStyle, width: parseFloat(s.outlineWidth), color: s.outlineColor }; });
    expect((await ring()).style).toBe('none');
    const input = page.getByLabel('Lektionen suchen');
    for (let i = 0; i < 40 && !(await input.evaluate(element => element === document.activeElement)); i++) await page.keyboard.press('Tab');
    await expect(input).toBeFocused();
    const focused = await ring();
    expect(focused.style).toBe('solid');
    expect(focused.width).toBeGreaterThanOrEqual(2);
    // The theme green #3f7255 reaches at least 3:1 against the light top bar and the field background.
    expect(focused.color).toBe('rgb(63, 114, 85)');
  });

  test('fonts are self-hosted: no request reaches Google Fonts and all four families load', async ({ page }) => {
    const external: string[] = [];
    page.on('request', request => { if (/fonts\.(googleapis|gstatic)\.com/.test(request.url())) external.push(request.url()); });
    await home(page);
    const loaded = await page.evaluate(async () => {
      await document.fonts.ready;
      const fonts = ['400 16px "DM Sans"', '700 16px "DM Sans"', '400 16px "DM Mono"', '500 16px "DM Mono"', '600 16px Manrope', '800 16px Manrope', 'italic 400 16px Gelasio'];
      const entries = await Promise.all(fonts.map(async font => [font, (await document.fonts.load(font, 'Code')).length > 0 && document.fonts.check(font, 'Code')] as const));
      return Object.fromEntries(entries);
    });
    expect(loaded).toEqual(Object.fromEntries(Object.keys(loaded).map(font => [font, true])));
    expect(Object.keys(loaded)).toHaveLength(7);
    // The italic accent of the overview heading renders in the self-hosted serif, not a system fallback.
    expect(await page.locator('.welcome-row h1 em').evaluate(element => getComputedStyle(element).fontFamily)).toMatch(/^Gelasio,/);
    expect(external).toEqual([]);
  });

  const longestTransition = (page: Page, selector: string) => page.locator(selector).first().evaluate(element => {
    const style = getComputedStyle(element);
    const toMs = (value: string) => parseFloat(value) * (value.trim().endsWith('ms') ? 1 : 1000);
    return Math.max(...`${style.transitionDuration},${style.animationDuration}`.split(',').map(toMs));
  });

  test('reduced motion removes transitions and animations', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await home(page);
    for (const selector of ['.continue-button', '.locale-switch button', '.track-card', '.nav-item']) {
      expect(await longestTransition(page, selector), selector).toBeLessThan(1);
    }
  });

  test('without the reduced-motion preference, transitions stay', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'no-preference' });
    await home(page);
    expect(await longestTransition(page, '.locale-switch button')).toBeGreaterThan(100);
  });
});

/** Per nav button: the text a sighted user sees, its smallest font size, the button height and whether the text fits. */
const navItems = (page: Page) => page.locator('.main-nav .nav-item').evaluateAll(buttons => buttons.map(button => {
  const visible: { text: string; size: number; fits: boolean }[] = [];
  const walker = document.createTreeWalker(button, NodeFilter.SHOW_TEXT);
  for (let node = walker.nextNode(); node; node = walker.nextNode()) {
    const element = node.parentElement!;
    const rect = element.getBoundingClientRect();
    if (!node.textContent?.trim() || !element.checkVisibility({ opacityProperty: true, visibilityProperty: true }) || rect.width <= 1 || rect.height <= 1) continue;
    visible.push({ text: node.textContent.trim(), size: parseFloat(getComputedStyle(element).fontSize), fits: element.scrollWidth <= element.clientWidth + 1 && rect.right <= button.getBoundingClientRect().right + 1 });
  }
  return { visible, height: button.getBoundingClientRect().height, current: button.getAttribute('aria-current') };
}));

for (const [lang, locale, labels] of [
  ['de', 'de-DE', ['Übersicht', 'Lernpfade', 'Übungslabor', 'Vokabeln', 'Diff-Betrachter', 'Agent-Labor', 'CLI-Wörterbuch', 'Meine Notizen']],
  ['en', 'en-US', ['Overview', 'Learning paths', 'Practice lab', 'Vocabulary', 'Diff reviewer', 'Agent lab', 'CLI guide', 'My notes']],
] as const) {
  test.describe(`mobile navigation rail (${lang})`, () => {
    test.use({ viewport: viewports.mobile, locale });

    test('every page has a visible text label of at least 12px inside a 44px tall target, named by its full label', async ({ page }) => {
      await home(page, lang);
      const nav = page.locator('.main-nav');
      for (const label of labels) await expect(nav.getByRole('button', { name: label, exact: true })).toBeVisible();
      const items = await navItems(page);
      expect(items).toHaveLength(labels.length);
      items.forEach((item, i) => {
        expect(item.visible.length, labels[i]).toBeGreaterThan(0);
        for (const text of item.visible) {
          expect(text.size, `${labels[i]}: ${text.text}`).toBeGreaterThanOrEqual(12);
          expect(text.fits, `${labels[i]}: '${text.text}' is clipped`).toBe(true);
          // WCAG 2.5.3 Label in Name: the visible short label is part of the accessible name.
          expect(labels[i].toLocaleLowerCase(lang)).toContain(text.text.toLocaleLowerCase(lang));
        }
        expect(item.height, labels[i]).toBeGreaterThanOrEqual(44);
      });
      // The rail itself never scrolls sideways.
      expect(await page.locator('.sidebar').evaluate(element => element.scrollWidth - element.clientWidth)).toBeLessThanOrEqual(0);
    });
  });
}

test.describe('navigation semantics and icons', () => {
  test.use({ locale: 'de-DE' });

  for (const [name, viewport] of Object.entries(viewports)) {
    test(`${name}: icons are aria-hidden SVGs of one size, and the active page keeps aria-current`, async ({ page }) => {
      await page.setViewportSize(viewport);
      await home(page);
      const icons = await page.locator('.main-nav .nav-item').evaluateAll(buttons => buttons.map(button => {
        const svg = button.querySelectorAll('svg');
        const rect = svg[0]?.getBoundingClientRect();
        return { svgs: svg.length, hidden: svg[0]?.getAttribute('aria-hidden'), width: rect?.width, height: rect?.height, stroke: svg[0] && getComputedStyle(svg[0]).strokeWidth };
      }));
      expect(icons).toHaveLength(8);
      for (const icon of icons) expect(icon).toEqual({ svgs: 1, hidden: 'true', width: 20, height: 20, stroke: '1.75px' });
      // No glyph characters remain: the visible text of each button is a label only.
      expect(await page.locator('.main-nav .nav-icon').evaluateAll(icons => icons.every(icon => !icon.textContent?.trim()))).toBe(true);

      const nav = page.locator('.main-nav');
      await expect(nav.locator('[aria-current="page"]')).toHaveCount(1);
      await expect(nav.getByRole('button', { name: 'Übersicht' })).toHaveAttribute('aria-current', 'page');
      // Keyboard: focus a nav button and activate it with Enter.
      await nav.getByRole('button', { name: 'Vokabeln' }).focus();
      await page.keyboard.press('Enter');
      await expect(nav.getByRole('button', { name: 'Vokabeln' })).toHaveAttribute('aria-current', 'page');
      await expect(nav.locator('[aria-current="page"]')).toHaveCount(1);
      await expect(page.getByRole('heading', { level: 1, name: 'Vokabeln' })).toBeVisible();
    });
  }
});

test.describe('one monospace family for code', () => {
  test.use({ locale: 'de-DE', viewport: viewports.desktop });

  const monoFamilies = (page: Page) => page.evaluate(() => {
    const selectors = ['.syntax-block', '.syntax-block code', '.cm-content', '.cm-gutters', '.js-sandbox textarea', '.js-sandbox-console pre', '.error-lines code', '.error-message', '.trace-source code', '.cli-card-toggle code', '.diff-row', '.diff-input', '.agent-command', '.run-help pre', '.editor-heading span', '.lesson-list-number', 'code', 'pre', 'kbd'];
    const found: Record<string, string> = {};
    for (const selector of selectors) for (const element of document.querySelectorAll(selector)) found[selector] = getComputedStyle(element).fontFamily;
    return found;
  });

  test('code blocks, the editor and inline code all use the --font-mono stack', async ({ page }) => {
    const seen: Record<string, string> = {};
    await openLesson(page, 'de');
    Object.assign(seen, await monoFamilies(page));
    await page.getByRole('dialog').getByRole('button', { name: 'Lektion schließen' }).click();
    for (const target of ['Übungslabor', 'CLI-Wörterbuch', 'Diff-Betrachter', 'Agent-Labor', 'Lernpfade']) {
      await nav(page, target);
      if (target === 'Übungslabor') await expect(page.locator('.cm-editor')).toBeVisible();
      Object.assign(seen, await monoFamilies(page));
    }
    const token = await page.evaluate(() => getComputedStyle(document.documentElement).getPropertyValue('--font-mono').trim());
    expect(token).toMatch(/^'DM Mono'/);
    // Every kind of code seen on the way renders with the same family list, led by DM Mono.
    for (const selector of ['.syntax-block', '.cm-content', '.cm-gutters', '.js-sandbox textarea', '.trace-source code', '.cli-card-toggle code', '.diff-row', '.agent-command', '.lesson-list-number']) expect(seen[selector], selector).toBeDefined();
    expect(new Set(Object.values(seen)), JSON.stringify(seen, null, 1)).toEqual(new Set([Object.values(seen)[0]]));
    expect(Object.values(seen)[0]).toMatch(/^"DM Mono", /);
  });
});

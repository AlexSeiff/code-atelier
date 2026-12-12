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
      // font-size:0 hides labels in the collapsed mobile sidebar; that text is not rendered.
      if (size === 0 || size >= 12) continue;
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

  test('fonts are self-hosted: no request reaches Google Fonts and all three families load', async ({ page }) => {
    const external: string[] = [];
    page.on('request', request => { if (/fonts\.(googleapis|gstatic)\.com/.test(request.url())) external.push(request.url()); });
    await home(page);
    const loaded = await page.evaluate(async () => {
      await document.fonts.ready;
      const fonts = ['400 16px "DM Sans"', '700 16px "DM Sans"', '400 16px "DM Mono"', '500 16px "DM Mono"', '600 16px Manrope', '800 16px Manrope'];
      const entries = await Promise.all(fonts.map(async font => [font, (await document.fonts.load(font, 'Code')).length > 0 && document.fonts.check(font, 'Code')] as const));
      return Object.fromEntries(entries);
    });
    expect(loaded).toEqual(Object.fromEntries(Object.keys(loaded).map(font => [font, true])));
    expect(Object.keys(loaded)).toHaveLength(6);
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

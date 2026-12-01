// Stable screenshots (prompt 026, stage 2): shared by the visual regression (specs/visual.spec.ts) and the posters of
// the training live demos (specs/posters.spec.ts) – both come from the same steps.
import { fileURLToPath } from 'node:url';
import type { Page } from '@playwright/test';

export type Theme = 'light' | 'dark';
export const THEMES: Theme[] = ['light', 'dark'];

/** The viewport of every screenshot – the size the posters of the training have always had. */
export const SHOT_VIEWPORT = { width: 1440, height: 1000 };

/**
 * Baselines are kept per platform (fonts and anti-aliasing differ), like `perf/baseline.json` of prompt 021:
 * `linux-ci` in CI (Ubuntu), `macos-local` on a Mac. `E2E_BASELINE` overrides (e.g. a second machine).
 */
export const BASELINE_PLATFORM = process.env.E2E_BASELINE
  ?? (process.env.CI ? 'linux-ci' : process.platform === 'darwin' ? 'macos-local' : `${process.platform}-local`);

export const BASELINE_DIR = fileURLToPath(new URL(`./baselines/${BASELINE_PLATFORM}/`, import.meta.url));

/**
 * Makes a page reproducible **before** it loads: theme of the website (`localStorage.theme` → `html[data-theme]`)
 * and a seeded `Math.random` (demo data that is generated at random is the same in every run). It also notes for
 * every table whether the web font was there when the table was built – see `tablesBuiltBeforeFont`.
 *
 * No fake clock on purpose (`page.clock.install` / `setFixedTime`): the core measures with `Date.now()` (throttle,
 * double click, "no context menu in the first 50 ms") and works in animation frames. A frozen clock swallows the
 * context menu of a poster; the emulated `requestAnimationFrame` of a running fake clock ended the range selection of
 * a drag too early in 10 of 30 runs under load (0 of 30 with the real clock). None of the pictures shows today's date.
 */
export async function prepareStablePage(page: Page, theme: Theme): Promise<void> {
  await page.emulateMedia({ colorScheme: theme, reducedMotion: 'reduce' });
  await page.addInitScript(t => {
    localStorage.setItem('theme', t);
    let seed = 0x2f6e2b1;                              // mulberry32
    Math.random = () => {
      seed = (seed + 0x6d2b79f5) | 0;
      let x = Math.imul(seed ^ (seed >>> 15), 1 | seed);
      x = (x + Math.imul(x ^ (x >>> 7), 61 | x)) ^ x;
      return ((x ^ (x >>> 14)) >>> 0) / 4294967296;
    };

    // A table measures texts while it is built (width of the row number column, auto width). Built before the web
    // font is loaded, it measures the fallback font: 83 instead of 85 px for the row numbers of the showcase "large".
    // The observer runs in the microtask after the script that built the table – the fonts cannot change in between.
    const state = { tables: 0, late: 0 };
    (window as unknown as { __geFontCheck: typeof state }).__geFontCheck = state;
    const seen = new WeakSet<Element>();
    new MutationObserver(() => {
      document.querySelectorAll('.ge-table').forEach(host => {
        if (seen.has(host)) return;
        seen.add(host);
        const style = getComputedStyle(host);
        state.tables++;
        if (!document.fonts.check(`${style.fontSize} ${style.fontFamily}`)) state.late++;
      });
    }).observe(document, { subtree: true, childList: true, attributes: true, attributeFilter: ['class'] });
  }, theme);
}

/** Tables of the current document that were built before their web font was loaded (0 = every text was measured right). */
export function tablesBuiltBeforeFont(page: Page): Promise<number> {
  return page.evaluate(() => (window as unknown as { __geFontCheck?: { late: number } }).__geFontCheck?.late ?? 0);
}

/** Resolves when the web fonts the page uses are loaded. */
export function fontsReady(page: Page): Promise<void> {
  return page.evaluate(() => document.fonts.ready.then(() => undefined));
}

const FONT_LOADS = 5;

/**
 * Opens a page whose table builds itself while loading, and makes sure the table measured its texts with the web font.
 * On the first load the font usually arrives after the table is built; the page is then loaded again (the font comes
 * from the cache) until no table was built too early. Loading twice without looking was not enough: under load the
 * cached font lost the race, too (1 of 30 pictures after a full `ci:local --e2e`, 25,527 pixels off).
 */
export async function gotoWithFonts(page: Page, url: string): Promise<void> {
  await page.goto(url, { waitUntil: 'networkidle' });
  for (let load = 1; await tablesBuiltBeforeFont(page) > 0; load++) {
    if (load === FONT_LOADS) {
      throw new Error(`${url}: the table was built before its web font was loaded in ${FONT_LOADS} of ${FONT_LOADS} loads `
        + '– its column widths are measured with the fallback font, the picture would differ.');
    }
    await fontsReady(page);
    await page.reload({ waitUntil: 'networkidle' });
  }
}

/**
 * Right before the picture: web fonts are there, nothing is hovered – and no table of the page was built before its
 * font (a clear error instead of a picture that is a few pixels off).
 */
export async function settle(page: Page): Promise<void> {
  await fontsReady(page);
  const late = await tablesBuiltBeforeFont(page);
  if (late > 0) throw new Error(`${late} table(s) were built before the web font was loaded – open the page with gotoWithFonts()`);
  await page.mouse.move(5, 5);
}

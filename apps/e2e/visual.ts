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
 * and a seeded `Math.random` (demo data that is generated at random is the same in every run).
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
  }, theme);
}

/**
 * Opens a page whose table builds itself while loading – twice. On the first load the web font may arrive after the
 * table has measured its texts (width of the row number column: 1 px off in 5 of 30 runs under load); on the second
 * load the font comes from the cache.
 */
export async function gotoWithFonts(page: Page, url: string): Promise<void> {
  await page.goto(url, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready.then(() => undefined));
  await page.reload({ waitUntil: 'networkidle' });
}

/** After the page has loaded: web fonts are there, nothing is hovered. */
export async function settle(page: Page): Promise<void> {
  await page.evaluate(() => document.fonts.ready.then(() => undefined));
  await page.mouse.move(5, 5);
}

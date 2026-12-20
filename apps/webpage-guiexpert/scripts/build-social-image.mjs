#!/usr/bin/env node
// Renders scripts/social/social.html to public/social.jpg – the og:image of every page (layouts/IndexLayout.astro).
//
//   pnpm --filter webpage-guiexpert social:image
//
// 1200 × 630 CSS pixels (the usual size of a link preview), rendered at factor 2 for sharp text.
// Playwright comes from apps/e2e (the website itself has no browser dependency).
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const require = createRequire(join(here, '../../e2e/package.json'));
const { chromium } = require('@playwright/test');

const browser = await chromium.launch();
try {
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 2 });
  await page.goto(pathToFileURL(join(here, 'social/social.html')).href);
  await page.evaluate(() => document.fonts.ready);
  await page.waitForFunction(() => Array.from(document.images).every(img => img.complete && img.naturalWidth > 0));
  const out = join(here, '../public/social.jpg');
  await page.screenshot({ path: out, type: 'jpeg', quality: 88 });
  console.log('written', out);
} finally {
  await browser.close();
}

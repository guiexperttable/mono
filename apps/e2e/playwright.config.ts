// E2E smoke tests of the built apps (prompt 026, design prompts/026-e2e-playwright.design.md).
//
//   pnpm test:e2e            Chromium + Firefox against the dists (serve-dist.mjs) + project angular-dev (ng serve)
//   pnpm test:e2e:build      builds everything the tests open (core, demo models, ng22, website, demo apps)
//   E2E_WEBKIT=1             also WebKit
//   E2E_SKIP_FIREFOX=1       without Firefox
//   E2E_FIREFOX=installed    the installed Firefox (WebDriver BiDi, channel "moz-firefox") – default on macOS when
//                            /Applications/Firefox.app exists; E2E_FIREFOX=bundled = Playwright's Firefox (CI)
//   E2E_DEV=1                the dev servers instead of the dists (local only)
//
// Three more projects, each only in its own mode (E2E_MODE) – never part of `pnpm test:e2e`:
//   pnpm test:e2e:visual     E2E_MODE=visual   screenshots against baselines/<platform>/ (specs/visual.spec.ts)
//   pnpm test:e2e:update     … and rewrite the baselines of this platform
//   pnpm screenshots:training E2E_MODE=posters the posters of the training live demos (specs/posters.spec.ts)
//   pnpm record:video <slug> E2E_MODE=video    one episode of the video series (recordings/<slug>.rec.ts)
//
// Core behaviour → Vitest (packages/table); built apps → Playwright (this package).
import { existsSync } from 'node:fs';
import { defineConfig, devices } from '@playwright/test';
import { APPS, HEALTH_PORT, ANGULAR_DEV_PORT } from './apps.mjs';
import { BASELINE_PLATFORM, SHOT_VIEWPORT } from './visual.ts';
import { videoFormat } from './recordings/video-format.ts';

const CI = !!process.env.CI;
/** `smoke` = the tests of `pnpm test:e2e`; every other mode runs exactly one project against the dists. */
const MODE = (process.env.E2E_MODE ?? 'smoke') as 'smoke' | 'visual' | 'posters' | 'video';
const DEV = !!process.env.E2E_DEV;
const WEBKIT = !!process.env.E2E_WEBKIT;
const FIREFOX = !process.env.E2E_SKIP_FIREFOX;
/**
 * Playwright's own Firefox 157 (1.64) does not start on macOS 27.2 ("Could not find profile folder", Nov. 2026). There
 * the installed Firefox runs instead, driven over WebDriver BiDi (channel "moz-firefox", path /Applications/Firefox.app).
 * CI (Ubuntu) keeps Playwright's Firefox.
 */
const INSTALLED_FIREFOX = '/Applications/Firefox.app/Contents/MacOS/firefox';
const FIREFOX_MODE = process.env.E2E_FIREFOX
  ?? (process.platform === 'darwin' && existsSync(INSTALLED_FIREFOX) ? 'installed' : 'bundled');
/**
 * Without trace: Playwright 1.64 copies BiDi console arguments into the trace without a cycle check
 * (`visitTraceEvent`) – a page that logs an object with cycles (`console.debug(shortcutService)`) ends the test with
 * "RangeError: Maximum call stack size exceeded". Screenshots on failure stay.
 */
const firefoxChannel = FIREFOX_MODE === 'installed' ? { channel: 'moz-firefox', trace: 'off' as const } : {};
/** test:e2e:website does not need `ng serve` (~15 s start). */
const ANGULAR_DEV = MODE === 'smoke' && !process.env.E2E_SKIP_ANGULAR_DEV;

const use = {
  viewport: { width: 1280, height: 800 },
  reducedMotion: 'reduce' as const,
  trace: 'retain-on-failure' as const,
  screenshot: 'only-on-failure' as const,
};
const SMOKE = /specs\/(website|showcases|training|table-demo|framework-demos|targets)\.spec\.ts/;

const staticServer = {
  command: 'node serve-dist.mjs',
  url: `http://127.0.0.1:${HEALTH_PORT}/`,
  reuseExistingServer: !CI,
  timeout: 30_000,
};
// APPS[0] is the website. `astro dev` (Astro 7) detaches into the background when it sees an AI agent (CLAUDECODE,
// AI_AGENT) – Playwright then reports "Process from config.webServer exited early" and the server is left running.
const devServers = APPS.map(a => ({
  command: a.dev,
  env: { CLAUDECODE: '', AI_AGENT: '' },
  cwd: '../..',
  url: `http://localhost:${a.port}/`,
  reuseExistingServer: true,
  timeout: 120_000,
}));
const angularDevServer = {
  command: `pnpm --filter angular-table-demo start --port ${ANGULAR_DEV_PORT}`,
  cwd: '../..',
  url: `http://localhost:${ANGULAR_DEV_PORT}/`,
  reuseExistingServer: !CI,
  timeout: 180_000,
};

/**
 * Screenshots and recordings run against the dists. One exception: the posters with E2E_DEV=1 use the dev server of
 * the website – the first poster of a new <Figure> (its production build fails without the picture).
 */
const servers = MODE === 'smoke' ? (DEV ? devServers : [staticServer])
  : MODE === 'posters' && DEV ? devServers.slice(0, 1) : [staticServer];

/** Screenshots (visual regression and posters): one viewport, one device pixel per CSS pixel, no motion. */
const shots = { ...devices['Desktop Chrome'], ...use, viewport: SHOT_VIEWPORT, deviceScaleFactor: 1 };
const video = videoFormat();

const smokeProjects = [
  { name: 'chromium', testMatch: SMOKE, use: { ...devices['Desktop Chrome'], ...use } },
  ...(FIREFOX ? [{ name: 'firefox', testMatch: SMOKE, use: { ...devices['Desktop Firefox'], ...use, ...firefoxChannel } }] : []),
  ...(WEBKIT ? [{ name: 'webkit', testMatch: SMOKE, use: { ...devices['Desktop Safari'], ...use } }] : []),
  // the "two Angular versions in the Vite pre-bundle" bug (CLAUDE.md §2) only shows in `ng serve`
  ...(ANGULAR_DEV ? [{ name: 'angular-dev', testMatch: /specs\/angular-dev\.spec\.ts/, use: { ...devices['Desktop Chrome'], ...use } }] : []),
];
const modeProjects = {
  smoke: smokeProjects,
  visual: [{ name: 'visual', testMatch: /specs\/visual\.spec\.ts/, use: shots }],
  posters: [{ name: 'posters', testMatch: /specs\/posters\.spec\.ts/, use: shots }],
  // a recording: one worker, no retry, real motion, a fixed frame (video-format.ts)
  video: [{
    name: 'video', testDir: './recordings', testMatch: /\.rec\.ts$/, timeout: 180_000, retries: 0,
    use: {
      // the zoom is the scale factor of the browser, the window is the viewport (recordings/video-format.ts)
      browserName: 'chromium' as const, viewport: null, launchOptions: { args: video.launchArgs },
      reducedMotion: 'no-preference' as const, video: { mode: 'on' as const, size: video.size },
      trace: 'off' as const, screenshot: 'off' as const,
    },
  }],
};

export default defineConfig({
  testDir: './specs',
  // baselines/<platform>/<name>.png – per platform like perf/baseline.json (fonts and anti-aliasing differ)
  snapshotPathTemplate: `./baselines/${BASELINE_PLATFORM}/{arg}{ext}`,
  outputDir: './test-results',
  timeout: 30_000,
  expect: {
    timeout: 10_000,
    toHaveScreenshot: { maxDiffPixelRatio: 0.001, animations: 'disabled', caret: 'hide', scale: 'css' },
  },
  fullyParallel: MODE !== 'video',
  ...(MODE === 'video' ? { workers: 1 } : {}),
  forbidOnly: CI,
  retries: CI ? 1 : 0,
  reporter: CI ? [['list'], ['html', { open: 'never' }], ['github']] : [['list'], ['html', { open: 'never' }]],
  globalSetup: './global-setup.ts',
  webServer: [...servers, ...(ANGULAR_DEV ? [angularDevServer] : [])],
  projects: modeProjects[MODE],
});

# E2E – the built apps in a real browser (Playwright)

Smoke tests (stage 1), visual regression and training posters (stage 2), video recordings (stage 3).

Prompt 026, design `prompts/026-e2e-playwright.design.md`. **Core behaviour → Vitest** (`packages/table`, ~930 browser
specs in the same context as the table); **built apps → Playwright** (this package): does every page of the website and
every demo app show a table – without console errors, failed or foreign requests?

## Commands (repository root)

| Purpose | Command |
|---|---|
| Build everything the tests open (core, demo models, Angular 22, website, demo apps) | `pnpm test:e2e:build` (or `pnpm build:all`) |
| All smoke tests: Chromium + Firefox + project `angular-dev` (`ng serve`) | `pnpm test:e2e` (~35 s with Chromium only, ng serve start included) |
| Website only (showcases, training, top-level pages) / demos only | `pnpm test:e2e:website` / `pnpm test:e2e:demos` |
| Also WebKit / without Firefox (`E2E_FIREFOX=installed\|bundled` picks the Firefox) | `E2E_WEBKIT=1 pnpm test:e2e` / `E2E_SKIP_FIREFOX=1 pnpm test:e2e` |
| Dev servers instead of the dists (local only) | `E2E_DEV=1 pnpm test:e2e` |
| One test, report of the last run | `pnpm --filter e2e exec playwright test -g "showcase large"`, `pnpm --filter e2e report` |
| In the local pipeline | `pnpm ci:local --e2e` (last step, after `build:all`) |
| Visual regression: compare / rewrite the baselines of this platform | `pnpm test:e2e:visual` (~15 s) / `pnpm test:e2e:update` |
| Posters of the training live demos | `pnpm screenshots:training` (~40 s; one demo: `-g "poster sorting"`) |
| Record an episode of the video series | `pnpm record:video <NN-slug>` (`--landscape`, `--scale <n>`, `--no-mp4`) |

`pnpm test:e2e` does **not** build: `global-setup.ts` stops with the command if a dist is missing. Browsers: the
Playwright 1.64 browsers of the Vitest tests (`pnpm --filter e2e exec playwright install chromium firefox webkit`).

**Firefox on macOS:** Playwright's own Firefox 157 (1.64) does not start on macOS 27.2 (“Could not find profile
folder”, Nov. 2026). On a Mac with `/Applications/Firefox.app` the project `firefox` therefore drives the **installed**
Firefox over WebDriver BiDi (channel `moz-firefox`, automatic); `E2E_FIREFOX=bundled` forces Playwright's Firefox,
`E2E_FIREFOX=installed` the installed one. CI (Ubuntu) keeps Playwright's Firefox. The installed Firefox runs without
trace: Playwright 1.64 copies BiDi console arguments into the trace without a cycle check – a page that logs an
object with cycles ends the test with “Maximum call stack size exceeded” (screenshots on failure stay).

## What is tested

| Spec | Targets (generated, `targets.ts`) | Checks |
|---|---|---|
| `showcases.spec.ts` | every `src/pages/showcase/*/` – `run` and `info` | table with rows/overlay, wheel → other rows, click → focus |
| `training.spec.ts` | every `src/pages/training/*.astro` with `?demos` | every `<LiveDemo>` started (`data-ready`), no „error:“, one table each; free links → 200 |
| `website.spec.ts` | the top-level pages (`/`, `/showcase/`, `/whats-new/` …) | loads |
| `table-demo.spec.ts` | `apps/table-demo/*.html` | all tables show rows/overlay + interaction |
| `framework-demos.spec.ts` | every app of `apps.mjs` + routes of `angular-table-demo` (`routerLink`) and `vue3-multi-demo` (`demos.ts`) | tables; Angular: exactly one `[ng-version]` with the expected major |
| `angular-dev.spec.ts` | `angular-table-demo` in `ng serve` (Chromium) | the Vite pre-bundle of the dev server (two Angular versions = empty page, CLAUDE.md §2) |
| `targets.spec.ts` | – | no app/chapter drops out of the list, every exception names a target |

Every test has the **guard** (`fixtures.ts`, auto fixture): `pageerror`, `console.error`, `console.warn` (except
`ALLOWED_WARNINGS`), own responses ≥ 400, failed requests and requests to **foreign hosts** (aborted) fail the test.

**A new page is tested automatically** – showcase, chapter, `table-demo/*.html`, Angular/Vue route. A new app under
`apps/` goes into `apps.mjs` (port, dist) – `targets.spec.ts` fails until it is there.

## Visual regression (`specs/visual.spec.ts`, project `visual`)

`toHaveScreenshot()` for a **small, stable** choice (`visual-targets.ts`): nine showcases as whole pages (`large`,
`laf`, `rtl`, `covergrid`, `spreadsheet`, `treetable`, `pivot`, `rowgrouping`, `columnfilter` with the open filter
menu) and six training demos, each in light and dark – 30 pictures, viewport 1440 × 1000, `maxDiffPixelRatio` 0.001 (one changed
word in a hint text is red; 300 repetitions under load without a false alarm).
Never part of `pnpm test:e2e`.

- **Baselines per platform**, checked in: `baselines/macos-local/` (a Mac), `baselines/linux-ci/` (CI) – fonts and
  anti-aliasing differ, like `perf/baseline.json`. `E2E_BASELINE=<name>` picks another folder. A platform without a
  folder skips the tests; a single missing picture is red.
- **Update**: `pnpm test:e2e:update`, look at the changed pictures in the git diff, commit. For `linux-ci`: run the
  workflow `e2e.yml` by hand with `update_baselines`, download the artifact `e2e-baselines-linux-ci`, commit it as
  `apps/e2e/baselines/linux-ci/`.
- **Stable pages** (`visual.ts`): `prepareStablePage` (theme over `localStorage.theme`, a seeded `Math.random`),
  `gotoWithFonts` (a table that is built before its web font is loaded measures the fallback font – the row number
  column of `large` is 83 instead of 85 px; the init script notes that for every table, the page is loaded again until
  no table was built too early, at most 5 times, then a clear error), `settle` refuses a picture of such a table, no
  hover. **No fake clock** (`page.clock`): the core measures with `Date.now()` and works in animation
  frames – frozen, a context menu never opens; with the emulated `requestAnimationFrame` a dragged range selection
  ended too early in 10 of 30 runs under load. Live pages (`logtail`, `crypto`, `fps`, the `live-*` demos) are left out.
- A red test attaches expected, actual and diff to the report (`pnpm --filter e2e report`).

## Posters of the training (`specs/posters.spec.ts`, project `posters`)

`pnpm screenshots:training` writes `demo-<name>-light|dark.png` for every `<LiveDemo>` into
`apps/webpage-guiexpert/src/assets/training/shots/` (or `SHOTS_OUT`). It runs against the **built** website, so
writing into `src/` reloads nothing. What happens before the picture (search text, a button, a drag, keys …) is the
table `TRAINING_DEMOS` in `training-demos.ts` – the visual regression calls the same `showTrainingDemo()`, so poster
and regression picture cannot drift apart. A new `<LiveDemo>` needs an entry there (`targets.spec.ts` is red without).
First poster of a new `<Figure src="demo-…">` (its production build fails without the picture):
`E2E_DEV=1 SHOTS_OUT=/tmp/shots pnpm screenshots:training -g "poster <name>"`, then copy the two files.

## Video recordings (`recordings/*.rec.ts`, project `video`)

`pnpm record:video <NN-slug>` plays `recordings/<NN-slug>.rec.ts` and writes
`videos/<NN-slug>/out/<NN-slug>-portrait.webm`, an `.mp4` (H.264, if `ffmpeg` is on the PATH) and
`.scenes.json` (seconds of every `rec.scene(…)`, for cutting). `out/` is git-ignored. Never in CI.

- Frame: portrait 1080 × 1920 (default) or `--landscape` 1920 × 1080. Zoom `--scale` (default 2 / 1.5): the page
  gets `size / scale` CSS pixels. One recording can ask for its own zoom: `test.use(frame({ portrait: 1.5 }))`.
  The zoom is the scale factor of the **browser** (`--force-device-scale-factor`, `viewport: null`) – Playwright's
  `deviceScaleFactor` does not reach the film (`video-format.ts`). Headless only.
- `rec` (`recorder.ts`): `open`, `moveTo`, `click`, `type`, `press`, `wheel`, `drag`, `pause`, `scene`. Moves are eased
  and timed by the clock; a pointer is drawn into the page (a popover in the top layer, above the filter menu).
- Pages: the recording page of an episode `repoUrl('/videos/<NN-slug>/demo.html')` (port 4813 of `serve-dist.mjs`,
  only `videos/*/*` and `packages/*/dist` – needs `pnpm build:core`), or any built app (`appUrl(…)`).
- The guard is on: a console error or a failed request makes the recording red – the film shows code that runs.
- Pilots: `01-zwei-millionen-zeilen`, `16-spaltenfilter`. Playwright films with VP9 at 2–3 Mbit/s and 25 fps:
  fine for a rough cut and as proof, not a master – fast scrolling shows compression (see TODO.md).

## Exceptions (`exceptions.ts`)

One file, each entry with a reason: `placeholder` (only “loads”), `noTable`, `noInteraction`, `skip` (needs an external
server), `ALLOWED_WARNINGS`, `ALLOWED_FOREIGN_HOSTS` (external content on purpose, never fetched) and `FOREIGN_MOCKS`
(public REST APIs the test answers itself). A bug is **not** worked around here – fix the page (own commit), a core bug
gets a red Vitest test first.

## Server

`serve-dist.mjs` serves all dists in one process (no dependency): one port per app (`apps.mjs`, 4801 …), health check
on 4800, the repository slice of the video recordings on 4813, directory → `index.html`, SPA fallback only for Angular and vue3-multi-demo, a missing file is a 404 (the guard
turns it into a red test). `ng serve` of the project `angular-dev` runs on 4850.

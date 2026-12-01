// Visual regression (prompt 026, stage 2): pictures of a few showcases and training demos in light and dark, compared
// with baselines/<platform>/ (toHaveScreenshot, maxDiffPixelRatio 0.001 – playwright.config.ts).
//
//   pnpm test:e2e:visual     compare
//   pnpm test:e2e:update     rewrite the baselines of this platform (check the diff in git before committing)
//
// A platform without baselines skips (first run: pnpm test:e2e:update); a single missing picture is red.
import { existsSync } from 'node:fs';
import { test, expect, expectTable } from '../fixtures.ts';
import { VISUAL_DEMOS, VISUAL_SHOWCASES, showcaseRunUrl } from '../visual-targets.ts';
import { showTrainingDemo } from '../training-demos.ts';
import { BASELINE_DIR, BASELINE_PLATFORM, THEMES, gotoWithFonts, prepareStablePage, settle } from '../visual.ts';

test.beforeEach(({}, testInfo) => {
  const updating = testInfo.config.updateSnapshots !== 'missing';
  test.skip(!updating && !existsSync(BASELINE_DIR), `no baselines for "${BASELINE_PLATFORM}" yet – pnpm test:e2e:update`);
});

for (const theme of THEMES) {
  for (const s of VISUAL_SHOWCASES) {
    test(`visual showcase ${s.name} ${theme}`, async ({ page }) => {
      await prepareStablePage(page, theme);
      await gotoWithFonts(page, showcaseRunUrl(s.name));
      const table = await expectTable(page);
      await s.prepare?.(page, table);
      await settle(page);
      await expect(page, s.shows).toHaveScreenshot(`showcase-${s.name}-${theme}.png`, s.clip ? { clip: s.clip } : {});
    });
  }

  for (const name of VISUAL_DEMOS) {
    test(`visual demo ${name} ${theme}`, async ({ page }) => {
      const stage = await showTrainingDemo(page, name, theme);
      await expect(stage).toHaveScreenshot(`demo-${name}-${theme}.png`);
    });
  }
}

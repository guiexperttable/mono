// The posters of the training live demos (<LiveDemo>, <Figure src="demo-…">): one picture per demo and theme.
//
//   pnpm screenshots:training                       all posters → apps/webpage-guiexpert/src/assets/training/shots/
//   pnpm screenshots:training -g "poster sorting"   one demo (both themes)
//   SHOTS_OUT=/tmp/shots pnpm screenshots:training  somewhere else
//
// Runs against the built website (pnpm test:e2e:build), so writing into src/ reloads nothing. The steps per demo are
// the table TRAINING_DEMOS (training-demos.ts) – the visual regression uses the same ones.
//
// First poster of a new <Figure src="demo-…"> (the production build fails without the picture): the dev server,
//   E2E_DEV=1 SHOTS_OUT=/tmp/shots pnpm screenshots:training -g "poster <name>"     then copy the two files to src/.
import { join, resolve } from 'node:path';
import { test } from '../fixtures.ts';
import { REPO_ROOT } from '../apps.mjs';
import { TRAINING_DEMOS, showTrainingDemo } from '../training-demos.ts';
import { THEMES } from '../visual.ts';

const OUT = process.env.SHOTS_OUT
  ? resolve(process.env.SHOTS_OUT)
  : join(REPO_ROOT, 'apps/webpage-guiexpert/src/assets/training/shots');

test.beforeEach(() => {
  // a poster written into src/ reloads the dev server in the middle of the run
  if (process.env.E2E_DEV && !process.env.SHOTS_OUT) throw new Error('posters with E2E_DEV=1 need SHOTS_OUT=<folder>');
});

for (const theme of THEMES) {
  for (const name of Object.keys(TRAINING_DEMOS)) {
    test(`poster ${name} ${theme}`, async ({ page }) => {
      const stage = await showTrainingDemo(page, name, theme);
      await stage.screenshot({ path: join(OUT, `demo-${name}-${theme}.png`) });
    });
  }
}

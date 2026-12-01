// The live demos of the training (https://gui.expert/training/) and what to do in each before a picture is taken.
// ONE table for both uses (prompt 026, stage 2):
//   - specs/posters.spec.ts  → the posters of <LiveDemo> (src/assets/training/shots/demo-<name>-light|dark.png)
//   - specs/visual.spec.ts   → visual regression of a few of them (VISUAL_DEMOS in visual-targets.ts)
// Replaces apps/webpage-guiexpert/scripts/training-screenshots.mjs. A new <LiveDemo> needs an entry here –
// specs/targets.spec.ts fails until it has one.
import type { Locator, Page } from '@playwright/test';
import { appUrl } from './apps.mjs';
import { fontsReady, prepareStablePage, settle, type Theme } from './visual.ts';

type Cell = [row: number, col: number];

export interface TrainingDemoIf {
  /** Chapter page the demo is on (`/training/<slug>/`). */
  slug: string;
  /** Pause after the demo is ready, in ms (default 500): data that arrives late, a first animation. */
  wait?: number;
  /** Text for the search field of the demo toolbar. */
  search?: string;
  /** Label of a toolbar button to click. */
  button?: string;
  /** Row numbers to click (west area): the first plain, the others with Shift. */
  numbers?: [row: number][];
  /** Drag a range selection from one body cell to another. */
  drag?: [Cell, Cell];
  /** Drag the fill handle n rows down. */
  fillDown?: number;
  /** Open the detail of this master row (▸). */
  toggleDetail?: number;
  /** Right-click a body cell. */
  contextmenu?: Cell;
  /** Double-click a body cell (opens the editor). */
  dblclick?: Cell;
  /** Click the first n tree arrows. */
  expand?: number;
  /** Keys to press one after the other. */
  keys?: string[];
}

const DOWN_UP_RIGHT_ENTER = [
  'ArrowDown', 'ArrowDown', 'ArrowUp', 'ArrowUp', 'ArrowUp', ...Array<string>(10).fill('ArrowRight'), 'Enter',
];

/** demo name (`src/training/demos/<name>.ts`) → chapter + steps before the picture */
export const TRAINING_DEMOS: Record<string, TrainingDemoIf> = {
  'naive-table': { slug: 'why-big-tables-freeze' },
  'virtual-scroll': { slug: 'virtual-scrolling' },
  'first-table': { slug: 'first-table' },
  'table-model-areas': { slug: 'table-model-areas' },
  'array-to-table-model': { slug: 'array-to-table-model' },
  'column-definitions': { slug: 'column-definitions' },
  'array-of-arrays': { slug: 'array-of-arrays', wait: 800 },
  'header-groups': { slug: 'header-groups' },
  'footer-totals': { slug: 'footer-totals', search: 'berlin' },
  'footer-aggregates': { slug: 'footer-totals', search: 'berlin', drag: [[1, 3], [4, 5]] },
  'custom-area-model': { slug: 'custom-area-model', button: 'row 1,000,000' },
  'fixed-columns': { slug: 'fixed-columns', button: '→ scroll right' },
  'row-numbers': { slug: 'fixed-columns', button: 'sort by total ↓', numbers: [[2], [6]] },
  'table-options': { slug: 'table-options' },
  'sorting': { slug: 'sorting', button: 'sort by status' },
  'filtering': { slug: 'filtering', search: 'berlin' },
  'column-filters': { slug: 'filtering', wait: 600 },
  'selection-and-copy': { slug: 'selection-and-copy', drag: [[2, 2], [7, 5]] },
  'events-and-context-menu': { slug: 'events-and-context-menu', contextmenu: [3, 2] },
  'excel-export': { slug: 'excel-export', search: 'berlin' },
  'cell-renderers': { slug: 'cell-renderers' },
  'heatmap': { slug: 'heatmap' },
  'theming': { slug: 'theming-dark-mode', drag: [[2, 1], [6, 4]] },
  'rtl': { slug: 'theming-dark-mode' },
  'rowspan-colspan': { slug: 'rowspan-colspan' },
  'tree-table': { slug: 'tree-table', expand: 3 },
  'inline-editing': { slug: 'inline-editing', dblclick: [2, 7] },
  'live-data': { slug: 'live-data', wait: 1500 },
  'overlays': { slug: 'live-data', wait: 1500, button: 'refresh' },
  'live-append': { slug: 'live-data', wait: 1500 },
  'persist-state': { slug: 'persist-state' },
  'finale': { slug: 'checklist', drag: [[3, 2], [6, 4]] },
  'row-grouping': { slug: 'row-grouping', search: 'laptop' },
  'row-drag': { slug: 'events-and-context-menu', button: 'move down' },
  'fill-batch': { slug: 'inline-editing', fillDown: 4 },
  'pivot-tables': { slug: 'pivot-tables', button: 'expand all' },
  'master-detail': { slug: 'master-detail', wait: 900, toggleDetail: 3 },
  'formulas': { slug: 'formulas', wait: 800, search: 'ROUND([gross] - [net], 2)' },
  'spreadsheet': { slug: 'spreadsheet', wait: 800 },
  'sheet-editing': { slug: 'inline-editing', drag: [[2, 3], [5, 4]] },
  'accessibility': { slug: 'accessibility', button: 'focus table', keys: DOWN_UP_RIGHT_ENTER },
};

const cell = ([row, col]: Cell) => `.td-host .ge-table-body-center [data-row-index="${row}"][data-col-index="${col}"]`;

/**
 * Opens the chapter of a live demo in the given theme, starts the demo, runs its steps and returns the stage
 * (`.td-stage` = what the poster shows). The same call makes the poster and the regression picture.
 */
export async function showTrainingDemo(page: Page, name: string, theme: Theme): Promise<Locator> {
  const step = TRAINING_DEMOS[name];
  if (!step) throw new Error(`training-demos.ts: no entry for the live demo "${name}"`);
  await prepareStablePage(page, theme);
  await page.goto(appUrl('webpage-guiexpert', `/training/${step.slug}/`), { waitUntil: 'networkidle' });
  await page.addStyleTag({ content: 'astro-dev-toolbar { display: none !important }' });   // only with E2E_DEV
  const demo = page.locator(`.training-demo[data-demo="${name}"]`);
  await demo.scrollIntoViewIfNeeded();
  await fontsReady(page);                               // the demo is built by the click: it measures with the web font
  await demo.locator('.td-run').click();
  await page.waitForSelector(`.training-demo[data-demo="${name}"][data-ready]`, { timeout: 30_000 });
  await page.waitForTimeout(step.wait ?? 500);
  await runDemoSteps(page, demo, step);
  await settle(page);                                   // no hover effects in the picture
  return demo.locator('.td-stage');
}

async function runDemoSteps(page: Page, demo: Locator, step: TrainingDemoIf): Promise<void> {
  if (step.search) {
    await demo.locator('.td-toolbar input[type=search]').fill(step.search);
    await page.waitForTimeout(300);
  }
  if (step.button) {
    await demo.getByRole('button', { name: step.button }).click();
    await page.waitForTimeout(400);
  }
  if (step.numbers) {
    for (const [i, [row]] of step.numbers.entries()) {
      await demo.locator(`.td-host .ge-table-body-west [data-row-index="${row}"][data-col-index="0"]`).first()
        .click({ modifiers: i ? ['Shift'] : [] });
      await page.waitForTimeout(250);
    }
  }
  if (step.drag) {
    const a = await demo.locator(cell(step.drag[0])).first().boundingBox();
    const b = await demo.locator(cell(step.drag[1])).first().boundingBox();
    if (a && b) {
      await page.mouse.move(a.x + 10, a.y + 8);
      await page.mouse.down();
      await page.mouse.move(b.x + 20, b.y + 10, { steps: 8 });
      await page.mouse.up();
      await page.waitForTimeout(200);
    }
  }
  if (step.fillDown) {
    const h = await demo.locator('.ge-table-fill-handle').first().boundingBox();
    if (h) {
      await page.mouse.move(h.x + 3, h.y + 3);
      await page.mouse.down();
      await page.mouse.move(h.x + 3, h.y + 20, { steps: 4 });
      await page.mouse.move(h.x + 3, h.y + 34 * step.fillDown, { steps: 8 });
      await page.mouse.up();
      await page.waitForTimeout(300);
    }
  }
  if (step.toggleDetail !== undefined) {
    await demo.locator(`.td-host .ge-table-detail-toggle[data-row-index="${step.toggleDetail}"]`).first().click();
    await page.waitForTimeout(400);
  }
  if (step.contextmenu) {
    const box = await demo.locator(cell(step.contextmenu)).first().boundingBox();
    if (box) await page.mouse.click(box.x + 30, box.y + 10, { button: 'right' });
    await page.waitForTimeout(200);
  }
  if (step.dblclick) {
    const box = await demo.locator(cell(step.dblclick)).first().boundingBox();
    if (box) await page.mouse.dblclick(box.x + 20, box.y + 10);
    await page.waitForTimeout(300);
  }
  if (step.expand) {
    for (let i = 0; i < step.expand; i++) {
      await demo.locator('.td-host .ge-table-tree-arrow-div').nth(i * 2).click().catch(() => {});
      await page.waitForTimeout(250);
    }
  }
  if (step.keys) {
    for (const key of step.keys) {
      await page.keyboard.press(key);
      await page.waitForTimeout(40);
    }
    await page.waitForTimeout(300);
  }
}

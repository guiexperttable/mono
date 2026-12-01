// What the visual regression looks at (prompt 026, stage 2): a SMALL, stable choice – every picture is checked in
// twice (light, dark) per platform. Live pages (logtail, crypto, fps) are left out on purpose.
import type { Locator, Page } from '@playwright/test';
import { appUrl } from './apps.mjs';

export interface VisualShowcaseIf {
  /** Showcase name (`/showcase/<name>/run/`) and name of the picture. */
  name: string;
  /** What the picture has to show – the reason the showcase is in the list. */
  shows: string;
  /** Steps before the picture (open a popup …). */
  prepare?(page: Page, table: Locator): Promise<void>;
  /** Only this part of the viewport (keeps a picture full of images small). */
  clip?: { x: number; y: number; width: number; height: number };
}

export const VISUAL_SHOWCASES: VisualShowcaseIf[] = [
  { name: 'large', shows: 'plain table, row numbers, 2 million rows' },
  { name: 'laf', shows: 'look and feel: the CSS variables of the website copy (src/styles/ge-table.css)' },
  { name: 'rtl', shows: 'right-to-left: west on the right, mirrored tree arrows and alignment' },
  // the first row of covers and the start of the second – a full viewport of covers is 800 kB per picture
  { name: 'covergrid', shows: 'tiles instead of rows, full width (coverGridFill)', clip: { x: 0, y: 0, width: 1440, height: 540 } },
  { name: 'spreadsheet', shows: 'column letters, row numbers, formula bar, cell formulas' },
  { name: 'treetable', shows: 'tree arrows and indentation' },
  { name: 'pivot', shows: 'header groups, subtotals, fixed total column' },
  { name: 'rowgrouping', shows: 'group rows with aggregates, footer' },
  {
    name: 'columnfilter',
    shows: 'filter row and the open filter menu (popover in the top layer) with the value list',
    async prepare(page, table) {
      await table.locator('[data-ge-action="filter-column"]').nth(2).click();   // Region: four values with counts
      await page.locator('.ge-table-filter-popup').first().waitFor({ state: 'visible' });
    },
  },
];

/**
 * Live demos of the training in the regression (names of TRAINING_DEMOS, steps from there – the same picture as the
 * poster). Only demos with fixed data; the live ones (live-data, overlays, live-append) are left out.
 */
export const VISUAL_DEMOS = ['theming', 'rtl', 'selection-and-copy', 'events-and-context-menu', 'cell-renderers', 'master-detail'];

export const showcaseRunUrl = (name: string) => appUrl('webpage-guiexpert', `/showcase/${name}/run/`);

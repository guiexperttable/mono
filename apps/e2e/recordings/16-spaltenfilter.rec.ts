// Episode 16 – "Spaltenfilter & Excel-Werteliste im Header" (videos/16-spaltenfilter/script.md).
// The live parts of the script: 0–8 s (>50000 in MRR), 26–44 s (funnel in Region → value list → OK, Columns),
// 44–54 s (filter row off/on, dark). Fullscreen is left out: a headless browser has no screen to fill.
import { repoUrl } from '../apps.mjs';
import { expectTable } from '../fixtures.ts';
import { test, expect, frame } from './recorder.ts';

// portrait with zoom 1.5 instead of 2: ID … MRR must fit next to each other (720 CSS pixels)
test.use(frame({ portrait: 1.5 }));

test('16-spaltenfilter', async ({ page, rec }) => {
  await rec.open(repoUrl('/videos/16-spaltenfilter/demo.html'));
  const table = await expectTable(page);
  const count = page.locator('#count');
  await rec.pause(1200);

  rec.scene('hook: >50000 in MRR');
  await rec.click(table.getByRole('textbox', { name: 'Filter MRR' }));
  const all = await count.textContent();
  await rec.type('>50000');
  await expect(count).not.toHaveText(all ?? '');
  await rec.pause(1800);

  rec.scene('result: value list of Region');
  await rec.click(table.getByRole('button', { name: 'Filter menu for Region' }));
  const menu = page.getByRole('dialog', { name: 'Filter Region' });
  await expect(menu).toBeVisible();
  await rec.pause(900);
  await rec.click(menu.getByLabel('(Select all)'));     // all off …
  await rec.click(menu.getByLabel('EMEA', { exact: true }));
  await rec.click(menu.getByLabel('AMER', { exact: true }));
  await rec.pause(500);
  await rec.click(menu.getByRole('button', { name: 'OK' }));
  await expect(page.locator('#active')).toContainText('2');
  await rec.pause(1600);

  rec.scene('result: column chooser');
  await rec.click(page.locator('#columns'));
  const chooser = page.locator('.ge-table-column-chooser');
  await expect(chooser).toBeVisible();
  await rec.pause(700);
  await rec.moveTo(chooser.getByLabel('ID', { exact: true }));   // hideable: false – greyed out
  await rec.pause(900);
  await rec.click(chooser.getByLabel('Plan', { exact: true }));
  await rec.pause(900);
  await rec.press('Escape');

  rec.scene('result: filter row off and on, dark');
  await rec.click(page.locator('#toggle-row'), { after: 900 });
  await rec.click(page.locator('#toggle-row'), { after: 900 });
  await rec.click(page.locator('#dark'));
  await rec.pause(2200);
});

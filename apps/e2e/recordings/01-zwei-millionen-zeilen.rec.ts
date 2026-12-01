// Episode 01 – "2 Millionen Zeilen ohne Ruckeln" (videos/01-zwei-millionen-zeilen/script.md).
// The live parts of the script: 0–8 s hook (auto-scroll, the counter races up) and 40–55 s (end of the table, 60 fps,
// back to the top). The code parts (8–40 s) are snippet.ts in the editor – not recorded here.
import { repoUrl } from '../apps.mjs';
import { expectTable } from '../fixtures.ts';
import { test, expect } from './recorder.ts';

test('01-zwei-millionen-zeilen', async ({ page, rec }) => {
  await rec.open(repoUrl('/videos/01-zwei-millionen-zeilen/demo.html'));
  await expectTable(page);
  await rec.pause(1200);

  rec.scene('hook: auto-scroll');
  await rec.click(page.locator('#auto'));
  await rec.pause(6500);
  await rec.click(page.locator('#auto'));               // stop
  await rec.pause(900);

  rec.scene('result: end of the table');
  await rec.click(page.locator('#end'));
  await expect(page.locator('.ge-table')).toContainText('1,999,999');
  await rec.pause(2500);
  await rec.moveTo(page.locator('.ge-table-scroll-viewport'));
  await rec.wheel(-900, { ms: 1600 });                  // a little up and down again: rows keep coming at the end
  await rec.wheel(900, { ms: 1600 });
  await rec.pause(1500);

  rec.scene('result: back to the top');
  await rec.click(page.locator('#top'));
  await rec.pause(1800);
});

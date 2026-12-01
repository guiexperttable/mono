// Video recordings for the series "GuiExpert Table in 60 seconds" (prompt 026, stage 3, CLAUDE.md §10).
//
//   pnpm record:video 16-spaltenfilter            → videos/16-spaltenfilter/out/16-spaltenfilter-portrait.webm (+ .mp4)
//   pnpm record:video 16-spaltenfilter --landscape
//
// A recording is a Playwright test in recordings/<NN-slug>.rec.ts that drives the page of the episode like a person:
// a visible pointer, eased mouse moves, typing with pauses. It is never part of `pnpm test:e2e` and never runs in CI.
// The guard of fixtures.ts stays on: a console error or a failed request during a recording is a red recording – the
// film proves that the code of the episode runs against the real API.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import type { Locator, Page, TestInfo } from '@playwright/test';
import { test as base, expect } from '../fixtures.ts';
import { videoFormat, type VideoFormatIf } from './video-format.ts';

export { expect };

type Point = { x: number; y: number };
type Target = Locator | Point;

/**
 * Frame of one recording, for `test.use(frame({ portrait: 1.5 }))`: another zoom than the default of the format when
 * the page needs more room (more columns). `E2E_VIDEO_SCALE` / `--scale` still wins.
 */
export function frame(scales: { portrait?: number; landscape?: number } = {}) {
  const name = videoFormat().name;
  const scale = process.env.E2E_VIDEO_SCALE ?? String(scales[name] ?? '');
  return { launchOptions: { args: videoFormat({ ...process.env, E2E_VIDEO_SCALE: scale }).launchArgs } };
}

/** The pointer and the click ring drawn into the page (headless browsers show no cursor). */
function installPointer(): void {
  const start = () => {
    if (document.getElementById('ge-rec-pointer')) return;
    const style = document.createElement('style');
    style.textContent = `
      #ge-rec-pointer { position: fixed; inset: auto; left: 0; top: 0; margin: 0; padding: 0; border: 0; background: none;
        overflow: visible; width: 22px; height: 22px; pointer-events: none; z-index: 2147483647;
        transform: translate(-100px, -100px); will-change: transform; }
      #ge-rec-pointer svg { display: block; filter: drop-shadow(0 1px 2px rgba(0, 0, 0, .45)); }
      #ge-rec-pointer i { position: absolute; left: -15px; top: -15px; width: 30px; height: 30px; border-radius: 50%;
        border: 2px solid #1a73e8; background: rgba(26, 115, 232, .18); opacity: 0; transform: scale(.3); }
      #ge-rec-pointer.down i { animation: ge-rec-click .45s ease-out; }
      @keyframes ge-rec-click { 0% { opacity: .9; transform: scale(.3); } 100% { opacity: 0; transform: scale(1.25); } }`;
    document.head.appendChild(style);
    const pointer = document.createElement('div');
    pointer.id = 'ge-rec-pointer';
    pointer.setAttribute('aria-hidden', 'true');
    pointer.setAttribute('popover', 'manual');       // top layer: above the filter popup and a fullscreen element
    pointer.innerHTML = '<i></i><svg width="22" height="22" viewBox="0 0 22 22">'
      + '<path d="M3 2 L3 18 L7.4 14.1 L10.2 20.4 L13 19.2 L10.2 13 L16 13 Z" fill="#111" stroke="#fff" '
      + 'stroke-width="1.4" stroke-linejoin="round"/></svg>';
    document.documentElement.appendChild(pointer);
    const raise = () => {
      try { pointer.hidePopover(); } catch { /* not open */ }
      try { pointer.showPopover(); } catch { /* no popover support: stays a fixed element */ }
    };
    raise();
    // a popover or a fullscreen element opened later lies above – put the pointer on top again
    document.addEventListener('toggle', e => {
      if (e.target !== pointer && (e as ToggleEvent).newState === 'open') raise();
    }, true);
    document.addEventListener('fullscreenchange', raise);
    const ring = pointer.querySelector('i')!;
    addEventListener('mousemove', e => { pointer.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`; }, true);
    addEventListener('mousedown', () => {
      pointer.classList.remove('down');
      void ring.offsetWidth;                          // restart the animation
      pointer.classList.add('down');
    }, true);
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
}

const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);   // cubic in-out
const FRAME_MS = 16;

export class Recorder {
  private pos: Point = { x: 0, y: 0 };
  private viewport = { width: 0, height: 0 };
  private readonly started = Date.now();
  private readonly scenes: { name: string; at: number }[] = [];

  constructor(readonly page: Page, readonly format: VideoFormatIf, private readonly testInfo: TestInfo) {}

  /** Opens the page of the episode and waits until it is drawn (web fonts included). */
  async open(url: string): Promise<void> {
    await this.page.goto(url, { waitUntil: 'load' });
    await this.page.evaluate(() => document.fonts.ready.then(() => undefined));
    this.viewport = await this.page.evaluate(() => ({ width: innerWidth, height: innerHeight }));
    this.pos = { x: this.viewport.width / 2, y: this.viewport.height * 0.8 };
    await this.page.mouse.move(this.pos.x, this.pos.y);
  }

  /** Marks the start of a scene of script.md ("hook", "result") – written to `<slug>-<format>.scenes.json` for cutting. */
  scene(name: string): void {
    this.scenes.push({ name, at: Math.round((Date.now() - this.started) / 100) / 10 });
  }

  pause(ms: number): Promise<void> {
    return this.page.waitForTimeout(ms);
  }

  private async pointOf(target: Target): Promise<Point> {
    if (!('boundingBox' in target)) return target;
    await target.scrollIntoViewIfNeeded();
    const box = await target.boundingBox();
    if (!box) throw new Error('recorder: the target is not visible');
    return { x: box.x + box.width / 2, y: box.y + box.height / 2 };
  }

  /** Moves the pointer like a hand: eased, the duration grows with the distance (or `ms`). */
  async moveTo(target: Target, opts: { ms?: number } = {}): Promise<void> {
    const to = await this.pointOf(target);
    const from = this.pos;
    const distance = Math.hypot(to.x - from.x, to.y - from.y);
    const ms = opts.ms ?? Math.min(1100, 320 + distance * 1.6);
    await this.animate(ms, t => this.page.mouse.move(from.x + (to.x - from.x) * t, from.y + (to.y - from.y) * t));
    this.pos = to;
  }

  /** Calls `step(t)` with an eased t from 0 to 1 over `ms` of real time (a slow page does not stretch the move). */
  private async animate(ms: number, step: (t: number) => Promise<void>): Promise<void> {
    const start = Date.now();
    for (;;) {
      const elapsed = Date.now() - start;
      if (elapsed >= ms) break;
      await step(ease(elapsed / ms));
      await this.page.waitForTimeout(FRAME_MS);
    }
    await step(1);
  }

  /** Moves to the target, rests a moment, clicks. */
  async click(target: Target, opts: { ms?: number; after?: number } = {}): Promise<void> {
    await this.moveTo(target, opts);
    await this.pause(160);
    await this.page.mouse.down();
    await this.pause(70);
    await this.page.mouse.up();
    await this.pause(opts.after ?? 450);
  }

  /** Types into the focused element, one key after the other. */
  async type(text: string, opts: { delay?: number; after?: number } = {}): Promise<void> {
    await this.page.keyboard.type(text, { delay: opts.delay ?? 130 });
    await this.pause(opts.after ?? 600);
  }

  async press(key: string, opts: { after?: number } = {}): Promise<void> {
    await this.page.keyboard.press(key);
    await this.pause(opts.after ?? 400);
  }

  /** Turns the wheel under the pointer: many small steps, slower at both ends. */
  async wheel(deltaY: number, opts: { ms?: number; deltaX?: number } = {}): Promise<void> {
    let doneX = 0, doneY = 0;
    await this.animate(opts.ms ?? 1200, async t => {
      const x = (opts.deltaX ?? 0) * t, y = deltaY * t;
      await this.page.mouse.wheel(x - doneX, y - doneY);
      doneX = x; doneY = y;
    });
  }

  /** Presses on `from`, moves to `to`, releases. */
  async drag(from: Target, to: Target, opts: { ms?: number } = {}): Promise<void> {
    await this.moveTo(from);
    await this.pause(150);
    await this.page.mouse.down();
    await this.moveTo(to, { ms: opts.ms ?? 900 });
    await this.pause(150);
    await this.page.mouse.up();
    await this.pause(400);
  }

  /** Called by the fixture after the recording. */
  writeScenes(): void {
    const dir = process.env.E2E_VIDEO_OUT;
    if (!dir || !this.scenes.length) return;
    mkdirSync(dir, { recursive: true });
    const file = join(dir, `${this.testInfo.title}-${this.format.name}.scenes.json`);
    // seconds since the test body started – the film starts a moment earlier (with the page), cut by eye
    writeFileSync(file, JSON.stringify({
      format: this.format.name, size: this.format.size, viewport: this.viewport, scenes: this.scenes,
    }, null, 2) + '\n');
  }
}

export const test = base.extend<{ rec: Recorder }>({
  rec: async ({ page }, use, testInfo) => {
    await page.addInitScript(installPointer);
    const rec = new Recorder(page, videoFormat(), testInfo);
    await use(rec);
    await rec.pause(600);                               // do not end on the last click
    rec.writeScenes();
  },
});

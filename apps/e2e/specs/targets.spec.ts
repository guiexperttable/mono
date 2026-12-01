// Control tests of the generated target list (E6): nothing silently drops out.
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { test, expect } from '@playwright/test';
import { APPS, NOT_E2E_APPS, REPO_ROOT } from '../apps.mjs';
import { TRAINING_DEMOS } from '../training-demos.ts';
import { VISUAL_DEMOS, VISUAL_SHOWCASES } from '../visual-targets.ts';
import { appsWithBuildScript, chapterSlugs, frameworkTargets, showcaseTargets, tableDemoTargets, trainingTargets, angularDemoRoutes, vueMultiDemoRoutes } from '../targets.ts';
import { EXCEPTIONS } from '../exceptions.ts';

test.skip(({ browserName }) => browserName !== 'chromium', 'checks files only – once is enough');

test('every app under apps/ with a build script is opened by a test (apps.mjs) or listed in NOT_E2E_APPS', () => {
  const known = new Set([...APPS.map(a => a.name), ...NOT_E2E_APPS]);
  expect(appsWithBuildScript().filter(a => !known.has(a))).toEqual([]);
});

test('every chapter of chapters.ts has a training page', () => {
  const pages = new Set(trainingTargets().map(t => t.slug));
  expect(chapterSlugs().filter(s => !pages.has(s))).toEqual([]);
});

test('the lists are not empty', () => {
  expect(showcaseTargets('run').length).toBeGreaterThanOrEqual(30);
  expect(trainingTargets().length).toBeGreaterThanOrEqual(40);
  expect(tableDemoTargets().length).toBeGreaterThanOrEqual(20);
  expect(angularDemoRoutes().length).toBeGreaterThanOrEqual(15);
  expect(vueMultiDemoRoutes().length).toBeGreaterThanOrEqual(10);
});

test('every exception names an existing target', () => {
  const ids = new Set([...showcaseTargets('run'), ...tableDemoTargets(), ...frameworkTargets()].map(t => t.id));
  const missing = EXCEPTIONS.filter(e => !e.target.startsWith('training-demo ') && !ids.has(e.target));
  expect(missing).toEqual([]);
});

// Stage 2 and 3 of prompt 026: the tables behind the posters, the visual regression and the video recordings.

test('every <LiveDemo> of the training has its poster steps (training-demos.ts) – and on the right chapter', () => {
  const dir = join(REPO_ROOT, 'apps/webpage-guiexpert/src/pages/training');
  const used = new Map<string, string>();               // demo name → chapter slug
  for (const f of readdirSync(dir).filter(x => x.endsWith('.astro'))) {
    for (const m of readFileSync(join(dir, f), 'utf8').matchAll(/<LiveDemo\b[^>]*\bname="([^"]+)"/g)) {
      used.set(m[1], f.replace(/\.astro$/, ''));
    }
  }
  expect([...used.keys()].filter(n => !TRAINING_DEMOS[n]), 'live demos without an entry').toEqual([]);
  expect(Object.keys(TRAINING_DEMOS).filter(n => !used.has(n)), 'entries without a <LiveDemo>').toEqual([]);
  expect(Object.entries(TRAINING_DEMOS).filter(([n, d]) => used.get(n) !== d.slug).map(([n]) => n), 'wrong chapter').toEqual([]);
});

test('the visual regression names existing showcases and training demos', () => {
  const showcases = new Set(showcaseTargets('run').map(t => t.id));
  expect(VISUAL_SHOWCASES.map(s => s.name).filter(n => !showcases.has(`showcase ${n}`))).toEqual([]);
  expect(VISUAL_DEMOS.filter(n => !TRAINING_DEMOS[n])).toEqual([]);
});

test('every video recording belongs to an episode (videos/<NN-slug>/script.md)', () => {
  const recordings = readdirSync(join(REPO_ROOT, 'apps/e2e/recordings')).filter(f => f.endsWith('.rec.ts'));
  expect(recordings.length).toBeGreaterThanOrEqual(2);
  const orphans = recordings.map(f => f.replace(/\.rec\.ts$/, ''))
    .filter(slug => !existsSync(join(REPO_ROOT, 'videos', slug, 'script.md')));
  expect(orphans).toEqual([]);
});

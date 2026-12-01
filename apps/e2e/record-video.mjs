#!/usr/bin/env node
// Records one episode of the video series (prompt 026, stage 3):
//
//   pnpm record:video <NN-slug> [--landscape] [--scale <n>] [--no-mp4]
//   pnpm record:video                       lists the recordings
//
// Runs recordings/<NN-slug>.rec.ts in the Playwright project "video" (E2E_MODE=video) and copies the film to
// videos/<NN-slug>/out/<NN-slug>-<portrait|landscape>.webm (git-ignored). With ffmpeg on the PATH an .mp4 (H.264) is
// written next to it – the format video editors want. Headless only: the frame is the browser window. Needs the builds the page of the episode uses
// (`pnpm build:core`; pages of the website or a demo app: `pnpm test:e2e:build`).
import { spawnSync } from 'node:child_process';
import { copyFileSync, existsSync, mkdirSync, readdirSync, rmSync, statSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { REPO_ROOT } from './apps.mjs';

const HERE = dirname(fileURLToPath(import.meta.url));
const args = process.argv.slice(2).filter(a => a !== '--');
const slug = args.find(a => !a.startsWith('--') && args[args.indexOf(a) - 1] !== '--scale');
const format = args.includes('--landscape') ? 'landscape' : 'portrait';
const scale = args.includes('--scale') ? args[args.indexOf('--scale') + 1] : undefined;

const recordings = readdirSync(join(HERE, 'recordings')).filter(f => f.endsWith('.rec.ts')).map(f => f.replace(/\.rec\.ts$/, ''));
if (!slug || !recordings.includes(slug)) {
  console.error(`${slug ? `No recording "${slug}".` : 'Usage: pnpm record:video <NN-slug> [--landscape] [--scale <n>] [--no-mp4]'}`
    + `\nRecordings (apps/e2e/recordings/*.rec.ts):\n${recordings.map(r => `  ${r}`).join('\n')}`);
  process.exit(slug ? 1 : 0);
}
const episode = join(REPO_ROOT, 'videos', slug);
if (!existsSync(episode)) {
  console.error(`videos/${slug}/ does not exist – a recording belongs to an episode (script.md, snippet.ts).`);
  process.exit(1);
}

const out = join(episode, 'out');
const results = join(HERE, 'test-results', `video-${slug}`);
rmSync(results, { recursive: true, force: true });
const run = spawnSync('pnpm', [
  'exec', 'playwright', 'test', `${slug}.rec.ts`, '--output', results, '--reporter', 'list',
], {
  cwd: HERE, stdio: 'inherit',
  env: {
    ...process.env, E2E_MODE: 'video', E2E_VIDEO_FORMAT: format, E2E_VIDEO_OUT: out,
    ...(scale ? { E2E_VIDEO_SCALE: scale } : {}),
  },
});
if (run.status !== 0) {
  console.error(`\nrecord:video: the recording failed – nothing copied (traces of the run: ${results}).`);
  process.exit(run.status ?? 1);
}

const films = [];
const walk = dir => {
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) walk(p);
    else if (e.name.endsWith('.webm')) films.push(p);
  }
};
walk(results);
if (films.length !== 1) {
  console.error(`record:video: expected one film in ${results}, found ${films.length}.`);
  process.exit(1);
}
mkdirSync(out, { recursive: true });
const webm = join(out, `${slug}-${format}.webm`);
copyFileSync(films[0], webm);
const written = [webm];

if (!args.includes('--no-mp4') && spawnSync('ffmpeg', ['-version'], { stdio: 'ignore' }).status === 0) {
  const mp4 = join(out, `${slug}-${format}.mp4`);
  const conv = spawnSync('ffmpeg', [
    '-y', '-loglevel', 'error', '-i', webm, '-c:v', 'libx264', '-preset', 'slow', '-crf', '18',
    '-pix_fmt', 'yuv420p', '-movflags', '+faststart', '-an', mp4,
  ], { stdio: 'inherit' });
  if (conv.status === 0) written.push(mp4);
  else console.warn('record:video: ffmpeg could not write the .mp4 – the .webm is there.');
}
const scenes = join(out, `${slug}-${format}.scenes.json`);
if (existsSync(scenes)) written.push(scenes);
console.log(`\nrecord:video: ${slug} (${format})`);
for (const f of written) console.log(`  ${f.replace(REPO_ROOT, '')}  ${(statSync(f).size / 1024 / 1024).toFixed(1)} MB`);

#!/usr/bin/env node
// One README for the repository and for every npm package: packages/*/README.md are GENERATED from README.md (root)
// plus a package's own "Get started" (packages/<name>/readme/get-started.md) and, if it has one, own sections
// (packages/<name>/readme/extra.md, placed before "License").
//
//   pnpm readme:sync     write packages/*/README.md
//   pnpm readme:check    exit 1 if a README is not up to date (pnpm ci:local, ci.yml)
//
// What a package README gets from the root: banner, badges (for its own npm name), pitch, gallery, "Why", features,
// "Make it yours", "Learn", "Support", licence. Left out: the root "Quick start" (replaced) and "This repository".
// Relative links and pictures become absolute GitHub URLs – npm shows the README outside of the repository.
// In a fragment `<!-- include: <path from the root> <lang> -->` inserts a file as a code block: the examples of the
// home page (apps/webpage-guiexpert/training-examples/home/) are the examples of the READMEs, too.
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const BLOB = 'https://github.com/guiexperttable/mono/blob/main/';
const RAW = 'https://raw.githubusercontent.com/guiexperttable/mono/main/';

const PACKAGES = [
  { dir: 'packages/table', npm: '@guiexpert/table', title: 'GuiExpert Table – the data grid for millions of rows',
    lead: 'This is **`@guiexpert/table`**, the framework-free core: plain TypeScript, zero runtime dependencies. Use it directly in JavaScript or TypeScript – or through one of the framework packages, which all build on it.' },
  { dir: 'packages/react-table', npm: '@guiexpert/react-table', title: 'GuiExpert Table for React',
    lead: 'This is **`@guiexpert/react-table`**, the React component (React 18 and 19). Models, options and renderers come from the core `@guiexpert/table`.' },
  { dir: 'packages/preact-table', npm: '@guiexpert/preact-table', title: 'GuiExpert Table for Preact',
    lead: 'This is **`@guiexpert/preact-table`**, the Preact component (Preact 10). Models, options and renderers come from the core `@guiexpert/table`.' },
  { dir: 'packages/solid-table', npm: '@guiexpert/solid-table', title: 'GuiExpert Table for Solid',
    lead: 'This is **`@guiexpert/solid-table`**, the Solid component. Models, options and renderers come from the core `@guiexpert/table`.' },
  { dir: 'packages/svelte-table', npm: '@guiexpert/svelte-table', title: 'GuiExpert Table for Svelte',
    lead: 'This is **`@guiexpert/svelte-table`**, the Svelte component – shipped as Svelte source, for Svelte 4 and 5. Models, options and renderers come from the core `@guiexpert/table`.' },
  { dir: 'packages/vue3-table', npm: '@guiexpert/vue3-table', title: 'GuiExpert Table for Vue 3',
    lead: 'This is **`@guiexpert/vue3-table`**, the Vue 3 component. Models, options and renderers come from the core `@guiexpert/table`.' },
  { dir: 'packages/webcomponent-table', npm: '@guiexpert/webcomponent-table', title: 'GuiExpert Table as a Web Component',
    lead: 'This is **`@guiexpert/webcomponent-table`**, the custom element – for plain HTML pages and every framework without a package of its own. Models, options and renderers come from the core `@guiexpert/table`.' },
  { dir: 'packages/angular-table', npm: '@guiexpert/angular-table', title: 'GuiExpert Table for Angular',
    lead: 'This is **`@guiexpert/angular-table`**, the Angular component – one package per Angular major, 14 to 22 (the major of the package is the major of Angular). Models, options and renderers come from the core `@guiexpert/table`.' },
  { dir: 'packages/demo-table-models', npm: '@guiexpert/demo-table-models', title: 'Demo models for GuiExpert Table',
    lead: 'This is **`@guiexpert/demo-table-models`**: ready-made table models (two million rows, heatmap, tree, pivot, spreadsheet, live log …) for prototypes, demos and tests. Not needed in production – the table itself is `@guiexpert/table`.' },
];

const check = process.argv.includes('--check');
const rootReadme = readFileSync(join(root, 'README.md'), 'utf8');

function between(text, name) {
  const start = text.indexOf(`<!-- readme:${name}:start`);
  const endMarker = `<!-- readme:${name}:end -->`;
  const end = text.indexOf(endMarker);
  if (start < 0 || end < 0) throw new Error(`README.md: marker readme:${name} is missing`);
  return [start, end + endMarker.length];
}

/** `<!-- include: path lang -->` → the file as a fenced code block. */
function resolveIncludes(text, file) {
  return text.replace(/^<!-- include: (\S+) (\S+) -->$/gm, (_all, path, lang) => {
    const full = join(root, path);
    if (!existsSync(full)) throw new Error(`${file}: include ${path} not found`);
    return '```' + lang + '\n' + readFileSync(full, 'utf8').replace(/\s+$/, '') + '\n```';
  });
}

/** Relative links and pictures → absolute GitHub URLs (npm renders the README outside of the repository). */
function absolutize(text) {
  const isRelative = url => !/^(https?:|mailto:|#)/.test(url);
  return text
    .replace(/(<img[^>]*\ssrc=")([^"]+)(")/g, (all, a, url, b) => isRelative(url) ? a + RAW + url + b : all)
    .replace(/(<a[^>]*\shref=")([^"]+)(")/g, (all, a, url, b) => isRelative(url) ? a + BLOB + url + b : all)
    .replace(/(!\[[^\]]*\]\()([^)\s]+)(\))/g, (all, a, url, b) => isRelative(url) ? a + RAW + url + b : all)
    .replace(/((?<!!)\[[^\]]*\]\()([^)\s]+)(\))/g, (all, a, url, b) => isRelative(url) ? a + BLOB + url + b : all);
}

function build(pkg) {
  const fragment = join(root, pkg.dir, 'readme/get-started.md');
  if (!existsSync(fragment)) throw new Error(`${pkg.dir}/readme/get-started.md is missing`);
  const getStarted = resolveIncludes(readFileSync(fragment, 'utf8').trim(), fragment);
  const extraFile = join(root, pkg.dir, 'readme/extra.md');
  const extra = existsSync(extraFile) ? resolveIncludes(readFileSync(extraFile, 'utf8').trim(), extraFile) : '';

  let text = rootReadme;
  // the root "Quick start" → the get started of the package
  const [gs, ge] = between(text, 'get-started');
  text = text.slice(0, gs) + getStarted + '\n' + text.slice(ge);
  // no "This repository"; own sections of the package take its place
  const [rs, re] = between(text, 'repository');
  text = text.slice(0, rs) + (extra ? extra + '\n\n' : '') + text.slice(re).replace(/^\n+/, '');

  // title, lead and the badges of this package
  const firstLine = text.slice(0, text.indexOf('\n'));
  if (!firstLine.startsWith('# ')) throw new Error('README.md must start with a heading');
  text = `# ${pkg.npm === '@guiexpert/table' ? pkg.title : `${pkg.npm} – ${pkg.title}`}` + text.slice(firstLine.length);
  const encoded = encodeURIComponent(pkg.npm);                      // %40guiexpert%2Freact-table
  text = text.replaceAll('img.shields.io/npm/v/%40guiexpert%2Ftable', `img.shields.io/npm/v/${encoded}`)
    .replaceAll('img.shields.io/npm/dm/%40guiexpert%2Ftable', `img.shields.io/npm/dm/${encoded}`)
    .replaceAll('https://www.npmjs.com/package/@guiexpert/table"', `https://www.npmjs.com/package/${pkg.npm}"`);
  const headerEnd = text.indexOf('</div>');
  if (headerEnd < 0) throw new Error('README.md: the header <div> is missing');
  text = text.slice(0, headerEnd + 6) + `\n\n> ${pkg.lead}` + text.slice(headerEnd + 6);

  text = absolutize(text);
  const note = `<!-- GENERATED by scripts/sync-readmes.mjs from README.md (root) and ${pkg.dir}/readme/*.md – do not edit here.\n`
    + '     Change the root README.md or the fragments, then run: pnpm readme:sync -->\n';
  return note + text.replace(/\n{3,}/g, '\n\n').replace(/\s+$/, '') + '\n';
}

let stale = 0;
for (const pkg of PACKAGES) {
  const target = join(root, pkg.dir, 'README.md');
  const next = build(pkg);
  const current = existsSync(target) ? readFileSync(target, 'utf8') : '';
  if (current === next) continue;
  stale++;
  if (check) {
    console.error(`✗ ${pkg.dir}/README.md is not up to date`);
  } else {
    writeFileSync(target, next);
    console.log(`written ${pkg.dir}/README.md`);
  }
}
if (check && stale) {
  console.error('\nThe package READMEs are generated: change README.md (root) or packages/<name>/readme/*.md, then run "pnpm readme:sync".');
  process.exit(1);
}
console.log(check ? `✓ ${PACKAGES.length} package READMEs are up to date` : `✓ ${PACKAGES.length} package READMEs (${stale} written)`);

# GuiExpert Table – the data grid for millions of rows

<div align="center">
  <a href="https://gui.expert">
    <img src="apps/webpage-guiexpert/public/social.jpg" alt="GuiExpert Table – Millions of rows. Any framework. Still smooth." width="100%">
  </a>
  <p>
    <a href="https://www.npmjs.com/package/@guiexpert/table"><img src="https://img.shields.io/npm/v/%40guiexpert%2Ftable?style=for-the-badge&label=npm&color=4f46e5" alt="npm version"></a>
    <a href="https://www.npmjs.com/package/@guiexpert/table"><img src="https://img.shields.io/npm/dm/%40guiexpert%2Ftable?style=for-the-badge&color=4f46e5" alt="npm downloads"></a>
    <a href="LICENSE"><img src="https://img.shields.io/badge/licence-MIT-22c55e?style=for-the-badge" alt="MIT licence"></a>
    <a href="https://github.com/guiexperttable/mono/actions/workflows/ci.yml"><img src="https://img.shields.io/github/actions/workflow/status/guiexperttable/mono/ci.yml?branch=main&style=for-the-badge&label=build%20%26%20tests" alt="Build and tests"></a>
    <img src="https://img.shields.io/badge/runtime%20dependencies-0-22c55e?style=for-the-badge" alt="0 runtime dependencies">
  </p>
  <p>
    <b>GuiExpert Table</b> is a data grid for the browser that renders only the cells you can see – vertically
    <b>and</b> horizontally. One TypeScript core without runtime dependencies, components for
    <b>Angular, React, Vue, Svelte, Solid, Preact and Web Components</b> – and the features other grids keep for a
    paid edition are simply included: Excel export, range selection, row grouping, pivot tables, master/detail,
    formulas, a spreadsheet mode.
  </p>
  <p>
    <a href="https://gui.expert/showcase/"><img src="https://img.shields.io/badge/%E2%96%B6%20Live%20demos-4f46e5?style=for-the-badge" alt="Live demos" height="36"></a>
    <a href="https://gui.expert/getstarted/"><img src="https://img.shields.io/badge/Get%20started-d946ef?style=for-the-badge" alt="Get started" height="36"></a>
    <a href="https://gui.expert/training/"><img src="https://img.shields.io/badge/Training%20%C2%B7%2040%20chapters-ec4899?style=for-the-badge" alt="Training: 40 chapters" height="36"></a>
    <a href="https://gui.expert/api"><img src="https://img.shields.io/badge/API-555?style=for-the-badge" alt="API reference" height="36"></a>
  </p>
</div>

## See it in action

Every picture is a live demo on [gui.expert](https://gui.expert/showcase/) – click one and try it.

<table>
  <tr>
    <td width="33%" valign="top">
      <a href="https://gui.expert/showcase/pivot/run"><img src="apps/webpage-guiexpert/src/assets/screens/thumbs/pivot.png" alt="Pivot table" width="100%"></a>
      <br><b><a href="https://gui.expert/showcase/pivot/run">Pivot table</a></b><br>
      <sub>Row fields × column fields, subtotals, totals – one factory call.</sub>
    </td>
    <td width="33%" valign="top">
      <a href="https://gui.expert/showcase/covergrid/run"><img src="apps/webpage-guiexpert/src/assets/screens/thumbs/covergrid.png" alt="Cover grid" width="100%"></a>
      <br><b><a href="https://gui.expert/showcase/covergrid/run">Cover grid</a></b><br>
      <sub>Not a table at all: 10,000 tiles, the same virtual scrolling.</sub>
    </td>
    <td width="33%" valign="top">
      <a href="https://gui.expert/showcase/spreadsheet/run"><img src="apps/webpage-guiexpert/src/assets/screens/thumbs/spreadsheet.png" alt="Spreadsheet" width="100%"></a>
      <br><b><a href="https://gui.expert/showcase/spreadsheet/run">Spreadsheet</a></b><br>
      <sub>A1 formulas, copy &amp; paste with Excel, undo/redo, fill handle.</sub>
    </td>
  </tr>
  <tr>
    <td width="33%" valign="top">
      <a href="https://gui.expert/showcase/masterdetail/run"><img src="apps/webpage-guiexpert/src/assets/screens/thumbs/masterdetail.png" alt="Master/detail" width="100%"></a>
      <br><b><a href="https://gui.expert/showcase/masterdetail/run">Master/detail</a></b><br>
      <sub>Expand a row: a second table, a form or your own component.</sub>
    </td>
    <td width="33%" valign="top">
      <a href="https://gui.expert/showcase/columnfilter/run"><img src="apps/webpage-guiexpert/src/assets/screens/thumbs/columnfilter.png" alt="Column filters" width="100%"></a>
      <br><b><a href="https://gui.expert/showcase/columnfilter/run">Column filters</a></b><br>
      <sub>Filter row, Excel-style value checklist, column chooser.</sub>
    </td>
    <td width="33%" valign="top">
      <a href="https://gui.expert/showcase/rowgrouping/run"><img src="apps/webpage-guiexpert/src/assets/screens/thumbs/rowgrouping.png" alt="Row grouping" width="100%"></a>
      <br><b><a href="https://gui.expert/showcase/rowgrouping/run">Row grouping</a></b><br>
      <sub>Group by any field, aggregates per group, regroup at runtime.</sub>
    </td>
  </tr>
</table>

More: [two million rows](https://gui.expert/showcase/large/run) ·
[live log with a million lines](https://gui.expert/showcase/logtail/run) ·
[tree table](https://gui.expert/showcase/treetable/run) ·
[heatmap](https://gui.expert/showcase/heatmap1/run) ·
[formulas](https://gui.expert/showcase/formulas/run) ·
[right-to-left](https://gui.expert/showcase/rtl/run) ·
[drag rows into order](https://gui.expert/showcase/rowdrag/run) ·
[all showcases →](https://gui.expert/showcase/)

## Why GuiExpert Table

- **Fast because it does less.** Only the visible rows *and columns* exist in the DOM. Two million rows scroll like
  twenty; rows that stay on screen keep their cells, so nothing flickers. Speed is guarded by tests that count
  renders and rebuilt cells – a regression fails the build.
- **Free – really.** Every released version is MIT licensed and stays MIT – also for commercial use. No licence key,
  no watermark, no paid tier for Excel export, range selection or tree tables. (A future version may be offered under a
  dual licence; that never affects a version you already use – see [License](#license).)
- **Not tied to a framework.** One core, eight integrations. Models, renderers and options move with you from
  Angular to React or Svelte – you learn the grid once.
- **Nothing hidden.** Zero runtime dependencies, plain DOM elements, CSS variables, readable TypeScript. You can
  debug, style and extend every part.
- **Accessible.** A real WAI-ARIA grid / treegrid for screen readers, full keyboard navigation, checked with axe-core.
- **Tested like a product.** More than 4,800 automated tests – unit tests and tests in real browsers. A red test
  blocks the release; every demo app and every page of the website is smoke-tested in Chromium and Firefox.

<!-- readme:get-started:start (packages/*/README.md get their own section: packages/<name>/readme/get-started.md) -->
## Quick start

```bash
npm i @guiexpert/table
```

```ts
import { EventAdapter, SimpleDomService, TableFactory, TableOptions, TableScope } from "@guiexpert/table";
import "@guiexpert/table/css/main.css";

const orders = [
  { id: 1, customer: "Becker KG", city: "Berlin", total: 1280.5 },
  { id: 2, customer: "Rossi S.p.A.", city: "Milano", total: 412 }
  // … thousands or millions more
];

const tableModel = TableFactory.createTableModel({
  rows: orders,
  properties: ["id", "customer", "city", "total"]
});

const host = document.querySelector<HTMLDivElement>("#orders")!;   // <div id="orders" style="height: 500px">
const tableScope = new TableScope(host, tableModel, new SimpleDomService(), new TableOptions(), new EventAdapter());
tableScope.firstInit();
const tableApi = tableScope.getApi();                               // scroll, sort, filter, export …
```

That is the whole setup: **a model, a container with a height, one call.** The same table in your framework:

| Framework | Install | Guide |
|---|---|---|
| React | `npm i @guiexpert/table @guiexpert/react-table` | [gui.expert/getstarted/react](https://gui.expert/getstarted/react/) |
| Angular 14 – 22 | `npm i @guiexpert/table @guiexpert/angular-table@22` (major = your Angular major) | [gui.expert/getstarted/angular](https://gui.expert/getstarted/angular/) |
| Vue 3 | `npm i @guiexpert/table @guiexpert/vue3-table` | [gui.expert/getstarted/vue](https://gui.expert/getstarted/vue/) |
| Svelte 4 / 5 | `npm i @guiexpert/table @guiexpert/svelte-table` | [gui.expert/getstarted/svelte](https://gui.expert/getstarted/svelte/) |
| Solid | `npm i @guiexpert/table @guiexpert/solid-table` | [training: one model, every framework](https://gui.expert/training/one-model-every-framework/) |
| Preact | `npm i @guiexpert/table @guiexpert/preact-table` | [gui.expert/getstarted/preact](https://gui.expert/getstarted/preact/) |
| Web Component | `npm i @guiexpert/table @guiexpert/webcomponent-table` | [gui.expert/getstarted/webcomponent](https://gui.expert/getstarted/webcomponent/) |
| Plain JS / TypeScript | `npm i @guiexpert/table` | [gui.expert/getstarted/plainjs](https://gui.expert/getstarted/plainjs/) |

```tsx
// React – the model is the same, the component is one line
<div style={{ height: 500 }}>
  <GuiexpertTable tableModel={tableModel} tableOptions={tableOptions} />
</div>
```

<!-- readme:get-started:end -->
## Features

Everything in this table is part of the MIT-licensed package. The right-hand columns show where ag-Grid, the market
leader, has the same feature.

| Feature | GuiExpert Table | ag-Grid Community | ag-Grid Enterprise |
|---|---|---|---|
| Virtual scrolling – rows **and** columns | ✅ | ✅ | ✅ |
| Sorting, own comparators (a click on the header) | ✅ | ✅ | ✅ |
| Column filter row (`>100`, `10..20`, dates) | ✅ `filterRow: true` | ✅ | ✅ |
| Excel-style value checklist & column chooser | ✅ `columnFilterMenu: true` | – | ✅ |
| Inline editing, undo / redo | ✅ | ✅ | ✅ |
| Range selection & clipboard (copy, cut, paste with Excel) | ✅ | – | ✅ |
| Excel export | ✅ no extra library | – | ✅ |
| Row grouping with aggregation | ✅ one factory | – | ✅ |
| Pivot tables | ✅ one factory | – | ✅ |
| Total rows & aggregation (sum, average …) | ✅ one option | – | ✅ |
| Master/detail (detail rows, nested tables) | ✅ one option | – | ✅ |
| Tree table | ✅ | – | ✅ |
| Fill handle & batch edit (collect, then save) | ✅ two options | – | ✅ |
| Formulas typed by users, A1 cell references, formula editor | ✅ own parser, no `eval` | – | ✅ |
| Row numbers | ✅ one flag | – | ✅ |
| Calculated columns (`valueGetter`) | ✅ | ✅ | ✅ |
| Show values as (% of total, running total, rank) | ✅ one option | – | ✅ |
| Drag rows into order (mouse, touch, keyboard) | ✅ one flag | ✅ | ✅ |
| Save & restore state (layout, sorting, filters, selection) | ✅ `localStorage` or your server | ✅ | ✅ |
| Live data: append rows, keep selection and position | ✅ `appendRows()` | ✅ | ✅ |
| Accessibility (WAI-ARIA, keyboard) | ✅ | ✅ | ✅ |
| Right-to-left (Arabic, Hebrew, Persian) | ✅ one option | ✅ | ✅ |
| Loading / no-rows overlays | ✅ plain CSS | ✅ | ✅ |
| Custom cell renderers, framework components in cells | ✅ | ✅ | ✅ |
| Theming with CSS variables, dark mode | ✅ | ✅ | ✅ |
| Frameworks | Angular 14 – 22, React, Vue, Svelte, Solid, Preact, Web Component, JS | React, Angular, Vue, JS | React, Angular, Vue, JS |
| Runtime dependencies | none | – | – |
| Server-side row model | – (own area model) | – | ✅ |
| Drag & drop group panel, pivot field list | – | – | ✅ |
| Licence | MIT, free – also commercially | MIT, free | commercial, per developer |

<sub>As of October 2026, based on ag-grid.com
([Community vs. Enterprise](https://www.ag-grid.com/javascript-data-grid/community-vs-enterprise/),
[Licensing](https://www.ag-grid.com/javascript-data-grid/licensing/)) – check the current terms before you decide.
The honest rule of thumb: need a drag &amp; drop group panel, a pivot field list or a server-side row model off the
shelf? ag-Grid Enterprise is further today. Need large data, export, selection, Excel-style filters and full control
over HTML and CSS – in any framework, without licence costs? That is what GuiExpert Table is for.
More in [chapter 3 of the training](https://gui.expert/training/build-buy-or-guiexpert/).</sub>

<details>
<summary><b>The same features, one line each</b></summary>

```ts
import { ColumnDef, PivotFactory, RowGroupFactory, TableFactory, TableOptions, TrueFn } from "@guiexpert/table";
import type { TableApi, TableOptionsIf } from "@guiexpert/table";

interface Order { id: number; country: string; city: string; year: number; price: number; quantity: number; total: number }
declare const rows: Order[];
declare const tableApi: TableApi;

// columns: sortable, calculated, with a formula
const columnDefs = [
  ColumnDef.create({ property: "country", headerLabel: "Country", sortable: TrueFn }),
  ColumnDef.create({ property: "total", headerLabel: "Total", valueGetter: (o: Order) => o.price * o.quantity }),
  ColumnDef.create({ property: "gross", headerLabel: "Gross", formula: "ROUND([price] * [quantity] * 1.19, 2)" }),
];

// row numbers, a total row, fixed first column
const model = TableFactory.createTableModel({
  rows, columnDefs, rowNumbersVisible: true, footerAggregates: { total: "sum" }, fixedLeftColumnCount: 1,
});

// row grouping and a pivot table: one factory each
const grouped = RowGroupFactory.createTableModel({ rows, columnDefs, groupBy: ["country", "city"], aggregations: { total: "sum" } });
const pivot = PivotFactory.createTableModel({ rows, rowFields: ["country"], columnFields: ["year"], values: ["total"] });

// options: filter row, Excel-style filter menu, fill handle, batch edit, right-to-left …
const tableOptions: TableOptionsIf = {
  ...new TableOptions(),
  filterRow: true,
  columnFilterMenu: true,
  fillHandle: true,
  direction: "auto",
};

// the API: export, live data, state
tableApi.downloadExcel("orders.xlsx", "Me");
tableApi.appendRows(rows, { follow: "auto" });
const state = tableApi.getState();
```

</details>

## Make it yours

**Your own cells.** A renderer is a small object with one method – or a component of your framework
(`ComponentRendererWrapper` for React, Preact, Solid, Svelte and Vue, `RenderWrapperFactory` for Angular).

```ts
import type { AreaIdent, AreaModelIf, CellRendererIf, DomServiceIf } from "@guiexpert/table";

export class TrafficLightRenderer implements CellRendererIf {
  render(cellDiv: HTMLDivElement, _row: number, _col: number, _area: AreaIdent, _model: AreaModelIf,
         value: number, dom: DomServiceIf) {
    dom.addClass(cellDiv, value > 1000 ? "is-good" : "is-low");
    dom.appendChild(cellDiv, dom.createText(value.toLocaleString("en-US")));
    return undefined;
  }
}
```

**Your own look.** Every color is a CSS variable, light and dark:

```css
html[data-theme="dark"] {
  --ge-table-header-center-bg: #0f172a;
  --ge-table-body-center-bg: #111827;
  --ge-table-hover-row-bg: rgba(99, 102, 241, 0.15);
}
```

<table>
  <tr>
    <td width="50%"><a href="https://gui.expert/training/theming-dark-mode/"><img src="apps/webpage-guiexpert/src/assets/training/shots/demo-theming-light.png" alt="A table in a light brand theme" width="100%"></a></td>
    <td width="50%"><a href="https://gui.expert/training/theming-dark-mode/"><img src="apps/webpage-guiexpert/src/assets/training/shots/demo-theming-dark.png" alt="The same table in a dark theme" width="100%"></a></td>
  </tr>
</table>

## Learn

- **[Training – step by step](https://gui.expert/training/)**: 40 short chapters with live demos, from the first table to
  two million rows, pivot tables and a spreadsheet.
- **[Showcases](https://gui.expert/showcase/)**: what the table can do, each with its source code.
- **[What's new](https://gui.expert/whats-new/)**: the features of the last releases, each with a snippet.
- **[Documentation](https://gui.expert/doc/)** and **[API reference](https://gui.expert/api)**: options, events and every
  method, with compiled examples.
- **[instructions.md](instructions.md)**: the developer guide for all frameworks in one file.
- **[llms.txt](llms.txt)**: usage recipes for AI coding assistants – every snippet in it is compiled against the source.

## Support and contributing

- **Found a bug or miss a feature?** [Open an issue](https://github.com/guiexperttable/mono/issues) – a small example
  that shows the problem helps most.
- **Questions:** issues are fine for those, too.
- **Contributing:** pull requests are welcome. Because future versions may be dual licensed, contributions need a
  Contributor License Agreement (see [License](#license)).

<!-- readme:repository:start (left out in packages/*/README.md) -->
## This repository

One mono repo for the core, all framework packages, the demo apps and the website.

### What's inside

| Path | Content | npm |
|---|---|---|
| `packages/table` | Core – framework-free, zero runtime dependencies | `@guiexpert/table` |
| `packages/demo-table-models` | Ready-made demo models | `@guiexpert/demo-table-models` |
| `packages/react-table` · `preact-table` · `solid-table` · `svelte-table` · `vue3-table` · `webcomponent-table` | Framework wrappers | `@guiexpert/<name>` |
| `packages/angular-table` | **Shared source** of the Angular wrapper (no build of its own) | – |
| `angular-builds/ng14` … `ng22` | One build harness per Angular major – compiles the shared source | `@guiexpert/angular-table@14.x … 22.x` |
| `apps/*` | Demo apps (plain TS, React, Preact, Solid, Svelte, Vue, Web Component, Angular) and the gui.expert website (Astro) | – |
| `scripts/` | `sync-angular-src.mjs`, `version.mjs`, `ci-local.mjs`, `merge-lock-importers.py` … | – |

### Build it yourself

```bash
corepack enable          # uses pnpm 9.15.9 from package.json
pnpm i
pnpm build:core          # @guiexpert/table (needed by everything else)
pnpm build:libs          # all packages/*
pnpm build:angular       # @guiexpert/angular-table for Angular 14 … 22
pnpm serve:table-demo    # or serve:react-table-demo, serve:vue3-table-demo, serve:angular-table-demo, …
```

Requirements: Node.js ≥ 22.22.3 (Angular 22), pnpm 9.

### Angular: one source, nine builds

Edit the Angular wrapper **only** in `packages/angular-table/src`. Each `angular-builds/ngNN` contains just the
version-specific parts (Angular/TypeScript/ng-packagr versions, tsconfig, npm manifest `lib/package.json`).
`pnpm build:angular:ng22` (or any other version) runs `scripts/sync-angular-src.mjs`, which copies the shared source
into `angular-builds/ngNN/lib/src` and generates the component stylesheet from `packages/table/css/table*.css`,
then `ng-packagr` writes the package to `angular-builds/ngNN/dist`.
Version-specific code, if ever needed, goes into `angular-builds/ngNN/overrides/` (copied over the shared source).
Code for newer Angular majors stays in the shared source with a marker (since 1.1.100): a file whose first line is
`// @since-angular 22` is copied only for Angular 22 and later, a line ending with `// @since-angular 22` (an export in
`public-api.ts`) is removed for older majors – a new `ng23` gets it without further work. Example:
`TableSignalComponent`. Tests of the Angular wrapper: `pnpm test:angular` (Angular 22, built package, Chromium).

### Versions

One scheme for all packages: the core version `1.x.y` drives everything, framework wrappers keep their framework
major (`@guiexpert/react-table@18.x.y`, `@guiexpert/angular-table@22.x.y`, …).

```bash
pnpm version:check   # list versions, report mismatches
pnpm version:patch   # 1.1.84 -> 1.1.85 everywhere
```

npm dist-tags for Angular: `latest` = newest Angular major, older majors `a14` … `a21`.

<!-- readme:repository:end -->
## License

**Current releases: MIT License.** All currently published versions are free to use, modify and distribute – also
in commercial and proprietary applications. See [LICENSE](LICENSE).

**Future releases: possible dual licensing.** Dr. Marc Kronberg (gui.expert) reserves the right to publish future
versions under different terms (e.g. open source for individuals and non-commercial use, commercial license for
businesses). Versions already released under MIT remain MIT. External contributions require a Contributor License
Agreement. Details: https://gui.expert/license/

# GuiExpert Table – Developer Guide

How to display large tabular data sets in web applications with `@guiexpert/table` and its framework wrappers.

> **Source of truth:** every API used in this guide exists in the source code of
> [guiexperttable/mono](https://github.com/guiexperttable/mono) (version 1.1.x). If something here and the code disagree,
> the code wins – see also the generated API docs at https://gui.expert/api.
>
> **Quick answers** to frequent "how do I …?" questions (scroll bars, live data, row heights, repainting): section
> [6.26 FAQ](#626-faq--quick-answers).

---

## 1. Packages

| Package | Use it for | Peer dependency |
|---|---|---|
| `@guiexpert/table` | Core – framework-free, **zero runtime dependencies**. Always required. | – |
| `@guiexpert/angular-table` | Angular 14 – 22 (major version = Angular major, e.g. `^22.0.0`) | `@angular/core`, `@angular/common` |
| `@guiexpert/react-table` | React 18 / 19 | `react`, `react-dom` |
| `@guiexpert/preact-table` | Preact 10 | `preact` |
| `@guiexpert/solid-table` | Solid 1 | `solid-js` |
| `@guiexpert/svelte-table` | Svelte 4 (Svelte 5: not yet) | `svelte` |
| `@guiexpert/vue3-table` | Vue 3 | `vue` |
| `@guiexpert/webcomponent-table` | Custom Element for plain JS/TS or any other framework | – |
| `@guiexpert/demo-table-models` | Ready-made demo models (large data set, heatmap, tree, …) – handy for prototypes | – |

All wrappers are thin: they create a `TableScope` on a host `<div>`, forward the events of the core and hand you
a `TableApi` once the table is ready. Everything else (models, options, renderers) comes from `@guiexpert/table`.

---

## 2. Installation

```bash
npm install @guiexpert/table @guiexpert/<framework>-table
# or
pnpm add @guiexpert/table @guiexpert/<framework>-table
```

`<framework>` is one of `angular`, `react`, `preact`, `solid`, `svelte`, `vue3`, `webcomponent`.
Plain JS/TS projects only need `@guiexpert/table`.

### 2.1 Stylesheet

The core package ships its styles (colors as CSS variables, helper classes such as `ge-table-text-align-left`) in
`css/main.css`:

- **Angular** – nothing to do: `@guiexpert/angular-table` ships the complete styles inside its component
  (all Angular majors built from the mono repo; older 14 – 16 releases import `node_modules/@guiexpert/table/css/main.css`).
- **Any HTML page** – load it from the npm CDN:
  ```html
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@guiexpert/table/css/main.css" />
  ```
- **Bundlers (Vite, webpack)** – `import "@guiexpert/table/css/main.css";` (from version 1.1.85; older versions only
  export `"."` – there copy the file or import it via a relative path to `node_modules/@guiexpert/table/css/main.css`).

### 2.2 The container needs a height

The table fills its host element (width and height 100 %). Give the element around it a fixed or flex height,
otherwise you will see nothing:

```css
.table-div {
  height: 500px;   /* or: flex: 1; height: calc(100vh - 120px); ... */
  width: 100%;
}
```

---

## 3. Core concepts

| Concept | Type | Purpose |
|---|---|---|
| Table model | `TableModelIf` | Holds the header, body and footer area models, the column definitions, column widths and the number of fixed columns. Usually created with `TableFactory.createTableModel(...)`. |
| Area model | `AreaModelIf` | Delivers the cells of one area (`"header" \| "body" \| "footer"`): `getRowCount()`, `getValueAt(row, col)`, `getRowHeight(row)`, `getCellRenderer(...)`, `getRowspanAt(...)`, … Extend `AreaModel` to feed the table from any data source. |
| Column definition | `ColumnDefIf` / `ColumnDef` | Property, header label, width, CSS classes, renderers, sorting, editing per column. |
| Options | `TableOptionsIf` / `TableOptions` | Visual and behavioral options (row heights, hover, borders, resizing, dragging, filter function, selection model, …). |
| Scope / API | `TableScope` / `TableApi` | `TableScope` renders the table into a `<div>`. `TableApi` (`tableScope.getApi()` or the `tableReady` event of a wrapper) is the public API for scrolling, repainting, sorting, filtering, selection, export. |

The layout consists of 3 × 3 areas: `header` / `body` / `footer`, each split into `west` (fixed left columns),
`center` (scrollable) and `east` (fixed right columns). Only the visible rows and columns are rendered
(vertical **and** horizontal virtual scrolling), which is why millions of rows stay smooth.

Typical options object – always start from the defaults:

```ts
import { TableOptions, TableOptionsIf } from "@guiexpert/table";

const tableOptions: TableOptionsIf = {
  ...new TableOptions(),
  hoverColumnVisible: false,
  columnsResizable: true,
  columnsDraggable: true,
  defaultRowHeights: { header: 34, body: 34, footer: 0 }
};
```

Important `TableOptionsIf` fields: `defaultRowHeights`, `hoverRowVisible`, `hoverColumnVisible`,
`columnsResizable`, `columnsDraggable`, `columnResizeHandleWidthInPx`, `verticalBorderVisible`,
`horizontalBorderVisible`, `headerSeparatorBorderVisible`, `footerSeparatorBorderVisible`,
`fixedWestSeparatorBorderVisible`, `fixedEastSeparatorBorderVisible`, `tableTopBorderVisible`,
`tableBottomBorderVisible`, `overflowX`, `overflowY`, `treeOptions`, `headerGroupOptions`,
`showCheckboxWihoutExtraColumn`, `externalFilterFunction`, `sortedOptions`, `sortOrder`, `columnSortTrigger`
(since 1.1.122: `"click"` | `"doubleClick"` | `"none"`), `autoRestoreOptions`,
`getEditRenderer`, `getSelectionModel`, `getFocusModel`, `shortcutActionIdMapping`, `shortcutActionsDisabled`,
`resizeEventDebounceDelay`.

---

## 4. Quick start per framework

All examples display the same model: 1,000 rows × 100 columns from `@guiexpert/demo-table-models`.

### 4.1 Plain JS / TS (core only)

```ts
import { EventAdapter, SimpleDomService, TableOptions, TableScope } from "@guiexpert/table";
import { generateSimpleModel } from "@guiexpert/demo-table-models";

const hostDiv = document.querySelector(".table-div") as HTMLDivElement;
const tableModel = generateSimpleModel(1000, 100);

const tableScope = new TableScope(
  hostDiv,
  tableModel,
  new SimpleDomService(),
  { ...new TableOptions() },
  new EventAdapter()          // or your own EventListenerIf implementation
);
tableScope.firstInit();

const tableApi = tableScope.getApi();
tableApi.scrollToIndex(0, 500);   // column 0, row 500
```

To receive events, extend `EventAdapter` and override e.g. `onMouseClicked(evt: GeMouseEvent)`.

To replace the table (new model) or remove it from the page, release it first with `tableApi.destroy()`
(since 1.1.86): it removes all DOM listeners incl. the window resize listener, stops the resize observer and calls
the cleanup functions of the cell renderers. The framework wrappers do this automatically.

### 4.2 Web Component

```ts
import { TableModelAndOptions, TableOptions } from "@guiexpert/table";
import { GuiexpertTable } from "@guiexpert/webcomponent-table";
import { generateSimpleModel } from "@guiexpert/demo-table-models";

// The package does not register the element itself – choose your tag name:
customElements.define("guiexpert-table", GuiexpertTable);

const ele = document.querySelector("guiexpert-table") as GuiexpertTable;
ele.addEventListener("tableReady", (e) => console.info("api", (e as CustomEvent).detail));
ele.addEventListener("mouseClicked", (e) => console.info("click", (e as CustomEvent).detail));

ele.data = new TableModelAndOptions(generateSimpleModel(1000, 100), new TableOptions());
```

```html
<div class="table-div">
  <guiexpert-table></guiexpert-table>
</div>
```

Events are dispatched on the element as bubbling `CustomEvent`s with the payload in `detail`: `tableReady`,
`mouseClicked`, `mouseMoved`, `mouseDragging`, `mouseDraggingEnd`, `checkboxChanged`, `modelChanged`,
`selectionChanged`, `focusChanged`, `scroll` – and `contextmenu`, which does not bubble (a listener on the element also
gets the browser's own `contextmenu` event: check `e instanceof CustomEvent`).
Since 1.1.91: a new `el.data` re-creates the table; removing the element destroys the table, inserting it again
re-creates it (`tableReady` again); data set before the element is in the document is shown when it is inserted.

### 4.3 React

```tsx
import { GuiexpertTable } from "@guiexpert/react-table";
import { GeMouseEvent, TableApi, TableOptions } from "@guiexpert/table";
import { generateSimpleModel } from "@guiexpert/demo-table-models";

const tableModel = generateSimpleModel(1000, 100);   // create once, outside render
const tableOptions = new TableOptions();

export function SimpleTable() {
  return (
    <div className="table-div">
      <GuiexpertTable
        tableModel={tableModel}
        tableOptions={tableOptions}
        tableReady={(api: TableApi) => console.info("ready", api)}
        mouseClicked={(evt: GeMouseEvent) => console.info(evt.rowIndex, evt.columnIndex)}
      />
    </div>
  );
}
```

Callback props: `tableReady`, `mouseClicked`, `mouseMoved`, `contextmenu`, `mouseDragging`, `mouseDraggingEnd`,
`checkboxChanged`, `modelChanged`, `selectionChanged`, `focusChanged`, `scroll`, plus `licenseKey`.

Since 1.1.86 a **new `tableModel` or `tableOptions` object re-creates the table** (the previous one is released with
`TableApi.destroy()`, also on unmount and in `StrictMode`). Keep both stable – create them outside the component or
with `useMemo` – otherwise the table is rebuilt on every render. Callback props may change freely:

```tsx
import { GuiexpertTable } from "@guiexpert/react-table";
import { TableFactory, TableOptions } from "@guiexpert/table";
import { useMemo, useState } from "react";

interface PersonIf { name: string; city: string; }

export function PersonTable({ persons }: { persons: PersonIf[] }) {
  const [city, setCity] = useState("");
  const tableOptions = useMemo(() => new TableOptions(), []);
  const tableModel = useMemo(() => TableFactory.createTableModel({
    rows: city ? persons.filter(p => p.city === city) : persons,
    properties: ["name", "city"]
  }), [persons, city]);                                  // new model → table is rebuilt

  return (
    <div className="table-div">
      <button onClick={() => setCity(city ? "" : "Berlin")}>Berlin only</button>
      <GuiexpertTable tableModel={tableModel} tableOptions={tableOptions} />
    </div>
  );
}
```

For filtering *within* the same model `externalFilterFunction` + `tableApi.externalFilterChanged()` (6.3) is
cheaper – it keeps scroll position logic, selection model and column widths.

### 4.4 Vue 3

```vue
<template>
  <div class="table-div">
    <GuiexpertTable
      :tableModel="tableModel"
      :tableOptions="tableOptions"
      @tableReady="onTableReady"
      @mouseClicked="onMouseClicked"
    />
  </div>
</template>

<script lang="ts" setup>
import { GuiexpertTable } from "@guiexpert/vue3-table";
import { GeMouseEvent, TableApi, TableOptions } from "@guiexpert/table";
import { generateSimpleModel } from "@guiexpert/demo-table-models";

const tableModel = generateSimpleModel(1000, 100);
const tableOptions = new TableOptions();

function onTableReady(api: TableApi) { console.info("ready", api); }
function onMouseClicked(evt: GeMouseEvent) { console.info(evt.rowIndex, evt.columnIndex); }
</script>
```

A new `tableModel` or `tableOptions` object re-creates the table (since 1.1.91; the old one is destroyed, `tableReady`
fires again). Keep the model in a plain constant or a `shallowRef` – a deep `ref()` would wrap it in a reactive proxy.

Alternatively register it globally with the default export plugin:
`app.use(GuiexpertTablePlugin)` (`import GuiexpertTablePlugin from "@guiexpert/vue3-table"`).
Props: `tableModel`, `tableOptions`, `debounceMouseClickDelay` (default 150 ms, `0` = every click immediately; since
1.1.85), `licenseKey`. Events: `tableReady`, `mouseClicked`, `mouseMoved`, `contextmenu`, `mouseDragging`,
`mouseDraggingEnd`, `checkboxChanged`, `modelChanged`, `selectionChanged`, `focusChanged`, `scroll`.

### 4.5 Svelte (4 and 5)

Since 1.1.86 `@guiexpert/svelte-table` ships the component as **Svelte source**: it is compiled by your own Svelte
compiler and works with **Svelte 4 and Svelte 5**. Events are available as `on:…` (payload in `e.detail`) and as
callback props `onTableReady`, `onMouseClicked`, … (payload directly – use these in Svelte 5 runes mode).
A new `tableModel` / `tableOptions` object re-creates the table.

```svelte
<script lang="ts">
  import { GuiexpertTable } from "@guiexpert/svelte-table";
  import { TableOptions } from "@guiexpert/table";
  import { generateSimpleModel } from "@guiexpert/demo-table-models";

  const tableModel = generateSimpleModel(1000, 100);
  const tableOptions = new TableOptions();
</script>

<div class="table-div">
  <GuiexpertTable
    {tableModel}
    {tableOptions}
    on:tableReady={(e) => console.info("ready", e.detail)}
    on:mouseClicked={(e) => console.info("click", e.detail)} />
</div>
```

Svelte 5 (runes mode):

```svelte
<script lang="ts">
  import { GuiexpertTable } from "@guiexpert/svelte-table";
  import { type GeMouseEvent, type TableApi, TableFactory } from "@guiexpert/table";

  let rowCount = $state(1000);
  const tableModel = $derived(TableFactory.createTableModel({
    rows: Array.from({ length: rowCount }, (_, i) => ({ id: i, name: "Row " + i }))
  }));
</script>

<button onclick={() => rowCount = 10}>10 rows</button>
<div class="table-div">
  <GuiexpertTable
    {tableModel}
    onTableReady={(api: TableApi) => console.info("ready", api)}
    onMouseClicked={(evt: GeMouseEvent) => console.info(evt.rowIndex)} />
</div>
```

Cell renderers with Svelte components: `new ComponentRendererWrapper(MyCell)` – uses `mount()`/`unmount()` under
Svelte 5 and the component class under Svelte 4.

### 4.6 Preact

Same callback props as React:

```tsx
import { GuiexpertTable } from "@guiexpert/preact-table";
import { TableOptions } from "@guiexpert/table";
import { generateSimpleModel } from "@guiexpert/demo-table-models";

const tableModel = generateSimpleModel(1000, 100);
const tableOptions = new TableOptions();   // create once – a new object re-creates the table (since 1.1.91)

export function SimpleTable() {
  return (
    <div class="table-div">
      <GuiexpertTable
        tableModel={tableModel}
        tableOptions={tableOptions}
        mouseClicked={(evt) => console.info(evt)} />
    </div>
  );
}
```

### 4.7 Solid

Same callback props as React (since 1.1.85; additionally every event is dispatched as bubbling DOM `CustomEvent`
on the container, as in earlier versions):

```tsx
import { GuiexpertTable } from "@guiexpert/solid-table";
import { TableOptions } from "@guiexpert/table";
import { generateSimpleModel } from "@guiexpert/demo-table-models";

const tableModel = generateSimpleModel(1000, 100);
const tableOptions = new TableOptions();

export function SimpleTable() {
  return (
    <div class="table-div">
      <GuiexpertTable
        tableModel={tableModel}
        tableOptions={tableOptions}
        tableReady={(api) => console.info("ready", api)}
        mouseClicked={(evt) => console.info(evt)} />
    </div>
  );
}
```

### 4.8 Angular

```ts
import { Component } from "@angular/core";
import { TableComponent } from "@guiexpert/angular-table";
import { TableApi, TableModelIf } from "@guiexpert/table";
import { generateSimpleModel } from "@guiexpert/demo-table-models";

@Component({
  selector: "app-simple-table",
  standalone: true,
  imports: [TableComponent],
  template: `
    <guiexpert-table
      class="table-div"
      [tableModel]="tableModel"
      (tableReady)="onTableReady($event)"></guiexpert-table>
  `
})
export class SimpleTableComponent {
  tableModel: TableModelIf = generateSimpleModel(1000, 100);

  onTableReady(api: TableApi) { console.info("ready", api); }
}
```

`TableComponent` is standalone (selector `guiexpert-table`). In NgModule-based apps add it to the `imports` of the
module. Since 1.1.86 a new `tableModel` / `tableOptions` object (e.g. from a signal) re-creates the table
(`ngOnChanges`), and the table is released in `ngOnDestroy`. The full Angular guide is [`packages/angular-table/instructions.md`](packages/angular-table/instructions.md).

**Angular 22 and later (since 1.1.100):** additionally `TableSignalComponent` (`<guiexpert-table-signal>`) – signal
inputs, signal outputs and the `TableApi` as a signal, zoneless-ready:

```ts
import { Component, signal } from "@angular/core";
import { TableSignalComponent } from "@guiexpert/angular-table";
import { TableApi, TableModelIf } from "@guiexpert/table";
import { generateSimpleModel } from "@guiexpert/demo-table-models";

@Component({
  selector: "app-signal-table",
  imports: [TableSignalComponent],
  template: `<guiexpert-table-signal class="table-div" [tableModel]="tableModel" [(tableApi)]="api" />`
})
export class SignalTableComponent {
  tableModel: TableModelIf = generateSimpleModel(1000, 100);
  readonly api = signal<TableApi | undefined>(undefined);
}
```

Details (outputs, change detection, switching from `TableComponent`): Angular guide section 14.

---

## 5. Creating table models

### 5.1 Array of objects (most common)

```ts
import { TableFactory, TableModelIf } from "@guiexpert/table";

interface PersonIf { id: number; firstName: string; lastName: string; email: string; }

function createPersonModel(rows: PersonIf[]): TableModelIf {
  return TableFactory.createTableModel({
    rows,
    properties: ["id", "firstName", "lastName", "email"],   // column order; header label = property.toUpperCase()
    defaultRowHeights: { header: 34, body: 34, footer: 0 }
  });
}
```

Without `properties` and `columnDefs`, the keys of the first row become the columns.
Nested properties work with dot notation in column definitions, e.g. `"address.city"`.

### 5.2 Column definitions

```ts
import {
  ColumnDef, ColumnDefIf, Renderer, MaleFemaleToIconCellRenderer,
  TableFactory, TrueFn, bodyLeft, allRight, px60, px120, px200, px250
} from "@guiexpert/table";

const columnDefs: ColumnDefIf[] = [
  new ColumnDef("firstName", "First Name", px120),                        // property, label, width
  new ColumnDef("email", "Email", px250, bodyLeft),                       // + CSS classes per area
  new ColumnDef("gender", "Gender", px60, undefined,
    Renderer.bodyRenderer(new MaleFemaleToIconCellRenderer())),           // + renderer per area
  ColumnDef.create({                                                      // named parameters
    property: "balance",
    headerLabel: "Balance",
    width: px200,
    headerClasses: ["ge-table-text-align-right"],
    bodyClasses: ["ge-table-text-align-right"],
    sortable: TrueFn
  })
];

const tableModel = TableFactory.createTableModel({
  rows: [],
  columnDefs,
  fixedLeftColumnCount: 1,      // first column stays visible while scrolling horizontally
  fixedRightColumnCount: 0
});
```

Width constants `px0 … px500` (and `new Size(n, "px")`), alignment helpers `bodyLeft`, `bodyCenter`, `bodyRight`,
`allLeft`, `allCenter`, `allRight`, boolean helpers `TrueFn` / `FalseFn`.
`minWidth` / `maxWidth` clamp percentage widths and (since 1.1.103) resizing with the mouse; without them a column has no
limits.
`ColumnDef.create(...)` accepts: `property`, `headerLabel`, `width`, `minWidth`, `maxWidth`, `headerRenderer`,
`bodyRenderer`, `footerRenderer`, `headerClasses`, `bodyClasses`, `footerClasses`, `sortable`, `sortIconVisible`,
`sortComparator`, `sortState`, `sortStatesOrder`, `editable`, `isVisible`, `getEditRenderer`, `editInputPipe` and
since 1.1.95 `valueGetter`, `valueSetter`, `showValuesAs`, `formula`, `formulaOptions` (next section, 5.8, 5.9).

#### Calculated columns: `valueGetter` (since 1.1.95)

A column can compute its value from the row instead of reading a property – the data stays unchanged:

```ts
import { ColumnDef, TableFactory, TrueFn } from "@guiexpert/table";

interface Item { product: string; price: number; quantity: number; }

const items: Item[] = [
  { product: "Laptop", price: 1299, quantity: 2 },
  { product: "Monitor", price: 349, quantity: 3 },
  { product: "Mouse", price: 25, quantity: 10 }
];
const tableModel = TableFactory.createTableModel({
  rows: items,
  columnDefs: [
    ColumnDef.create({ property: "product", headerLabel: "Product" }),
    ColumnDef.create({ property: "price", headerLabel: "Price", editable: TrueFn }),
    ColumnDef.create({ property: "quantity", headerLabel: "Qty" }),
    ColumnDef.create({ property: "total", headerLabel: "Total", sortable: TrueFn,
                       valueGetter: (o: Item) => o.price * o.quantity })      // 2598, 1047, 250
  ],
  footerAggregates: { total: "sum" }                                         // 3895
});
```

- **One place:** the value is read where every other feature reads cell values – sorting (header click,
  `sortByColumn`), copy, Excel, the footer (`footerAggregates: { total: "sum" }` sums the computed values), row
  grouping (`aggregations`, `groupBy` on a calculated column) all use it. `property` stays the id of the column.
- **Filter:** the external filter still gets the row; read calculated values with `tableApi.getRowValue(row, property)`:
  `tableOptions.externalFilterFunction = (row: Item) => Number(tableApi.getRowValue(row, "total")) > 500`.
- **Editing:** a calculated column is never editable – also not with `editable: TrueFn` – unless it has a `valueSetter`
  (`(row, value) => { … }`, return `false` to reject). Editing a source column (`price`) updates the calculated cells
  and the footer.
- **Performance:** values are not cached; the getter runs for the visible cells on each render and once per row for a
  sort pass or a total. Keep it fast and free of side effects. Exceptions in a getter become a `#VALUE!` cell.
- **Context:** the second parameter (`ValueGetterContextIf`) reads other columns – also calculated ones –
  (`ctx.getValue(row, "total")`) and column aggregates over the filtered rows (`ctx.aggregate("total", "sum")`, cached).
  Circular references give `#CIRC!` instead of a stack overflow.
- Supported by the models of `TableFactory.createTableModel({ rows })`, trees and row groups – in the body only. Not by
  array-of-arrays models (`bodyData`); an own `AreaModel` calls `columnDef.valueGetter` itself.

#### Row numbers (since 1.1.93)

Running row numbers (1, 2, 3 …) like the row headers of a spreadsheet – one flag:

```ts
import { TableFactory, ColumnDef, ColumnDefIf, px120 } from "@guiexpert/table";

interface OrderIf { id: number; customer: string; total: number; }
declare const orders: OrderIf[];

const orderColumns: ColumnDefIf[] = [new ColumnDef("customer", "Customer", px120), new ColumnDef("total", "Total", px120)];

const tableModel = TableFactory.createTableModel({
  rows: orders,
  columnDefs: orderColumns,
  rowNumbersVisible: true          // or options: { mode: "original", format: n => n.toLocaleString("en-US") }
});
```

The flag puts a `RowNumberColumnDef` in front of the columns and fixes it on the left (`fixedLeftColumnCount` + 1).
What you get:

- header `#`, numbers right aligned with digits of equal width; the width follows the largest number (also after
  `setRows` + `repaintHard()`, filtering, expanding tree rows) – `"2000000"` fits;
- `mode: "display"` (default): 1, 2, 3 … of the current view, also after sorting and filtering;
  `mode: "original"`: the position in the unsorted, unfiltered rows – the number stays with its row;
- `format: n => …` for the text (default without thousands separators), `headerLabel` (default `"#"`),
  `minWidthInPx` (default 36);
- a click on a number selects the row (selection type `"row"` and `"range"`; Shift extends, Ctrl/⌘ toggles), a click
  on `#` selects all;
- not sortable, not editable, no resize handle, can't be dragged; `autoResizeColumns()` leaves it alone;
- not in `copyToClipboard()` / `downloadExcel()` – unless `exported: true` (Excel gets numbers with the default
  `format`, texts with your own); Ctrl+C on a focused number without selection copies that number;
- screen readers: the number cells are row headers (`role="rowheader"`);
- tree tables: the visible rows are numbered; the tree arrow stays in the first data column;
- `mode: "original"` keeps a `Map` row → position (for 2 million rows some ten MB); `overridingColumnWidth` gives the
  number column the same width as all others.

**Column indices shift by one.** The row numbers are a real column (like a `CheckboxColumnDef`): with
`rowNumbersVisible: true` the column `"total"` has the index 2, not 1 – in events (`GeMouseEvent.columnIndex`),
`getValueAt`, `scrollToIndex`, the selection. Use properties where you can:

```ts
import type { TableApi } from "@guiexpert/table";
declare const tableApi: TableApi;

const totalColumn = tableApi.getColumnIndex("total");     // 2 with row numbers, 1 without
tableApi.setColumnVisible("customer", false);              // by property – no index needed
```

With a checkbox column, or with your own area models, put the column definition in yourself – **as the first column**,
counted in `fixedLeftColumnCount` (the flag is ignored with `bodyData` or own area models, because their columns would
shift). The order is always: row numbers, checkbox, data columns.

```ts
import { CheckboxColumnDef, ColumnDef, ColumnDefIf, RowNumberColumnDef, TableFactory } from "@guiexpert/table";

interface TaskIf { title: string; }
declare const tasks: TaskIf[];

const columnDefs: ColumnDefIf[] = [new RowNumberColumnDef(), new CheckboxColumnDef(), new ColumnDef("title", "Title")];
const tableModel = TableFactory.createTableModel({ rows: tasks, columnDefs, fixedLeftColumnCount: 2 });
```

Look: CSS classes `ge-table-row-number` (body), `ge-table-row-number-header`, `ge-table-row-number-footer`, variables
`--ge-table-row-number-bg` and `--ge-table-row-number-color` (light and dark).

### 5.3 Array of arrays

```ts
import { TableFactory } from "@guiexpert/table";

const tableModel = TableFactory.createTableModel({
  headerData: [["Name", "City", "Age"]],             // one or more header rows
  bodyData: [
    ["Anna", "Berlin", 34],
    ["Ben", "Hamburg", 28]
  ],
  footerData: [["", "Total", "62"]],          // header/footer cells are strings
  columnSizes: [200, 150, 80]
});
```

### 5.4 Footer with totals of the displayed rows (built in since 1.1.94)

`footerData` (5.3) is static text. A footer that follows filter and sorting is one option of the factory – the keys
are the properties of the columns, the values the aggregators (`"sum"`, `"count"`, `"avg"`, `"min"`, `"max"`,
`"countDistinct"`, `"first"`, `"last"` or your own `AggregatorIf`):

```ts
import { ColumnDef, TableFactory, TableOptions, TableOptionsIf, px120 } from "@guiexpert/table";

interface OrderIf { id: number; city: string; quantity: number; total: number; }

let city = "";
const orders: OrderIf[] = [{ id: 1, city: "Berlin", quantity: 2, total: 20 }, { id: 2, city: "Hamburg", quantity: 1, total: 10 }];
const tableOptions: TableOptionsIf = { ...new TableOptions(), externalFilterFunction: (o: OrderIf) => !city || o.city === city };
const tableModel = TableFactory.createTableModel({
  rows: orders,
  columnDefs: [new ColumnDef("id", "ID", px120), new ColumnDef("city", "City", px120),
    new ColumnDef("quantity", "Qty", px120), new ColumnDef("total", "Total", px120)],
  tableOptions,
  footerAggregates: { quantity: "sum", total: "sum" }      // footer: "2 rows" | | 3 | 30
});
```

- **Data**: the rows the body shows (after `externalFilterFunction`); in a tree all leaves the filter keeps, expanded
  or not (in a row grouping, 5.6, its rows – the factory adds this footer for you); with `bodyData` or an own body
  model every row via `getValueAt` of the column. `source: "all"` ignores the filter, `getRows` sets an own source.
- **Label**: `"2 rows"` in the first data column without an aggregate (screen readers announce it as row header);
  `labelProperty` picks the column, `label` per row sets the text (string or `(rowCount, results) => string`).
- **Cells**: the value is the raw result – Excel gets numbers (`downloadExcel()` exports the footer, 6.10), a footer
  renderer of the column (`rendererMap.footer`) gets the number. Without one the text is formatted: at most two
  decimals with thousands separators (`"1,234.5"`), or `format` of the spec.
- **Recomputing**: once per change, never while scrolling. The table recomputes after filter, sorting, editing,
  `updateCells()` and `tableApi.repaint()` / `repaintHard()` – after changing row objects yourself call
  `tableApi.repaint()`, as for the cells.
- Invalid values: `sum`/`avg`/`min`/`max` use numbers only (`null`, `""`, `"abc"`, `NaN` are ignored; text is not
  converted – use `value: o => Number(o.amount)`), `count` counts rows, an empty set gives `sum` 0 and `avg`
  `undefined` (empty cell).

Several total rows, own labels and formats, computed values:

```ts
import { AggregateFooterConfig, formatAggregateValue } from "@guiexpert/table";

interface Order { customer: string; quantity: number; price: number; total: number; }

const footerAggregates: AggregateFooterConfig<Order> = {
  labelProperty: "customer",
  rows: [
    { label: "Sum", aggregates: { quantity: "sum", total: "sum" } },
    { label: (rowCount: number) => `Ø of ${rowCount}`, aggregates: {
        quantity: "avg",
        total: { aggregator: "avg", format: v => `${formatAggregateValue(v)} €` } } },
    { label: "Largest order", aggregates: { total: { aggregator: "max", value: o => o.quantity * o.price } } }
  ]
};
```

The same aggregators work without a table – one pass over the rows, results by key:

```ts
import { Aggregators, aggregate, aggregateColumns } from "@guiexpert/table";

const sales = [{ region: "North", amount: 100 }, { region: "South", amount: 80 }, { region: "North", amount: 120 }];
aggregate(sales, "amount", "sum");                                         // 300
aggregateColumns(sales, { amount: "avg", region: "countDistinct" });       // { amount: 100, region: 2 }
const avg = Aggregators.avg;                                               // partial results merge correctly:
const north = [100, 120].reduce((s, v) => avg.add(s, v), avg.init());
const south = [80].reduce((s, v) => avg.add(s, v), avg.init());
avg.result(avg.merge(north, south));                                       // 100 – not the mean of 110 and 80
```

Read the results of the footer (e.g. for a title): `(tableModel.getAreaModel("footer") as AreaModelAggregateFooter).getResults()`.

**Your own footer model** – for layouts the built-in one doesn't cover (e.g. text that spans several columns): extend
`AreaModel` and compute the cells from the rows the body currently shows (`getFilteredRows()` = after
`externalFilterFunction`, in display order). Cache the sums yourself and drop the cache in `invalidateDerivedValues()` – the table
calls it after filter, sorting, editing and `tableApi.repaint()`:

```ts
import { AreaModel, AreaModelObjectArray, aggregateColumns } from "@guiexpert/table";

interface OrderIf { id: number; city: string; total: number; }

class OrderTotalsFooterModel extends AreaModel {
  private totals?: Record<string, unknown>;
  constructor(private readonly getBody: () => AreaModelObjectArray<OrderIf>) {
    super();
    this.areaIdent = "footer";
  }
  invalidateDerivedValues(): void { this.totals = undefined; }   // called by the table (since 1.1.94)
  override getRowCount(): number { return 1; }
  override getRowHeight(_rowIndex: number): number { return 34; }
  override getValueAt(_rowIndex: number, columnIndex: number): any {
    const rows = this.getBody().getFilteredRows();          // only the rows that pass the filter
    this.totals ??= aggregateColumns(rows, { total: "sum" });
    if (columnIndex === 1) return rows.length + " orders";
    if (columnIndex === 2) return this.totals["total"];
    return "Σ";
  }
}
```

Pass it as `footerAreaModel: new OrderTotalsFooterModel(() => tableModel.getBodyModel() as AreaModelObjectArray<OrderIf>)`.

### 5.5 Millions of rows: your own area model

You do not need to hold the data in an array. Extend `AreaModel` and compute the cells on demand – the table only
asks for the visible ones:

```ts
import { AreaModel, ColumnDef, TableFactory, px120, px200 } from "@guiexpert/table";

class MillionRowsModel extends AreaModel {
  constructor(private readonly rowCount: number) { super(); }

  override getRowCount(): number { return this.rowCount; }
  override getRowHeight(_rowIndex: number): number { return 34; }
  override getConstantRowHeight(): number | undefined { return 34; }   // since 1.1.85: constant-time scrolling
  override getYPosByRowIndex(rowIndex: number): number { return rowIndex * 34; }  // used by scrollToIndex()
  override getValueAt(rowIndex: number, columnIndex: number): string | number {
    return columnIndex === 0 ? "id" + rowIndex : rowIndex * 3;
  }
}

const tableModel = TableFactory.createTableModel({
  bodyAreaModel: new MillionRowsModel(2_000_000),
  columnDefs: [new ColumnDef("id", "ID", px120), new ColumnDef("value", "Value", px200)]
});
```

The showcase *Large dataset* (https://gui.expert/showcase/large) does exactly this with 2 million rows
(`createLargeModelAndOptions` in `@guiexpert/demo-table-models`).

Tips for very large models:
- **Row heights of your model win over `defaultRowHeights`** (since 1.1.107): the scroll height, the header and the
  footer height are the heights the table draws – `getConstantRowHeight()` × rows, otherwise the sum of
  `getRowHeight()`. `defaultRowHeights` (34 px by default, `TableFactory` always sets it) only counts for a model whose
  `getRowHeight()` returns 0. Before, a model with 20 px rows got a scroll height of 34 px per row: a scroll bar
  without overflow (15 rows), a thumb that was too small. Models the factory builds (from `rows`, `bodyData` …) get
  their height from `defaultRowHeights` – nothing changes for them; an area model of yours (also a built-in class
  created with its own height) is measured with its height now. Without `getConstantRowHeight()` the heights are
  summed on every `repaintHard()` (O(n)) – return it when all rows are equally high.
- Return the row height from `getConstantRowHeight()` if all rows are equally high – the renderer then computes the
  first visible row directly instead of summing up the heights of all rows above it (2 million rows: rendering at the
  end of the table drops from ~29 ms to ~15 ms). The built-in models do this automatically.
- `scrollToIndex()` and `ensureRowIsVisible()` position the body rows with the row layout of the table (the heights
  the rows are drawn with, since 1.1.107) – your `getYPosByRowIndex()` is not needed for that. The defaults of
  `AreaModel` and of the built-in models derive it from the row heights (O(1) with `getConstantRowHeight()`, otherwise
  O(n)); since 1.1.107 the built-in models also follow an overridden `getRowHeight()`.
- Variable row heights: since 1.1.97 the table keeps prefix sums of the heights (`RowLayout`), so a scroll frame finds
  the first visible row by a binary search – 2 million rows with variable heights render as fast as with a constant
  height (before, every frame summed the heights of all rows above the viewport). The sums are built again after
  filtering, sorting, editing and `repaint()`/`repaintHard()`; if your `getRowHeight()` changes on its own, call
  `tableApi.repaint()`.

### 5.6 Row grouping with aggregation (since 1.1.94)

Flat rows grouped by one or more properties: every group is a row with an arrow, a label (`"Nord (3)"`) and the
aggregates of its rows per column; below it the sub-groups or the original rows; a total row in the footer. The columns
stay the columns of your data (unlike a pivot table). Built on the tree table, so expanding, `expandAll()`/`collapseAll()`,
keyboard, screen readers and `autoRestoreOptions` work as there.

```ts
import { ColumnDef, RowGroupFactory, px120 } from "@guiexpert/table";

interface Sale { region: string; produkt: string; monat: string; umsatz: number; }

const sales: Sale[] = [
  { region: "Nord", produkt: "A", monat: "Jan", umsatz: 100 }, { region: "Nord", produkt: "B", monat: "Jan", umsatz: 50 },
  { region: "Süd", produkt: "A", monat: "Jan", umsatz: 80 }, { region: "Nord", produkt: "A", monat: "Feb", umsatz: 120 },
  { region: "Süd", produkt: "B", monat: "Feb", umsatz: 70 }, { region: "Süd", produkt: "A", monat: "Feb", umsatz: 30 }
];
const tableModel = RowGroupFactory.createTableModel<Sale>({
  rows: sales,
  columnDefs: ["region", "produkt", "monat", "umsatz"].map(p => new ColumnDef(p, p, px120)),
  groupBy: ["region", "produkt"],          // levels, top first
  aggregations: { umsatz: "sum" }          // key = property of the column
});
// ▾ Nord (3)  … 270   ▾ A (2) … 220   Jan 100 · Feb 120   ▾ B (1) … 50 …   footer: "6 rows" … 450
```

What the factory does: a group column (arrows and labels, fixed on the left, behind row numbers and checkbox column)
with the header `"region › produkt"`, the grouped columns hidden (`hideGroupedColumns: false` keeps them), the body an
`AreaModelRowGroups`, a total row from the `aggregations` (`footerAggregates: false` removes it, or pass an own
configuration as in 5.4).

- **Levels**: property paths (`"address.city"`), functions (`o => new Date(o.date).getFullYear()`) or
  `{ value, name, label, format, order }`. Groups are ordered ascending (`order: "desc" | "insertion" | (a, b) => …`);
  `null`, `undefined` and `""` form one group `"(empty)"` (`emptyLabel`), always last; `1` and `"1"` are different groups.
- **Aggregates**: the aggregators of 5.4. Every group above the last level merges the states of its sub-groups – an
  average is the average of all rows (Nord: 270 / 3 = 90), never the average of averages. Formatted with `format` of the
  spec or two decimals; the cell value stays the number (Excel).
- **Expanded**: `expanded: true` (default), `false`, a number of open levels (`0` = all closed) or `(group) => boolean`.
- **Filter**: `externalFilterFunction` gets **your objects** – the same function as in the flat table. Groups without a
  match disappear; counts, aggregates and the total row follow the filter.
- **Sorting**: a click on an aggregated column sorts the groups by their aggregate and the rows by their value; on the
  group column the groups by key. `tableApi.sort((a, b) => …)` sorts the rows inside their groups (your objects).
- **Editing**: group rows are not editable. A changed value recomputes only the groups of that row; a changed grouped
  value moves the row into its new group. After changing data yourself: `tableApi.repaint()`; after changing grouped
  values: `body.regroup()` + `tableApi.repaintHard()`.
- **Export**: copy and Excel contain the group rows (label, raw aggregates) and the rows – hidden columns are left out.

Regroup at runtime – no new model, so no framework wrapper rebuilds the table; expanded groups, filter, sorting and
checked rows stay:

```ts
import { TableApi } from "@guiexpert/table";

declare const tableApi: TableApi;                 // from tableReady
const select = document.createElement("select");  // options "region", "produkt", "region,produkt", ""
select.addEventListener("change", () => tableApi.setRowGroupBy(select.value ? select.value.split(",") : []));
```

Read the groups (e.g. for a chart) – `getGroups()`, `findGroup(path)`, `getRowGroup(rowIndex)`, `getTotals()`:

```ts
import { AreaModelRowGroups, TableModelIf } from "@guiexpert/table";

declare const tableModel: TableModelIf;
const body = tableModel.getBodyModel() as AreaModelRowGroups<{ region: string; umsatz: number }>;
const perRegion = body.getGroups().map(g => ({ region: g.label, umsatz: g.results["umsatz"], rows: g.count }));
```

Without a table, the engine groups and aggregates any array: `groupRows(rows, ["region"])` +
`aggregateRowGroups(groups, { umsatz: "avg" })`.

Not included: a group panel to drag columns into (build it with `setRowGroupBy`), Excel outline levels. Values of a
property as columns: pivot tables (5.7).

### 5.7 Pivot tables (since 1.1.94)

A pivot table does three things at once: it **groups** the rows by row fields (several fields = a hierarchy with
subtotals, as in a row grouping, 5.6), turns the **values of column fields into columns** (several fields = a multi-row
header) and **aggregates** values per row × column – with a total column, a total row and a grand total. It is not a
transposition: the number of columns depends on the data. There are no detail rows.

```ts
import { PivotFactory } from "@guiexpert/table";

interface Sale { region: string; produkt: string; monat: string; umsatz: number; }

const sales: Sale[] = [
  { region: "Nord", produkt: "A", monat: "Jan", umsatz: 100 }, { region: "Nord", produkt: "B", monat: "Jan", umsatz: 50 },
  { region: "Süd", produkt: "A", monat: "Jan", umsatz: 80 }, { region: "Nord", produkt: "A", monat: "Feb", umsatz: 120 },
  { region: "Süd", produkt: "B", monat: "Feb", umsatz: 70 }, { region: "Süd", produkt: "A", monat: "Feb", umsatz: 30 }
];
const tableModel = PivotFactory.createTableModel<Sale>({
  rows: sales,
  rowFields: ["region"],                                   // like groupBy of a row grouping
  columnFields: [{ value: "monat", order: "insertion" }],  // Jan before Feb (order in the data)
  values: ["umsatz"]                                       // the sum of umsatz
});
// Region | Jan | Feb | Total
// Nord   | 150 | 120 |   270
// Süd    |  80 | 100 |   180
// Total  | 230 | 220 |   450   (footer)
```

What the factory does: a group column (arrows and labels, fixed on the left, header `"Region"` from the field), one
column per column key × value, the total column(s) fixed on the right (`totalColumn: true` scrolls them,
`false` removes them), a grouped header (`AreaModelCellGroups`) and a total row (`totalRow: false` removes it). The body
is an `AreaModelPivot` (a tree), the model a `PivotTableModel` – a normal `TableModelIf` for every wrapper.

- **Fields** (`rowFields`, `columnFields`): the form of a row grouping level – a property path (`"address.city"`), a
  function (`o => new Date(o.date).getFullYear()`) or `{ value, name, label, format, order }`. Keys are ordered ascending
  by default; `null`, `undefined` and `""` are one key `"(empty)"` (`emptyLabel`), always last; `1` and `"1"` differ.
- **Values**: `"umsatz"` (sum) or `{ value, aggregator, label, name, format }` with the aggregators of 5.4 (`sum`, `count`,
  `avg`, `min`, `max`, `countDistinct`, `first`, `last` or your own `AggregatorIf`). Several values give every column key
  one column per value (`Jan › Sum`, `Jan › Count`).
- **Subtotals and totals** are merged from aggregation states, never from finished cells: the Jan total of an average
  is 230 / 3 = 76.67, not the mean of the region averages (77.5).
- **Empty combinations** are `undefined` (Excel: an empty cell), shown as `emptyText` (default `""`, e.g. `"–"`) – not 0.
- **Hierarchies**: `rowFields: ["region", "produkt"]` – group rows carry the subtotals (`subtotals: false` leaves them
  empty), `expanded` as in 5.6. Two column fields: a two-row header and a subtotal column per column group
  (`columnSubtotals`, default with ≥ 2 column fields); the group gets a toggle and, collapsed, shows only its total.
- **`maxColumns`** (default 1000 column keys): more keys → the first ones are shown and a warning is logged; totals and
  subtotals still count all rows (`getResult().truncated`).

Two column fields from a date, two values:

```ts
import { PivotFactory } from "@guiexpert/table";

interface Order { country: string; city: string; date: string; quantity: number; total: number; }
declare const orders: Order[];

const tableModel = PivotFactory.createTableModel<Order>({
  rows: orders,
  rowFields: ["country", "city"],
  columnFields: [
    { name: "year", label: "Year", value: o => new Date(o.date).getFullYear() },
    { name: "quarter", label: "Quarter", value: o => Math.floor(new Date(o.date).getMonth() / 3) + 1, format: q => `Q${q}` }
  ],
  values: [{ value: "total", label: "Revenue" }, { value: "quantity", aggregator: "count", label: "Orders" }],
  expanded: 0,          // countries closed
  emptyText: "–"
});
// header: 2025 (Q1 … Q4 | 2025 Total) 2026 (…) | Total – every key with "Revenue" and "Orders"
```

**Filter** – `externalFilterFunction` gets **your source objects** (as in a flat table and in a row grouping) and works
before the aggregation; all cells and totals follow, rows without a match disappear, the columns stay:

```ts
import { TableApi, TableOptions } from "@guiexpert/table";

interface Sale { region: string; produkt: string; monat: string; umsatz: number; }
declare const tableApi: TableApi;
declare const tableOptions: TableOptions;

tableOptions.externalFilterFunction = (sale: Sale) => sale.produkt === "A";
tableApi.externalFilterChanged();   // Nord: Jan 100, Feb 120 · Süd: Jan 80, Feb 30 · Total 330
```

**Pivot again at runtime** – other fields, values or rows – without a new model (a new model would rebuild the table in
every framework wrapper). The same table gets new columns; expanded rows, the filter, the widths of columns that stay and
columns hidden with `setColumnVisible` are kept, sorting, selection and focus are reset; an invalid configuration throws
and changes nothing:

```ts
import { TableApi } from "@guiexpert/table";

declare const tableApi: TableApi;   // from tableReady
const select = document.createElement("select");   // options "monat", "produkt"
select.addEventListener("change", () => tableApi.setPivotConfig({ columnFields: [select.value] }));
tableApi.setPivotConfig({ values: [{ value: "umsatz", aggregator: "avg" }] });   // averages instead of sums
```

**Sorting**: a click on a value header sorts the rows of every level by that value (empty cells last), on the group
column by key; `tableApi.sortByColumn(body.getColumnProperty([])!, "desc")` sorts by the total. **Export**: copy and
Excel contain the pivot view (header labels, raw numbers, totals). **Drill-down** and own evaluations:

```ts
import { PivotTableModel } from "@guiexpert/table";

interface Sale { region: string; produkt: string; monat: string; umsatz: number; }
declare const tableModel: PivotTableModel<Sale>;

const body = tableModel.getPivotBody();
const rowsOfCell = body.getCellSourceRows(0, body.getColumnIndex(["Jan"]));   // the sales behind "Nord, Jan"
const result = body.getResult();                                            // keys and all values, DOM-free
const perRegion = result.rowGroups.map(r => ({ region: r.label, total: result.getValue(r) }));
```

Without a table, the engine pivots any array: `pivotRows(rows, { rowFields, columnFields, values })` →
`result.getValue(row?, column?, value?)`.

Not included: a field list to drag fields into (build it with `setPivotConfig`), subtotal rows below the groups, a
filter on finished pivot rows ("only regions > 200") and Excel outline levels.

---

### 5.8 Show values as: shares, running totals, ranks (since 1.1.95)

`showValuesAs` shows the numbers of a column differently – without changing the data:

```ts
import { ColumnDef, TableFactory } from "@guiexpert/table";

interface Item { product: string; price: number; quantity: number; }
declare const items: Item[];

const tableModel = TableFactory.createTableModel({
  rows: items,
  columnDefs: [
    ColumnDef.create({ property: "product", headerLabel: "Product" }),
    ColumnDef.create({ property: "total", headerLabel: "Total", valueGetter: (o: Item) => o.price * o.quantity }),
    ColumnDef.create({ property: "share", headerLabel: "Share", valueGetter: (o: Item) => o.price * o.quantity,
                       showValuesAs: "percentOfColumnTotal" })               // 66.7%, 26.9%, 6.4%
  ]
});
```

| Mode | Shows | Flat table | Tree / row groups | Pivot |
|---|---|---|---|---|
| `percentOfColumnTotal` | value / sum of the column | ✓ | sum of the (filtered) leaf rows | cell / column total |
| `percentOfGrandTotal` | value / grand total | = column total | = column total | cell / grand total |
| `percentOfParentTotal` | value / total of the parent | = column total | value / sum of the siblings – each group = 100 % | cell / parent row |
| `percentOfRowTotal` | value / row total | – | – | cell / row total |
| `differenceFromPrevious` | value − row above (first row empty) | ✓ | among siblings | – |
| `runningTotal` | sum up to the row (display order) | ✓ | among siblings | – |
| `rank` | 1 = largest, ties share a rank (1, 2, 2, 4) | ✓ | among siblings | – |

- **Reference:** the **filtered** rows (like the total row): with a filter the visible shares add up to 100 %.
  Not applicable (–): the value is shown. Values that are no numbers and a total of 0 give an empty cell.
- **Text:** percentages with one decimal (`"66.7%"`); `{ mode, fractionDigits: 2 }` or `{ mode, format: v => … }`
  (text only, never HTML). Each cell is rounded for itself – the shown shares may add up to 99.9 % or 100.1 %; the
  values themselves add up to exactly 1.
- **Sorting** uses the raw value: for all shares that is the same order; running totals, differences and ranks
  follow the new order (sorting *by* them would be circular). A pivot sorts a `percentOfRowTotal` column by the share.
- **Export:** the shown value – copy as text (`66.7%`), Excel as number with the format `0.0%` (the default
  `ExcelService`; an own `ExcelServiceIf` gets plain numbers unless it sets `supportsNumberFormats`).
- **At runtime:** `tableApi.setShowValuesAs("total", "runningTotal")`, `undefined` = values again;
  `tableApi.getShowValuesAs("total")`.
- **Pivot:** per value – `values: [{ value: "umsatz", showValuesAs: "percentOfRowTotal" }]` (each pivot row = 100 %;
  the total row and the total column follow).
- For own models: `calculateShowValuesAs(values, mode)` and `formatShowValuesAs(value, mode)` are DOM-free helpers.

### 5.9 Formulas (since 1.1.95)

A formula column is a calculated column whose getter is compiled from a text – e.g. typed by your users:

```ts
import { ColumnDef, TableFactory, compileFormula, isFormulaError } from "@guiexpert/table";

interface Item { product: string; price: number; quantity: number; }
declare const items: Item[];

const tableModel = TableFactory.createTableModel({
  rows: items,
  columnDefs: [
    ColumnDef.create({ property: "product", headerLabel: "Product" }),
    ColumnDef.create({ property: "net", headerLabel: "Net", formula: "[price] * [quantity]" }),
    ColumnDef.create({ property: "gross", headerLabel: "Gross", formula: "ROUND([net] * 1.19, 2)" }),   // 3091.62
    ColumnDef.create({ property: "share", headerLabel: "Share %", formula: "ROUND([net] / SUM([net]) * 100, 1)" })
  ],
  footerAggregates: { net: "sum", gross: "sum" }
});

const result = compileFormula("[price] / [quantity]").evaluate({ price: 10, quantity: 0 });
if (isFormulaError(result)) console.log(result.code, result.message);   // "#DIV/0!" "Division by zero"
```

**Grammar**

| Element | Examples |
|---|---|
| Field (own property of the row or another calculated column) | `[price]`, `[address.city]`, `[Unit price]`, `[a\]b]` |
| Numbers, texts, booleans | `12`, `1.5`, `.5`, `1e3`, `"text"`, `'text'` (escapes `\" \' \\ \n \t`), `TRUE`, `FALSE` |
| Operators (weak → strong) | `= == <> != < <= > >=` · `&` (text) · `+ -` · `* /` · unary `-` · `^` (power, right-associative) |
| Functions (case-insensitive) | `ROUND(x, digits)`, `ABS`, `FLOOR`, `CEILING`, `MOD`, `SQRT`, `POWER`, `IF(c, a, b)`, `IFERROR(x, y)`, `AND`, `OR`, `NOT`, `CONCAT`, `LEN`, `UPPER`, `LOWER`, `TRIM`, `ISBLANK` |
| Aggregates | `SUM([x])`, `AVG([x])` / `AVERAGE`, `MIN`, `MAX`, `COUNT` – with exactly one field: over the filtered rows of the column (cached); otherwise over the arguments (`MAX([a], [b])`) |

A leading `=` is ignored. **Unlike Excel** `-2^2` is `-4` (math convention). Blank values count as `0` resp. `""`, numeric
texts (`"3"`) as numbers, booleans as 1/0, dates as milliseconds. `ROUND` rounds half away from zero
(`ROUND(1.005, 2) = 1.01`). Own functions: `formulaOptions: { functions: { VAT: net => Number(net) * 0.19 } }`
(also for `compileFormula`); `FORMULA_FUNCTION_NAMES` lists the built-in ones.

**Error values instead of exceptions** – the cell shows the code, gets the class `ge-table-cell-error`
(`--ge-table-cell-error-color`) and the message as tooltip:

| Code | When |
|---|---|
| `#ERROR!` | syntax error (`[price] *`, missing `)`, more than 10,000 characters or 64 levels) – every cell of the column |
| `#NAME?` | unknown field or function |
| `#VALUE!` | wrong type (`"abc" * 2`), an own function threw |
| `#DIV/0!` | division by zero, `AVG` of nothing |
| `#NUM!` | no finite result (`SQRT(-1)`, `10 ^ 400`) |
| `#CIRC!` | circular reference between calculated columns (`[a]` uses `[b]` uses `[a]`, or `SUM` of the own column) |

Errors propagate (`[a] / 0 + 1` → `#DIV/0!`), `IFERROR(x, fallback)` catches them, sorting puts them last, copy and
Excel get the code as text. Unlike a spreadsheet, totals (`SUM([x])`, `footerAggregates`) **skip** error cells, and
`AND`/`OR`/`IF` stop at the first deciding argument (`AND(FALSE, 1/0)` is `FALSE`). At most 1,000 operators per formula.

**Security:** formulas are parsed into a syntax tree and evaluated by an interpreter – **no `eval`, no `new Function`**
(works with a strict Content-Security-Policy). User input can't run code: only the listed functions exist, fields read
own properties only (`[constructor]`, `[__proto__]` are `#NAME?`), and Excel gets values, never formulas.

**At runtime** (e.g. an input field of your app – there is no built-in formula editor, the UI belongs to the app):

```ts
import type { TableApi } from "@guiexpert/table";

declare const tableApi: TableApi;
declare const input: HTMLInputElement;
declare const hint: HTMLElement;

input.addEventListener("change", () => {
  const error = tableApi.setColumnFormula("custom", input.value);   // compiles, repaints
  hint.textContent = error ? `${error.code} ${error.message}` : "";
});
```

No cell references like `=B2*C2` in column formulas: positions change with sorting, filter and virtual scrolling – a
column formula refers to fields of the same row and to column aggregates. Spreadsheet formulas with A1 references in
the cells themselves: 6.23 – 6.25 (since 1.1.99). 1,000,000 rows with a formula column: compiled once, ~0.5 µs per row
and evaluated only for the visible cells (`bench/formula.bench.ts`).

### 5.10 Cover grid: items as tiles

Not every list is a table: book or comic covers, photos, products, videos. `CoverGridFactory.createCoverGridModel()`
returns a `CoverGridTableModel` that shows a flat array as **tiles** – as many per row as fit into the width
(`floor(width / coverWidth)`, at least one), no header, no footer. It is a normal GuiExpert Table with a different
model: only the visible rows are in the DOM, filter, sort, scroll position and resize work as usual. Since 1.1.115 the
grid is usable with the keyboard: the arrow keys move from item to item, Enter and a double click open a tile.

```ts
import {
  AreaIdent, AreaModelIf, CellRendererIf, CoverGridFactory, EventAdapter, GeCellActivateEvent, RendererCleanupFnType,
  SimpleDomService, TableScope
} from "@guiexpert/table";

interface Book { title: string; coverUrl: string; }

class BookRenderer implements CellRendererIf {
  render(cellDiv: HTMLDivElement, _row: number, _col: number, _area: AreaIdent, _model: AreaModelIf,
         cellValue: any): RendererCleanupFnType | undefined {
    const book = cellValue as Book | undefined;
    if (!book) return undefined;                 // the cells after the last item are empty
    const img = document.createElement("img");
    img.src = book.coverUrl;
    img.alt = book.title;                        // user data as text/attribute, never as innerHTML
    img.style.cssText = "width: 100%; height: 100%; object-fit: cover; padding: 8px; box-sizing: border-box";
    cellDiv.append(img);
    return undefined;
  }
}

declare const books: Book[];
declare const host: HTMLDivElement;              // needs a height, like every table
let searchText = "";

const tableModel = CoverGridFactory.createCoverGridModel(books, new BookRenderer(), 160, 240);
const tableOptions = {
  ...CoverGridFactory.createCoverGridDefaultOptions(240, () => "books"),   // no borders, no hover, focus frame after keys
  externalFilterFunction: (book: Book) => book.title.toLowerCase().includes(searchText)
};
const listener = new EventAdapter();
listener.onCellActivated = (evt: GeCellActivateEvent) => {     // Enter on the focused tile or a double click
  console.info("open", (evt.value as Book).title, evt.source);   // evt.value = the item, source "keyboard" | "mouse"
};
listener.onMouseClicked = evt => {
  const book = tableModel.bodyModel.getValueAt(evt.rowIndex, evt.columnIndex);   // the tile under the mouse
  if (book) console.info("select", book.title);                // undefined for an empty tile after the last item
};
const tableApi = new TableScope(host, tableModel, new SimpleDomService(), tableOptions, listener)
  .firstInit()
  .getApi();
```

`createCoverGridModel(items, cellRenderer, coverWidth = 200, coverHeight = 300, width = 0, firstRowPaddingTop = 0)`:
the renderer gets the **item** as `cellValue`; `firstRowPaddingTop` makes the first row higher (room for a floating
toolbar above the first tiles). `createCoverGridDefaultOptions(rowHeight, getStorageKeyFn)` switches off borders and
hover, restores the scroll position under the given key and shows the focus frame only while the grid is used with the
keyboard (`focusFrame: "keyboard"`). (Before 1.1.115 the method was only available under the misspelled name
`createCoverGrisDefaultOptions` – it still works, deprecated.)

| Task | How |
|---|---|
| Width / number of columns | automatic: the table hands the width of its host to the model (`setParentWidth`) on start and after a resize (debounced, `resizeEventDebounceDelay`; with `coverGridFill` in the same frame). Immediately: `tableApi.recalcColumnWidths()` |
| Tile size | `tableModel.bodyModel.coverWidth = 220; tableModel.bodyModel.coverHeight = 330; tableApi.repaintHard();` – no new model |
| Fill the width (since 1.1.117) | `tableOptions.coverGridFill: { tileWidth: 165, aspectRatio: 220 / 165, extraHeight: 44 }` – see "Full width" below. At runtime: `tableApi.setCoverGridFill({ tileWidth: 220 })`, off: `setCoverGridFill(false)` |
| Filter | `externalFilterFunction` gets the item; after a change `tableApi.externalFilterChanged()` (scrolls to the top, keeps the order) |
| Sort | `tableApi.sort((a, b) => a.title.localeCompare(b.title))` – sorts the shown items; survives the next filter |
| New items | `tableModel.bodyModel.items = list; tableModel.bodyModel.filteredItems = list; tableApi.repaintHard();` (or `externalFilterChanged()` when a filter is set) |
| Item ↔ cell | `bodyModel.getValueAt(row, col)` = `filteredItems[row * columns + col]`; to scroll to item `i`: `tableApi.scrollToIndex(0, Math.floor(i / tableModel.getColumnCount()))` |
| Keyboard (since 1.1.115) | the tiles are **one sequence**: ← / → previous / next item (wrap over the end of a row, mirrored in right-to-left), ↑ / ↓ one row (↓ without a tile below: the last item), Home / End and Ctrl/⌘+Home / End first / last item, Page Up / Down one page. Empty tiles after the last item never get the focus (keyboard and mouse). Tab into the grid focuses the first visible item. One render per key |
| Open a tile (since 1.1.115) | `listener.onCellActivated = evt => …` – **Enter** on the focused tile and a **double click** report the same event: `evt.value` = the item, `evt.source` = `"keyboard"` \| `"mouse"`. Wrappers: `cellActivated`. The Enter key is not consumed – call `evt.originalEvent?.stopPropagation()` if a dialog around the grid also reacts to Enter. A held Enter key reports once; a double click on a button, link or input that your renderer put into the tile belongs to that control |
| Focus (since 1.1.115) | the focus follows the **item**: after `sort()`, a filter, a resize (another number of tiles per row) or new items the same item is focused (`onFocusChanged` reports the new cell). An item that is filtered out hands the focus to the tile at its place, no items = no focus. Focused item: `bodyModel.getValueAt(...focusModel.getFocus())` |
| Scroll position (since 1.1.116) | `createCoverGridDefaultOptions` stores it under the key of `getStorageKeyFn`: the pixels **and** the id of the first item of the first visible row (`id`/`uuid` of the item or your `autoRestoreOptions.getRowId(item, index)`). After a restore with another width (another number of tiles per row) or new items the grid scrolls to the row of that item; items without id (image URLs): only the pixels. While the grid lives, a resize or a new tile size (`coverWidth`/`coverHeight` + `repaintHard()`, `fitCoversToWidth`) keeps the top item at the top – in the same render pass (a filter still scrolls to the top) No console warning – do **not** set `getRowId: (_row, rowIndex) => rowIndex` for a cover grid, a row number points to other items after a resize |
| Focus frame | `focusFrame: "keyboard"` (default of the cover grid): only after a key, a mouse press hides it. `"always"` shows it after clicks too, `"never"` hides it (then draw your own focus indicator in the renderer). Color: `--ge-table-focus-outline-color` / `--ge-table-focus-border`. No CSS trick needed |
| Selection | the cover grid has no selection model of its own – keep the selected item in your app and let the renderer mark it (repaint after a change) |
| Screen readers | the grid is a `role="grid"`, each tile a `gridcell`; the name of a tile is what your renderer puts into it – an `alt` text, a title, or `<span class="ge-table-sr-only">…</span>` (6.14) |

**Full width (since 1.1.117).** Without the option the tiles keep `coverWidth` and the space right of the last column
stays empty (960 px / 165 px → 5 columns, 135 px empty). `coverGridFill` stretches them:

```ts
declare const books: { title: string }[];
declare const renderer: CellRendererIf;          // draws one cover (see the BookRenderer above)
declare const host: HTMLDivElement;
declare const slider: HTMLInputElement;

const gridModel = CoverGridFactory.createCoverGridModel(books, renderer, 165, 264);
const gridOptions: TableOptionsIf = {
  ...CoverGridFactory.createCoverGridDefaultOptions(264, () => "books"),
  coverGridFill: { tileWidth: 165, aspectRatio: 220 / 165, extraHeight: 44 }   // 44 px: two lines of text
};
const gridApi = new TableScope(host, gridModel, new SimpleDomService(), gridOptions, new EventAdapter())
  .firstInit()
  .getApi();
slider.addEventListener("input", () => gridApi.setCoverGridFill({ tileWidth: Number(slider.value) }));
```

- Columns = `max(1, floor(width / tileWidth))`, then the tiles get wider until the last one ends flush with the edge –
  the first columns are 1 px wider if the width does not divide (961 px → 193 + 4 × 192). The width is the layout width
  of the table: next to a classic scroll bar the tiles leave room for it.
- Height = `round(tile width × aspectRatio) + extraHeight`; without `aspectRatio` it stays `coverHeight`.
- `bodyModel.coverWidth`/`coverHeight` hold the **effective** size (renderers can read them), the wanted width is
  `tableApi.getCoverGridFill()?.tileWidth`. `coverGridFill: true` = `{ tileWidth: coverWidth }`, height unchanged.
- A resize is taken over in the same frame with one render (not after `resizeEventDebounceDelay`); the top item and the
  focused item stay. `setCoverGridFill()` merges its parts (`{ tileWidth }` keeps the ratio), renders once and does not
  change the options object – a framework wrapper that rebuilds the table starts again with the options.
- Not a cover grid body: a console warning, no effect. Without a table: `bodyModel.setFill(…)` + `repaintHard()`,
  the geometry alone: `computeCoverGridFill(width, fill, coverHeight)`.
- Replaces the code before 1.1.117 – an own `ResizeObserver`, `recalcColumnWidths()` and a function that set
  `coverWidth`/`coverHeight` (`fitCoversToWidth` in the demo models).

Notes: without `coverGridFill` the tiles start at the left edge and keep their width; next to a classic scroll bar the number of tiles per row leaves room for the bar from the first render (fixed in 1.1.117 – before, one tile too many and a horizontal scroll bar for half a second). `sort()` sorts a copy: your `items` array keeps its order (since 1.1.115; before, it
was reordered as long as no filter was set). After you changed `items` (also after a `push`), hand the list over as
shown under "New items" – `filteredItems` is a copy as soon as a filter or a sort was applied, and then new items do
not appear by themselves; call `tableApi.sort(…)` again if the grid was sorted. Fixed in 1.1.115: no empty extra row when the last row is
full, and a grid narrower than one tile has one column (before: 0 columns and `Infinity` rows). Own tile models:
implement `AreaModelIf.getTileLayout()` (`TileLayoutIf`) to get the same keyboard navigation.

Demo: `pnpm serve:table-demo` → http://localhost:4200/cover-grid.html (10,000 – 100,000 books, search, size, order,
fill the width via `coverGridFill`). Showcase: [Cover grid](https://gui.expert/showcase/covergrid/run). Model, books and
renderer of both: `packages/demo-table-models/src/lib/createCoverGridModel.ts` (`createCoverGridModelAndOptions` with
`{ fill: true }`, `BookCoverRenderer`; `fitCoversToWidth` only for versions before 1.1.117).

## 6. Features

### 6.1 Cell renderers

Built-in renderers (all in `@guiexpert/table`): `NumberCellRenderer`, `PositiveAndNegativeNumberRenderer`,
`ProgressBarCellRenderer`, `NumberCellProgressBarCellRenderer`, `StarRatingCellRenderer`, `TrueFalseCellRenderer`,
`CheckboxBooleanPropertyCellRenderer`, `DateToLocaleDateCellRenderer`, `DateToIsoCellRenderer`,
`MaleFemaleToIconCellRenderer`, `SimpleArrayCellRenderer`, `ActionsCellRenderer`, edit renderers
`InputCellRenderer` and `SelectCellRenderer`.

Own renderer – implement `CellRendererIf`; you get the cell `<div>` and full control over its content:

```ts
import { AreaIdent, AreaModelIf, CellRendererIf, DomServiceIf, RendererCleanupFnType, escapeHtml } from "@guiexpert/table";

export class TrafficLightRenderer implements CellRendererIf {
  render(
    cellDiv: HTMLDivElement,
    _rowIndex: number,
    _columnIndex: number,
    _areaIdent: AreaIdent,
    _areaModel: AreaModelIf,
    cellValue: any,
    _domService: DomServiceIf): RendererCleanupFnType | undefined {
    const color = cellValue > 80 ? "#36BB6C" : cellValue > 40 ? "#f5b400" : "#e00034";
    cellDiv.innerHTML = `<span style="color:${color}">●</span> ${escapeHtml(cellValue)}`;
    return undefined;   // optionally return a cleanup function (called once when the cell goes away)
  }
}
```

**When a renderer runs (since 1.1.120).** Once when its row comes into view, and again with every repaint that may
show other data: `repaint()`, `repaintHard()`, `updateCells()`, sorting, a filter, new column widths. Scrolling, a
click and the arrow keys do **not** call it again for a row that stays visible – the row keeps its cells, only its
position changes; selection and focus are drawn on the kept cells. The cleanup function runs once: when the row leaves
the view, when the cell is built again, or when the table is destroyed. Before 1.1.120 every render pass (every scroll
step, every click) emptied the table and called every renderer again.

What follows from that:

- An `<img>`, `<canvas>`, `<video>`, `<input>`, web component or framework component you create in `render()` is the
  **same element** while its row is visible: no image is loaded again, an input keeps focus and caret, a component
  keeps its state. No cache of your own is needed.
- **Tell the table when data changed**: `tableApi.updateCells([...])` for single cells, `tableApi.repaint()` for
  everything. A value you change in your row objects without one of them shows up when the row is built again – not,
  as before, with the next scroll step or click.
- A renderer whose look depends on the **selection or the focus** is not called when they change. Use
  `getCustomClassesAt()` of your area model (a changed class builds the row again) or call `tableApi.repaint()` in
  `onSelectionChanged`.
- Horizontal scrolling builds the cells of the scrollable columns as before (fixed columns stay); a body with
  col-/rowspans is always built completely.
- `tableOptions.keepCellsOnScroll: false` brings back the behaviour before 1.1.120.

A picture per row:

```ts
import { AreaIdent, AreaModelIf, CellRendererIf, RendererCleanupFnType } from "@guiexpert/table";

export class PictureRenderer implements CellRendererIf {
  render(cellDiv: HTMLDivElement, _rowIndex: number, _columnIndex: number, _areaIdent: AreaIdent,
         _areaModel: AreaModelIf, url: unknown): RendererCleanupFnType | undefined {
    const img = document.createElement("img");   // once while the row is visible – not per scroll step
    img.src = String(url);
    img.alt = "";
    img.loading = "lazy";
    cellDiv.appendChild(img);
    return () => img.removeAttribute("src");     // once, when the row leaves the view: stops a running download
  }
}
```

Data written into `innerHTML` must go through `escapeHtml()` (or be set as text, e.g. `textContent`) – otherwise a
value like `<img src=x onerror=…>` from your server becomes markup and runs (HTML injection). The built-in renderers
and the CRUD dialogs escape their values.

Use it with `ColumnDef.create({ property: "score", headerLabel: "Score", bodyRenderer: new TrafficLightRenderer() })`
or per cell by overriding `getCellRenderer(rowIndex, columnIndex)` in your area model.

**Framework components as renderers**

| Framework | How |
|---|---|
| React / Preact / Solid / Svelte | `bodyRenderer: new ComponentRendererWrapper(MyComponent)` (import from the wrapper package). The component receives `rowIndex`, `columnIndex`, `areaIdent`, `areaModel`, `cellValue`. |
| Vue 3 | `new ComponentRendererWrapper(MyComponent, appContext)` – `appContext` from `getCurrentInstance()?.appContext`. |
| Angular | Inject `RenderWrapperFactory` and use `this.rwf.create(MyComponent, this.cdr)`; the component implements `ComponentRendererIf<T>` (`setData(rowIndex, columnIndex, areaIdent, areaModel, cellValue)`). |

### 6.2 Sorting

Columns are sortable by clicking the header when `sortable` returns `true`:

```ts
import { ColumnDef, TrueFn, px120 } from "@guiexpert/table";

const ageColumn = ColumnDef.create({
  property: "age",
  headerLabel: "Age",
  width: px120,
  sortable: TrueFn,
  sortComparator: (a: number, b: number) => a - b,   // optional, receives (valueA, valueB, rowA, rowB)
  sortState: "asc"                                     // optional initial state: "asc" | "desc" | ""
});
```

The user sorts with a **click** on the column header (asc → desc → asc …; since 1.1.122 – before, it took a double
click). A header that sorts shows a pointer cursor and, while it is unsorted, a faint arrow when the mouse is over it.
What counts as a sort click: the left button without Shift, Ctrl/⌘ or Alt, no drag, on the lowest header cell of the
column – not on the resize handle, the funnel of the filter menu or the toggle of a header group. A double click is
two steps (asc, then desc).

`tableOptions.columnSortTrigger` changes that:

| Value | A click on the header | A double click |
|---|---|---|
| `"click"` (default) | sorts | sorts twice |
| `"doubleClick"` | nothing | sorts – the behaviour up to 1.1.121 |
| `"none"` | nothing | nothing – sort from your own handler |

Enter on the focused header cell and `sortByColumn()` sort in every mode.

From code – e.g. from your own button – use `tableApi.sortByColumn("age", "desc")` (since 1.1.90): same result as the
click, including the header icon; without the second argument it toggles like the header. If you sorted in your own
`onMouseClicked` handler before 1.1.122: `onMouseClicked` is reported first, and the table does not sort again if the
handler already did. The Angular and Vue wrappers report clicks with a delay (`debounceMouseClickDelay`, 150 ms) –
there the column would be sorted twice: remove the handler or set `columnSortTrigger: "none"`.

Programmatically with a comparator: `tableApi.sort((a, b) => a.age - b.age)` or `tableApi.reSort()` (re-apply the current sorting,
e.g. after data changes); both repaint the table (since 1.1.86 – before, the new order only appeared after scrolling). Header sort icons are configured with `tableOptions.sortedOptions`.

### 6.3 Filtering

Filtering is done with an external filter function – the UI (input field, slider, …) is yours:

```ts
import { TableApi, TableOptions, TableOptionsIf } from "@guiexpert/table";

let searchText = "";
let tableApi: TableApi | undefined;          // from tableScope.getApi() or the tableReady event

const tableOptions: TableOptionsIf = {
  ...new TableOptions(),
  externalFilterFunction: (row: any) =>
    !searchText || JSON.stringify(row).toLowerCase().includes(searchText)
};

function onSearchInput(value: string) {
  searchText = value.toLowerCase();
  tableApi?.externalFilterChanged();   // re-applies the filter, scrolls to top and repaints
}
```

The current sort order survives a filter change (since 1.1.88): the last `tableApi.sort(fn)` or the header sort
(columns with a `sortState`) is applied again to the filtered rows.

Showcases: *Input filter*, *ID filter* and *Slider filter* on https://gui.expert/showcase.

### 6.4 Selection, focus and keyboard

```ts
import { SelectionModel, TableOptions, TableOptionsIf } from "@guiexpert/table";

const selectionModel = new SelectionModel("row", "multi");   // type: "none" | "cell" | "row" | "column" | "range"
                                                              // mode: "single" | "multi"
const tableOptions: TableOptionsIf = {
  ...new TableOptions(),
  getSelectionModel: () => selectionModel
};
```

- Without `getSelectionModel` / `getFocusModel` every table creates its **own** models (since 1.1.90; before, all
  tables without them shared one selection and focus). The default selection type is `"none"`.
- Mouse: click = focus (and a new selection), shift-click = range from the last click, Ctrl/⌘-click = toggle the
  cell (row/column for those types; mode `"multi"` keeps the rest of the selection), Ctrl/⌘+Alt-click = remove the
  cell, drag over body cells = range (type `"range"`, since 1.1.88).
- Ctrl/⌘+A selects all (not for type `"none"`), Ctrl/⌘+C then copies the displayed body – at most
  `CopyService.maxCopyCells` cells (default 1,000,000; larger selections are not copied).
- `selectionModel.getMergedRowIndices(rowCount)` returns the sorted indices of all rows with a selected cell (pass
  the row count when whole columns can be selected).
- Events: `selectionChanged` (payload `SelectionModelIf`) and `focusChanged` (payload `FocusModelIf`).
- API: `tableApi.clearSelection()`, `tableApi.setSelectionModel(new SelectionModel("cell", "single"))`,
  `tableApi.getSelectionModel()`.
- Since 1.1.94: `tableApi.getSelectionAggregates()` returns `{ count, numericCount, sum, avg, min, max, capped }` of the
  selected body cells (visible data columns; numbers only for sum/avg/min/max). Above
  `SelectionAggregator.maxCells` (default 1,000,000) nothing is computed (`capped: true`). A status bar like in a
  spreadsheet:

```ts
import { EventAdapter, SelectionModel, TableApi, formatAggregateValue } from "@guiexpert/table";

declare const tableApi: TableApi;                       // from tableReady / scope.getApi()
const statusBar = document.querySelector<HTMLDivElement>("#status")!;
const selectionModel = new SelectionModel("range", "multi");
const listener = new EventAdapter();                    // the eventListener of the table
listener.onSelectionChanged = () => {
  const a = tableApi.getSelectionAggregates();
  statusBar.textContent = a.capped ? "Selection too large"
    : a.numericCount ? `Count ${a.count} · Sum ${formatAggregateValue(a.sum)} · Average ${formatAggregateValue(a.avg)}`
    : a.count ? `Count ${a.count}` : "";
};
```

- Keyboard shortcuts (copy, select all, navigation, start editing) – see `tableApi.getShortcutActionMapping()`;
  override with `tableOptions.shortcutActionIdMapping` or disable with `shortcutActionsDisabled: true`.
  Action ids: `COPY_2_CLIPBOARD`, `START_EDITING`, `TOGGLE_SELECTION`, `SELECT_ALL`, `DESELECT_ALL`,
  `NAVIGATE_LEFT/RIGHT/UP/DOWN`, since 1.1.91 also `NAVIGATE_ROW_START/ROW_END/FIRST_CELL/LAST_CELL/PAGE_UP/PAGE_DOWN`
  and `ACTIVATE_CELL` (keys: 6.14), since 1.1.95 `MOVE_ROW_UP/DOWN` (Ctrl+Alt+↑/↓, row drag: 6.16), since 1.1.96
  `FILL_DOWN` / `FILL_RIGHT` (Ctrl/⌘+D, Ctrl/⌘+R, fill handle: 6.17); trigger them with
  `tableApi.triggerAction("SELECT_ALL")` (returns `true` if the action was used).

### 6.5 Events

| Event | Payload | Notes |
|---|---|---|
| `tableReady` | `TableApi` | once, after the first render |
| `mouseClicked` | `GeMouseEvent` (`rowIndex`, `columnIndex`, `areaIdent`, `clickCount`, `originalEvent`) | debounced in Angular and Vue (`debounceMouseClickDelay`, default 150 ms) |
| `mouseMoved`, `contextmenu`, `mouseDragging`, `mouseDraggingEnd` | `GeMouseEvent` | Angular names the last one `mouseDraggingEnded`; Angular: use `contextMenu` (`TableComponent` since 1.1.101, `TableSignalComponent`) – the deprecated `(contextmenu)` also receives the native `MouseEvent` first (Angular guide section 2) |
| `checkboxChanged` | `any[]` (checked rows) | tree/row checkboxes |
| `modelChanged` | `GeModelChangeEvent` | once per edit, fill or batch commit; since 1.1.96 with `changes` (old/new values) and `source` (6.17) |
| `selectionChanged` / `focusChanged` | `SelectionModelIf` / `FocusModelIf` | |
| `scroll` | `GeScrollEvent` | all wrappers (React: callback prop `scroll`) |
| `stateChanged` | `GeStateChangeEvent` | since 1.1.92, see 6.11 |
| `rowDragStart`, `rowDragMove`, `rowDragEnd` | `GeRowDragEvent` | since 1.1.95, see 6.16 (core: `onRowDragStart/Move/End`) |
| `batchEditChanged` | `GeBatchEditEvent` | since 1.1.96, pending changes of a batch edit, see 6.17 (core: `onBatchEditChanged`) |
| `detailExpandedChanged` | `GeDetailEvent` | since 1.1.97, a detail row was expanded or collapsed, see 6.18 (core: `onDetailExpandedChanged`) |
| `columnResizeStart`, `columnResizeEnd` | `GeColumnResizeEvent` | since 1.1.110, the user resized a column (handle dragged or double-clicked), see 6.27 (core: `onColumnResizeStart/End`) |
| `columnMoveStart`, `columnMoveEnd` | `GeColumnMoveEvent` | since 1.1.110, the user moved a column by its header, see 6.27 (core: `onColumnMoveStart/End`) |
| `filterChanged` | `GeFilterEvent` | since 1.1.114, column filters changed, see 6.28 (core: `onFilterChanged`) |
| `cellActivated` | `GeCellActivateEvent` | since 1.1.115, **Enter** on the focused body cell or a **double click** "opens" it – `evt.row` (the row of a list; a `TreeRow` in trees and groups: `evt.row.data`), `evt.value` (the item of a cover grid), `evt.source`. Only if the gesture did nothing else (checkbox, tree node, detail row, editor); the Enter key is not consumed. Core: `onCellActivated` |

**Clicks while the app renders (since 1.1.108).** The browser sends `click` only if `mousedown` and `mouseup` hit the
same element. A render between the two (`repaint()`, `repaintHard()`, `scrollToPixel()` from a live update) replaces
the pressed cell – before 1.1.108 `mouseClicked` (and the focus change, the double click) was lost. Now the table
reports the click itself for the **pressed** cell, if the mouse moved at most `MouseHandler.clickMoveTolerance` (4 px)
– also when the rows slid under the pointer (follow mode): the event carries the current index of the pressed row
object (rows added or removed in front are followed; a removed row gives no click). Exactly one event, native or not.

**A press whose `mouseup` never arrives (since 1.1.119).** A drag that the operating system takes over (Tauri /
Electron `startDrag` to drop a file into another program), an HTML5 drag out of a cell renderer (`draggable`, an
`<img>`), a system dialog: the page gets no `mouseup`. Before 1.1.119 the table stayed "pressed" – no hover, a range
selection or a column drag followed the pointer without a button, the next `mousedown` was ignored and live data
stopped following the end. Now the press ends by itself: with the first mouse movement anywhere in the document
without the pressed button (`MouseEvent.buttons`), a `pointercancel`, a `dragstart` that is not prevented, the window
losing the focus, or the next press. Nothing is dropped: a running column resize or move is cancelled like with Escape
(`columnResizeEnd` / `columnMoveEnd` with `type: "cancel"`), a range selection stays as it is, no click is reported,
and `mouseDraggingEnd` comes once if `mouseDragging` was reported. An app that starts the native drag itself knows the
moment and says so – until the next mouse movement the table can't know:

```ts
import type { TableApi } from "@guiexpert/table";

declare const tableApi: TableApi;
declare function startNativeDrag(paths: string[]): Promise<void>;   // e.g. the Tauri "drag" plugin

async function dragFilesOut(paths: string[]) {
  tableApi.releaseMouse();           // the system takes the mouse: no mouseup will come
  await startNativeDrag(paths);
}

if (!tableApi.isMouseDown()) {
  // not while the user clicks or drags in the table
}
```

Tests that drag with synthetic events must say that the button is held, like the browser does:
`new MouseEvent("mousemove", { bubbles: true, clientX, clientY, buttons: 1 })` (and `buttons: 1` for a
`pointermove` of a row drag or the fill handle) – a move with `buttons: 0` ends the press since 1.1.119.

### 6.6 Tree table and checkboxes

```ts
import { TableFactory, TreeFactory, ColumnDef, px120, px220 } from "@guiexpert/table";

interface PersonIf { lastName: string; preName: string; friends?: PersonIf[]; }

const data: PersonIf[] = [
  { lastName: "Miller", preName: "Ann", friends: [{ lastName: "Smith", preName: "Bob" }] }
];

const tree = TreeFactory.buildTreeRows<PersonIf>(data, "friends");   // "friends" = children property
// start collapsed (since 1.1.90) – expanded: boolean or (row, deep) => boolean, default true:
// TreeFactory.buildTreeRows<PersonIf>(data, { childrenProperty: "friends", expanded: false });

const tableModel = TableFactory.createTableModel({
  rows: tree,                                                          // TreeRow[] → tree area model
  columnDefs: [new ColumnDef("lastName", "Last Name", px220), new ColumnDef("preName", "Pre Name", px120)]
});
```

Row checkboxes in a tree: set `showCheckboxWihoutExtraColumn: true` in the options (checkbox inside the first
column) and listen to `checkboxChanged`. Arrow icons are configured with `tableOptions.treeOptions`.

Filtering a tree (`externalFilterFunction` + `tableApi.externalFilterChanged()`): the function receives the `TreeRow`
(use `row.data`) and is checked for **every** node, also below collapsed nodes. A node is shown if it or one of its
descendants matches and all its parents are expanded – the ancestors of a match stay visible (a collapsed ancestor
stays collapsed). The filter stays active when nodes are expanded, collapsed or sorted (since 1.1.91).
Expanding from code: set `treeRow.expanded = true`, then `treeAreaModel.recalcVisibleTreeRows()` and
`tableApi.repaintHard()`.
Showcases: *Tree table*, *Tree table with row checkbox*.

### 6.7 Inline editing

```ts
import {
  ColumnDef, DateToLocaleDateCellRenderer, SelectCellRenderer, ValueLabel,
  editInputPipeForNumber, px200
} from "@guiexpert/table";

const columnDefs = [
  ColumnDef.create({ property: "title", headerLabel: "Title", width: px200, editable: () => true }),
  ColumnDef.create({ property: "amount", headerLabel: "Amount", width: px200, editable: () => true,
    editInputPipe: editInputPipeForNumber }),                       // converts the input to a number
  ColumnDef.create({ property: "dueDate", headerLabel: "Due", width: px200, editable: () => true,
    bodyRenderer: new DateToLocaleDateCellRenderer() }),
  ColumnDef.create({ property: "priority", headerLabel: "Priority", width: px200, editable: () => true,
    getEditRenderer: () => new SelectCellRenderer([
      new ValueLabel("low", "Low"), new ValueLabel("high", "High")
    ]) })
];
```

Editing starts with a double click or the `START_EDITING` shortcut (F2); changes are written into the row objects and
reported via `modelChanged` (since 1.1.96 with old and new value in `evt.changes`; checks with `ColumnDef.validate`,
filling with the fill handle and collecting changes until "Save": 6.17). Since 1.1.89 this also works on cells with a renderer or a framework component, the
editor keeps the focus, and table shortcuts are ignored while typing in it.

For spreadsheet-like editing – type into a focused cell, Enter/Tab to commit and move on, Shift+arrows, Delete – switch
on `tableOptions.editing` (6.20).

### 6.8 Rowspan and colspan

Override `getRowspanAt` / `getColspanAt` in your area model:

```ts
import { AreaModelArrayOfArrays } from "@guiexpert/table";

class SpanModel extends AreaModelArrayOfArrays<string> {
  override getRowspanAt(rowIndex: number, columnIndex: number): number {
    return rowIndex % 4 === 0 && columnIndex === 0 ? 4 : 0;
  }
  override getColspanAt(rowIndex: number, columnIndex: number): number {
    return rowIndex % 10 === 1 && columnIndex === 2 ? 3 : 0;
  }
}
// new SpanModel("body", data, 34) as bodyAreaModel in TableFactory.createTableModel(...)
```

Multi-row header groups (open/close-able) are built with `AreaModelCellGroups`; see
`createTeamHeadergroupModel()` in `@guiexpert/demo-table-models`.

### 6.9 Live data updates

```ts
import { TableApi, TableCellUpdateEvent } from "@guiexpert/table";

function onPriceTick(tableApi: TableApi, row: number, col: number, price: number) {
  tableApi.updateCells([
    new TableCellUpdateEvent("body", row, col, price, { "ge-table-color-error": price < 0 })
  ]);                                   // writes into the model and re-renders only this cell
}
```

`tableApi.updateCells([], true)` repaints everything. Showcases: *Render speed* (fps), *Time table*, *Crypto*.
A footer from `footerAggregates` (5.4) is recomputed after `updateCells()`; after changing row objects yourself call
`tableApi.repaint()`.

**Appending rows – a live log (since 1.1.108).** Rows that keep coming (a log viewer, an event stream, a ticker of
trades): `tableApi.appendRows(rows, options)` appends them **in place** and shows them in **one** render pass.

```ts
import { TableApi } from "@guiexpert/table";

interface LogLine { time: string; level: string; text: string }

let frozen = false;                            // a "Freeze scroll" button of the app

function onLines(tableApi: TableApi, lines: LogLine[]) {   // once per animation frame, not per message
  const result = tableApi.appendRows(lines, {
    follow: frozen ? false : "auto",           // "auto": at the end → stay at the end ("tail -f")
    maxRows: 1_000_000                         // ring buffer: the oldest lines leave
  });
  if (result && !result.following) {
    console.log(`+${result.shown} new lines below`);
  }
}

function scrollToEnd(tableApi: TableApi) {     // "Scroll to end" button
  frozen = false;
  tableApi.repaintHard({ py: Number.MAX_SAFE_INTEGER });
}
```

- **O(k) for k new rows**: pushed to your array (`getAllRows()` is the array you passed, no copy). A filter
  (`externalFilterFunction`) runs only for the new rows; with a sorted column (or `sort(fn)`) they are merged in at their
  place (binary search, behind equal rows). `addRows()` copies all rows and resets filter and sort order – don't use it
  for live data.
- **Selection, focus, the anchor of Shift+arrows** (and checked rows) stay at their rows – the indices move along,
  without `onSelectionChanged` (unless a selected row left the ring buffer).
- **`follow`**: `"auto"` (default) follows the end if the view was at the end, otherwise the first visible row stays –
  also when rows are sorted in above it or leave the ring buffer. `false` keeps the row always ("freeze scroll"),
  `true` always jumps to the end. While the mouse button is held in the table, `"auto"` keeps the rows under the pointer
  and follows again after the release (unless the user scrolled).
- **`maxRows`**: the oldest rows are removed from the start, in blocks of at least 1 % of `maxRows` (removing from the
  start of an array moves all rows, the blocks make that rare) – the row count stays between 99 % and 100 % of `maxRows`.
- **Rows only below the view** (a reader in the middle of the log, no row removed): the cells are not rebuilt – only
  scroll height, scroll bar and `aria-rowcount` change. No announcement for screen readers per update.
- Result: `{ added, shown, removed, following }`; `false` (and a console warning) for a tree, row grouping, pivot,
  spreadsheet or cell formulas.
- **Freeze the intake** (collect lines while the user reads, append them later) is an app pattern: buffer the lines and
  call `appendRows` once with the whole block – one call, one render.
- **Clicks and keys during updates** arrive (since 1.1.108 a click survives a render between `mousedown` and `mouseup`,
  see 6.5). Read the clicked row through the row object: `tableApi.getBodyModel().getRowByIndex(evt.rowIndex)` – an
  index you stored a moment ago may point to another row after the next update.

**Own area model** (millions of lines in your own structure): append to it yourself, then tell the table –
`tableApi.rowsAppended(count, { follow, removedAtStart })` moves selection, focus and position along in the same way:

```ts
import { AreaModel, TableApi } from "@guiexpert/table";

class LogBody extends AreaModel {                 // millions of lines, 20 px each
  readonly lines: string[] = [];
  override getRowCount(): number { return this.lines.length; }
  override getRowHeight(): number { return 20; }
  override getConstantRowHeight(): number { return 20; }
  override getValueAt(row: number): string { return this.lines[row]; }
}

function onNewLines(tableApi: TableApi, body: LogBody, newLines: string[]) {
  for (const line of newLines) body.lines.push(line);       // a loop: push(...lines) overflows above ~100,000 lines
  const dropped = Math.max(0, body.lines.length - 1_000_000);
  body.lines.splice(0, dropped);                            // your own ring buffer
  tableApi.rowsAppended(newLines.length, { follow: "auto", removedAtStart: dropped });
}
```

Showcase *Live log* (`/showcase/logtail`), demo `apps/table-demo/log-tail.html`.

**Growing rows by hand (since 1.1.107).** Without `appendRows`/`rowsAppended`, the row count changes and you repaint:
`repaintHard()`. To keep a position – or to follow the end – pass it along: `repaintHard({ px, py })` counts the rows,
sets the position and renders **once** (`px`/`py` like `scrollToPixel`: `py` in content pixels, exact also above
8,000,000 px of rows, where the scroll bar is scaled; a missing axis keeps its position). Before, `repaintHard()` +
`scrollToPixel()` rendered three times, plus once more for the browser's `scroll` event.

```ts
import { AreaModel, TableApi } from "@guiexpert/table";

class LogBody extends AreaModel {                 // millions of lines, 20 px each
  readonly lines: string[] = [];
  override getRowCount(): number { return this.lines.length; }
  override getRowHeight(): number { return 20; }
  override getConstantRowHeight(): number { return 20; }
  override getValueAt(row: number): string { return this.lines[row]; }
}

function onNewLinesByHand(tableApi: TableApi, body: LogBody, newLines: string[], follow: boolean) {
  const firstRow = tableApi.getFirstVisibleRowIndex();
  for (const line of newLines) body.lines.push(line);       // not push(...newLines): stack overflow above ~100,000
  tableApi.repaintHard({ py: follow ? Number.MAX_SAFE_INTEGER : firstRow * 20 }); // end, or that row at the top
}
```

`firstRow * 20` puts the first visible row at the top (a partly scrolled row snaps to its top; open detail rows above
are not counted) – for a pixel-exact position keep your own `py` (e.g. from the last update).

- Without `py` the scroll bar stays where it is: in a normal table the rows stay, too. Above 8,000,000 px the content
  position is `scrollTop / scroll range × content range` – it moves when the rows grow, unless the last position came
  from `scrollToPixel()`/`repaintHard({ py })` (that one is kept as long as the scroll bar is not moved).
- The scroll height comes from the row heights of the area model (`getConstantRowHeight()`, otherwise the sum of
  `getRowHeight()`) – see 5.5 for `defaultRowHeights`.
- No scroll bars at all (e.g. a viewer that draws its own position indicator): hide them with CSS (more in 6.12) –
  the table then measures 0 px bars and uses the full width and height; wheel, touch, keyboard and the API still scroll:

```css
.my-log .ge-table-scroll-viewport { scrollbar-width: none; }
```

### 6.10 Export: clipboard and Excel

```ts
import { AreaModelObjectArray, ExcelService, TableApi } from "@guiexpert/table";

interface PersonIf { name: string; city: string; }

function exportTable(tableApi: TableApi) {
  tableApi.copyToClipboard();                         // selected cells (or the focused cell) as text, hidden columns skipped
  tableApi.downloadExcel("persons.xlsx", "Marc");     // what the table shows: header, body, footer – no extra library
}

function exportAllRows(tableApi: TableApi) {          // all rows, ignoring filter and sorting
  const body = tableApi.getBodyModel() as AreaModelObjectArray<PersonIf>;
  const matrix = [["Name", "City"], ...body.getAllRows().map(p => [p.name, p.city])];
  new ExcelService().downloadExcel(matrix, "all-persons.xlsx", "Marc");
}
```

- `downloadExcel()` exports **the current view**: only the rows that pass `externalFilterFunction`, in the current
  sort order, plus header and footer rows (values from `getValueAt`, i.e. raw values, not the rendered HTML).
  Hidden columns (`isVisible: () => false`) are left out (since 1.1.88).
- Any other data (all rows, other columns, a selection) → build a matrix and pass it to `ExcelService.downloadExcel()`.
- Since 1.1.90 the file is compressed (DEFLATE via the browser's `CompressionStream`, no library; ~10× smaller) and
  both `downloadExcel()` methods return a `Promise<void>`. `new ExcelService().createExcelBlob(matrix)` returns the
  file as a `Blob`, e.g. for an upload.
- Numbers stay numbers in Excel; dates are written as ISO text. Since 1.1.86 the files carry valid CRC-32 checksums,
  row numbers and sheet dimensions (older versions wrote CRC 0 and a fixed range `A1:B3`, which strict readers reject).

### 6.11 Persisting state: column layout, sorting, selection (since 1.1.92 complete)

**In `localStorage`** – switch on what the table should remember; one key per table:

```ts
import { AutoRestoreOptions, TableOptions } from "@guiexpert/table";
import type { TableOptionsIf } from "@guiexpert/table";

interface Order { id: number; customer: string; total: number }

const tableOptions: TableOptionsIf = {
  ...new TableOptions(),
  autoRestoreOptions: {
    ...new AutoRestoreOptions<Order>(),
    getStorageKeyFn: () => "orders",                 // stored as "orderstableState"
    getRowId: (order: Order) => order.id,            // rows (tree nodes) are stored by id
    autoRestoreColumnLayout: true,                   // widths, order, visibility (1.1.92)
    autoRestoreHeaderGroupState: true,               // collapsed header groups (1.1.92)
    autoRestoreSortingState: true,
    autoRestoreScrollPosition: true,
    autoRestoreCollapsedExpandedState: true,         // tree tables
    autoRestoreCheckedState: true,                   // checked rows (1.1.92)
    autoRestoreSelectedState: true                   // selection (1.1.92)
  }
};
```

| Flag | Remembers |
|---|---|
| `autoRestoreColumnLayout` | width (only of resized columns), order and visibility (`setColumnVisible`) – by property |
| `autoRestoreHeaderGroupState` | collapsed / expanded header groups (`CellGroupIf.id` or the label path, e.g. `"Customer"`) |
| `autoRestoreSortingState` | sorted columns – by property (before 1.1.92 by index: a moved column sorted the wrong column) |
| `autoRestoreScrollPosition` | scroll position plus the id of the first visible row (new rows above it are no problem) |
| `autoRestoreCollapsedExpandedState` | expanded tree nodes – by `getRowId` |
| `autoRestoreCheckedState` | checked rows – by `getRowId`, also when the data arrives in another order |
| `autoRestoreSelectedState` | selection: rows by id, columns by property; restored in the current row order |
| `autoRestoreCustomState` | your data from `tableApi.setCustomState(…)`, e.g. a filter text |

- Nothing is stored without `getStorageKeyFn` (the table warns once when a flag is set without it).
- `storage: sessionStorage` (or an own `StateStorageIf` with `getItem/setItem/removeItem`) instead of `localStorage`.
- The state is written once, 300 ms after the last change (`tableOptions.stateChangedDebounceDelay`), never per
  scroll frame. A blocked storage (private mode) does not break the table.
- Tables before 1.1.92 stored three keys (`<key>sortingState`, `<key>scrollState`, `<key>collapsedExpandedState`).
  They are read once (sort index → property of the default column order) and removed with the next save.
- Models without row objects (e.g. an own `AreaModel` for millions of rows): use
  `getRowId: (_row, rowIndex) => rowIndex`, otherwise checked and selected rows are not stored. Not for a cover grid
  (or any body with `getTileLayout()`): its scroll state stores the first visible **item** (since 1.1.116, 5.10).
- **Privacy:** the state holds no cell values – only properties, widths, sort states and row ids. Ids can be personal
  data (an e-mail address as id). Rows without `id`/`uuid` and without an own `getRowId` are not stored (the table
  warns once) – before 1.1.92 the JSON of the whole row was used as id.
- `resetState()` and `sort: []` clear the sort icons, the rows keep their current order.

**State API – e.g. on your server per user.** `getState()` returns the same state as JSON, `applyState()` applies it,
`initialState` starts with it, `onStateChanged` reports every change (debounced, not while the table is built):

```ts
import { EventAdapter, SimpleDomService, TableFactory, TableOptions, TableScope } from "@guiexpert/table";
import type { GeStateChangeEvent, TableOptionsIf, TableStateIf } from "@guiexpert/table";

async function createOrderTable(host: HTMLDivElement, orders: object[]) {
  const saved = (await (await fetch("/api/prefs/orders")).json()) as TableStateIf | null;
  const tableOptions: TableOptionsIf = { ...new TableOptions(), initialState: saved ?? undefined };

  const listener = new EventAdapter();
  listener.onStateChanged = (evt: GeStateChangeEvent) => {
    void fetch("/api/prefs/orders", { method: "PUT", body: JSON.stringify(evt.state) });
  };
  const tableModel = TableFactory.createTableModel({ rows: orders, tableOptions });
  const api = new TableScope(host, tableModel, new SimpleDomService(), tableOptions, listener).firstInit().getApi();

  api.getState(["columns", "sort"]);                                   // only some parts
  api.applyState({ sort: [{ property: "total", sortState: "desc" }] }); // missing parts stay as they are
  api.setHeaderGroupCollapsed("Customer", true);
  return api;                                                           // api.resetState(): back to the code
}
```

Framework wrappers report it as `stateChanged` (React/Preact/Solid callback prop, Vue `@stateChanged`, Svelte
`on:stateChanged` / `onStateChanged`, Angular `(stateChanged)`, Web Component `CustomEvent "stateChanged"`). A stored
state (`autoRestoreOptions`) wins over `initialState`, part by part.

### 6.12 Look & feel

All colors are CSS variables (light and dark theme via `html[data-theme="light" | "dark"]`). Override them in
your own stylesheet:

```css
html {
  --ge-table-bg: #fff;
  --ge-table-header-center-bg: #1e293b;
  --ge-table-header-center-text: #f8fafc;
  --ge-table-row-odd-bg: #f8fafc;          /* zebra rows */
  --ge-table-row-even-bg: #ffffff;
  --ge-table-hover-row-bg: rgba(54, 187, 108, 0.12);
  --ge-table-body-center-selected-range-bg: rgba(54, 187, 108, 0.25);
}
```

Per-cell styling: `getCustomClassesAt` / `getCustomStyleAt` in the area model, or CSS classes in the column
definition. Showcase: *Look and Feel* (https://gui.expert/showcase/laf).

**Scroll bars.** The table has one scroll container, `.ge-table-scroll-viewport`; its bars are the browser's own. Style
or hide them with plain CSS – the table measures the bars on every layout (`adjustContainersAndRows`, since 1.1.104) and
lays out header, body, footer and the fixed columns next to them, so nothing is covered and no space is wasted:

```css
/* no scroll bars at all – wheel, touch, keyboard and the API (scrollToIndex …) still scroll */
.my-table .ge-table-scroll-viewport { scrollbar-width: none; }

/* thin, colored bars */
.my-table .ge-table-scroll-viewport { scrollbar-width: thin; scrollbar-color: #94a3b8 transparent; }
```

- `.my-table` is a class on the host div (or any ancestor) – the rule then applies to this table only.
- A vertical bar always, also without overflow: `tableOptions.overflowY: "scroll"` (horizontal: `overflowX`).
- There is no option `"hidden"`: CSS does it (tested with classic scroll bars in `scroll-bars.scrollbars.browser.spec.ts`).
- A bar without overflow (e.g. 15 rows of 20 px) was a wrong scroll height before 1.1.107 – see 6.26.

### 6.13 Other useful API methods

`scrollToIndex(col, row)`, `scrollToPixel(x, y)`, `ensureRowIsVisible(row)`, `getFirstVisibleRowIndex()`,
`getLastVisibleRowIndex()`, `getDisplayedRowCount()`, `autoResizeColumns()`, `setColumnWidth(col, width)`,
`recalcColumnWidths()`, `repaint()`, `repaintHard()`, `getTableModel()`, `getBodyModel()`, `setLoggingActive(true)`,
`destroy()` (since 1.1.86 – releases listeners, observers and cell renderers before you drop or replace the table).

Since 1.1.91: `scrollToIndex(col, row)` also scrolls horizontally to the column (a fixed west column scrolls back to the
start, `-1` keeps the horizontal position); `setColumnVisible(column, visible)` (index, property or column definition;
showing it again restores the previous width), `isColumnVisible(column)`, `setHeaderVisible(visible)`,
`setFooterVisible(visible)`, `isHeaderVisible()`, `isFooterVisible()`, `ensureColumnIsVisible(col)` (scrolls
horizontally only if needed – the counterpart of `ensureRowIsVisible`; the arrow keys use both and skip hidden columns).

### 6.14 Accessibility: screen readers and keyboard (since 1.1.91)

The table follows the WAI-ARIA pattern **grid** (a tree body: **treegrid**) and is tested with axe-core
(WCAG 2.1 A/AA). Nothing to switch on – give the table a name and, if you like, your own texts:

```ts
import { TableOptions, TableOptionsIf } from "@guiexpert/table";

const tableOptions: TableOptionsIf = {
  ...new TableOptions(),
  ariaLabelledBy: "orders-title",                    // id of a visible heading – or ariaLabel: "Orders"
  ariaDescribedBy: "orders-hint",                    // optional
  ariaTexts: {                                       // optional, English defaults (AriaTexts)
    filtered: (rowCount: number) => `${rowCount} Zeilen`,
    copied: (cellCount: number) => `${cellCount} Zellen kopiert`,
  },
};
```

**What screen readers get**

| | |
|---|---|
| Grid | `role="grid"`/`"treegrid"`, name, `aria-rowcount` (header + **all** body rows + footer – not only the rendered ones), `aria-colcount` (shown columns), `aria-multiselectable` for a `"multi"` selection model |
| Rows / cells | `role="row"` + `aria-rowindex`; `columnheader`/`gridcell` + `aria-colindex`, `aria-colspan`/`aria-rowspan`; fixed columns: the row divs of west, center and east share the `aria-rowindex` |
| Focus | the table is **one** tab stop; the focused cell is announced via `aria-activedescendant` (Tab into the table focuses the first visible cell) |
| Sorting | `aria-sort` on sortable headers; announcement "Sorted by Total, descending" |
| Selection | `aria-selected` on cells (cell/range/column selection) or rows (row selection) |
| Tree | `aria-level`, `aria-setsize`, `aria-posinset`, `aria-expanded` (with a filter only the shown siblings count) |
| Checkboxes | named "Select row 5" / "Select all rows"; partly checked = native `indeterminate` ("mixed") |
| Header groups | the toggle is a button "Collapse group Q1" with `aria-expanded` |
| Editor | the input is named after the column; Escape closes it and the focus returns to the table |
| Row drag (1.1.95) | the drag handle is `aria-hidden`; its cell has `aria-keyshortcuts` for the keyboard alternative Ctrl+Alt+↑/↓; announcements "Dragging 1 row…", "Row moved to position 7 of 20", "Drag cancelled" (6.16) |
| Fill handle, batch edit (1.1.96) | the handle is `aria-hidden`; the grid has `aria-keyshortcuts` for Ctrl/⌘+D, Ctrl/⌘+R; invalid pending cells have `aria-invalid` and the message as `title`; announcements "3 cells filled", "2 changes not saved", "2 changes saved" (6.17) |
| Master/detail (1.1.97) | the grid is a `treegrid`; master rows have `aria-expanded`; the detail rows are a row group with a `gridcell` over all columns; Tab enters the open detail of the focused row, Shift+Tab returns; announcements "Details expanded" / "Details collapsed" (6.18) |
| Announcements | a polite live region (in `document.body`, removed by `destroy()`): sorting, filter result ("42 rows"), copy ("12 cells copied"), select all; own messages with `tableApi.announce("Orders loaded")`. Inside a modal dialog (`aria-modal="true"`) screen readers ignore it – use a live region of your own there |
| Decoration | borders, hover, focus frame, drag ghost, resize handles, icons: `aria-hidden="true"` |

**Keyboard** (WAI-ARIA grid; change it with `shortcutActionIdMapping`)

| Key | Action |
|---|---|
| ← → ↑ ↓ | move the focus cell (hidden columns are skipped); ↑ in the first row moves into the header, ↓ back |
| Home / End (macOS also ⌘← / ⌘→) | first / last cell of the row |
| Ctrl+Home / Ctrl+End (macOS also ⌘↑ / ⌘↓) | first cell of the first row / last cell of the last row |
| Page Up / Page Down | one page up / down |
| Enter | body: toggle the row checkbox, otherwise expand/collapse the tree row · header: open/close a group, otherwise sort |
| Space | toggle the selection of the focus cell |
| F2 / Escape | start / cancel editing |
| Ctrl/⌘+A, Ctrl+Shift+A, Ctrl/⌘+C | select all, clear, copy |

`tableApi.getHeaderFocus()` returns the header cell with the keyboard focus (the `FocusModel` holds the body focus only).

**Your own cell renderers and framework components**

- The cell div already has `role="gridcell"` – never change its role.
- Text in the cell is read. A purely visual statement (icon, bar, color) needs a text: `role="img"` + `aria-label`, or
  hidden text with the class `ge-table-sr-only`. The built-in progress bar, star, true/false and male/female renderers
  do this (texts via an optional constructor parameter, e.g. `new StarRatingCellRenderer("rating", n => n + " von 5")`).
- Controls (button, link, input) need a name (`aria-label`) and `tabindex="-1"` – the table is one tab stop (the
  built-in checkboxes and action buttons do this; keys pressed on a focused button or link belong to it).
- Never write data unescaped into `innerHTML` (`escapeHtml()`), also not into `aria-label="…"`.
- Tooltips (`getTooltipAt`) stay `title` attributes: screen readers read them as the cell's description; sighted
  keyboard users do not see them (known limitation).

**Focus and contrast:** the focused cell has a 2 px frame; the keyboard focus ring of the table is a 2 px outline.
Both use `--ge-table-focus-outline-color` (falls back to `--ge-table-focus-border`). The default light and dark themes
pass the axe contrast check (since 1.1.91 the light star and progress bar colors are darker: ≥ 3 : 1).

**Test protocol for your release** (screen readers cannot run in CI): NVDA + Firefox, NVDA + Chrome, JAWS + Chrome,
VoiceOver + Safari – tab into the table, arrow through cells (row/column numbers and headers are announced), sort with
Enter in the header, filter and copy (announcements), expand a tree node, open the editor with F2.

### 6.15 Loading and empty table: overlays (since 1.1.92)

Three overlays lie over the **body** (header and footer stay readable). They are plain HTML and CSS – the spinner is a
CSS animation, no image, no library:

| Overlay | When | Default text |
|---|---|---|
| `"loading"` | `tableApi.showLoadingOverlay()` until `tableApi.hideOverlay()` | `Loading…` |
| `"noRows"` | the body has no rows (automatic), or `tableApi.showNoRowsOverlay()` | `No rows to show` |
| `"noMatches"` | the body has rows, but `externalFilterFunction` hides all of them (automatic) | `No matching rows` |

Loading data with `fetch`:

```ts
import { EventAdapter, SimpleDomService, TableFactory, TableOptions, TableScope } from "@guiexpert/table";

interface Order { id: number; customer: string; total: number }

async function showOrders(host: HTMLDivElement) {
  const tableModel = TableFactory.createTableModel({ rows: [] as Order[], properties: ["id", "customer", "total"] });
  const tableScope = new TableScope(host, tableModel, new SimpleDomService(), new TableOptions(), new EventAdapter());
  tableScope.firstInit();
  const tableApi = tableScope.getApi();

  tableApi.showLoadingOverlay();            // spinner + "Loading…", aria-busy on the table
  try {
    const orders: Order[] = await (await fetch("/api/orders")).json();
    tableApi.setRows(orders);
    tableApi.repaintHard();                 // the row count changed
  } finally {
    tableApi.hideOverlay();                 // 0 rows? "No rows to show" appears by itself
  }
}
```

- `tableApi.hideOverlay()` ends only what the API showed. "No rows to show" / "No matching rows" describe the body and
  stay as long as it is empty – switch them off with `overlayOptions: { autoNoRows: false }`.
- `tableApi.getOverlayState()` returns `"none"`, `"loading"`, `"noRows"` or `"noMatches"`.
- While loading, the table ignores mouse events and editing on the body (keyboard navigation, copying and the header
  still work; the page still gets the clicks, e.g. for "click outside closes the menu");
  `blockInteractionWhileLoading: false` keeps the table usable under a semi-transparent layer.
- "No matching rows" needs the optional `AreaModelIf.getUnfilteredRowCount()` (object arrays and trees have it). Own
  area models without it get "No rows to show".

Texts, delay and own content:

```ts
import type { GeOverlayKind, TableOptionsIf } from "@guiexpert/table";
import { TableOptions } from "@guiexpert/table";

const tableOptions: TableOptionsIf = {
  ...new TableOptions(),
  overlayOptions: {
    loadingText: "Lädt…",
    noRowsText: "Keine Bestellungen",
    noMatchesText: "Keine Treffer",
    loadingDelayInMs: 200,                  // fast answers show no spinner at all
    getOverlayElement: (kind: GeOverlayKind, text: string) => {
      if (kind !== "noRows") return undefined; // built-in content for the others
      const div = document.createElement("div");
      div.textContent = `📭 ${text}`;
      return div;
    },
  },
};
```

Texts are always written as text (never as HTML). The overlay is `aria-hidden`; screen readers hear the texts through
the live region of the table (6.14), and the table has `aria-busy="true"` while loading. Put no buttons or links into
an own overlay element.

**Framework wrappers** have a `loading` prop that shows/hides the loading overlay **without** re-creating the table.
`loading={false}` only ends an overlay the prop showed – one your code shows with `tableApi.showLoadingOverlay()` (e.g. in
`tableReady`) stays until your `hideOverlay()`:

```tsx
<GuiexpertTable tableModel={tableModel} tableOptions={tableOptions} loading={isLoading} />   {/* React, Preact, Solid */}
```
```html
<GuiexpertTable :tableModel="tableModel" :loading="isLoading" />                      <!-- Vue 3 -->
<GuiexpertTable {tableModel} loading={isLoading} />                                   <!-- Svelte -->
<guiexpert-table [tableModel]="tableModel" [loading]="isLoading"></guiexpert-table>   <!-- Angular -->
<guiexpert-table loading></guiexpert-table>   <!-- Web Component: attribute or el.loading = true -->
```

**Look:** CSS variables `--ge-table-overlay-bg`, `--ge-table-overlay-color`, `--ge-table-spinner-color`,
`--ge-table-spinner-track-color`, `--ge-table-spinner-size` (light and dark theme); classes `.ge-table-overlay`,
`.ge-table-overlay-loading`, `.ge-table-overlay-no-rows`, `.ge-table-overlay-no-matches`, `.ge-table-spinner`,
`.ge-table-overlay-text`. With `prefers-reduced-motion: reduce` the spinner does not turn.

`CrudTableModelFactory` shows the loading overlay while its requests run (view, edit, clone, create, delete).

### 6.16 Dragging rows into order (since 1.1.95)

A drag handle in a column (`ColumnDef.rowDrag`) moves rows with the mouse, touch or a pen – priority lists,
playlists, steps. The table scrolls automatically at the top and bottom edge (also through millions of rows), shows a
ghost with the row's text and a drop marker; Escape cancels. Keyboard alternative: **Ctrl+Alt+↑/↓** (macOS ⌃⌥↑/↓)
moves the focused row, screen readers hear "Row moved to position 7 of 20".

```ts
import { EventAdapter, GeRowDragEvent, SimpleDomService, TableFactory, TableOptions, TableScope } from "@guiexpert/table";

interface Task { id: number; title: string; done: boolean }
declare const tasks: Task[];
declare const host: HTMLDivElement;

const tableModel = TableFactory.createTableModel({ rows: tasks, properties: ["title", "done"], rowDrag: true });
const listener = new EventAdapter();
listener.onRowDragEnd = (evt: GeRowDragEvent<Task>) => {
  if (evt.moved) {
    console.log(`${evt.rows[0].title} → position ${evt.toIndex + 1}`);   // tasks has the new order (in place)
  }
};
new TableScope(host, tableModel, new SimpleDomService(), new TableOptions(), listener).firstInit();
```

- **Handle:** `ColumnDef.create({ property: "title", rowDrag: true })` – or a function `(row, rowIndex) => boolean` for
  locked rows. `TableFactory.createTableModel({ …, rowDrag: true })` puts it into the first data column (behind row
  numbers and checkboxes); in a `RowNumberColumnDef` it feels like Excel. Only the handle starts a drag – dragging over
  normal cells still selects a range.
- **Managed** (default): the table moves the rows in the body model (`AreaModelObjectArray`, `AreaModelArrayOfArrays`,
  `AreaModelTree` – your array is reordered **in place**, like `Array.prototype.sort`). Only while the table is
  neither sorted (a column with sort state asc/desc) nor filtered: then the handles are dimmed and a drag only
  announces why. `tableApi.sort(fn)` does not block (one-time ordering).
- **Unmanaged** – `rowDragOptions: { managed: false }`: only events, nothing moves, no blocking. Move the rows yourself,
  e.g. after the server confirmed:

```ts
import { EventAdapter, GeRowDragEvent, TableApi, TableOptions, TableOptionsIf } from "@guiexpert/table";

declare const tableApi: TableApi;
const tableOptions: TableOptionsIf = { ...new TableOptions(), rowDragOptions: { managed: false } };
const listener = new EventAdapter();
listener.onRowDragEnd = async (evt: GeRowDragEvent<{ id: number }>) => {
  if (evt.type !== "end" || !evt.target) return;                    // cancelled or dropped outside
  const response = await fetch("/api/tasks/move", {
    method: "POST", body: JSON.stringify({ ids: evt.rows.map(t => t.id), toIndex: evt.toIndex })
  });
  if (response.ok) tableApi.moveRows(evt.rowIndices, evt.target);
};
```

- **Events** (`GeRowDragEvent`): `onRowDragStart` → `onRowDragMove` (only when the drop target changes) →
  `onRowDragEnd` (`type` `"end"` or `"cancel"`; managed: **after** the move, `moved` + `toIndex`). Fields: `rows`,
  `rowIndices`, `target` (`{ rowIndex, position: "before" | "after" | "inside" }`, display index before the move),
  `toIndex` (flat: new index of the first row), `outside` (pointer outside the table), `source` (`"pointer"` |
  `"keyboard"`), `originalEvent`. `evt.preventDefault()` in start = no drag, in move = invalid target (no drop).
  Wrappers: `rowDragStart` / `rowDragMove` / `rowDragEnd` (React/Preact/Solid callback props, Vue `@rowDragEnd`,
  Svelte `on:rowDragEnd` / `onRowDragEnd`, Angular `(rowDragEnd)`, Web Component `CustomEvent`).
- **Several rows:** grabbing a selected row drags all rows with a selection (their order stays, they stay selected);
  `multiRow: false` turns it off.
- **Trees:** upper/lower quarter of a row = before/after it (siblings), the middle = inside (last child; the target
  is expanded); `treeDropInside: false` turns that off. A node never moves into its own descendants.
- **Row grouping and pivot tables:** managed is not possible (a new group means changed data) – use `managed: false`,
  change the group field and call `tableApi.setRowGroupBy(tableApi.getRowGroupBy())`. Group rows have no handle.
- **Code:** `tableApi.moveRows(rowIndices, target)` (number target = in front of that index; also the pointer
  alternative of WCAG 2.5.7, e.g. "up"/"down" buttons in a cell; `false` while a column is sorted – also in unmanaged
  mode: remove the sort first), `tableApi.isRowDragging()`,
  `tableApi.cancelRowDrag()`. Own area models: implement the optional `moveRows` / `canMoveRows` of `AreaModelIf`
  (helpers `moveArrayItems`, `getInsertBeforeIndex`).
- **Options** (`tableOptions.rowDragOptions`): `managed`, `multiRow`, `treeDropInside`, `dragThresholdInPx` (4),
  `autoScrollZoneInPx` (40), `autoScrollMaxSpeedInPx` (24 px per frame), `ghostText(rows)`.
- **Look:** classes `.ge-table-row-drag-handle` (`…-disabled`), `.ge-table-row-dragging`, `.ge-table-row-drag-ghost`,
  `.ge-table-row-drop-indicator` (`…-inside`); variables `--ge-table-row-drag-handle-color`,
  `--ge-table-row-drop-indicator-color`, `--ge-table-row-drop-inside-bg`, `--ge-table-row-drag-ghost-bg|-text|-border`,
  `--ge-table-row-dragging-opacity` (light and dark).
- **Keys:** Ctrl+Alt+↑/↓ is also a table-navigation key of NVDA/JAWS (browse mode) and, in some desktops, switches
  workspaces – map other keys with `tableOptions.shortcutActionIdMapping` (`MOVE_ROW_UP` / `MOVE_ROW_DOWN`); the
  `aria-keyshortcuts` of the grip cells names the default keys. No drag while a cell editor is open; a double click on a
  grip does nothing. Screen readers hear "Dragging 1 row…", "Row moved to position 7 of 20" and "Drag cancelled".
- **Saving the order** is up to your app (`rowDragEnd`) – it is data, not part of `getState()`.

### 6.17 Fill handle and batch edit (since 1.1.96)

Two features for tables that are edited a lot – both well known from spreadsheets.

**Fill handle:** a small square at the bottom right corner of the selected range. Drag it down, up, right or left to
fill the neighbouring cells: one number is copied (5, 5, 5), several numbers continue (1, 2 → 3, 4, 5), dates count
up by a day (or by months: 31 Jan, 28 Feb → 31 Mar; the type stays – an ISO text stays an ISO text), `Item 9` becomes
`Item 10`, anything else repeats. Hold **⌥/Alt** (or Ctrl) while dropping to switch between series and copy. Keyboard:
**Ctrl/⌘+D** copies the top row of the range down, **Ctrl/⌘+R** the left column to the right (a range of one row/column
gets the cell above / left of it).

**Batch edit:** edits (and fills) are **collected** – shown and marked, but not written into your rows – until
`commitBatchEdit()` writes them or `cancelBatchEdit()` discards them. Typical before saving to a server:

```ts
import {
  ColumnDef, EventAdapter, GeBatchEditEvent, SelectionModel, SimpleDomService, TableFactory, TableOptions,
  TableOptionsIf, TableScope, TrueFn, editInputPipeForNumber
} from "@guiexpert/table";

interface Price { id: number; product: string; price: number }
declare const prices: Price[];
declare const host: HTMLDivElement;
declare const saveButton: HTMLButtonElement;
declare const discardButton: HTMLButtonElement;

const tableModel = TableFactory.createTableModel({
  rows: prices,
  columnDefs: [
    ColumnDef.create({ property: "product", headerLabel: "Product" }),
    ColumnDef.create({
      property: "price", headerLabel: "Price", editable: TrueFn, editInputPipe: editInputPipeForNumber,
      validate: (value: unknown) => typeof value === "number" && value >= 0 ? undefined : "A price is a number ≥ 0",
    }),
  ],
});
const selectionModel = new SelectionModel("range", "multi");   // one model (a new one per call would lose the selection)
const tableOptions: TableOptionsIf = {
  ...new TableOptions(),
  getSelectionModel: () => selectionModel,
  fillHandle: true,          // the square at the corner of the selection
  batchEdit: true,           // collect changes until "Save"
};
const listener = new EventAdapter();
listener.onBatchEditChanged = (evt: GeBatchEditEvent) => {
  saveButton.disabled = evt.pendingCount === 0 || evt.invalidCount > 0;
  discardButton.disabled = evt.pendingCount === 0;
};
const tableApi = new TableScope(host, tableModel, new SimpleDomService(), tableOptions, listener).firstInit().getApi();

saveButton.onclick = async () => {
  const body = tableApi.getPendingChanges()
    .map(c => ({ id: (c.row as Price).id, field: c.property, value: c.newValue }));
  const response = await fetch("/api/prices", { method: "PATCH", body: JSON.stringify(body) });
  if (response.ok) tableApi.commitBatchEdit();     // now the values are written into `prices`
};
discardButton.onclick = () => tableApi.cancelBatchEdit();
```

- **Fill handle options** (`tableOptions.fillHandle: true | { … }`): `direction` (`"both"` default, `"vertical"`,
  `"horizontal"`), `fillValue(ctx)` (own series – return `undefined` for the default; `ctx.sourceValues`, `ctx.step`,
  `ctx.row`, `ctx.property` …), `maxCells` (100,000; a bigger fill is refused and announced),
  `autoScrollZoneInPx` / `autoScrollMaxSpeedInPx` (the table scrolls at the edges, also through millions of rows),
  `dragThresholdInPx`. Needs a `SelectionModel("range", …)`; only the **last** range has a handle. Escape cancels.
- **What is filled:** only editable cells (`editable`, a calculated column needs a `valueSetter`, no group or pivot
  rows) of shown columns – the series keeps counting over skipped cells. Values run through `editInputPipe` and
  `validate` like typed values. A sorted or filtered table fills the **shown** rows in display order. Afterwards source
  and filled cells are selected. Code: `tableApi.fillRange(new CellRange(r1, c1, r2, c2), "down", 5, mode?)`; the series
  logic alone: `computeFillValues([1, 2], 3)` → `[3, 4, 5]`.
- **Batch edit:** `tableOptions.batchEdit: true` = always collect (after a commit the next changes are collected again);
  without it `tableApi.startBatchEdit()` collects until `commitBatchEdit()` / `cancelBatchEdit()`. `isBatchEditing()`,
  `hasPendingChanges()`, `getPendingChanges()` → `{ row, rowIndex, columnIndex, property, oldValue, newValue, error? }`.
  The changes belong to the row **objects** – sorting and filtering keep them on their rows (`rowIndex` is `-1` while a
  filter hides the row; a commit writes it anyway). Setting a value back to its original removes the change.
- **Shown, not written:** cells show the pending value (`ge-table-cell-pending`, a yellow cell with a corner mark), the
  editor starts with it, the fill handle uses it. Sorting, filtering, totals, copy and Excel export use the **written**
  data until the commit (like ag-Grid).
- **Validation:** `ColumnDef.validate(value, row)` returns a message for an invalid value. In a batch edit invalid values
  are marked (`ge-table-cell-invalid`, `aria-invalid`, the message as tooltip) and `commitBatchEdit()` returns `false`
  (`batchEdit: { blockCommitOnInvalid: false }` writes them anyway); without batch edit an invalid value is not written
  and screen readers hear "Invalid value: …".
- **Events:** `onModelChanged` comes **once per change** – one edit, one fill, one commit – with all cells
  (`evt.cells`), and since 1.1.96 `evt.changes` (`CellChangeIf`: row, property, old and new value) and `evt.source`
  (`"edit" | "fill" | "commit" | "api"`). Collected values don't change data: no `onModelChanged`, but
  `onBatchEditChanged` (`type` `"start" | "change" | "commit" | "cancel"`, `changes`, `pendingCount`, `invalidCount`,
  `pendingChanges`). Wrappers: `batchEditChanged` (React/Preact/Solid callback prop, Vue `@batchEditChanged`, Svelte
  `on:batchEditChanged` / `onBatchEditChanged`, Angular `(batchEditChanged)`, Web Component `CustomEvent`).
- **Writing cells from code:** `tableApi.applyCellChanges([{ rowIndex, column: "price", value }], source?)` – the one
  write path of the table (editor, fill and commit use it): skips non-editable cells, pipe, validation, totals, one
  event; in a batch edit it collects. With old and new values in `CellChangeIf`, undo is
  `applyCellChanges(changes.map(c => ({ rowIndex: c.rowIndex, column: c.property, value: c.oldValue })))`.
- **Look:** `.ge-table-fill-handle`, `.ge-table-fill-preview`, `.ge-table-fill-active` (host while dragging),
  `.ge-table-cell-pending`, `.ge-table-cell-invalid`; variables `--ge-table-fill-handle-color|-border`,
  `--ge-table-fill-preview-border`, `--ge-table-cell-pending-bg|-text|-marker`, `--ge-table-cell-invalid-bg|-text|-border`
  (light and dark).
- **Keys and screen readers:** the handle is hidden for screen readers; the grid has `aria-keyshortcuts="Control+D
  Control+R"` (macOS `Meta+…`). Ctrl/⌘+D and Ctrl/⌘+R are only taken from the browser (bookmark, reload) while the fill
  handle is on and a range is selected; map other keys with `shortcutActionIdMapping` (`FILL_DOWN`, `FILL_RIGHT`).
  Announcements: "3 cells filled", "2 changes not saved", "2 changes saved", "Changes discarded", "1 invalid value –
  nothing saved" (texts in `ariaTexts`).
- **CRUD:** `CrudTableModelFactory` saves single objects; for batch edits send `getPendingChanges()` yourself (see above).

### 6.18 Master/detail: expandable detail rows (since 1.1.97)

A row (master) can be expanded; below it a **detail row over the full width** of the table – fixed columns included –
shows any content: a second GuiExpert table (order → items), a form, a chart or a framework component. It works with
virtual scrolling and millions of rows: the content is created when the detail row becomes visible for the first time
and lives until the row is collapsed – scrolling only hides and shows it, so inputs, selections and the scroll position
of a nested table stay.

```ts
import { EventAdapter, SimpleDomService, TableFactory, TableOptions, TableOptionsIf, TableScope } from "@guiexpert/table";

interface Item { sku: string; name: string; qty: number; price: number }
interface Order { id: number; customer: string; total: number; items: Item[] }
declare const orders: Order[];
declare const host: HTMLDivElement;

const tableModel = TableFactory.createTableModel({ rows: orders, properties: ["id", "customer", "total"], fixedLeftColumnCount: 1 });
const tableOptions: TableOptionsIf = {
  ...new TableOptions(),
  masterDetail: {
    detailHeight: 180,
    detailRenderer: (_container, order: Order, ctx) => {
      ctx.createTable({ tableModel: TableFactory.createTableModel({ rows: order.items, properties: ["sku", "name", "qty", "price"] }) });
    }
  }
};
new TableScope(host, tableModel, new SimpleDomService(), tableOptions, new EventAdapter()).firstInit();
```

- **Opening:** a ▸ icon in the first data column (behind row numbers and the checkbox column – where a tree has its
  arrow; another column with `toggleColumn: "city"` or an index). A click or **Enter** on the focused row toggles.
  Code: `tableApi.setDetailExpanded(rowIndexOrRow, true)`, `toggleDetail()`, `isDetailExpanded()`,
  `getExpandedDetailRows()`, `expandAllDetails()` / `collapseAllDetails()` (no event per row), `refreshDetail()`
  (create the content again), `getDetailElement()`. A number is the display index, an object the row itself (also a
  row that is filtered out).
- **Which rows:** `isMaster: (row, rowIndex) => boolean` (default: every row).
- **Height:** `detailHeight: 180` (px), `"auto"` (default – measured from the content with a `ResizeObserver`, a change
  moves the rows below; `estimatedDetailHeight` (200) until the first measurement) or a function per row.
- **Renderer:** `detailRenderer(container, row, context)` – a function or an object with `render()`
  (`DetailRendererIf`). It may return a cleanup function. Write data with `textContent`/`value`, never into
  `innerHTML` unescaped. The `context` has `row`, `rowIndex`, `tableApi` (the outer table), `recreated`, `signal`
  (an `AbortSignal`, aborted when the detail row is destroyed – for `addEventListener(…, { signal })`) and
  `createTable({ tableModel, tableOptions?, eventListener?, height? })`, which creates a nested table and destroys it
  together with the detail row (height: 100 % of a fixed detail height, otherwise `estimatedDetailHeight`).
- **Life cycle:** created when first visible (expanding 100,000 rows creates nothing in advance), hidden – not
  destroyed – while scrolled out of view, destroyed on collapse, by `refreshDetail()`, by `tableApi.destroy()` (the
  wrappers call it when the model changes or the component unmounts) and when more than `maxRenderedDetails` (50)
  contents exist: the one out of view the longest is destroyed and created again when it scrolls back
  (`context.recreated === true`).
- **Sorting and filtering:** a detail row stays with its master row (identified by the row object, or by
  `masterDetail.getRowId` / `autoRestoreOptions.getRowId` – then it also stays open when `setRows()` brings new objects
  with the same ids; the content is created again). A filtered-out master stays expanded and comes back with its detail.
  Rows removed from the model (`getAllRows()`) lose their detail.
- **Events:** `onDetailExpandedChanged(GeDetailEvent)` – `row`, `rowIndex`, `expanded`, `source` (`"mouse"`,
  `"keyboard"`, `"api"`, `"state"`); wrappers: `detailExpandedChanged`. Mouse, keyboard and pointer events inside a
  detail row (e.g. clicks and arrow keys in a nested table) never reach the outer table. The mouse wheel over a detail
  row scrolls the outer table when nothing inside the detail can scroll (a nested table scrolls first).
- **Keyboard and screen readers:** the grid becomes a `treegrid`; master rows have `aria-expanded`, the detail rows are
  a row group with one `gridcell` over all columns. **Tab** on a master row moves the focus into its open detail
  (e.g. the nested table), **Shift+Tab** returns to the master row. Announcements "Details expanded" / "Details
  collapsed" (`ariaTexts.detailExpanded` / `detailCollapsed`).
- **State:** part `"details"` of `getState()` (`detailRowIds`), stored with `autoRestoreOptions.autoRestoreDetailState`
  (needs row ids, like checked rows).
- **Copy and Excel** export the master rows only – details are not part of the model.
- **Look:** classes `.ge-table-detail-layer`, `.ge-table-detail-row` (`…-parked` while out of view), `.ge-table-detail-cell`
  (padding, scrolls with a fixed height), `.ge-table-detail-table`, `.ge-table-detail-toggle` (`…-expanded`);
  variables `--ge-table-detail-bg`, `--ge-table-detail-border`, `--ge-table-detail-toggle-color`,
  `--ge-table-detail-toggle-hover-bg` (light and dark).
- **Framework components** as detail: `new DetailComponentRendererWrapper(Component)` in React, Preact, Vue
  (`new DetailComponentRendererWrapper(Component, appContext)`), Svelte 4/5 and Solid – the component gets the props
  `row`, `rowIndex`, `tableApi` and `context`; Angular: `inject(DetailRenderWrapperFactory).create(MyDetailComponent)`
  with a component that implements `DetailComponentRendererIf` (`setDetail(row, context)`). Inside, simply use the
  table component of your framework for a nested table.
- **Limits:** only flat body models (with a tree, row grouping or pivot table `masterDetail` is ignored with a warning);
  a rowspan cell over a master row with an open detail is drawn behind the detail row; touch swipes over a detail row do
  not scroll the outer table (use the area of the master rows); a detail row that grows above the viewport moves the
  visible rows.

### 6.19 Right-to-left: Arabic, Hebrew, Persian, Urdu (since 1.1.98)

One option mirrors the whole table: the first column is on the **right**, horizontal scrolling starts at the right,
fixed columns, tree indent, header groups, resize handles, the fill handle, row drag, master/detail and the arrow keys
follow the reading direction.

```ts
import { EventAdapter, SimpleDomService, TableFactory, TableOptions, TableOptionsIf, TableScope } from "@guiexpert/table";

declare const host: HTMLDivElement;
const rows = [
  { city: "الرياض", country: "السعودية", sales: 1250000 },
  { city: "دبي", country: "الإمارات", sales: 980000 },
];
const tableModel = TableFactory.createTableModel({ rows, properties: ["city", "country", "sales"], fixedLeftColumnCount: 1 });
const tableOptions: TableOptionsIf = { ...new TableOptions(), direction: "rtl" };
const tableApi = new TableScope(host, tableModel, new SimpleDomService(), tableOptions, new EventAdapter()).firstInit().getApi();
console.info(tableApi.getDirection()); // "rtl"
```

- **Option:** `direction: "ltr"` (default), `"rtl"` or `"auto"` – `"auto"` takes the direction of the page
  (`<html dir="rtl">`, a parent element or the host itself). It is read when the table is built; the wrappers rebuild
  the table for a new options object, so a LTR/RTL switch is simply a new `tableOptions` object.
- **The host gets `dir`** (`"rtl"`, and `"ltr"` for left-to-right – a left-to-right table on a right-to-left page stays
  a clean left-to-right table). `destroy()` gives the host its own `dir` back.
- **"Left" and "right" in names mean start and end:** `fixedLeftColumnCount` fixes columns at the **start** (right),
  `fixedRightColumnCount` at the **end** (left); the classes `ge-table-text-align-left` / `-right` align to start / end
  (text right, numbers left – like a right-to-left sheet in Excel; new: `ge-table-text-align-start` / `-end`). A column
  that must stay physically right in both directions needs an own class, e.g. `.my-right { text-align: right; }`.
- **Positions of the API count from the start:** `scrollToPixel(x, y)`, `GeScrollEvent.scrollLeft`, the `scroll` part
  of `getState()` (≥ 0 in both directions, so a stored state works in both). The browser's own `scrollLeft` of the scroll
  viewport is 0 at the right start and negative to the left – use `tableScope.getViewportScrollLeft()` /
  `setViewportScrollLeft(x)` or the helpers `getLogicalScrollLeft()` / `setLogicalScrollLeft()`. Only values taken
  directly from the browser event stay physical (`GeMouseEvent.originalEvent`, `draggingX`).
- **Keyboard:** → moves to the previous column (on the right), ← to the next; Home/End, Ctrl+Home/End stay "first /
  last column". Own `shortcutActionIdMapping`s are written in left-to-right terms: in right-to-left, ← and → are
  swapped before the mapping is looked up (`"left"` = backwards in reading direction).
- **Excel:** `tableApi.downloadExcel()` of a right-to-left table writes a right-to-left sheet (column A on the right).
  Own exports: `new ExcelService().downloadExcel(matrix, "x.xlsx", "", { rightToLeft: true })`.
- **Text:** the cells are right-to-left (inherited from the host); the browser's bidi algorithm shows mixed text
  ("الرياض Riyadh 2026") and numbers correctly – nothing to configure. One effect of the algorithm: **Latin** text with a
  final punctuation mark shows the mark on the wrong side (".Rossi S.p.A") – give such a column the class
  `ge-table-text-plaintext` (each label gets the direction of its own text, the column stays aligned to the start):
  `ColumnDef.create({ property: "customer", bodyClasses: ["ge-table-text-plaintext"] })`.
- **Own CSS:** use logical properties (`padding-inline-start`, `margin-inline-end`, `text-align: start`,
  `inset-inline-start`) – they follow the direction. To style only right-to-left: `.ge-table[dir="rtl"] …`.
  Own cell renderers write into the cell and inherit the direction; positions in own renderers that are set with
  `left` stay physical.
- **Nested tables** (master/detail `ctx.createTable()`) take the direction of the outer table unless their own
  `tableOptions` set one.

**Spreadsheet features (6.20 – 6.25, since 1.1.99).** Five options that work alone or together, plus a preset:

| Option | What it does | Section |
|---|---|---|
| `editing` | type to overwrite, F2, Enter/Tab, Delete, Ctrl+Enter, Ctrl+arrow | 6.20 |
| `clipboard` | copy, cut and paste with Excel and Google Sheets | 6.21 |
| `undo` | Ctrl+Z / Ctrl+Y for edits, paste, fill, clear, structure changes | 6.22 |
| `cellFormulas` | `=B2*C2`, `=SUM(D2:D9)` in the data, formula input with colored references | 6.23, 6.24 |
| `spreadsheet` | the preset of all of the above + fill handle; `SpreadsheetFactory` builds a sheet | 6.25 |

### 6.20 Excel-style editing (since 1.1.99)

One option makes editing work like in Excel or Google Sheets: select a cell and **type** – the editor opens with the
typed character; **Enter** commits and moves down, **Tab** moves right, **Escape** discards. The editor sits **above**
the cell (not inside it), so scrolling and live updates keep what was typed.

```ts
import { ColumnDef, SelectCellEditor, SelectionModel, TableFactory, TableOptions, TrueFn } from "@guiexpert/table";
import type { TableOptionsIf } from "@guiexpert/table";

const selectionModel = new SelectionModel("range", "multi");   // one model per table
const tableModel = TableFactory.createTableModel({
  rows: [{ product: "Laptop", price: 1299, status: "open" }],
  columnDefs: [
    ColumnDef.create({ property: "product", headerLabel: "Product", editable: TrueFn }),
    ColumnDef.create({ property: "price", headerLabel: "Price", editable: TrueFn, emptyValue: 0 }),
    ColumnDef.create({ property: "status", headerLabel: "Status", editable: TrueFn,
      editor: () => SelectCellEditor.create(["open", "paid", "void"]) }),
  ],
});
const tableOptions: TableOptionsIf = {
  ...new TableOptions(),
  getSelectionModel: () => selectionModel,
  editing: true,            // or { enterKey: "moveDown", defaultEditable: true, … }
};
```

| Key (Windows) | macOS | What happens |
|---|---|---|
| a letter, digit, … | same | opens the editor with that character ("enter" mode: arrow keys commit and move) |
| F2, double click | same | edits the current value, caret at the end ("edit" mode: arrow keys move the caret); F2 switches the mode |
| Enter / Shift+Enter | same | without editor: edit (option `enterKey: "moveDown"` = Excel); in the editor: commit, move down / up |
| Tab / Shift+Tab | same | commit, move right / left; in the last (first) column Tab leaves the table |
| Escape | same | discard |
| Ctrl+Enter | ⌘+Enter | write the input into all selected cells |
| Shift+arrows, Shift+Home/End, Shift+Page Up/Down | same | extend the selected range from the active cell |
| Ctrl+arrows / Ctrl+Shift+arrows | ⌘+arrows / ⌘+Shift+arrows | jump to the edge of the data block / extend to it |
| Shift+Space / Ctrl+Space | same | select the rows / columns of the active cell |
| Delete | Fn+⌫ | clear the selected cells (one `modelChanged` with `source: "clear"`) |
| Backspace | ⌫ | empty the active cell in the editor (a selected range: like Delete) |
| Space on a `true`/`false` cell | same | toggle |

- **Editors**: the table chooses by the value – numbers: `NumberCellEditor`, dates: `DateCellEditor`, otherwise
  `TextCellEditor`; `ColumnDef.editor` sets one (`"text"`, `"number"`, `"date"`, `SelectCellEditor`, or your own
  `CellEditorIf`). A column with an own `getEditRenderer` keeps that editor inside the cell (F2, Enter, double click –
  typing does not open it).
- **Writing**: as before through `editInputPipe` and `validate` – an invalid value keeps the editor open
  (`aria-invalid`, the message as tooltip). In a batch edit (6.17) the value is marked instead.
- **`emptyValue`** of a column is what Delete writes (default `editing.emptyValue`, `""`); `defaultEditable: true`
  makes every data column without an own `editable` editable.
- **Events and API**: `onEditingChanged` (`GeEditEvent`: `start`, `input`, `commit`, `cancel`; wrapper event
  `editingChanged`), `tableApi.startEditing(row, column, typedText?)`, `stopEditing(cancel?)`, `isEditing()`,
  `getEditingCell()`, `clearCells(ranges?)`, and `tableApi.subscribe(listener)` for listeners next to the main one
  (e.g. a toolbar). Without the option the table behaves as before (F2/double click, Enter activates, Tab leaves).
- **Accessibility**: the edited cell owns the editor (`aria-owns`), read-only cells get `aria-readonly`, the grid
  describes the keys (`aria-description`), announcements (`AriaTextsIf.editingStarted`, `cellsCleared`,
  `rangeSelected` …). Strict Content-Security-Policy: no inline handlers or inline styles (since 1.1.99 also in the
  in-cell `InputCellRenderer`/`SelectCellRenderer`).
- **Limits**: the editor has the width of the cell; touch devices open it with the browser's double tap. IME input
  (Japanese, Chinese) and dead keys open the editor empty and let the browser compose into it – checked in Chrome;
  Safari/Firefox with IME are still being verified.

### 6.21 Copy, cut and paste like Excel (since 1.1.99)

With `clipboard: true` the table exchanges cells with Excel, Google Sheets, LibreOffice and text editors:
**Ctrl/⌘+C** copies the selected range as tab-separated text (Excel's quoting: a cell with a tab, a line break or `"`
stays one cell) plus an HTML table, **Ctrl/⌘+V** pastes from the active cell, **Ctrl/⌘+X** marks the range with a
dashed frame – the next paste moves it. No permission prompt: the table uses the browser's `copy`/`paste` events.

```ts
import { ColumnDef, SelectionModel, TableFactory, TableOptions, TrueFn, createNumberInputPipe } from "@guiexpert/table";
import type { TableOptionsIf } from "@guiexpert/table";

const selectionModel = new SelectionModel("range", "multi");
const tableModel = TableFactory.createTableModel({
  rows: [{ product: "Laptop", price: 1299 }],
  columnDefs: [
    ColumnDef.create({ property: "product", headerLabel: "Product", editable: TrueFn }),
    ColumnDef.create({ property: "price", headerLabel: "Price", editable: TrueFn, editInputPipe: createNumberInputPipe() }),
  ],
});
const tableOptions: TableOptionsIf = {
  ...new TableOptions(),
  getSelectionModel: () => selectionModel,
  editing: true,
  clipboard: { pasteAddsRows: true, createRow: () => ({ product: "", price: 0 }) },
};
```

- **Where it goes**: from the active cell (the first cell of the selected range). One copied value fills every
  selected cell; a block is **tiled** over a selected range that is an integer multiple of it (Excel). Displayed rows
  in display order (sorting, filter), hidden columns are skipped and not counted, read-only cells are left out, the
  rest is cut off at the last column – and at the last row unless `pasteAddsRows` + `createRow` add rows (arrays of
  objects or arrays, no tree/grouping). **One** `modelChanged` with `source: "paste"` (cut: `"cut"`, target and emptied
  source together); in a batch edit (6.17) the values are marked. The pasted range is selected, a screen reader hears
  “6 cells pasted” (`AriaTextsIf.cellsPasted`).
- **Cut** moves only what arrives: a target that is read only, cut off or refused by `validate` keeps its source cell;
  a cut is pasted once (no tiling) and never has a header row.
- **Values**: copied inside the same table, the values are pasted (numbers stay numbers, no `editInputPipe` on them;
  in a batch edit the texts, so that the commit converts them).
  Text from outside goes through the column's `editInputPipe` – `createNumberInputPipe(locale?)` reads “1.234,56”
  (de-DE) and “1,234.56” (en-US), `createDateInputPipe(locale?)`, `booleanInputPipe`, `sheetInputPipe(locale?)`
  recognizes numbers, dates and TRUE/FALSE like Excel. Without a pipe a number goes into a number cell
  (`editor: "number"`), TRUE/FALSE into a `true`/`false` cell, an ISO date into a `Date` cell – otherwise it stays text.
- **Options** (`ClipboardOptionsIf`): `copyHeaders`, `copyValue: "raw"` (the value instead of the shown text),
  `html: false`, `maxPasteCells` (default 1,000,000), `processCopy(ctx)` and `processPaste(ctx)` to change or refuse.
- **API** (also without the option): `copySelection()`, `cutSelection()` (async clipboard API – for own buttons;
  `triggerAction("PASTE_FROM_CLIPBOARD")` from a menu reads it with permission),
  `pasteText(text, [row, column]?)`, `getSelectionAsText()`, `cancelCut()`. DOM-free helpers: `parseTsv`, `toTsv`,
  `computePastePlan`.
- **Without the option** Ctrl/⌘+C copies as before (`copyToClipboard`), Ctrl/⌘+X still deselects all (Windows), and
  Ctrl/⌘+V does nothing. With an own `CopyServiceIf` Ctrl/⌘+C keeps using it; pasting works.
- **Limits**: with several selected ranges only the last one is copied (like Google Sheets, announced). HTML from the
  clipboard is only read when there is no text, and only its cell texts (no markup ever reaches the page). Safari and
  Firefox are still being checked by hand with Excel and Google Sheets.

### 6.22 Undo and redo (since 1.1.99)

With `undo: true`, **Ctrl/⌘+Z** undoes the last change and **Ctrl+Y** or **Ctrl/⌘+Shift+Z** redoes it. A step is what
the user did as one action: an edit, a fill (6.17), a paste or cut (6.21), Delete over a range. The cells are found by
their **row object**, so sorting and filtering in between don't matter.

```ts
import { EventAdapter, TableOptions } from "@guiexpert/table";
import type { GeUndoEvent, TableApi, TableOptionsIf } from "@guiexpert/table";

const tableOptions: TableOptionsIf = { ...new TableOptions(), editing: true, clipboard: true, undo: true };

const listener = new EventAdapter();                       // own buttons
listener.onUndoStackChanged = (evt: GeUndoEvent) => {
  undoButton.disabled = !evt.canUndo;
  undoButton.textContent = evt.undoLabel ? `Undo ${evt.undoLabel}` : "Undo";
};
const undoButton = document.createElement("button");
function wire(tableApi: TableApi) {
  undoButton.addEventListener("click", () => tableApi.undo());
}
export { tableOptions, listener, wire };
```

- **What happens**: the old values are written back with **one** `modelChanged` (`source: "undo"` / `"redo"`), without
  `editInputPipe` (the values are converted already); the cells are selected and scrolled into view; a screen reader
  hears “Undo Paste, 6 cells”. A row a filter hides is set back as well (in the same event); a row that left the model
  is skipped. In the open editor Ctrl/⌘+Z belongs to the editor (the browser's text undo).
- **Changed by something else** (live data): such a cell is skipped and announced (`onConflict: "skip"`, default) – or
  overwritten with `onConflict: "overwrite"`.
- **Options** (`UndoOptionsIf`): `maxSteps` (100, the oldest step is dropped), `maxCells` (1,000,000 over all steps; a
  larger change empties the history and is announced), `recordApiChanges` (`false`: `api.applyCellChanges(…)` is only
  recorded with `{ undoable: true }` as third argument).
- **API**: `undo()`, `redo()`, `canUndo()`, `canRedo()`, `clearUndoHistory()`, `getUndoState()`,
  `batchUndoable(label, fn)` (several API calls as one step); event `onUndoStackChanged` (`GeUndoEvent`, wrapper event
  `undoStackChanged`).
- **Batch edit (6.17)**: undo takes marked values back; commit and cancel empty the history. Undo of an earlier,
  written change while a batch edit runs marks the old values (cancel keeps the model as it is).
- **Values your `onModelChanged` derives** with `applyCellChanges` belong to the same step.
- **Not recorded**: `updateCells`, `setRows` and `api.addRows`/`removeRows` (another rows array empties the history),
  sorting, filter, row drag. After undo the written cells are selected as one rectangle (after sorting it may span
  rows in between).

### 6.23 Cell formulas – the engine (since 1.1.99)

`SheetEngine` computes Excel formulas with cell references – DOM-free, also without a table. Formulas are texts in the
data (`"=B2*C2"`); the engine keeps a dependency graph and recalculates **only the dependent cells** after a change.

```ts
import { SheetEngine } from "@guiexpert/table";

const data: unknown[][] = [
  ["Product", "Price", "Qty", "Total"],
  ["Laptop", 1299, 2, "=B2*C2"],
  ["Mouse", 25, 10, "=B3*C3"],
  [null, null, null, "=SUM(D2:D3)"],
];
const engine = SheetEngine.fromArrays(data);
engine.getValue(3, 3);                 // 2848
data[2][2] = 20;
engine.inputsChanged([[2, 2]]);        // recalculates D3 and D4 only
engine.getValue(3, 3);                 // 3098
```

- **Syntax** like Excel: `A1`, `$B$3`, `B2:D10`, `A:A`, `3:3`, `50%`, `"text"` (`""` = quotation mark), `&`, `,` or
  `;` between arguments, `=-2^2` = 4, `=2^3^2` = 64, empty arguments (`VLOOKUP(x,A:B,2,)` = exact match);
  `[price]` = the cell of that data column in the same row. Errors are values:
  `#DIV/0!`, `#NAME?`, `#VALUE!`, `#REF!`, `#N/A`, `#NUM!`, `#CIRC!` (cycles), `#ERROR!` (syntax). Numbers are rounded to
  15 significant digits (`=0.1+0.2=0.3` is TRUE). Dates are Excel serial numbers inside (1900 system) and `Date` outside.
- **Functions** (≈ 70, `FORMULA_FUNCTION_INFO`): SUM, SUMPRODUCT, PRODUCT, AVERAGE, MIN, MAX, COUNT, COUNTA,
  COUNTBLANK, ROUND(UP/DOWN), INT, ABS, MOD, POWER, SQRT, FLOOR, CEILING, RAND, RANDBETWEEN, SUMIF(S), COUNTIF(S),
  AVERAGEIF(S) (criteria `">5"`, `"<>x"`, `"M*"`), IF, IFS, IFERROR, IFNA, AND, OR, NOT, XOR, SWITCH, VLOOKUP, HLOOKUP,
  XLOOKUP, INDEX, MATCH, CONCAT, TEXTJOIN, LEFT, RIGHT, MID, LEN, FIND, SEARCH, SUBSTITUTE, UPPER, LOWER, TRIM, VALUE,
  TEXT (subset), TODAY, NOW, DATE, YEAR, MONTH, DAY, WEEKDAY, EOMONTH, DATEDIF, ISBLANK, ISNUMBER, ISTEXT, ISERROR, ISNA,
  NA – checked against LibreOffice; own functions via `{ functions }` (a range argument is a `FormulaRange`).
  `maxRangeCells` (default 10 million) counts the rows that hold data: `=SUM(A:A)` is fine, a range over 10 million
  filled cells gives `#ERROR!`.
- **Moving formulas**: `shiftFormula("B2*$F$1", 1, 0)` → `"B3*$F$1"`, `adjustFormula(text, { kind: "deleteRows", at, count })`
  (Excel's rules, `#REF!`), `parseCellAddress`, `toCellAddress`, `columnLetter`.
- **Limits**: no array/spill formulas, no sheet references or named ranges, English function names. A running sum
  `=SUM($B$2:B2)` filled down is quadratic (10 000 rows ≈ 2 s per change in B2) – use `=C1+B2` instead.
- **Security**: like column formulas (5.9) the formulas are parsed into a syntax tree and evaluated by closures –
  **no `eval`, no `new Function`**, no access to JavaScript objects or globals (`=constructor` is `#NAME?`), formula
  length ≤ 10 000 characters and nesting ≤ 64 levels. Text results are displayed as text, never as HTML. Own functions
  get values (a range as `FormulaRange`), never the DOM or the row objects.
- The table uses the engine with `tableOptions.cellFormulas` (6.24).

### 6.24 Cell formulas in the table (since 1.1.99)

`tableOptions.cellFormulas: true` calculates every text with a leading `=` in the data – the data keep the formula
text (save the rows, load the rows), the table shows the result:

```ts
import { ColumnDef, TableFactory, TableOptions, TrueFn } from "@guiexpert/table";
import type { TableOptionsIf } from "@guiexpert/table";

const rows = [
  { product: "Laptop", price: 1299, qty: 2, total: "=B1*C1" },
  { product: "Mouse", price: 25, qty: 10, total: "=B2*C2" },
  { product: "Sum", price: null, qty: null, total: "=SUM(D1:D2)" },
];
const tableModel = TableFactory.createTableModel({
  rows,
  rowNumbersVisible: { mode: "original" },   // the row numbers of the references
  columnDefs: ["product", "price", "qty", "total"].map(property => ColumnDef.create({ property, editable: TrueFn })),
});
const tableOptions: TableOptionsIf = { ...new TableOptions(), editing: true, fillHandle: true, cellFormulas: true };
```

- **Addresses**: row n = the n-th row of `getAllRows()` (the array of an array body) – sorting and filtering keep the
  references at their rows (Excel); column A = the first data column (row numbers and checkboxes don't count). Object
  rows: the letter belongs to the property (a dragged column takes it along); arrays: column drag is off.
  `api.getCellAddress(rowIndex, column)`, `getCellByAddress("B3")`, `getSheetValue("D3")` (also a hidden row).
- **Writing**: editor, paste, fill, Delete, `applyCellChanges`, `setCellInput(row, column, "=B2*C2")` and `updateCells`
  recalculate the dependent cells before the repaint. A formula skips `editInputPipe` and `validate`; a syntax error is
  stored and shows `#ERROR!` (`rejectInvalidFormulas: true` refuses it). `'=1+1` is the text `=1+1`. Data changed
  outside the table: `api.recalculate()` (`repaint()` does not recalculate). `setRows` and other row counts rebuild.
- **Input and value**: `api.getCellInput()` = the formula text (editor, `F2`), `api.getCellValue()` = the result;
  sorting, filters (`api.getRowValue`), `footerAggregates`, copy to other apps and the Excel export use results.
  `onModelChanged` reports formula texts in `oldValue`/`newValue` – undo puts them back.
- **Moving**: the fill handle and copy + paste inside the table move relative references (`=B2*C2` → `=B3*C3`,
  `$B$1` stays, off the sheet `#REF!`); a cut formula moves unchanged.
- **Excel**: `api.downloadExcel("offer.xlsx", "", { cellFormulas: true })` writes real formulas with their values
  (`_xlfn.` for XLOOKUP & co., recalculated on opening) – only if the export is the sheet (no filter, no sorting, every
  data column visible); otherwise values and a warning.
- **Errors** show their code (`#DIV/0!`, `#REF!`, `#CIRC!` …), class `ge-table-cell-error`, the message as tooltip.
- **Per column**: `cellFormulas: { columns: ["total"] }` or `ColumnDef.create({ …, cellFormulas: false })` (free text).
- **Limits**: flat bodies only (a tree, row grouping, pivot table or master/detail: a warning, no formulas); row drag
  is off; `addRows`/`removeRows` don't adjust references yet (inserting and deleting rows with adjusted references:
  spreadsheet mode). A pending formula of a batch edit is calculated after the commit.
- **Typing formulas** (with `editing`): after `=`, `(`, `,` or an operator the arrow keys insert a reference instead of
  leaving the cell (Shift+arrows: a range, `F2` switches between pointing and moving the caret), a click on a cell
  inserts its reference, dragging spans a range; `F4` cycles `A1` → `$A$1` → `A$1` → `$A1`. References are colored in
  the editor and framed in the table (`--ge-table-formula-ref-0` … `-7`). Typing a function name lists the matching
  functions (also own ones; ↑/↓, Tab or Enter takes `SUM(`, Escape closes the list); inside a call a hint shows the
  arguments, the current one bold. A formula with a syntax error is stored (`#ERROR!`) and announced; with
  `rejectInvalidFormulas` the editor stays open (`aria-invalid`). Screen readers: the input is a combobox with the
  list (`aria-activedescendant`), the hint is its description; texts `AriaTextsIf.functionSuggestions`,
  `referenceInserted`, `formulaError`.
- More API: `hasCellFormulas()`, `evaluateFormula("=SUM(D2:D4)")`, `getPrecedents(row, column)` (`["B2", "C2"]`),
  `getDependents(row, column)`, `getSheetEngine()`. Demo: `apps/table-demo/cell-formulas.html`.

### 6.25 Spreadsheet mode (since 1.1.99)

A sheet in one call – column letters, row numbers, Excel-style editing, copy and paste, undo, cell formulas, the fill
handle and a range selection, active cell A1:

```ts
import { EventAdapter, FormulaBar, SimpleDomService, SpreadsheetFactory, TableScope } from "@guiexpert/table";

const { tableModel, tableOptions } = SpreadsheetFactory.create({
  data: [["Item", "Jan", "Feb", "Total"], ["Rent", 950, 950, "=SUM(B2:C2)"]],
  rowCount: 1000,
});
const host = document.querySelector<HTMLDivElement>(".table-div")!;
const scope = new TableScope(host, tableModel, new SimpleDomService(), tableOptions, new EventAdapter());
scope.firstInit();
const api = scope.getApi();
new FormulaBar(document.querySelector<HTMLElement>(".formula-bar")!, api);
```

- **Wrappers** need no code of their own: pass `tableModel` and `tableOptions` (React `<GuiexpertTable … />`, Vue,
  Svelte, Solid, Preact, Angular, Web Component); build the `FormulaBar` in `tableReady` with the `TableApi`.
- **Sparse**: a sheet keeps only filled cells (1 000 000 empty rows cost nothing). `api.getSheetData()` returns the
  inputs (formulas as text) up to the last filled cell – save them as JSON, `SpreadsheetFactory.create({ data })`
  loads them; widths and scroll position: the table state (`getState`/`applyState`).
- **Header**: a click on a letter selects the column (Shift: from the last letter, Ctrl/⌘: added), on a row number the
  row, on the corner everything. Letters don't sort.
- **Formula bar** (`FormulaBar(container, api, { addressBox, ariaLabel, addressAriaLabel })`): address box (`B3`;
  typing `D10` or `B2:C5` + Enter goes there, invalid → `aria-invalid`) and the input of the active cell (the formula,
  live while the editor is open; Enter/Tab writes and moves, Escape restores). Colors `--ge-table-formula-bar-*`.
  Own bar: `api.subscribe({ onFocusChanged, onEditingChanged, onModelChanged })` + `getActiveCell`,
  `getCellAddress`, `getCellInput`, `setCellInput`, `goToAddress`.
- **Rows and columns**: `api.insertRows(at, count)`, `deleteRows`, `insertColumns`, `deleteColumns` (`at` = row number
  − 1 / letter index, also when sorted) adjust the formulas (`=SUM(D2:D4)` grows, a deleted reference → `#REF!`), one
  undo step, `onModelChanged` with source `"structure"`. Rows also for object rows (new objects from
  `clipboard.createRow`, otherwise `{}`; the app's array changes in place) and arrays; columns only in a sheet.
- **Existing data**: `tableOptions.spreadsheet: true` switches on `editing` (`defaultEditable`), `clipboard`, `undo`,
  `cellFormulas` and `fillHandle` unless the options set them (`{ undo: false, cellFormulas: { columns: ["total"] } }`
  configures parts) and a range selection; letters above the labels: `TableFactory.createTableModel({ …, columnLetters:
  true, rowNumbersVisible: { mode: "original" } })`.
- **Excel**: `api.downloadExcel("sheet.xlsx", "", { cellFormulas: true })` – real formulas, the letter row is left out.
- **Context menu**: an example in `apps/table-demo/spreadsheet.html` (plain HTML over `onContextmenu`: cut, copy, paste,
  insert/delete rows and columns through the API) – no built-in menu.
- **Not included**: several sheets, named ranges, cell formatting, merged cells, conditional formatting, charts,
  array formulas, collaborative editing, XLSX import, localized function names, row drag in a sheet.

### 6.26 FAQ – quick answers

Short answers with the section that explains more. Written for people and for AI assistants – each answer stands
on its own.

**How do I hide the scroll bars?** CSS on the scroll container – no option needed:
`.my-table .ge-table-scroll-viewport { scrollbar-width: none; }`. The table then uses the full width and height;
wheel, touch, keyboard and `scrollToIndex()` still scroll. Thin or colored bars: `scrollbar-width: thin;
scrollbar-color: …`. Always a vertical bar: `tableOptions.overflowY: "scroll"`. → 6.12

**Why do I see a scroll bar although all rows fit?** Before 1.1.107 the scroll height was row count ×
`defaultRowHeights.body` (34 px, always set by `TableFactory`), even if your area model draws other heights (e.g.
20 px). Since 1.1.107 it is the height of the rows the table draws: `getConstantRowHeight()` × rows, otherwise the sum
of `getRowHeight()`. On older versions set `defaultRowHeights: { header: 34, body: 20, footer: 34 }` to the height of
your model. → 5.5

**How do I sort on a double click again, or switch click sorting off?** Since 1.1.122 a single click on the header
of a sortable column sorts. `tableOptions.columnSortTrigger: "doubleClick"` restores the behaviour up to 1.1.121;
`"none"` leaves sorting to your own click handler (`tableApi.sortByColumn(...)`) – use it with the Angular and Vue
wrappers if you sort in `(mouseClicked)`, otherwise the column is sorted twice per click. Enter on the focused header
cell and `sortByColumn()` sort in every mode. → 6.2

**I typed into the filter row and the table did not change – why?** The text is no filter for that column yet:
incomplete (`>`, `10..`) or invalid (`abc` in a number column). The table keeps the last valid filter so it does not
jump while you type. Since 1.1.122 the field shows it: red frame, `aria-invalid`, and a hint with the syntax and the
filter that is still applied; the placeholder of a number or date column shows the syntax up front. Own texts:
`tableOptions.columnFilterTexts`. → 6.28

**Why is the scroll content 1 px taller than the rows?** On purpose: the line below the last row is drawn below it and
the focus frame is 1 px taller than its cell. If the rows fill the body exactly, there is a 1 px scroll range. → 6.12

**Rows are appended all the time (live log, ticker) – how do I keep the position or follow the end?**
`tableApi.repaintHard({ py })` counts the rows and shows the content position `py` in **one** render pass (since
1.1.107; before you needed `repaintHard()` + `scrollToPixel()` = three render passes). Follow the end:
`repaintHard({ py: Number.MAX_SAFE_INTEGER })`. Keep the first visible row at the top:
`repaintHard({ py: tableApi.getFirstVisibleRowIndex() * rowHeight })`. Exact also with millions of rows
(capped scroll height above 8,000,000 px). → 6.9

**How do I react to my own keys (Delete removes the row, Enter opens a dialog)?** There is no keyboard event in
`EventListenerIf`. Listen for `keydown` on the host element and read the focused body cell with
`tableApi.getActiveCell()` (`[row, column]` or `undefined`); the row object is `getBodyModel().getRowByIndex(row)`.
Built-in keys can be remapped (`shortcutActionIdMapping`) or switched off (`shortcutActionsDisabled`). → 6.4

**How do I get the selected rows?** There is no `getSelectedRows()`: pass your own selection model
(`getSelectionModel: () => selectionModel`), then `selectionModel.getMergedRowIndices(body.getRowCount())` gives the
selected display indices, `body.getRowByIndex(i)` the row objects (`body = tableApi.getBodyModel()`). → 6.4

**Which row index does `updateCells` take?** The displayed index (after filtering and sorting) – it writes into that row
object. Look the index up with the row on screen, not with the position in your array. → 6.9

**New rows arrive all the time (a log, a stream) – how do I tell the table?** `tableApi.appendRows(rows, { follow:
"auto", maxRows })` (since 1.1.108): in place, O(k) for k new rows, one render pass, filter and sort order only for the
new rows. An own area model appends itself and calls `tableApi.rowsAppended(count, { removedAtStart })`. Not
`addRows()` – it copies all rows and resets filter and sort order. → 6.9

**Does the selection stay when rows are appended?** Yes with `appendRows`/`rowsAppended` (since 1.1.108): selection,
focus, the Shift+arrow anchor and checked rows stay at their rows, also when rows are sorted in above them or the oldest
rows leave the ring buffer (`maxRows`). A selected row that leaves the buffer leaves the selection (one
`onSelectionChanged`). → 6.9

**How do I freeze the view or jump to the end?** Freeze: `appendRows(rows, { follow: false })` – the first visible row
stays, lines keep coming. Jump to the end: `tableApi.repaintHard({ py: Number.MAX_SAFE_INTEGER })`, then
`follow: "auto"` again – it follows while the view is at the end (also when the user scrolls there). To stop the
intake, buffer the lines in the app and append them later in one call. → 6.9

**Clicks get lost while my live table updates – why?** Fixed in 1.1.108. A render between `mousedown` and
`mouseup` replaced the pressed cell, and the browser sends no `click` then (Chromium, WebKit, Firefox alike). The table
now reports the click for the pressed cell itself (once, with the current row index of that row object). On older
versions render less often (only when the visible part changed). → 6.5

**`repaint()` or `repaintHard()`?** `repaint()` when values changed and the row count stayed (or use
`updateCells()` for single cells); `repaintHard()` when rows were added or removed, heights changed or you changed
`ColumnDefIf.isVisible` yourself. Both render once (since 1.1.107). → 6.9, 6.13

**My rows have different heights – what must my area model return?** `getRowHeight(i)` for every row and
`getConstantRowHeight()` only if all rows are equally high (then positions and the scroll height are O(1), without it
the table builds prefix sums of all heights once per change). `scrollToIndex()` and `ensureRowIsVisible()` use the same heights as the rendering (since 1.1.107 also
for subclasses of the built-in models that override `getRowHeight()`). → 5.5

**Which height wins – `defaultRowHeights` or my model?** Your model (since 1.1.107). `defaultRowHeights` sets the
heights of the models the factory builds (from `rows`, `bodyData` …) and counts only for a model whose `getRowHeight()`
returns 0. → 5.5

**How do I save the column layout when the user resizes or moves a column?** Listen for `onColumnResizeEnd` /
`onColumnMoveEnd` (wrappers: `columnResizeEnd`, `columnMoveEnd`, since 1.1.110). They come once per drag, after the
table applied the change – read `tableApi.getState(["columns"])` in the handler, no `setTimeout`, no DOM listeners on
the header. API calls (`setColumnWidth`, `applyState`, `autoResizeColumns`) report nothing. → 6.27

**How do I lock one column (no resizing, no moving)?** `ColumnDef.create({ …, resizable: false, movable: false })`
(since 1.1.110): no resize handle, the header can't be dragged, and no other column is dropped onto its place. A
column also stays in its area – nobody drags a center column into the fixed columns. → 6.27

**A double click on the column border should fit the width.** It does (since 1.1.110): header, footer and the body rows
– all up to 10,000 rows, above only the rows drawn now. Own measurement: `tableOptions.columnAutoWidth.getWidth`;
off: `columnAutoWidth: { doubleClick: false }`; one column by code: `tableApi.autoResizeColumn("name")`. → 6.27

**Does the table have built-in column filters, an Excel-style value checklist or a column chooser?** Yes (since 1.1.114):
`filterRow: true` adds a filter row below the header (with number/date ranges like `>100`, `10..20`, `2026-01..2026-03`),
`columnFilterMenu: true` adds a funnel button per column with operators and a virtualized unique-value checklist, and
`tableApi.showColumnChooser(button)` opens a column visibility picker anchored to any button. All three work together,
keep live updates smooth, and persist via `autoRestoreFilterState` / `getState(["filters"])`. → 6.28

**How do I build a status bar (record count, Columns button, filter toggle, fullscreen)?** The table intentionally has no
built-in status bar chrome — render a small HTML bar below the host `<div>` and wire it to `onFilterChanged`,
`tableApi.setFilterRowVisible(...)`, `tableApi.showColumnChooser(btn)`, `tableApi.clearColumnFilters()` and
`container.requestFullscreen()`. → 6.28

**How do I open a row or a cover with Enter or a double click?** `listener.onCellActivated = evt => open(evt.row ??
evt.value)` (since 1.1.115; wrappers: `cellActivated`) – one handler for keyboard and mouse. `evt.row` is the row object
of a list (in a tree, row grouping or pivot a `TreeRow` – your object is `evt.row.data`), `evt.value` the item of a
cover grid, `evt.source` `"keyboard"`, `"mouse"` or `"api"`. Enter keeps its other
jobs first (row checkbox, tree node, detail row, Excel-style editing), a double click on an editable cell opens the
editor instead. The Enter key itself is not consumed. → 5.10, 6.5

**How do I hide the focus frame?** `tableOptions.focusFrame: "never"` – or `"keyboard"` to show it only while the table
is used with the keyboard, like CSS `:focus-visible` (since 1.1.115; the default of a cover grid). Do not hide
`.ge-table-focus-border` with CSS, and `new FocusModel("none")` does not hide it either. With `"never"` give keyboard
users another visible focus indicator. → 5.10

**Can a cover grid be used with the keyboard?** Yes (since 1.1.115): arrow keys move from item to item and wrap over the
end of a row, Home/End go to the first/last item, Enter opens (`onCellActivated`), empty tiles are skipped and the focus
stays on the same item after sorting, filtering and resizing. Remove `shortcutActionsDisabled: true` from older cover
grid code. → 5.10

**My cover grid warns "the body model has no row objects – these rows are not stored".** Fixed in 1.1.116: the scroll
state of a cover grid stores the first visible **item** (its `id`/`uuid` or your `getRowId(item, index)`) instead of a
row, without a warning – and a resize or a new tile size keeps that item at the top. On 1.1.115 ignore the warning – the pixel position is stored anyway. Do not set
`getRowId: (_row, rowIndex) => rowIndex`: a row of a cover grid holds other items after a resize. → 5.10

**How do the tiles of a cover grid fill the whole width?** One option (since 1.1.117):
`tableOptions.coverGridFill: { tileWidth: 165, aspectRatio: 220 / 165, extraHeight: 44 }` – as many tiles of
`tileWidth` as fit, stretched until the last one ends flush with the edge, the height grows with the width; a resize
takes effect in the same frame, the top item stays. A size slider: `tableApi.setCoverGridFill({ tileWidth })`. No own
`ResizeObserver`, no `recalcColumnWidths()`, no `fitCoversToWidth`. → 5.10

**Importing one renderer from `@guiexpert/demo-table-models` makes my bundle 600 kB bigger.** Fixed in 1.1.116: before,
the package grouped the Seattle weather data of a heat map demo on import, so every bundle kept them. Since 1.1.116 it
computes nothing on import and declares `"sideEffects": false` – an app that imports only `BookCoverRenderer` is about 11 kB (minified, with the core parts it uses). The demo
package is meant for demos; copy what you need into your app for production.

**After dragging something out of the table (a native drag, Tauri / Electron) the table behaves as if the mouse
button were still held.** Fixed in 1.1.119: the system took the mouse, the `mouseup` never reached the page. The table
now ends the press by itself with the next mouse movement without the button (also on `pointercancel`, `dragstart`,
window blur); a column drag in progress is cancelled. If your app starts the native drag, call
`tableApi.releaseMouse()` right before – `tableApi.isMouseDown()` tells the state. Older versions: dispatch a
`mouseup` (not bubbling) on the host element. → 6.5

**Pictures in cells flicker / are loaded again while I scroll, an input in a cell loses the focus.** Fixed in 1.1.120:
rows that stay visible keep their cells, so the `<img>` (or `<input>`, `<canvas>`, framework component) your renderer
creates is the same element until its row leaves the view; a click or an arrow key does not build cells either. Before,
every scroll step and every click built every visible cell again – apps kept a cache "URL → element" to work around
it; that cache can go. → 6.1

**I changed a value in my row object – why does the cell still show the old one after scrolling?** Since 1.1.120 a
row keeps its cells while it is visible; the table cannot know that you changed data. Call
`tableApi.updateCells([{ area: "body", rowIndex, columnIndex, value, cssClasses: {} }])` for single cells or
`tableApi.repaint()` (same rows) / `tableApi.repaintHard()` (other row count). Before 1.1.120 the next scroll step or
click happened to show it. `tableOptions.keepCellsOnScroll: false` restores that. → 6.1

**My renderer must run for every scroll step.** Rare (a cell that shows the scroll position): set
`tableOptions.keepCellsOnScroll: false` – every render pass builds every visible cell, as before 1.1.120. → 6.1

**The table is empty / not visible.** The host div needs a fixed height (`height: 500px` or a flex/grid parent that
gives it one) and the stylesheet `@guiexpert/table/css/main.css`. → 2, 4

### 6.27 Dragging columns: events, locks, double click (since 1.1.110)

The user changes the width of a column by dragging the handle at the end of a header cell (`columnsResizable`) and
the order by dragging a header cell (`columnsDraggable`). Since 1.1.110 the table reports both, locks single columns
and fits a width by a double click on the handle.

**Events** – once per drag, after the table applied the change:

```ts
import { EventAdapter } from "@guiexpert/table";
import type { GeColumnMoveEvent, GeColumnResizeEvent, TableApi } from "@guiexpert/table";

declare const tableApi: TableApi;
declare function saveLayout(layout: unknown): void;

const listener = new EventAdapter();
listener.onColumnResizeEnd = (evt: GeColumnResizeEvent) => {
  if (evt.type === "end") saveLayout(tableApi.getState(["columns"]));   // the new width is already in the state
};
listener.onColumnMoveEnd = (evt: GeColumnMoveEvent) => {
  if (evt.moved) saveLayout(tableApi.getState(["columns"]));           // evt.columnOrder = properties in the new order
};
```

| Event | When | Payload |
|---|---|---|
| `onColumnResizeStart` / `onColumnResizeEnd` | the mouse moved 4 px with the handle pressed (`MouseHandler.clickMoveTolerance`) / released – also outside of the table; a double click on the handle sends both at once (`source: "dblclick"`) | `GeColumnResizeEvent`: `type` (`"start"`, `"end"`, `"cancel"`), `source` (`"mouse"`, `"dblclick"`), `columnIndex`, `columnDef`, `property`, `oldWidth`, `newWidth` |
| `onColumnMoveStart` / `onColumnMoveEnd` | the header was dragged 4 px / released | `GeColumnMoveEvent`: `type`, `fromIndex`, `toIndex`, `columnDef`, `property`, `columnOrder`, `moved` |

- **Only the user**: `setColumnWidth`, `applyState`, `autoResizeColumns`, `autoResizeColumn` and
  `tableModel.changeColumnOrder` report nothing – saving in the handler can't loop.
- **One move event per drag**: the table moves the column step by step while the mouse moves; you get the start and
  the end, not the steps.
- **Escape** (or `tableApi.cancelColumnDrag()`) cancels: the old width resp. order is back, the end has
  `type: "cancel"`. `tableApi.isColumnDragging()` is true between start and end. Since 1.1.119 a drag whose `mouseup`
  never reaches the page (a native drag, a system dialog, `tableApi.releaseMouse()`) is cancelled the same way (6.5).
- **Renders while dragging are fine**: `repaint()`, `repaintHard({ py })`, `appendRows()` of a live table don't disturb
  the drag (no `headerBusy` flag needed). Do not change column widths or the order yourself while
  `isColumnDragging()` is true.
- A press that moves less than 4 px is a click (sorting, selection) – no drag, no event.
- `onStateChanged` (6.11) still comes, debounced and for every change (also API calls); the column events are the
  direct way for "the user changed the layout".

**Locks per column** – both default `true`, they only work while the global option is on:

```ts
import { ColumnDef, TableFactory, px50, px500 } from "@guiexpert/table";

const lines = [{ line: 1, message: "started" }, { line: 2, message: "connected" }];
const tableModel = TableFactory.createTableModel({
  rows: lines,
  columnDefs: [
    ColumnDef.create({ property: "line", headerLabel: "#", width: px50, resizable: false, movable: false }),
    ColumnDef.create({ property: "message", headerLabel: "Message", width: px500 }),
  ],
  fixedLeftColumnCount: 1,
});
```

- `resizable: false`: no resize handle, no double click, `autoResizeColumns()` / `autoResizeColumn()` leave the column
  out (hidden columns, too – they stay hidden). `setColumnWidth()` and `applyState()` still set it.
- `movable: false`: the header can't be dragged (no `data-ge-action="drag-column"`), and no other column takes its
  place – locked columns are fixed places, the others fill the remaining places. `applyState()` with another order
  leaves a locked column in place, too. `RowNumberColumnDef` has both flags `false` (before 1.1.110 a special case).
- **A column stays in its area**: west (fixed left), center, east (fixed right). Before 1.1.110 a drag over the border
  silently changed which column was fixed.

**Fit the width to the content** – a double click on the resize handle (does not sort, does not edit), or by code:

```ts
import { TableOptions } from "@guiexpert/table";
import type { TableApi, TableOptionsIf } from "@guiexpert/table";

declare const tableApi: TableApi;

const tableOptions: TableOptionsIf = {
  ...new TableOptions(),
  columnAutoWidth: {
    maxRows: 10_000,                                  // default: all body rows up to 10,000, above the rows drawn now
    getWidth: ctx => ctx.property === "message"       // own measurement, undefined = default
      ? ctx.measureText("x".repeat(80))
      : undefined,
  },
};
const width = tableApi.autoResizeColumn("message");   // one column, no events; undefined for resizable: false
```

`ColumnAutoWidthContextIf` gives `columnIndex`, `columnDef`, `property`, `source` (`"dblclick"` | `"api"`), the rows
drawn now (`firstRenderedRow`, `lastRenderedRow`), `measureText(text)` (font and padding of a cell) and
`getDefaultWidth()`. The result is limited by `minWidth` / `maxWidth`. `columnAutoWidth: { doubleClick: false }`
switches the double click off. `maxRows` and `getWidth` (with `source: "api"`) also apply to `autoResizeColumns()` –
with millions of rows it measured every row before 1.1.110. Calling `tableApi.cancelColumnDrag()` in a start handler
vetoes the drag (nothing changes, the end comes with `type: "cancel"`).

Not yet: resizing or moving columns with the keyboard.

### 6.28 Column filters, filter menu and column chooser (since 1.1.114)

Three opt-in features cover per-column filtering and visibility without leaving the core package (all off by default so
existing tables stay bit-identical):

1. **Filter row (`filterRow: true`)** – a persistent input row below the header (supporting fixed west/east columns,
   horizontal scroll, RTL and multi-row header groups).
2. **Column filter menu (`columnFilterMenu: true`)** – a funnel button in each filterable header cell opening a popup
   with operators and an Excel-style virtualized unique-value checklist.
3. **Column chooser (`tableApi.showColumnChooser(anchor)`)** – a popup listing columns with search, checkboxes and
   show/hide all, anchored to any button in your toolbar or status bar.

```ts
import { ColumnDef, EventAdapter, TableFactory, TableOptions, px120, px160 } from "@guiexpert/table";
import type { GeFilterEvent, TableApi, TableOptionsIf } from "@guiexpert/table";

interface Account { id: number; name: string; region: string; revenue: number; active: boolean; }
declare const rows: Account[];
declare const tableApi: TableApi;
declare const columnsBtn: HTMLElement;

const tableModel = TableFactory.createTableModel({
  rows,
  columnDefs: [
    ColumnDef.create({ property: "id", headerLabel: "ID", width: px120, hideable: false, filter: "number" }),
    ColumnDef.create({ property: "name", headerLabel: "Account", width: px160 }),
    ColumnDef.create({ property: "region", headerLabel: "Region", width: px120 }),
    ColumnDef.create({ property: "revenue", headerLabel: "Revenue", width: px120, filter: "number" }),
    ColumnDef.create({ property: "active", headerLabel: "Active", width: px120, filter: "boolean" }),
  ],
  footerAggregates: { revenue: "sum" },
});

const tableOptions: TableOptionsIf = {
  ...new TableOptions(),
  filterRow: { debounce: 150 },                         // persistent filter inputs below the header (or `true`)
  columnFilterMenu: true,                               // funnel button + Excel value checklist per column
  columnFilter: { locale: "en" },                       // optional defaults (locale for numbers/dates)
};

const listener = new EventAdapter();
listener.onFilterChanged = (evt: GeFilterEvent) => {
  console.log(`${evt.rowCount} / ${evt.unfilteredRowCount} rows (${evt.source})`);
};

tableApi.setColumnFilter("revenue", { condition: { operator: "greaterThan", value: 10_000 } });
tableApi.setColumnFilter("region", { values: ["DACH", "Nordics"] });
tableApi.showColumnChooser(columnsBtn);                 // anchor to any button in your UI
```

**Filter types & shorthand syntax in the filter row**

Each column auto-detects its type (`"text"` | `"number"` | `"date"` | `"boolean"`) from `ColumnDef.filter` or the first
non-empty values, or can be turned off with `filter: false` (`RowNumberColumnDef`, checkbox and group columns default to
non-filterable). Typing in a filter-row input parses shorthand expressions directly:

| Column type | Filter-row examples | Meaning |
|---|---|---|
| `text` | `berlin`, `=berlin`, `!=berlin`, `^ber`, `lin$`, `""` | contains (default), exact, not equal, starts with, ends with, blank |
| `number` | `>100`, `>=100`, `<50`, `<=50`, `!=0`, `10..20`, `""` | comparisons, inclusive range, blank (respects `columnFilter.locale`, e.g. `1.234,50` for `"de"`) |
| `date` | `2026-03`, `>2026-01-15`, `2026-01-01..2026-03-31`, `2026-01..2026-03` | a whole month, before/after, inclusive date range (months: first to last day) |
| `boolean` | `true`, `false` (also `yes` / `no`, `1` / `0`, `ja` / `nein`), `""` | exact boolean match, blank |

`""` means blank and `!=""` not blank in every column type. While the text is incomplete or invalid (`>`, `1..`, `abc`
in a number column) the filter that is active stays – it changes with the next valid text and is removed when the input
is empty. **The field says so (since 1.1.122):** after the debounce, on Enter and when the field is left, it gets a red
frame (`ge-table-filter-input-invalid`, `aria-invalid="true"`), a hint below it while it has the focus
(`role="tooltip"`, also the `title`) and one announcement for screen readers – e.g. *“Not a number filter – try 100,
>100, 10..20. Still applied: > 40”*. Nothing is filtered or rendered for such a text, no `onFilterChanged`. A valid
text, an empty field, Escape, “×”, `setColumnFilter()` and `applyState()` end the state.

**Placeholders show the syntax (since 1.1.122):** number columns `>100, 10..20`, date columns `2026-03, >2026-01-01`,
boolean columns `true, false`, text columns `Search`. Order: `ColumnDef.filter.placeholder` → `filterRow.placeholder`
(one text for every column, as before) → the text of the type → `searchPlaceholder`. All texts are in
`tableOptions.columnFilterTexts` (`numberPlaceholder`, `datePlaceholder`, `booleanPlaceholder`, `invalidNumber`,
`invalidDate`, `invalidText`, `invalidBoolean`, `stillApplied(filterText)`); colors:
`--ge-table-filter-input-invalid-border` / `-bg` / `-text`. A filter set by the menu or the API is shown in the same syntax (`= EMEA`, `^Ac`, `> 1,5` in a locale with a
decimal comma), so the text in the input can be edited and confirmed. Changing a column filter scrolls to the first row
and keeps the horizontal scroll position. The filter menu stays open while the table scrolls vertically (live data) and
closes when it scrolls horizontally. With a search text in the value list, OK keeps what is checked in the search result
(like Excel). If the list is capped (`maxValues`), values that are not listed keep their state.

**Programmatic API (`TableApi`)**

- `setColumnFilter(column, filter | undefined)` (pass `undefined` to clear one column) / `setColumnFilters(filters)` / `clearColumnFilters()`
- `getColumnFilter(column)` / `getColumnFilters()` / `isColumnFiltered(column)`
- `setFilterRowVisible(visible)` / `isFilterRowVisible()` – hides/shows the filter row without clearing active filters; call `clearColumnFilters()` if you want to clear them too.
- `showColumnFilterMenu(column)` / `hideColumnFilterMenu()`
- `showColumnChooser(anchor?)` / `hideColumnChooser()`

**Composing with `externalFilterFunction` and live `appendRows`**

Built-in column filters and `tableOptions.externalFilterFunction` compose with logical AND (all built-in column filters
AND the external filter must match). When `appendRows()` adds rows to a live table, only the newly appended rows are
tested against the compiled predicate, and an open filter input keeps its DOM node, focus, selection range and IME
composition intact.

**Server-side / unmanaged filtering (`columnFilter: { managed: false }`)**

For server-side filtering or custom `AreaModel` bodies that do not implement `externalFilterChanged()`, set
`columnFilter: { managed: false }`. The UI still manages inputs, filter menus, active icons and state, and fires
`onFilterChanged` (`evt.filters` holds the full filter map) without filtering rows locally. For value checklists with
remote data, supply `ColumnDef.filter = { getValues: () => Promise.resolve([...]) }`.

**State persistence (index-free)**

Column filters and filter-row visibility are stored under the `"filters"` state part (`TableStateIf.filters` keyed by
column `property` plus `TableStateIf.filterRowVisible`), never by column index. Enable `autoRestoreFilterState: true`
in `autoRestoreOptions` (with `getStorageKeyFn`), or read/write `tableApi.getState(["filters"])` / `applyState(state)`.

**Keyboard & accessibility**

- `Ctrl+Shift+F` (`⌘+Shift+F` on macOS): focus the filter input of the active column (when `filterRow` is visible).
- `Alt+ArrowDown` (on a header cell or filter input): open the column filter menu (when `columnFilterMenu` is enabled).
- Inside the filter row, `ArrowDown` jumps straight into the body; `Escape` clears the focused filter input (or closes
  an open popup and returns focus to the trigger). Popups render in the browser top layer (`popover="manual"` where
  supported) so they work inside containers with `overflow: hidden` and fullscreen mode.
- Localize labels via `tableOptions.columnFilterTexts` and `tableOptions.ariaTexts` (`filterInput`, `clearColumnFilter`,
  `filterColumn`, `filterColumnActive`, `filterMenuDialog`, `columnChooserDialog`).

**Plain-HTML status bar recipe**

```html
<div class="table-shell">
  <div id="grid" style="height: 520px; width: 100%;"></div>
  <div class="status-bar">
    <span id="row-count"></span>
    <button id="btn-filter-row" type="button">Filter row</button>
    <button id="btn-columns" type="button">Columns</button>
    <button id="btn-clear" type="button">Clear filters</button>
    <button id="btn-fullscreen" type="button">Fullscreen</button>
  </div>
</div>
```

Wire the buttons directly to `tableApi.setFilterRowVisible(!tableApi.isFilterRowVisible())`,
`tableApi.showColumnChooser(btnColumns)`, `tableApi.clearColumnFilters()`, and `shell.requestFullscreen()`. See the full
200,000-row demo in `apps/table-demo/column-filter.html` and the showcase `/showcase/columnfilter/`.

---

## 7. Not available yet

To avoid surprises – these are **not** implemented in the current releases:

- No built-in context menu, status bar or pagination – build them with the events (`contextmenu`, `mouseClicked`,
  `onFilterChanged`) and plain HTML (see 6.28 for a status bar recipe). Built-in column filters, Excel value checklists
  and a column chooser are available since 1.1.114 (6.28). Row drag (6.16) works inside one table; dragging rows into
  **another** table is up to your code (`rowDragEnd` with `outside: true`).
- No drag & drop group panel or pivot field list – row grouping (5.6) and pivot tables (5.7) themselves are built in;
  change them with `tableApi.setRowGroupBy()` / `tableApi.setPivotConfig()`.
- No server-side row model yet; for huge remote data sets implement your own `AreaModel` (see 5.5).
- No several sheets per table, no charts, no cell formatting UI, no array (spill) formulas or named ranges; formula
  function names are English (6.23). The spreadsheet has no toolbar or context menu of its own – `tableApi.undo()`,
  `insertRows()` … for your buttons (6.25).
- Master/detail (6.18) only for flat tables – no detail rows below tree nodes, group rows or pivot rows.

---

## 8. Links

- Showcases: https://gui.expert/showcase
- Getting started per framework: https://gui.expert/getstarted
- API reference: https://gui.expert/api
- Source: https://github.com/guiexperttable

## License

**Current releases: MIT License.** All currently published versions are free to use, modify and distribute – also
in commercial and proprietary applications. **Future releases: possible dual licensing** – versions already released
under MIT remain MIT. Details: https://gui.expert/license/

// Shared helpers for the smoke tests of the framework wrappers (packages/<framework>-table/src/**/*.browser.spec.*).
//
// Every wrapper package has its own vitest.config.ts (browser mode + the framework's Vite plugin) with the alias
// `@guiexpert/table` → packages/table/src/index.ts. Wrapper code, specs and these helpers therefore share ONE
// instance of the core – `vi.spyOn(TableScope.prototype, 'destroy')` in a spec sees the wrapper's calls.
//
// Imports only `@guiexpert/table` (alias) and relative files – no `vitest` here: the wrapper's own Vitest must be
// used (CI installs only the wrapper packages, packages/table/node_modules is missing there).
// Lives outside src/ on purpose: it must not end up in any npm package.
import { CellRange, ColumnDef, CoverGridFactory, PivotFactory, RowGroupFactory, SelectionModel, TableFactory, TableOptions, TrueFn } from '@guiexpert/table';
import type { CellRendererIf, GeMouseEvent, TableApi, TableModelIf, TableOptionsIf } from '@guiexpert/table';
import { nextFrame, renderedRows } from './mount-table'; // also loads css/main.css

export { nextFrame, renderedRows };

/** A small table model: `rowCount` rows `{ id, name: "<label> <i>" }`, columns `id` and `name`. */
export function createModel(rowCount: number, label = 'Row'): TableModelIf {
  return TableFactory.createTableModel({
    rows: Array.from({ length: rowCount }, (_, i) => ({ id: i, name: `${label} ${i}` })),
    properties: ['id', 'name'],
  });
}

/**
 * A row grouping (since 1.1.94): 6 sales grouped by `region` (Nord, Süd), sum of `umsatz`, total row in the footer.
 * Group column first: the first row reads "Nord (3)".
 */
export function createGroupedModel(): TableModelIf {
  return RowGroupFactory.createTableModel({
    rows: [
      { region: 'Nord', produkt: 'A', umsatz: 100 }, { region: 'Nord', produkt: 'B', umsatz: 50 },
      { region: 'Süd', produkt: 'A', umsatz: 80 }, { region: 'Nord', produkt: 'A', umsatz: 120 },
      { region: 'Süd', produkt: 'B', umsatz: 70 }, { region: 'Süd', produkt: 'A', umsatz: 30 },
    ],
    groupBy: ['region'],
    aggregations: { umsatz: 'sum' },
  });
}

/**
 * A pivot table (since 1.1.94): the 6 sales, rows `region`, columns `monat` (Jan, Feb), sum of `umsatz`, total column
 * fixed on the right, total row. Group column first: the rows read "Nord", "Süd".
 */
export function createPivotModel(): TableModelIf {
  return PivotFactory.createTableModel({
    rows: [
      { region: 'Nord', produkt: 'A', monat: 'Jan', umsatz: 100 }, { region: 'Nord', produkt: 'B', monat: 'Jan', umsatz: 50 },
      { region: 'Süd', produkt: 'A', monat: 'Jan', umsatz: 80 }, { region: 'Nord', produkt: 'A', monat: 'Feb', umsatz: 120 },
      { region: 'Süd', produkt: 'B', monat: 'Feb', umsatz: 70 }, { region: 'Süd', produkt: 'A', monat: 'Feb', umsatz: 30 },
    ],
    rowFields: ['region'],
    columnFields: [{ value: 'monat', order: 'insertion' }],
    values: ['umsatz'],
  });
}

/** The texts of the rendered total column (fixed on the right) of a pivot table. */
export function pivotTotals(container: Element): string[] {
  return Array.from(container.querySelectorAll<HTMLElement>('.ge-table-body-east .ge-table-label'), e => e.textContent ?? '');
}

/** The label texts of the rendered group column (fixed on the left, column 0). */
export function groupLabels(container: Element): string[] {
  return Array.from(container.querySelectorAll<HTMLElement>('.ge-table-body-west [data-col-index="0"] .ge-table-label-div'),
    e => e.textContent ?? '');
}

const hosts: HTMLElement[] = [];

/** A container with a fixed size (the table needs a height), appended to the body. Removed by {@link removeHosts}. */
export function createHost(height = 300, width = 600): HTMLDivElement {
  const host = document.createElement('div');
  host.style.cssText = `position:relative; width:${width}px; height:${height}px;`;
  document.body.appendChild(host);
  hosts.push(host);
  return host;
}

/** Use as `afterEach(removeHosts)` – after the framework has unmounted its component. */
export function removeHosts(): void {
  while (hosts.length) hosts.pop()!.remove();
}

/** The rendered body cell (scrollable center part) at row/column (model indices). */
export function bodyCell(container: Element, rowIndex: number, columnIndex: number): HTMLElement {
  const cell = container.querySelector<HTMLElement>(
    `.ge-table-body-center [data-area="body"][data-row-index="${rowIndex}"][data-col-index="${columnIndex}"]`
  );
  if (!cell) {
    throw new Error(`body cell ${rowIndex}/${columnIndex} is not rendered`);
  }
  return cell;
}

/** Text content of the rendered body rows (center part). */
export function rowTexts(container: HTMLElement): string[] {
  return renderedRows(container).map(row => row.textContent ?? '');
}

/** Number of table skeletons inside the container – exactly 1 while a table is shown, 0 after destroy. */
export function tableCount(container: Element): number {
  return container.querySelectorAll('.ge-table-scroll-viewport').length;
}

/** `true` once the table behind this API has been destroyed. */
export function isDestroyed(api: TableApi): boolean {
  return api.tableScope.isDestroyed();
}

/** Row/column/area of a mouse event – for `toEqual` checks. */
export function cellOf(evt: GeMouseEvent): { areaIdent: string | undefined; rowIndex: number; columnIndex: number } {
  return { areaIdent: evt.areaIdent, rowIndex: evt.rowIndex, columnIndex: evt.columnIndex };
}

/**
 * The overlay a table in `container` shows: "none", "loading", "noRows" or "noMatches" (since 1.1.92).
 * Reads the DOM (works without a TableApi, e.g. for the `loading` prop of the wrappers).
 */
export function overlayKind(container: Element): string {
  const overlay = container.querySelector<HTMLElement>('.ge-table-overlay');
  if (!overlay || overlay.style.display === 'none') return 'none';
  if (overlay.classList.contains('ge-table-overlay-loading')) return 'loading';
  if (overlay.classList.contains('ge-table-overlay-no-matches')) return 'noMatches';
  if (overlay.classList.contains('ge-table-overlay-no-rows')) return 'noRows';
  return 'none';
}

/**
 * Row drag (since 1.1.95): 5 rows `{ id, name: "Row <i>" }`, drag handle in the `name` column (index 0).
 */
export function createRowDragModel(rows = Array.from({ length: 5 }, (_, i) => ({ id: i, name: `Row ${i}` }))): TableModelIf {
  return TableFactory.createTableModel({ rows, properties: ['name', 'id'], rowDrag: true });
}

/**
 * Drags the row `fromRow` by its drag handle and drops it on the lower half of `toRow` (pointer events, like a mouse).
 * Managed tables move the row: `fromRow` lands behind `toRow`.
 */
export function dragRow(container: Element, fromRow: number, toRow: number): void {
  const handle = bodyCell(container, fromRow, 0).querySelector<HTMLElement>('.ge-table-row-drag-handle');
  if (!handle) {
    throw new Error(`row ${fromRow} has no drag handle`);
  }
  const start = handle.getBoundingClientRect();
  const target = bodyCell(container, toRow, 1).getBoundingClientRect();
  const fire = (el: EventTarget, type: string, x: number, y: number) => el.dispatchEvent(new PointerEvent(type, {
    bubbles: true, cancelable: true, composed: true, clientX: x, clientY: y, pointerId: 1, pointerType: 'mouse',
    button: 0, buttons: type === 'pointerup' ? 0 : 1, isPrimary: true,
  }));
  fire(handle, 'pointerdown', start.left + 4, start.top + 4);
  fire(document, 'pointermove', start.left + 4, start.top + 20);
  fire(document, 'pointermove', target.left + 10, target.top + target.height * 0.8);
  fire(document, 'pointerup', target.left + 10, target.top + target.height * 0.8);
}

/**
 * Fill handle and batch edit (since 1.1.96): 5 rows `{ id, qty }` with qty 1, 2, 0, 0, 0 – `qty` (column 1) is
 * editable. The options select rows 0–1 of `qty` (range selection) and switch the fill handle on.
 */
export function createFillModelAndOptions(batchEdit = false): { tableModel: TableModelIf; tableOptions: TableOptionsIf; rows: { id: number; qty: number }[] } {
  const rows = [1, 2, 0, 0, 0].map((qty, id) => ({ id, qty }));
  const tableModel = TableFactory.createTableModel({
    rows,
    columnDefs: [
      ColumnDef.create({ property: 'id', headerLabel: 'Id' }),
      ColumnDef.create({ property: 'qty', headerLabel: 'Qty', editable: TrueFn }),
    ],
  });
  const sm = new SelectionModel('range', 'multi');
  sm.addSelection(new CellRange(0, 1, 1, 1));
  const tableOptions: TableOptionsIf = { ...new TableOptions(), getSelectionModel: () => sm, fillHandle: true, batchEdit };
  return { tableModel, tableOptions, rows };
}

/** Drags the fill handle of the selected range down to the center of row `toRow`, column 1. */
export function dragFillHandle(container: Element, toRow: number): void {
  const handle = container.querySelector<HTMLElement>('.ge-table-fill-handle');
  if (!handle) {
    throw new Error('no fill handle');
  }
  const start = handle.getBoundingClientRect();
  const target = bodyCell(container, toRow, 1).getBoundingClientRect();
  const fire = (el: EventTarget, type: string, x: number, y: number) => el.dispatchEvent(new PointerEvent(type, {
    bubbles: true, cancelable: true, composed: true, clientX: x, clientY: y, pointerId: 1, pointerType: 'mouse',
    button: 0, buttons: type === 'pointerup' ? 0 : 1, isPrimary: true,
  }));
  const x = start.left + start.width / 2;
  fire(handle, 'pointerdown', x, start.top + start.height / 2);
  fire(document, 'pointermove', x, start.top + 10);
  fire(document, 'pointermove', target.left + target.width / 2, target.top + target.height / 2);
  fire(document, 'pointerup', target.left + target.width / 2, target.top + target.height / 2);
}

/** Master/detail (since 1.1.97): the detail rows of a table (the layer of the outer table only). */
export function detailRowsOf(container: Element): HTMLElement[] {
  return Array.from(container.querySelectorAll<HTMLElement>('.ge-table-detail-layer > .ge-table-detail-row'));
}

/** Clicks the expand icon of a body row (master/detail). */
export function clickDetailToggle(container: Element, rowIndex: number): void {
  const toggle = container.querySelector<HTMLElement>(`.ge-table-detail-toggle[data-row-index="${rowIndex}"]`);
  if (!toggle) {
    throw new Error(`no detail toggle in row ${rowIndex}`);
  }
  toggle.click();
}

/**
 * Double click on the resize handle of a header column (since 1.1.110): fits the width to the content and reports
 * `onColumnResizeStart` + `onColumnResizeEnd` (source "dblclick"). A synthetic `dblclick` – no mouse needed.
 */
/** A double click on a body cell (the `dblclick` event the browser sends after the second click; since 1.1.115). */
export function dblClickBodyCell(container: Element, rowIndex: number, columnIndex: number): void {
  const cell = bodyCell(container, rowIndex, columnIndex);
  const r = cell.getBoundingClientRect();
  cell.dispatchEvent(new MouseEvent('dblclick', {
    bubbles: true, cancelable: true, detail: 2, clientX: r.left + r.width / 2, clientY: r.top + r.height / 2,
  }));
}

/**
 * Three rows `{ id, name }` in the order 2, 0, 1 with two sortable columns (since 1.1.122: a click on a header sorts).
 */
export function createSortableModel(): TableModelIf {
  return TableFactory.createTableModel({
    rows: [{ id: 2, name: 'Row 2' }, { id: 0, name: 'Row 0' }, { id: 1, name: 'Row 1' }],
    columnDefs: ['id', 'name'].map(p => ColumnDef.create({ property: p, headerLabel: p, sortable: TrueFn })),
  });
}

/** A click (mousedown, mouseup, click) on the header cell of a column. */
export function clickHeader(container: Element, columnIndex: number): void {
  const cell = container.querySelector<HTMLElement>(`.ge-table-header-center .ge-table-col-div[data-col-index="${columnIndex}"]`);
  if (!cell) throw new Error(`no header cell for column ${columnIndex}`);
  const r = cell.getBoundingClientRect();
  const init: MouseEventInit = {
    bubbles: true, cancelable: true, button: 0, detail: 1, clientX: r.left + r.width / 2, clientY: r.top + r.height / 2,
  };
  cell.dispatchEvent(new MouseEvent('mousedown', { ...init, buttons: 1 }));
  cell.dispatchEvent(new MouseEvent('mouseup', init));
  cell.dispatchEvent(new MouseEvent('click', init));
}

export function dblClickResizeHandle(container: Element, columnIndex: number): void {
  const handle = container.querySelector<HTMLElement>(`.ge-table-column-resize-handle[data-col-index="${columnIndex}"]`);
  if (!handle) throw new Error(`no resize handle for column ${columnIndex}`);
  const r = handle.getBoundingClientRect();
  handle.dispatchEvent(new MouseEvent('dblclick', {
    bubbles: true, cancelable: true, detail: 2, clientX: r.left + r.width / 2, clientY: r.top + r.height / 2,
  }));
}

/**
 * A cover grid of 100 items whose tiles fill the width (`coverGridFill`, since 1.1.117): tile width 140 px – in a
 * 600 px host 4 tiles of 150 px. No wrapper code: the option goes through like any other.
 */
export function createCoverGridFillModelAndOptions(): { tableModel: TableModelIf; tableOptions: TableOptionsIf } {
  const renderer: CellRendererIf = {
    render: (cellDiv, _r, _c, _a, _m, item) => {
      cellDiv.textContent = item === undefined ? '' : 'Item ' + item;
      return undefined;
    },
  };
  const tableModel = CoverGridFactory.createCoverGridModel(Array.from({ length: 100 }, (_, i) => i), renderer, 140, 100);
  const tableOptions: TableOptionsIf = {
    ...CoverGridFactory.createCoverGridDefaultOptions(100),
    autoRestoreOptions: undefined,
    coverGridFill: { tileWidth: 140 },
  };
  return { tableModel, tableOptions };
}

/** The distance in px between the end of the last tile of row 0 and the end of the table (0 = flush). */
export function coverGridRightGap(container: Element): number {
  const table = container.querySelector<HTMLElement>('.ge-table') ?? (container as HTMLElement);
  const cells = Array.from(container.querySelectorAll<HTMLElement>('.ge-table-body-center [data-area="body"][data-row-index="0"]'));
  const right = Math.max(...cells.map(c => c.getBoundingClientRect().right));
  return table.getBoundingClientRect().right - right;
}

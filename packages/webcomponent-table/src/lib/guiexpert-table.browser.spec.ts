// Smoke test of the Web Component in Chromium: data → tableReady → rows → click → new data → disconnect/re-connect.
import { afterEach, beforeAll, describe, expect, it, vi } from 'vitest';
import { userEvent } from 'vitest/browser';
import { ColumnDef, TableFactory, px100, FormulaBar, SpreadsheetFactory, GeBatchEditEvent, GeDetailEvent, GeEditEvent, GeUndoEvent, GeModelChangeEvent, GeMouseEvent, GeRowDragEvent, GeStateChangeEvent, TableApi, TableModelAndOptions, TableOptions, TableScope } from '@guiexpert/table';
import type { CellRendererIf, DetailRenderContextIf, TableModelAndOptionsIf, TableModelIf } from '@guiexpert/table';
import { GuiexpertTable } from './guiexpert-table';
import {
  bodyCell, cellOf, clickDetailToggle, coverGridRightGap, createCoverGridFillModelAndOptions, detailRowsOf, createFillModelAndOptions, dragFillHandle, createGroupedModel, createHost, createModel, createPivotModel, createRowDragModel, dragRow, groupLabels, isDestroyed, nextFrame, overlayKind, pivotTotals, removeHosts, rowTexts, tableCount, dblClickResizeHandle, dblClickBodyCell, clickHeader, createSortableModel
} from '../../../table/test-utils/wrapper-test-utils';

const TAG = 'ge-test-table';

beforeAll(() => {
  // the package does not register the element itself
  customElements.define(TAG, GuiexpertTable);
});

afterEach(() => {
  removeHosts();
  vi.restoreAllMocks();
});

/** Creates the element (as documented: `display:block` + 100 % of a container with a height) and records its events. */
function createTableElement(connected = true) {
  const host = createHost();
  const el = document.createElement(TAG) as GuiexpertTable;
  el.style.cssText = 'display:block; width:100%; height:100%;';
  const events = { tableReady: [] as TableApi[], mouseClicked: [] as GeMouseEvent[], contextmenu: [] as GeMouseEvent[] };
  el.addEventListener('tableReady', e => events.tableReady.push((e as CustomEvent<TableApi>).detail));
  el.addEventListener('mouseClicked', e => events.mouseClicked.push((e as CustomEvent<GeMouseEvent>).detail));
  el.addEventListener('contextmenu', e => {
    if (e instanceof CustomEvent) events.contextmenu.push(e.detail);
  });
  if (connected) host.appendChild(el);
  return { host, el, events };
}

function data(tableModel: TableModelIf, tableOptions = new TableOptions()): TableModelAndOptionsIf {
  return new TableModelAndOptions(tableModel, tableOptions);
}

describe('GuiexpertTable (Web Component)', () => {

  it('cells of rows that stay visible are kept while scrolling: an element a renderer created is the same (since 1.1.120)', async () => {
    const { el } = createTableElement();
    const created: number[] = [];
    const renderer: CellRendererIf = {
      render(cell: HTMLDivElement, rowIndex: number) {
        const img = document.createElement('img');
        img.alt = `picture ${rowIndex}`;
        cell.appendChild(img);
        created.push(rowIndex);
        return undefined;
      },
    };
    el.data = data(TableFactory.createTableModel({
      rows: Array.from({ length: 300 }, (_, i) => ({ id: i, name: 'Name ' + i })),
      columnDefs: [
        ColumnDef.create({ property: 'id', headerLabel: 'Picture', width: px100, bodyRenderer: renderer }),
        ColumnDef.create({ property: 'name', headerLabel: 'Name', width: px100 }),
      ],
    }));
    await nextFrame();
    const image = () => el.querySelector('.ge-table-row-div[data-row-index="5"] img');
    const img = image()!;
    expect(img).toBeTruthy();
    created.length = 0;

    el.querySelector<HTMLElement>('.ge-table-scroll-viewport')!.scrollTop = 2 * 34;
    await nextFrame();

    expect(image()).toBe(img);
    expect(created.includes(5)).toBe(false); // only the rows that came into view were rendered
    expect(created.length).toBeGreaterThan(0);
  });

  it('column drag events: "columnResizeStart" / "columnResizeEnd" (bubbling) for a double click on the handle (since 1.1.110)', async () => {
    const { host, el } = createTableElement();
    const starts: unknown[] = [];
    const ends: unknown[] = [];
    host.addEventListener('columnResizeStart', e => starts.push((e as CustomEvent).detail));
    host.addEventListener('columnResizeEnd', e => ends.push((e as CustomEvent).detail));
    el.data = data(createModel(5));
    await nextFrame();
    dblClickResizeHandle(host, 1);
    expect(ends).toHaveLength(1);
    expect(ends[0]).toMatchObject({ type: 'end', source: 'dblclick', columnIndex: 1, property: 'name' });
    expect(starts).toHaveLength(1);
  });

  it('"cellActivated" (bubbling): a double click and Enter "open" a body cell (since 1.1.115)', async () => {
    const { host, el, events } = createTableElement();
    const activated: { source: string; rowIndex: number }[] = [];
    host.addEventListener('cellActivated', e => activated.push((e as CustomEvent).detail));
    el.data = data(createModel(5));
    await nextFrame();
    dblClickBodyCell(host, 1, 1);
    expect(activated).toHaveLength(1);
    expect(activated[0]).toMatchObject({ source: 'mouse', areaIdent: 'body', rowIndex: 1, columnIndex: 1, value: 'Row 1' });
    const api = events.tableReady[0] as TableApi;
    api.tableScope.focusModel()!.setFocus(4, 0);
    api.tableScope.hostElement.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', code: 'Enter', bubbles: true }));
    expect(activated).toHaveLength(2);
    expect(activated[1]).toMatchObject({ source: 'keyboard', rowIndex: 4, columnIndex: 0 });
  });

  it('column filter event: "filterChanged" (bubbling) on setColumnFilter (since 1.1.114)', async () => {
    const { host, el, events } = createTableElement();
    const filterEvents: unknown[] = [];
    host.addEventListener('filterChanged', e => filterEvents.push((e as CustomEvent).detail));
    el.data = data(createModel(5));
    await nextFrame();
    const api = events.tableReady[0] as TableApi;
    api.setColumnFilter('name', { condition: { operator: 'contains', value: 'Row 3' } });
    expect(filterEvents).toHaveLength(1);
    expect(filterEvents[0]).toMatchObject({ property: 'name', source: 'api', rowCount: 1, unfilteredRowCount: 5 });
  });

  it('el.data = … dispatches tableReady once with a TableApi and renders the rows', async () => {
    const { el, events } = createTableElement();
    el.data = data(createModel(5));
    await nextFrame();

    expect(events.tableReady).toHaveLength(1);
    expect(events.tableReady[0]).toBeInstanceOf(TableApi);
    expect(tableCount(el)).toBe(1);
    expect(rowTexts(el)).toHaveLength(5);
    expect(rowTexts(el)[0]).toContain('Row 0');
  });

  it('the table is a WAI-ARIA grid with a name from the options (screen readers, since 1.1.91)', async () => {
    const { el } = createTableElement();
    el.data = data(createModel(5), { ...new TableOptions(), ariaLabel: 'Orders' });
    await nextFrame();

    const grid = el.querySelector('[role="grid"]')!;
    expect(grid).not.toBeNull();
    expect(grid.getAttribute('aria-label')).toBe('Orders');
    expect(grid.getAttribute('aria-rowcount')).toBe('6');
    el.remove(); // destroy() (deferred): the grid attributes are removed with the table
    await nextFrame();
    expect(el.querySelector('[role="grid"]')).toBeNull();
  });

  // Regression: the "scroll" CustomEvent bubbled – every table scroll reached window/document "scroll" listeners.
  it('"scroll" is dispatched on the element and does not bubble', async () => {
    const { host, el } = createTableElement();
    const onElement = vi.fn();
    const bubbled = vi.fn();
    el.addEventListener('scroll', e => { if (e instanceof CustomEvent) onElement(e.detail); });
    host.addEventListener('scroll', e => { if (e instanceof CustomEvent) bubbled(e); });
    el.data = data(createModel(200));
    await nextFrame();
    el.querySelector<HTMLElement>('.ge-table-scroll-viewport')!.scrollTop = 500;
    await vi.waitFor(() => expect(onElement).toHaveBeenCalled());
    expect(bubbled).not.toHaveBeenCalled();
  });

  it('"rowDragStart", "rowDragMove", "rowDragEnd" are dispatched (bubbling), the row is moved (since 1.1.95)', async () => {
    const { host, el } = createTableElement();
    const received: GeRowDragEvent[] = [];
    for (const name of ['rowDragStart', 'rowDragMove', 'rowDragEnd']) {
      host.addEventListener(name, e => received.push((e as CustomEvent<GeRowDragEvent>).detail));
    }
    el.data = data(createRowDragModel());
    await nextFrame();
    dragRow(el, 1, 3);
    expect(received[0]).toBeInstanceOf(GeRowDragEvent);
    expect(received[0].type).toBe('start');
    expect(received.map(e => e.type)).toContain('move');
    expect(received[received.length - 1]).toMatchObject({ type: 'end', moved: true, toIndex: 3 });
    await nextFrame();
    expect(rowTexts(el)[3]).toContain('Row 1');
  });

  it('fill handle and batch edit: "modelChanged" once with all cells, "batchEditChanged" (since 1.1.96)', async () => {
    const { host, el } = createTableElement();
    const changes: GeModelChangeEvent[] = [];
    host.addEventListener('modelChanged', e => changes.push((e as CustomEvent<GeModelChangeEvent>).detail));
    const plain = createFillModelAndOptions();
    el.data = data(plain.tableModel, plain.tableOptions);
    await nextFrame();
    dragFillHandle(el, 4);
    expect(plain.rows.map(r => r.qty)).toEqual([1, 2, 3, 4, 5]);
    expect(changes).toHaveLength(1);
    expect(changes[0].cells).toHaveLength(3);

    const batch = createFillModelAndOptions(true);
    const batchEvents: GeBatchEditEvent[] = [];
    host.addEventListener('batchEditChanged', e => batchEvents.push((e as CustomEvent<GeBatchEditEvent>).detail));
    el.data = data(batch.tableModel, batch.tableOptions);
    await nextFrame();
    dragFillHandle(el, 2);
    expect(batchEvents).toHaveLength(1);
    expect(batchEvents[0]).toBeInstanceOf(GeBatchEditEvent);
    expect(batch.rows[2].qty).toBe(0);
  });

  it('Excel-style editing: "editingChanged" (bubbling) – typing edits, Enter commits (since 1.1.99)', async () => {
    const { host, el } = createTableElement();
    const received: GeEditEvent[] = [];
    host.addEventListener('editingChanged', e => received.push((e as CustomEvent<GeEditEvent>).detail));
    const plain = createFillModelAndOptions();
    el.data = data(plain.tableModel, { ...plain.tableOptions, fillHandle: false, editing: true });
    await nextFrame();
    await userEvent.click(bodyCell(el, 3, 1));
    await userEvent.keyboard('9{Enter}');
    expect(plain.rows[3].qty).toBe(9);
    expect(received.map(e => e.type)).toEqual(['start', 'commit']);
    expect(received[0]).toBeInstanceOf(GeEditEvent);
  });

  it('copy, cut and paste: a paste reports "modelChanged" once with source "paste" (since 1.1.99)', async () => {
    const { host, el } = createTableElement();
    const changes: GeModelChangeEvent[] = [];
    host.addEventListener('modelChanged', e => changes.push((e as CustomEvent<GeModelChangeEvent>).detail));
    const plain = createFillModelAndOptions();
    el.data = data(plain.tableModel, { ...plain.tableOptions, fillHandle: false, editing: true, clipboard: true });
    await nextFrame();
    await userEvent.click(bodyCell(el, 1, 1));
    const dt = new DataTransfer();
    dt.setData('text/plain', '4\n5');
    el.querySelector<HTMLElement>('[role="grid"], [role="treegrid"]')!.dispatchEvent(
      new ClipboardEvent('paste', { clipboardData: dt, bubbles: true, cancelable: true }));
    expect([plain.rows[1].qty, plain.rows[2].qty]).toEqual([4, 5]);
    expect(changes).toHaveLength(1);
    expect(changes[0].source).toBe('paste');
  });

  it('spreadsheet: SpreadsheetFactory + FormulaBar without wrapper code – typing a formula, "modelChanged" (since 1.1.99)', async () => {
    const { host, el, events } = createTableElement();
    const changes: GeModelChangeEvent[] = [];
    host.addEventListener('modelChanged', e => changes.push((e as CustomEvent<GeModelChangeEvent>).detail));
    const { tableModel, tableOptions } = SpreadsheetFactory.create({ data: [[2, 3]] });
    el.data = data(tableModel, tableOptions);
    await nextFrame();
    const api = events.tableReady[0];
    const bar = new FormulaBar(host, api);
    await userEvent.click(bodyCell(el, 0, 3));
    await userEvent.keyboard('=A1*B1{Enter}');
    expect(api.getCellValue(0, 3)).toBe(6);
    expect(changes).toHaveLength(1);
    api.goToAddress('C1');
    expect(bar.input.value).toBe('=A1*B1');
    bar.destroy();
  });

  it('undo and redo: "undoStackChanged" (bubbling) (since 1.1.99)', async () => {
    const { host, el, events } = createTableElement();
    const received: GeUndoEvent[] = [];
    host.addEventListener('undoStackChanged', e => received.push((e as CustomEvent<GeUndoEvent>).detail));
    const plain = createFillModelAndOptions();
    el.data = data(plain.tableModel, { ...plain.tableOptions, fillHandle: false, undo: true });
    await nextFrame();
    const api = events.tableReady[0];
    api.applyCellChanges([{ rowIndex: 1, column: 1, value: 6 }], 'edit');
    api.undo();
    expect(received.map(e => [e.canUndo, e.canRedo])).toEqual([[true, false], [false, true]]);
    expect(received[0]).toBeInstanceOf(GeUndoEvent);
  });

  it('master/detail: "detailExpandedChanged" (bubbling), a nested table in the detail, removal destroys it (since 1.1.97)', async () => {
    const { host, el, events } = createTableElement();
    const received: GeDetailEvent[] = [];
    host.addEventListener('detailExpandedChanged', e => received.push((e as CustomEvent<GeDetailEvent>).detail));
    let nested: TableApi | undefined;
    const tableOptions = {
      ...new TableOptions(),
      masterDetail: {
        detailHeight: 120,
        detailRenderer: (_el: HTMLDivElement, _row: unknown, ctx: DetailRenderContextIf) => {
          nested = ctx.createTable({ tableModel: createModel(3, 'Item') });
        },
      },
    };
    el.data = data(createModel(20), tableOptions);
    await nextFrame();
    clickDetailToggle(el, 2);
    await nextFrame();
    expect(received).toHaveLength(1);
    expect(received[0]).toBeInstanceOf(GeDetailEvent);
    expect(received[0]).toMatchObject({ rowIndex: 2, expanded: true, source: 'mouse' });
    expect(detailRowsOf(el)).toHaveLength(1);
    expect(detailRowsOf(el)[0].textContent).toContain('Item 2');
    expect(events.tableReady[0].isDetailExpanded(2)).toBe(true);
    el.remove();
    await vi.waitFor(() => expect(isDestroyed(nested!)).toBe(true)); // destroyed with the outer table (deferred)
  });

  it('"stateChanged" is dispatched (bubbling) after the state changed (since 1.1.92)', async () => {
    const { host, el, events } = createTableElement();
    const received: GeStateChangeEvent[] = [];
    host.addEventListener('stateChanged', e => received.push((e as CustomEvent<GeStateChangeEvent>).detail));
    el.data = data(createModel(5), { ...new TableOptions(), stateChangedDebounceDelay: 10 });
    await nextFrame();
    events.tableReady[0].setColumnWidth(0, 222);
    await vi.waitFor(() => expect(received).toHaveLength(1));
    expect(received[0]).toBeInstanceOf(GeStateChangeEvent);
    expect(received[0].changedParts).toEqual(['columns']);
  });

  it('a click on a body cell dispatches mouseClicked with row and column index', async () => {
    const { el, events } = createTableElement();
    el.data = data(createModel(5));
    await nextFrame();

    await userEvent.click(bodyCell(el, 2, 1));

    expect(events.mouseClicked).toHaveLength(1);
    expect(cellOf(events.mouseClicked[0])).toEqual({ areaIdent: 'body', rowIndex: 2, columnIndex: 1 });
  });

  it('a right click dispatches a "contextmenu" CustomEvent with the GeMouseEvent', async () => {
    const { el, events } = createTableElement();
    el.data = data(createModel(5));
    await nextFrame();

    await userEvent.click(bodyCell(el, 1, 1), { button: 'right' });

    expect(events.contextmenu).toHaveLength(1);
    expect(cellOf(events.contextmenu[0])).toEqual({ areaIdent: 'body', rowIndex: 1, columnIndex: 1 });
  });

  // review: a bubbling "contextmenu" CustomEvent (clientX undefined) reached page-level context-menu handlers
  it('the "contextmenu" CustomEvent does not bubble to document (only the native event does)', async () => {
    const { el } = createTableElement();
    el.data = data(createModel(5));
    await nextFrame();
    const seen: string[] = [];
    const onDocument = (e: Event) => seen.push(e.constructor.name);
    document.addEventListener('contextmenu', onDocument);
    try {
      await userEvent.click(bodyCell(el, 1, 1), { button: 'right' });
    } finally {
      document.removeEventListener('contextmenu', onDocument);
    }
    expect(seen.length).toBeGreaterThan(0);
    expect(seen).not.toContain('CustomEvent');
  });

  it('new data re-creates the table and destroys the old one', async () => {
    const destroy = vi.spyOn(TableScope.prototype, 'destroy');
    const { el, events } = createTableElement();
    el.data = data(createModel(5));
    await nextFrame();

    el.data = data(createModel(3, 'New'));
    await nextFrame();

    expect(events.tableReady).toHaveLength(2);
    const [oldApi, newApi] = events.tableReady;
    expect(isDestroyed(oldApi)).toBe(true);
    expect(isDestroyed(newApi)).toBe(false);
    expect(destroy).toHaveBeenCalledTimes(1);
    expect(tableCount(el)).toBe(1);
    expect(rowTexts(el)).toHaveLength(3);
    expect(rowTexts(el)[0]).toContain('New 0');

    // the old table's listeners are gone: one click = one event
    await userEvent.click(bodyCell(el, 1, 1));
    expect(events.mouseClicked).toHaveLength(1);
  });

  it('setData() works like the data property', async () => {
    const { el, events } = createTableElement();
    el.setData(data(createModel(4)));
    await nextFrame();

    expect(events.tableReady).toHaveLength(1);
    expect(el.data?.tableModel).toBe(events.tableReady[0].tableScope.tableModel);
    expect(rowTexts(el)).toHaveLength(4);
  });

  it('data without tableOptions uses the default options', async () => {
    const { el, events } = createTableElement();
    el.data = { tableModel: createModel(5) } as TableModelAndOptionsIf;
    await nextFrame();

    expect(events.tableReady).toHaveLength(1);
    expect(rowTexts(el)).toHaveLength(5);
  });

  it('data set before the element is connected: the table is created on connect', async () => {
    const { host, el, events } = createTableElement(false);
    el.data = data(createModel(5));
    host.appendChild(el);
    await nextFrame();

    expect(events.tableReady).toHaveLength(1);
    expect(tableCount(el)).toBe(1);
    expect(rowTexts(el)).toHaveLength(5);
  });

  it('removing the element destroys the table, inserting it again re-creates it', async () => {
    const destroy = vi.spyOn(TableScope.prototype, 'destroy');
    const { host, el, events } = createTableElement();
    el.data = data(createModel(5));
    await nextFrame();

    el.remove();
    await nextFrame();
    expect(destroy).toHaveBeenCalledTimes(1);
    expect(isDestroyed(events.tableReady[0])).toBe(true);
    expect(tableCount(el)).toBe(0);

    host.appendChild(el);
    await nextFrame();
    expect(events.tableReady).toHaveLength(2);
    expect(isDestroyed(events.tableReady[1])).toBe(false);
    expect(tableCount(el)).toBe(1);
    expect(rowTexts(el)).toHaveLength(5);
  });

  it('moving the element (remove + insert in one task) keeps the table', async () => {
    const { el, events } = createTableElement();
    el.data = data(createModel(5));
    await nextFrame();

    createHost().appendChild(el);
    await nextFrame();

    expect(events.tableReady).toHaveLength(1);
    expect(isDestroyed(events.tableReady[0])).toBe(false);
    expect(rowTexts(el)).toHaveLength(5);
  });

  // review: data set while the element was removed and re-inserted in the same task was lost (old table stayed)
  it('new data set while the element is removed and re-inserted in one task is shown', async () => {
    const { host, el, events } = createTableElement();
    el.data = data(createModel(5));
    await nextFrame();
    const firstApi = events.tableReady[0];

    el.remove();
    el.data = data(createModel(3));
    host.appendChild(el);
    await nextFrame();

    expect(isDestroyed(firstApi)).toBe(true);
    expect(tableCount(el)).toBe(1);
    expect(rowTexts(el)).toHaveLength(3);
  });

  it('a data property set before customElements.define() is picked up on upgrade', async () => {
    const host = createHost();
    const tag = 'ge-test-table-late';
    const el = document.createElement(tag) as GuiexpertTable;
    el.style.cssText = 'display:block; width:100%; height:100%;';
    host.appendChild(el);
    (el as { data?: TableModelAndOptionsIf }).data = data(createModel(5)); // plain property: not upgraded yet

    customElements.define(tag, class extends GuiexpertTable {});
    await nextFrame();

    expect(tableCount(el)).toBe(1);
    expect(rowTexts(el)).toHaveLength(5);
  });

  it('el.loading shows and hides the overlay without re-creating the table (since 1.1.92)', async () => {
    const { el, events } = createTableElement();
    el.loading = true; // before data: applied when the table is created
    el.data = data(createModel(5));
    await nextFrame();
    expect(overlayKind(el)).toBe('loading');
    expect(events.tableReady[0].getOverlayState()).toBe('loading');

    el.loading = false;
    expect(overlayKind(el)).toBe('none');
    el.loading = true;
    expect(overlayKind(el)).toBe('loading');
    expect(events.tableReady).toHaveLength(1);

    el.data = data(createModel(2)); // new table keeps the overlay
    expect(events.tableReady).toHaveLength(2);
    expect(overlayKind(el)).toBe('loading');
  });

  it('the boolean attribute loading works like the property (since 1.1.92)', async () => {
    const { el } = createTableElement();
    el.data = data(createModel(5));
    el.setAttribute('loading', '');
    expect(el.loading).toBe(true);
    expect(overlayKind(el)).toBe('loading');
    el.removeAttribute('loading');
    expect(el.loading).toBe(false);
    expect(overlayKind(el)).toBe('none');
  });

  it('a row grouping: group rows render, setRowGroupBy regroups without a rebuild (since 1.1.94)', async () => {
    const { el, events } = createTableElement();
    const destroy = vi.spyOn(TableScope.prototype, 'destroy');
    el.data = data(createGroupedModel());
    await nextFrame();
    expect(groupLabels(el)).toEqual(['Nord (3)', 'Süd (3)']);
    events.tableReady[0].setRowGroupBy(['produkt']);
    await nextFrame();
    expect(groupLabels(el)[0]).toBe('A (4)');
    expect(events.tableReady).toHaveLength(1);
    el.data = data(createModel(3));
    await nextFrame();
    expect(destroy).toHaveBeenCalledTimes(1);
    expect(events.tableReady).toHaveLength(2);
  });

  it('a pivot table: rows and totals render, setPivotConfig pivots again without a rebuild (since 1.1.94)', async () => {
    const { el, events } = createTableElement();
    const destroy = vi.spyOn(TableScope.prototype, 'destroy');
    el.data = data(createPivotModel());
    await nextFrame();
    expect(groupLabels(el)).toEqual(['Nord', 'Süd']);
    expect(pivotTotals(el)).toEqual(['270', '180']);
    events.tableReady[0].setPivotConfig({ rowFields: ['produkt'] });
    await nextFrame();
    expect(groupLabels(el)).toEqual(['A', 'B']);
    expect(events.tableReady).toHaveLength(1);
    expect(destroy).not.toHaveBeenCalled();
    el.data = data(createModel(3));
    await nextFrame();
    expect(destroy).toHaveBeenCalledTimes(1);
    expect(events.tableReady).toHaveLength(2);
  });

  it('direction "rtl" reaches the core: dir="rtl" on the table, the first column on the right (since 1.1.98)', async () => {
    const { el, events } = createTableElement();
    el.data = data(createModel(5), { ...new TableOptions(), direction: 'rtl' });
    await nextFrame();
    const table = el.querySelector<HTMLElement>('.ge-table') ?? el;
    expect(table.getAttribute('dir')).toBe('rtl');
    expect(events.tableReady[0].getDirection()).toBe('rtl');
    const first = bodyCell(el, 0, 0)!;
    expect(first.style.right).toBe('0px');
    expect(Math.abs(first.getBoundingClientRect().right - table.getBoundingClientRect().right)).toBeLessThanOrEqual(1);
  });

  it('coverGridFill: the tiles of a cover grid fill the width, setCoverGridFill changes them (since 1.1.117)', async () => {
    const { el, events } = createTableElement();
    const { tableModel, tableOptions } = createCoverGridFillModelAndOptions();
    el.data = data(tableModel, tableOptions);
    await nextFrame();
    const api = events.tableReady[0];
    expect(api.getCoverGridFill()).toEqual({ tileWidth: 140 });
    expect(Math.abs(coverGridRightGap(el))).toBeLessThanOrEqual(1);
    expect(api.setCoverGridFill({ tileWidth: 250 })).toBe(true);
    await nextFrame();
    expect(tableModel.getColumnCount()).toBe(2);
    expect(Math.abs(coverGridRightGap(el))).toBeLessThanOrEqual(1);
    expect(events.tableReady).toHaveLength(1);
  });

  it('a click on a sortable header sorts; columnSortTrigger "none" leaves it to the app (since 1.1.122)', async () => {
    const { el, events } = createTableElement();
    const tableModel = createSortableModel();
    el.data = data(tableModel);
    await nextFrame();
    clickHeader(el, 0);
    await nextFrame();
    expect(tableModel.getColumnDef(0)?.sortState).toBe('asc');
    expect(rowTexts(el)[0]).toContain('Row 0');
    expect(events.mouseClicked).toHaveLength(1);

    const unsorted = createSortableModel();
    el.data = data(unsorted, { ...new TableOptions(), columnSortTrigger: 'none' });
    await nextFrame();
    clickHeader(el, 0);
    await nextFrame();
    expect(unsorted.getColumnDef(0)?.sortState ?? '').toBe('');
    expect(rowTexts(el)[0]).toContain('Row 2');
  });

  it('filterRow: renders filter inputs and typing dispatches "filterChanged" (since 1.1.114)', async () => {
    const { host, el } = createTableElement();
    const received: unknown[] = [];
    host.addEventListener('filterChanged', e => received.push((e as CustomEvent).detail));
    el.data = data(createModel(5), { ...new TableOptions(), filterRow: { debounce: 0 } });
    await nextFrame();
    const input = el.querySelector<HTMLInputElement>('.ge-table-filter-cell[data-col-property="name"] input.ge-table-filter-input')!;
    expect(input).not.toBeNull();
    input.value = 'Row 3';
    input.dispatchEvent(new Event('input', { bubbles: true }));
    await nextFrame();
    expect(received).toHaveLength(1);
    expect(received[0]).toMatchObject({ source: 'row', property: 'name', rowCount: 1, unfilteredRowCount: 5 });
  });
});

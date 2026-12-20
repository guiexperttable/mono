// Prompt 030, stage B: a click on a header sorts – every way from a press to a click sorts exactly once or not at all.
//
// REAL mouse input (Playwright page.mouse through test-utils/real-mouse.ts): the browser decides whether a click
// follows a mousedown/mouseup (not after a render replaced the pressed header cell, not after a drag to another
// element). `pnpm test:browser:webkit` runs this file in WebKit too.
import { afterEach, describe, expect, it, vi } from 'vitest';
import { ColumnDef, EventAdapter, TableFactory, TrueFn, px100 } from '@guiexpert/table';
import type { ColumnSortTrigger, GeMouseEvent, SortState, TableOptionsIf } from '@guiexpert/table';
import { destroyAllTables, DIRECTIONS, getCellDiv, mountTable, nextFrame } from '../../../test-utils/mount-table';
import { realMouse } from '../../../test-utils/real-mouse';
import { countCalls } from '../../../test-utils/perf-counters';

afterEach(async () => {
  destroyAllTables();
  vi.restoreAllMocks();
  await realMouse.move(0, 0); // the next test starts without a hovered cell
});

const PROPS = ['a', 'b', 'c', 'd', 'e'];

/** a | b | c | d | e (100 px each, all sortable), 40 rows in a mixed order. */
async function mountSortTable(direction: 'ltr' | 'rtl', trigger?: ColumnSortTrigger, more: Partial<TableOptionsIf> = {}) {
  const clicked: GeMouseEvent[] = [];
  const listener = new EventAdapter();
  listener.onMouseClicked = e => clicked.push(e);
  const rows = Array.from({ length: 40 }, (_, i) => {
    const n = (i * 7 + 11) % 40;
    return { a: n, b: 'b' + n, c: n * 2, d: 'd' + n, e: n };
  });
  const model = TableFactory.createTableModel({
    rows,
    columnDefs: PROPS.map(p => ColumnDef.create({ property: p, headerLabel: p.toUpperCase(), width: px100, sortable: TrueFn })),
  });
  const tableOptions: Partial<TableOptionsIf> = { direction, ...more };
  if (trigger) tableOptions.columnSortTrigger = trigger;
  const table = mountTable(model, { eventListener: listener, tableOptions });
  await nextFrame();
  const sorts = countCalls(model, 'doSort');
  const header = (c: number) => getCellDiv(table.host, 'header', 'center', 0, c);
  const state = (c: number): SortState => model.getColumnDef(c)?.sortState ?? '';
  const states = () => model.getColumnDefs()!.map(cd => cd.sortState ?? '');
  const order = () => model.getColumnDefs()!.map(cd => cd.property);
  const widths = () => PROPS.map((_, c) => model.getColumnWidth(c));
  return { ...table, model, clicked, sorts, header, state, states, order, widths };
}

/** Waits until the click handling of the last mouseup is through (native click or the handler's own report). */
async function settle() {
  await new Promise(resolve => setTimeout(resolve, 20));
  await nextFrame();
}

function centre(element: Element): { x: number; y: number } {
  const r = element.getBoundingClientRect();
  return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
}

describe.each(DIRECTIONS)('a real click on a header sorts (%s)', direction => {
  const toEnd = direction === 'rtl' ? -1 : 1;

  it('1: press and release on a header: sorted ascending, one sort run, one onMouseClicked', async () => {
    const t = await mountSortTable(direction);
    await realMouse.moveTo(t.header(1));
    await realMouse.click();
    await settle();
    expect(t.state(1)).toBe('asc');
    expect(t.sorts.count()).toBe(1);
    expect(t.clicked.map(e => [e.areaIdent, e.columnIndex, e.clickCount])).toEqual([['header', 1, 1]]);
  });

  it('2: a real double click: ascending, then descending – two sort runs, no third by the dblclick event', async () => {
    const t = await mountSortTable(direction);
    await realMouse.moveTo(t.header(2));
    await realMouse.click(1);
    await realMouse.click(2);
    await settle();
    expect(t.state(2)).toBe('desc');
    expect(t.sorts.count()).toBe(2);
    expect(t.clicked.map(e => e.clickCount)).toEqual([1, 2]);
  });

  it('3: "doubleClick" – a real click does nothing, a real double click sorts once', async () => {
    const t = await mountSortTable(direction, 'doubleClick');
    await realMouse.moveTo(t.header(2));
    await realMouse.click();
    await settle();
    expect(t.sorts.count()).toBe(0);
    await new Promise(resolve => setTimeout(resolve, 600)); // not the first click of the double click below
    await realMouse.click(1);
    await realMouse.click(2);
    await settle();
    expect(t.state(2)).toBe('asc');
    expect(t.sorts.count()).toBe(1);
  });

  it('3: "none" – neither a real click nor a real double click sorts', async () => {
    const t = await mountSortTable(direction, 'none');
    await realMouse.moveTo(t.header(2));
    await realMouse.click(1);
    await realMouse.click(2);
    await settle();
    expect(t.sorts.count()).toBe(0);
    expect(t.states()).toEqual(['', '', '', '', '']);
  });

  it('6: moving a column and dropping it somewhere else does not sort', async () => {
    const t = await mountSortTable(direction);
    const from = centre(t.header(1));
    const to = centre(t.header(3));
    await realMouse.move(from.x, from.y);
    await realMouse.down();
    await realMouse.move((from.x + to.x) / 2, from.y, 3);
    await nextFrame();
    await realMouse.move(to.x, to.y, 3);
    await nextFrame();
    await realMouse.up();
    await settle();
    expect(t.order()).not.toEqual(PROPS);
    expect(t.sorts.count()).toBe(0);
    expect(t.states()).toEqual(['', '', '', '', '']);
  });

  it('6: dragging a column away and back to where it started does not sort', async () => {
    const t = await mountSortTable(direction);
    const from = centre(t.header(1));
    const away = centre(t.header(3));
    await realMouse.move(from.x, from.y);
    await realMouse.down();
    await realMouse.move(away.x, away.y, 4);
    await nextFrame();
    await realMouse.move(from.x, from.y, 4);
    await nextFrame();
    await realMouse.up();
    await settle();
    expect(t.sorts.count()).toBe(0);
    expect(t.states()).toEqual(['', '', '', '', '']);
  });

  it('6: dragging a column width does not sort – neither released on the handle nor over a header', async () => {
    const t = await mountSortTable(direction);
    const handle = t.host.querySelector<HTMLElement>('.ge-table-column-resize-handle[data-col-index="1"]')!;
    const start = centre(handle);
    await realMouse.move(start.x, start.y);
    await realMouse.down();
    await realMouse.move(start.x + 30 * toEnd, start.y, 3);
    await nextFrame();
    await realMouse.move(start.x + 60 * toEnd, start.y, 3);
    await nextFrame();
    await realMouse.up();
    await settle();
    expect(t.widths()[1]).toBe(160);
    expect(t.sorts.count()).toBe(0);
    expect(t.states()).toEqual(['', '', '', '', '']);
  });

  it('6: a press, a jitter below 4 px and a release sorts', async () => {
    const t = await mountSortTable(direction);
    const p = centre(t.header(3));
    await realMouse.move(p.x, p.y);
    await realMouse.down();
    await realMouse.move(p.x + 2, p.y + 1);
    await nextFrame();
    await realMouse.up();
    await settle();
    expect(t.state(3)).toBe('asc');
    expect(t.sorts.count()).toBe(1);
    expect(t.order()).toEqual(PROPS);
  });

  it('9: a render between mousedown and mouseup (no native click): exactly one sort run', async () => {
    const t = await mountSortTable(direction);
    const cell = t.header(2);
    await realMouse.moveTo(cell);
    await realMouse.down();
    t.api.repaintHard();
    expect(cell.isConnected).toBe(false); // the render replaced the pressed header cell
    await realMouse.up();
    await settle();
    expect(t.state(2)).toBe('asc');
    expect(t.sorts.count()).toBe(1);
    expect(t.clicked.map(e => [e.areaIdent, e.columnIndex, e.clickCount])).toEqual([['header', 2, 1]]);
  });

  it('9: tableApi.releaseMouse() between press and release: the click of that press does not sort', async () => {
    const t = await mountSortTable(direction);
    await realMouse.moveTo(t.header(2));
    await realMouse.down();
    t.api.releaseMouse();
    expect(t.api.isMouseDown()).toBe(false);
    await realMouse.up();
    await settle();
    expect(t.sorts.count()).toBe(0);
    expect(t.states()).toEqual(['', '', '', '', '']);
    // the next press is a normal click again
    await realMouse.click();
    await settle();
    expect(t.state(2)).toBe('asc');
  });

  it('9: releaseMouse() and a render between press and release: no sort either', async () => {
    const t = await mountSortTable(direction);
    await realMouse.moveTo(t.header(2));
    await realMouse.down();
    t.api.releaseMouse();
    t.api.repaintHard();
    await realMouse.up();
    await settle();
    expect(t.sorts.count()).toBe(0);
  });

  it('a click on a header after a drag in the body sorts (the drag does not spoil the next press)', async () => {
    const t = await mountSortTable(direction);
    const a = centre(getCellDiv(t.host, 'body', 'center', 2, 1));
    const b = centre(getCellDiv(t.host, 'body', 'center', 5, 3));
    await realMouse.move(a.x, a.y);
    await realMouse.down();
    await realMouse.move(b.x, b.y, 4);
    await nextFrame();
    await realMouse.up();
    await settle();
    expect(t.sorts.count()).toBe(0);
    await realMouse.moveTo(t.header(0));
    await realMouse.click();
    await settle();
    expect(t.state(0)).toBe('asc');
  });

  it('a drag that starts in the body and ends on a header does not sort', async () => {
    const t = await mountSortTable(direction);
    const a = centre(getCellDiv(t.host, 'body', 'center', 2, 1));
    const b = centre(t.header(1));
    await realMouse.move(a.x, a.y);
    await realMouse.down();
    await realMouse.move(b.x, b.y, 4);
    await nextFrame();
    await realMouse.up();
    await settle();
    expect(t.sorts.count()).toBe(0);
  });
});

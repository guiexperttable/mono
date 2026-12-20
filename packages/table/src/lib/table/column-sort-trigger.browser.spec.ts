// Prompt 030, stage B: a single click on the header of a sortable column sorts (`columnSortTrigger: "click"`, the
// default since 1.1.122). "doubleClick" is the behaviour up to 1.1.121, "none" leaves the mouse out.
//
// Every test runs with the default as it is shipped unless it says otherwise. Real mouse input (drags, a click that
// survives a render, a lost press): column-sort-trigger.realmouse.browser.spec.ts.
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { userEvent } from 'vitest/browser';
import {
  AreaModelCellGroups,
  AreaModelObjectArrayWithColumndefs,
  AutoRestoreOptions,
  CellgroupFactory,
  ColumnDef,
  EventAdapter,
  Icon,
  LiveAnnouncer,
  PivotFactory,
  RowGroupFactory,
  SortedOptions,
  SpreadsheetFactory,
  TableFactory,
  TreeFactory,
  TrueFn,
  px100,
  px120,
} from '@guiexpert/table';
import type {
  CellGroupIf,
  ColumnDefIf,
  ColumnSortTrigger,
  GeMouseEvent,
  GeStateChangeEvent,
  SortState,
  TableModelIf,
  TableOptionsIf,
} from '@guiexpert/table';
import { cellDiv, destroyAllTables, DIRECTIONS, getCellDiv, mountTable, nextFrame } from '../../../test-utils/mount-table';
import { axeViolations } from '../../../test-utils/axe';
import { countCalls, countRenders } from '../../../test-utils/perf-counters';
import { keyInitOf, mockPlatform, PLATFORMS } from '../../../test-utils/platform';
import { memoryStorage } from '../../../test-utils/memory-storage';
import { realMouse } from '../../../test-utils/real-mouse';
import { createSales, type SaleRow } from '../../../test-utils/grouping-fixtures';

let announcerDelay = 0;

beforeEach(() => {
  announcerDelay = LiveAnnouncer.defaultDelayInMs;
  LiveAnnouncer.defaultDelayInMs = 0; // announcements right away (the delay is for screen readers, not for tests)
});

afterEach(async () => {
  LiveAnnouncer.defaultDelayInMs = announcerDelay;
  destroyAllTables();
  vi.restoreAllMocks();
  await realMouse.move(0, 0); // the next test starts without a hovered header
});

interface Row { id: number; name: string; value: number }

/** 30 rows in a mixed order: the first row is id 11, sorted ascending id 0, descending id 29. */
function mixedRows(): Row[] {
  return Array.from({ length: 30 }, (_, i) => {
    const id = (i * 7 + 11) % 30;
    return { id, name: 'Name ' + String(id).padStart(2, '0'), value: id * 3 };
  });
}

function sortColumns(sortable: (property: string) => boolean = () => true): ColumnDefIf[] {
  return ['id', 'name', 'value'].map(p => ColumnDef.create({
    property: p, headerLabel: p.toUpperCase(), width: px100, sortable: sortable(p) ? TrueFn : undefined,
  }));
}

interface SortMount {
  direction?: 'ltr' | 'rtl';
  trigger?: ColumnSortTrigger;
  tableOptions?: Partial<TableOptionsIf>;
  columnDefs?: ColumnDefIf[];
  listener?: EventAdapter;
  model?: TableModelIf;
}

async function mountSortTable(opts: SortMount = {}) {
  const clicked: GeMouseEvent[] = [];
  const listener = opts.listener ?? new EventAdapter();
  const own = listener.onMouseClicked?.bind(listener);
  listener.onMouseClicked = e => {
    clicked.push(e);
    own?.(e);
  };
  const model = opts.model ?? TableFactory.createTableModel({ rows: mixedRows(), columnDefs: opts.columnDefs ?? sortColumns() });
  const tableOptions: Partial<TableOptionsIf> = { resizeEventDebounceDelay: 10, ...opts.tableOptions };
  if (opts.direction) tableOptions.direction = opts.direction;
  if (opts.trigger) tableOptions.columnSortTrigger = opts.trigger;
  const table = mountTable(model, { tableOptions, eventListener: listener });
  // the first ResizeObserver callback renders once – not part of what a test counts
  await nextFrame();
  await new Promise(resolve => setTimeout(resolve, 40));
  await nextFrame();
  const sorts = countCalls(table.scope.tableModel, 'doSort');
  const header = (c: number, r = 0) => getCellDiv(table.host, 'header', 'center', r, c);
  const state = (c: number): SortState => table.scope.tableModel.getColumnDef(c)?.sortState ?? '';
  const firstId = () => getCellDiv(table.host, 'body', 'center', 0, 0).textContent;
  return { ...table, model, clicked, sorts, header, state, firstId };
}

const liveText = (scope: { liveAnnouncer: LiveAnnouncer }) => scope.liveAnnouncer.getElement()?.textContent ?? '';

/** A click as the browser sends it: mousedown, mouseup, click – with the same init. */
function click(target: Element, init: MouseEventInit = {}) {
  const all: MouseEventInit = { bubbles: true, cancelable: true, button: 0, detail: 1, ...init };
  target.dispatchEvent(new MouseEvent('mousedown', { ...all, buttons: all.button === 2 ? 2 : all.button === 1 ? 4 : 1 }));
  target.dispatchEvent(new MouseEvent('mouseup', all));
  target.dispatchEvent(new MouseEvent('click', all));
}

/** Moves the focus into the header (↑ from the first body row) and presses Enter there. */
function enterOnHeader(t: { scope: { focusModel(): { setFocus(r: number, c: number): void } | undefined; onActionTriggered(a: 'NAVIGATE_UP' | 'ACTIVATE_CELL'): boolean } }, columnIndex: number) {
  t.scope.focusModel()?.setFocus(0, columnIndex);
  t.scope.onActionTriggered('NAVIGATE_UP');
  t.scope.onActionTriggered('ACTIVATE_CELL');
}

const hints = (host: HTMLElement) => Array.from(host.querySelectorAll<HTMLElement>('.ge-table-sort-hint-div'));
const pointerCells = (host: HTMLElement) =>
  Array.from(host.querySelectorAll<HTMLElement>('.ge-table-header-sort-click'), e => Number(e.getAttribute('data-col-index')));

describe.each(DIRECTIONS)('a click on a sortable header sorts (%s)', direction => {

  it('1: one click = ascending, icon, aria-sort, announcement – one sort run, one render, one onMouseClicked', async () => {
    const t = await mountSortTable({ direction });
    expect(t.firstId()).toBe('11');
    const renders = countRenders(t.scope);
    await userEvent.click(t.header(0));
    expect(t.state(0)).toBe('asc');
    expect(t.firstId()).toBe('0');
    expect(t.header(0).getAttribute('aria-sort')).toBe('ascending');
    expect(t.header(0).querySelector('.ge-table-sorted-icon-div')?.textContent).toBe('↑');
    expect(t.sorts.count()).toBe(1);
    expect(t.clicked.map(e => [e.areaIdent, e.columnIndex, e.clickCount])).toEqual([['header', 0, 1]]);
    await vi.waitFor(() => expect(liveText(t.scope)).toBe('Sorted by ID, ascending'));
    await nextFrame();
    expect(renders.count()).toBe(1);
  });

  it('1: a second, later click = descending; with sortOrder ["asc", "desc", ""] the third = unsorted', async () => {
    const t = await mountSortTable({ direction, tableOptions: { sortOrder: ['asc', 'desc', ''] } });
    await userEvent.click(t.header(0));
    await userEvent.click(t.header(0));
    expect(t.state(0)).toBe('desc');
    expect(t.firstId()).toBe('29');
    expect(t.header(0).getAttribute('aria-sort')).toBe('descending');
    await userEvent.click(t.header(0));
    expect(t.state(0)).toBe('');
    expect(t.header(0).getAttribute('aria-sort')).toBe('none');
    expect(t.header(0).querySelector('.ge-table-sorted-icon-div')).toBeNull();
    expect(t.sorts.count()).toBe(3);
    expect(t.clicked.map(e => e.clickCount)).toEqual([1, 1, 1]);
  });

  it('1: a click on another column sorts that one and resets the first', async () => {
    const t = await mountSortTable({ direction });
    await userEvent.click(t.header(0));
    await userEvent.click(t.header(2).querySelector('.ge-table-label')!);
    expect([t.state(0), t.state(2)]).toEqual(['', 'asc']);
    expect(t.header(0).getAttribute('aria-sort')).toBe('none');
  });

  it('2: a double click = two steps (ascending, then descending) – the dblclick event does not sort a third time', async () => {
    const t = await mountSortTable({ direction });
    await userEvent.dblClick(t.header(1));
    await nextFrame();
    expect(t.state(1)).toBe('desc');
    expect(t.sorts.count()).toBe(2);
    expect(t.clicked.map(e => e.clickCount)).toEqual([1, 2]);
  });

  it('5 (selection): the click clears the selection like the double click did', async () => {
    const t = await mountSortTable({ direction });
    t.api.getSelectionModel()?.selectAll?.();
    const clear = countCalls(t.scope, 'clearSelection');
    await userEvent.click(t.header(0));
    expect(clear.count()).toBe(1);
  });
});

describe('3: the other triggers', () => {

  it('"doubleClick": a click does nothing, a double click sorts once (as up to 1.1.121)', async () => {
    const t = await mountSortTable({ trigger: 'doubleClick' });
    expect(hints(t.host)).toHaveLength(3);          // the hint shows that the header sorts
    expect(pointerCells(t.host)).toEqual([]);       // but a click does not: no pointer cursor
    await userEvent.click(t.header(0));
    expect(t.state(0)).toBe('');
    expect(t.sorts.count()).toBe(0);
    await userEvent.dblClick(t.header(1));
    expect(t.state(1)).toBe('asc');
    expect(t.sorts.count()).toBe(1);
  });

  it('"doubleClick": a dispatched "dblclick" alone sorts (bit-identical to 1.1.121)', async () => {
    const t = await mountSortTable({ trigger: 'doubleClick' });
    const evt = new MouseEvent('dblclick', { bubbles: true, cancelable: true });
    t.header(2).dispatchEvent(evt);
    expect(t.state(2)).toBe('asc');
    expect(evt.defaultPrevented).toBe(true);
  });

  it('"click": a dispatched "dblclick" alone does not sort', async () => {
    const t = await mountSortTable();
    t.header(2).dispatchEvent(new MouseEvent('dblclick', { bubbles: true, cancelable: true }));
    expect(t.state(2)).toBe('');
    expect(t.sorts.count()).toBe(0);
  });

  it('"none": neither click nor double click – Enter on the header cell and sortByColumn still sort', async () => {
    const t = await mountSortTable({ trigger: 'none' });
    await userEvent.click(t.header(0));
    await userEvent.dblClick(t.header(0));
    expect(t.state(0)).toBe('');
    expect(t.sorts.count()).toBe(0);
    expect(hints(t.host)).toEqual([]);
    expect(pointerCells(t.host)).toEqual([]);

    t.api.sortByColumn('value', 'desc');
    expect(t.state(2)).toBe('desc');
    enterOnHeader(t, 1);
    expect(t.state(1)).toBe('asc');
  });

  it.each(['click', 'doubleClick'] as const)('"%s": Enter on the focused header cell sorts', async trigger => {
    const t = await mountSortTable({ trigger });
    enterOnHeader(t, 1);
    expect(t.state(1)).toBe('asc');
    expect(t.sorts.count()).toBe(1);
  });

  it('an options object without the member sorts on a click (the default)', async () => {
    const t = await mountSortTable({ tableOptions: { columnSortTrigger: undefined } });
    await userEvent.click(t.header(0));
    expect(t.state(0)).toBe('asc');
  });
});

describe('4: cells that do not sort', () => {

  it('a column that is not sortable: no sort, no pointer cursor, no hint', async () => {
    const t = await mountSortTable({ columnDefs: sortColumns(p => p !== 'name') });
    await userEvent.click(t.header(1));
    expect(t.state(1)).toBe('');
    expect(t.sorts.count()).toBe(0);
    expect(pointerCells(t.host)).toEqual([0, 2]);
    expect(hints(t.host).map(h => h.closest('[data-col-index]')!.getAttribute('data-col-index'))).toEqual(['0', '2']);
    expect(t.header(1).querySelector('.ge-table-sort-hint-div')).toBeNull();
  });

  it('the row number column and its "#" corner: select all, no sort', async () => {
    const model = TableFactory.createTableModel({ rows: mixedRows(), columnDefs: sortColumns(), rowNumbersVisible: true });
    const t = await mountSortTable({ model });
    const corner = getCellDiv(t.host, 'header', 'west', 0, 0);
    await userEvent.click(corner);
    expect(t.sorts.count()).toBe(0);
    expect(corner.classList.contains('ge-table-header-sort-click')).toBe(false);
    expect(corner.querySelector('.ge-table-sort-hint-div')).toBeNull();
    expect(pointerCells(t.host)).toEqual([1, 2, 3]);
  });

  it('the column letters of a spreadsheet: a letter selects its column', async () => {
    const { tableModel, tableOptions } = SpreadsheetFactory.create({ data: [[3, 1], [1, 2], [2, 3]], rowCount: 10, columnCount: 4 });
    const t = await mountSortTable({ model: tableModel, tableOptions });
    const letter = getCellDiv(t.host, 'header', 'center', 0, 1);
    click(letter);
    expect(t.sorts.count()).toBe(0);
    expect(t.api.getSelectionModel()!.isSelected(5, 1)).toBe(true);
    expect(pointerCells(t.host)).toEqual([]);
    expect(hints(t.host)).toEqual([]);
  });

  it('the letter row above the labels (columnLetters): only the label row sorts', async () => {
    const model = TableFactory.createTableModel({ rows: mixedRows(), columnDefs: sortColumns(), columnLetters: true });
    const t = await mountSortTable({ model });
    const rows = model.getAreaModel('header').getRowCount();
    expect(rows).toBe(2);
    click(getCellDiv(t.host, 'header', 'center', 0, 0));
    expect(t.sorts.count()).toBe(0);
    click(getCellDiv(t.host, 'header', 'center', 1, 0));
    expect(t.state(0)).toBe('asc');
    expect(cellDiv(t.host, 'header', 'center', 0, 0)!.querySelector('.ge-table-sort-hint-div')).toBeNull();
  });

  describe('header groups', () => {
    beforeEach(() => {
      vi.spyOn(console, 'table').mockImplementation(() => undefined); // AreaModelCellGroups.init() prints its grid
    });

    function groupModel() {
      const cellGroups: CellGroupIf[] = [
        { data: 'Order', children: [{ data: 'ID', property: 'id' }, { data: 'Date', property: 'date' }] },
        {
          data: 'Customer', toggle: true, children: [
            { data: 'Customer', property: 'customer', visibility: 'always' },
            { data: 'City', property: 'city' },
          ],
        },
      ];
      const columnDefs = CellgroupFactory.buildColumnDefs(CellgroupFactory.buildGroupExts(cellGroups));
      columnDefs.forEach(cd => {
        cd.width = px120;
        cd.sortable = TrueFn;
      });
      const rows = Array.from({ length: 20 }, (_, i) => ({ id: (i * 7 + 3) % 20, date: `2026-10-${10 + i}`, customer: 'C' + i, city: 'City ' + i }));
      const headerAreaModel = new AreaModelCellGroups('header', cellGroups, columnDefs, 34);
      const bodyAreaModel = new AreaModelObjectArrayWithColumndefs('body', rows, columnDefs, 34);
      return TableFactory.createTableModel({ headerAreaModel, bodyAreaModel, columnDefs });
    }

    const lastCell = (host: HTMLElement, r: number, c: number) => {
      const all = host.querySelectorAll<HTMLElement>(`.ge-table-header-center .ge-table-col-div[data-row-index="${r}"][data-col-index="${c}"]`);
      return all[all.length - 1];
    };

    it('a group cell over several columns does not sort; the cells of the lowest row do', async () => {
      const t = await mountSortTable({ model: groupModel() });
      click(lastCell(t.host, 0, 0));
      expect(t.sorts.count()).toBe(0);
      expect(lastCell(t.host, 0, 0).classList.contains('ge-table-header-sort-click')).toBe(false);
      expect(lastCell(t.host, 0, 0).querySelector('.ge-table-sort-hint-div')).toBeNull();
      click(lastCell(t.host, 1, 1));
      expect(t.state(1)).toBe('asc');
      expect(t.sorts.count()).toBe(1);
    });

    it('5: the toggle of a group opens and closes it, no sort', async () => {
      const t = await mountSortTable({ model: groupModel() });
      const toggle = lastCell(t.host, 0, 2).querySelector<HTMLElement>('.ge-table-toggle-icon-div')!;
      const toggled = countCalls(t.scope, 'toggleHeaderGroup');
      click(toggle);
      expect(toggled.count()).toBe(1);
      expect(t.sorts.count()).toBe(0);
    });
  });
});

describe('5: handles and buttons of a header cell keep their own action', () => {

  it('a click on the resize handle does not sort; a double click on it fits the width and does not sort', async () => {
    const t = await mountSortTable();
    const handle = () => t.host.querySelector<HTMLElement>('.ge-table-column-resize-handle[data-col-index="1"]')!;
    await userEvent.click(handle(), { force: true });
    expect(t.sorts.count()).toBe(0);
    const fit = countCalls(t.scope, 'autoResizeColumnByUser');
    await userEvent.dblClick(handle(), { force: true });
    expect(fit.count()).toBe(1);
    expect(t.sorts.count()).toBe(0);
    expect(t.state(1)).toBe('');
  });

  it('the funnel of the filter menu opens the menu, no sort', async () => {
    const t = await mountSortTable({ tableOptions: { columnFilterMenu: true } });
    const funnel = t.host.querySelector<HTMLButtonElement>('.ge-table-column-filter-btn')!;
    funnel.click();
    expect(funnel.getAttribute('aria-expanded')).toBe('true');
    expect(t.sorts.count()).toBe(0);
    funnel.click();
    expect(t.sorts.count()).toBe(0);
  });

  it('a button of an own header renderer keeps its click', async () => {
    const columnDefs = sortColumns();
    const pressed = vi.fn();
    columnDefs[1].rendererMap.header = {
      render: (cellDiv: HTMLDivElement) => {
        const button = document.createElement('button');
        button.textContent = 'Menu';
        button.setAttribute('tabindex', '-1');
        button.addEventListener('click', pressed);
        cellDiv.appendChild(button);
        return undefined;
      },
    };
    const t = await mountSortTable({ columnDefs });
    click(t.header(1).querySelector('button')!);
    expect(pressed).toHaveBeenCalledTimes(1);
    expect(t.sorts.count()).toBe(0);
  });
});

describe('9: a click that survives a render (synthetic)', () => {

  /** mousedown on `target`, a render through the API, mouseup at the same point on the rebuilt header cell. */
  async function pressRenderRelease(t: Awaited<ReturnType<typeof mountSortTable>>, target: Element, column: number) {
    const r = target.getBoundingClientRect();
    const init: MouseEventInit = { bubbles: true, cancelable: true, button: 0, detail: 1, clientX: r.left + 4, clientY: r.top + 4 };
    target.dispatchEvent(new MouseEvent('mousedown', { ...init, buttons: 1 }));
    t.api.repaintHard();
    expect(target.isConnected).toBe(false);
    t.header(column).dispatchEvent(new MouseEvent('mouseup', init)); // no native click: the pressed element is gone
    await new Promise(resolve => setTimeout(resolve, 20));
  }

  it('the table reports the click for the pressed header cell and sorts once', async () => {
    const t = await mountSortTable();
    await pressRenderRelease(t, t.header(1).querySelector('.ge-table-label')!, 1);
    expect(t.state(1)).toBe('asc');
    expect(t.sorts.count()).toBe(1);
    expect(t.clicked.map(e => [e.areaIdent, e.columnIndex, e.clickCount])).toEqual([['header', 1, 1]]);
  });

  it('pressed on the resize handle or on a button of a header renderer: no sort', async () => {
    const columnDefs = sortColumns();
    columnDefs[1].rendererMap.header = {
      render: (cellDiv: HTMLDivElement) => {
        const button = document.createElement('button');
        button.textContent = 'Menu';
        button.setAttribute('tabindex', '-1');
        cellDiv.appendChild(button);
        return undefined;
      },
    };
    const t = await mountSortTable({ columnDefs });
    await pressRenderRelease(t, t.header(1).querySelector('button')!, 1);
    await pressRenderRelease(t, t.host.querySelector('.ge-table-column-resize-handle[data-col-index="2"]')!, 2);
    expect(t.sorts.count()).toBe(0);
  });
});

describe('review: the surroundings of the table', () => {

  it('a table inside an editable or linked ancestor still sorts on a click', async () => {
    const t = await mountSortTable();
    const editor = document.createElement('div');
    editor.setAttribute('contenteditable', 'true');
    const wrapper = document.createElement('div');
    wrapper.setAttribute('contenteditable', 'false');
    document.body.appendChild(editor);
    editor.appendChild(wrapper);
    wrapper.appendChild(t.host);
    try {
      click(t.header(0));
      expect(t.state(0)).toBe('asc');
    } finally {
      document.body.appendChild(t.host);
      editor.remove();
    }
  });

  it('a second mouse button during a drag does not make the drag a click again', async () => {
    const t = await mountSortTable();
    const cell = t.header(0);
    const r = cell.getBoundingClientRect();
    const at = (dx: number, more: MouseEventInit = {}): MouseEventInit =>
      ({ bubbles: true, cancelable: true, clientX: r.left + 20 + dx, clientY: r.top + 10, ...more });
    cell.dispatchEvent(new MouseEvent('mousedown', at(0, { button: 0, buttons: 1 })));
    cell.dispatchEvent(new MouseEvent('mousemove', at(30, { buttons: 1 })));          // a drag
    await nextFrame();
    t.header(0).dispatchEvent(new MouseEvent('mousedown', at(30, { button: 2, buttons: 3 }))); // the right button on top
    t.header(0).dispatchEvent(new MouseEvent('mousemove', at(1, { buttons: 1 })));    // back to the start
    await nextFrame();
    t.header(0).dispatchEvent(new MouseEvent('mouseup', at(1, { button: 0 })));
    t.header(0).dispatchEvent(new MouseEvent('click', at(1, { button: 0, detail: 1 })));
    await nextFrame();
    expect(t.sorts.count()).toBe(0);
  });

  it('after a lost press (releaseMouse, no mouseup) the next mouse movement makes clicks count again', async () => {
    const t = await mountSortTable();
    const cell = t.header(1);
    const r = cell.getBoundingClientRect();
    const init: MouseEventInit = { bubbles: true, cancelable: true, clientX: r.left + 20, clientY: r.top + 10 };
    cell.dispatchEvent(new MouseEvent('mousedown', { ...init, button: 0, buttons: 1 }));
    t.api.releaseMouse();                                                             // the mouseup never comes
    t.header(1).dispatchEvent(new MouseEvent('mousemove', { ...init, buttons: 0 }));  // the mouse is free again
    t.header(1).click();                                                              // e.g. a test tool, assistive technology
    expect(t.state(1)).toBe('asc');
  });
});

describe('7: modifiers and other buttons', () => {

  it.each(PLATFORMS)('Shift, Ctrl/⌘ and Alt do not sort (%s)', async platform => {
    mockPlatform(platform);
    const t = await mountSortTable();
    click(t.header(0), { shiftKey: true });
    click(t.header(0), keyInitOf(platform));
    click(t.header(0), { ctrlKey: true });
    click(t.header(0), { metaKey: true });
    click(t.header(0), { altKey: true });
    expect(t.sorts.count()).toBe(0);
    expect(t.state(0)).toBe('');
    click(t.header(0));
    expect(t.state(0)).toBe('asc');
  });

  it('the right and the middle button do not sort', async () => {
    const t = await mountSortTable();
    click(t.header(0), { button: 2 });
    click(t.header(0), { button: 1 });
    t.header(0).dispatchEvent(new MouseEvent('auxclick', { bubbles: true, button: 1 }));
    expect(t.sorts.count()).toBe(0);
  });
});

describe('8: an app that sorts in its own click handler', () => {

  it('onMouseClicked → sortByColumn of the clicked column: one sort run in total', async () => {
    const listener = new EventAdapter();
    let api: { sortByColumn(c: number): boolean } | undefined;
    listener.onMouseClicked = e => {
      if (e.areaIdent === 'header' && e.clickCount === 1) api?.sortByColumn(e.columnIndex);
    };
    const t = await mountSortTable({ listener });
    api = t.api;
    await userEvent.click(t.header(0));
    expect(t.state(0)).toBe('asc');   // not "desc": the table did not sort a second time
    expect(t.sorts.count()).toBe(1);
  });

  it('a handler that sorts another column wins: the table does not sort the clicked one on top', async () => {
    const listener = new EventAdapter();
    let api: { sortByColumn(c: string, s: SortState): boolean } | undefined;
    listener.onMouseClicked = () => api?.sortByColumn('value', 'desc');
    const t = await mountSortTable({ listener });
    api = t.api;
    await userEvent.click(t.header(0));
    expect([t.state(0), t.state(2)]).toEqual(['', 'desc']);
    expect(t.sorts.count()).toBe(1);
  });

  it('the click is reported before the table sorts (the handler sees the old state)', async () => {
    const seen: SortState[] = [];
    const listener = new EventAdapter();
    let model: TableModelIf | undefined;
    listener.onMouseClicked = () => seen.push(model?.getColumnDef(0)?.sortState ?? '');
    const t = await mountSortTable({ listener });
    model = t.model;
    await userEvent.click(t.header(0));
    expect(seen).toEqual(['']);
    expect(t.state(0)).toBe('asc');
  });

  it('a handler that destroys the table: no sort, no error', async () => {
    const listener = new EventAdapter();
    let destroy: (() => void) | undefined;
    listener.onMouseClicked = () => destroy?.();
    const t = await mountSortTable({ listener });
    destroy = () => t.api.destroy();
    expect(() => click(t.header(0))).not.toThrow();
    expect(t.sorts.count()).toBe(0);
  });
});

describe('10: other models', () => {

  it('tree: the click sorts the siblings', async () => {
    const places = [
      { name: 'Europe', people: 30, children: [{ name: 'Germany', people: 20 }, { name: 'France', people: 10 }] },
      { name: 'Asia', people: 50, children: [{ name: 'Japan', people: 15 }] },
      { name: 'America', people: 40 },
    ];
    const model = TableFactory.createTableModel({
      rows: TreeFactory.buildTreeRows(places, {}),
      columnDefs: [
        ColumnDef.create({ property: 'name', headerLabel: 'Name', width: px120, sortable: TrueFn }),
        ColumnDef.create({ property: 'people', headerLabel: 'People', width: px100, sortable: TrueFn }),
      ],
    });
    const t = await mountSortTable({ model });
    await userEvent.click(t.header(1));
    await nextFrame();
    expect(t.state(1)).toBe('asc');
    expect(getCellDiv(t.host, 'body', 'center', 0, 0).textContent).toContain('Europe'); // 30 < 40 < 50
  });

  it('row grouping: the click on a value column sorts the groups by their aggregate', async () => {
    const model = RowGroupFactory.createTableModel<SaleRow>({
      rows: createSales(),
      columnDefs: ['region', 'produkt', 'monat', 'umsatz'].map(p => ColumnDef.create({ property: p, headerLabel: p, sortable: TrueFn })),
      groupBy: ['region'], aggregations: { umsatz: 'sum' },
    });
    const t = await mountSortTable({ model });
    const umsatz = model.getColumnDefs()!.findIndex(cd => cd.property === 'umsatz');
    await userEvent.click(getCellDiv(t.host, 'header', 'center', 0, umsatz));
    expect(t.state(umsatz)).toBe('asc');
    expect(t.sorts.count()).toBe(1);
  });

  it('pivot: the click on the header of a value column sorts', async () => {
    const model = PivotFactory.createTableModel<SaleRow>({
      rows: createSales(), rowFields: ['region'], columnFields: [{ value: 'monat', order: 'insertion' }], values: ['umsatz'],
    });
    const t = await mountSortTable({ model });
    const rows = model.getAreaModel('header').getRowCount();
    await userEvent.click(getCellDiv(t.host, 'header', 'center', rows - 1, 2));
    expect(t.state(2)).toBe('asc');
    expect(t.sorts.count()).toBe(1);
  });

  it('under a blocking loading overlay the header still sorts (as the double click did – the header is not covered)', async () => {
    const t = await mountSortTable();
    t.api.showLoadingOverlay();
    await nextFrame();
    await userEvent.click(t.header(0));
    expect(t.state(0)).toBe('asc');
  });
});

describe.each(DIRECTIONS)('11: the hover hint (%s)', direction => {

  it('one hidden hint per sortable, unsorted column: the icon of the first sort state, aria-hidden, no axe finding', async () => {
    const t = await mountSortTable({ direction });
    const all = hints(t.host);
    expect(all).toHaveLength(3);
    expect(all.map(h => h.getAttribute('aria-hidden'))).toEqual(['true', 'true', 'true']);
    expect(all.map(h => h.textContent)).toEqual(['↑', '↑', '↑']);
    expect(all.map(h => getComputedStyle(h).visibility)).toEqual(['hidden', 'hidden', 'hidden']);
    expect(all.map(h => getComputedStyle(h).pointerEvents)).toEqual(['none', 'none', 'none']);
    expect(all.every(h => h.parentElement === t.header(Number(h.parentElement!.getAttribute('data-col-index'))))).toBe(true);
    expect(await axeViolations(t.host)).toEqual([]);
  });

  it('the hint sits at the end of the cell and becomes visible on hover', async () => {
    const t = await mountSortTable({ direction });
    const hint = t.header(1).querySelector<HTMLElement>('.ge-table-sort-hint-div')!;
    await userEvent.hover(t.header(1));
    expect(getComputedStyle(hint).visibility).toBe('visible');
    const cell = t.header(1).getBoundingClientRect();
    const box = hint.getBoundingClientRect();
    if (direction === 'rtl') {
      expect(Math.round(box.left)).toBe(Math.round(cell.left));
    } else {
      expect(Math.round(box.right)).toBe(Math.round(cell.right));
    }
    const icon = hint.querySelector<HTMLElement>('.ge-table-sort-hint-icon')!;
    expect(Number(getComputedStyle(icon).opacity)).toBeGreaterThan(0);
    expect(Number(getComputedStyle(icon).opacity)).toBeLessThan(1);
    await userEvent.unhover(t.header(1));
  });

  it('the hint changes no layout: the label of an unsorted header is as wide as with "none"', async () => {
    const withHint = await mountSortTable({ direction });
    const without = await mountSortTable({ direction, trigger: 'none' });
    const labelWidth = (t: typeof withHint) => t.header(1).querySelector<HTMLElement>('.ge-table-label')!.getBoundingClientRect().width;
    expect(labelWidth(withHint)).toBe(labelWidth(without));
    expect(getComputedStyle(withHint.header(1).querySelector('.ge-table-label')!).paddingInlineEnd)
      .toBe(getComputedStyle(without.header(1).querySelector('.ge-table-label')!).paddingInlineEnd);
  });

  it('after sorting the real icon replaces the hint of that column', async () => {
    const t = await mountSortTable({ direction });
    await userEvent.click(t.header(1));
    expect(t.header(1).querySelector('.ge-table-sort-hint-div')).toBeNull();
    expect(t.header(1).querySelector('.ge-table-sorted-icon-div')).not.toBeNull();
    expect(hints(t.host)).toHaveLength(2);
  });

  it('the hint shows the first state of the order: sortStatesOrder of the column, else sortOrder', async () => {
    const columnDefs = sortColumns();
    columnDefs[1].sortStatesOrder = ['desc', 'asc'];
    const t = await mountSortTable({ direction, columnDefs });
    expect(t.header(0).querySelector('.ge-table-sort-hint-div')!.textContent).toBe('↑');
    expect(t.header(1).querySelector('.ge-table-sort-hint-div')!.textContent).toBe('↓');
    await userEvent.click(t.header(1));
    expect(t.state(1)).toBe('desc');
  });

  it('the hint uses the icons of tableOptions.sortedOptions (text, style, classes)', async () => {
    const sortedOptions = new SortedOptions(new Icon('A-Z', 'font-weight:bold;', ['my-asc']), new Icon('Z-A', '', ['my-desc']));
    const t = await mountSortTable({ direction, tableOptions: { sortedOptions, sortOrder: ['desc', 'asc'] } });
    const icon = t.header(0).querySelector<HTMLElement>('.ge-table-sort-hint-icon')!;
    expect(icon.textContent).toBe('Z-A');
    expect(icon.classList.contains('my-desc')).toBe(true);
    t.destroy();
    const asc = await mountSortTable({ direction, tableOptions: { sortedOptions } });
    const ascIcon = asc.header(0).querySelector<HTMLElement>('.ge-table-sort-hint-icon')!;
    expect(ascIcon.textContent).toBe('A-Z');
    expect(ascIcon.style.fontWeight).toBe('bold');
  });

  it('the hint shows the state the click leads to – also if "" is part of the order (review)', async () => {
    const t = await mountSortTable({ direction, tableOptions: { sortOrder: ['desc', '', 'asc'] } });
    expect(t.header(0).querySelector('.ge-table-sort-hint-div')!.textContent).toBe('↑'); // "" → asc
    await userEvent.click(t.header(0));
    expect(t.state(0)).toBe('asc');
    t.destroy();
    const first = await mountSortTable({ direction, tableOptions: { sortOrder: ['', 'asc'] } });
    expect(hints(first.host).map(h => h.textContent)).toEqual(['↑', '↑', '↑']);
    first.destroy();
    const none = await mountSortTable({ direction, tableOptions: { sortOrder: [''] } });
    expect(hints(none.host)).toEqual([]);                                                 // a click changes nothing
  });

  it('no hint where the sort icon is switched off (sortIconVisible) – the click still sorts', async () => {
    const columnDefs = sortColumns();
    columnDefs[2].sortIconVisible = () => false;
    const t = await mountSortTable({ direction, columnDefs });
    expect(t.header(2).querySelector('.ge-table-sort-hint-div')).toBeNull();
    expect(hints(t.host)).toHaveLength(2);
    await userEvent.click(t.header(2));
    expect(t.state(2)).toBe('asc');
  });

  it('the pointer cursor marks the headers a click sorts', async () => {
    const t = await mountSortTable({ direction, columnDefs: sortColumns(p => p !== 'value') });
    expect(pointerCells(t.host)).toEqual([0, 1]);
    expect(getComputedStyle(t.header(0)).cursor).toBe('pointer');
    expect(getComputedStyle(t.header(2)).cursor).not.toBe('pointer');
  });
});

// Found on the website (showcase "order", header rows of 24 px): the arrows hung below the middle. The icon took the
// line height of the cell (2.5 × font size ≈ the default row height of 34 px) – in any other row height it was off.
describe.each([24, 34, 60])('the sort icon and the hover hint are vertically centred (header row of %i px)', height => {

  /** Vertical centre of the glyph(s) inside an element, relative to the centre of the header cell (px). */
  function offsetFromCellCentre(cell: HTMLElement, icon: HTMLElement): number {
    const range = document.createRange();
    range.selectNodeContents(icon);
    const glyph = range.getBoundingClientRect();
    const box = cell.getBoundingClientRect();
    return (glyph.top + glyph.height / 2) - (box.top + box.height / 2);
  }

  it('hint (unsorted, hovered) and icon (sorted) sit in the middle of the cell', async () => {
    const model = TableFactory.createTableModel({
      rows: mixedRows(), columnDefs: sortColumns(), defaultRowHeights: { header: height, body: 24, footer: 0 },
    });
    const t = await mountSortTable({ model });
    expect(Math.round(t.header(1).getBoundingClientRect().height)).toBe(height);
    await userEvent.hover(t.header(1));
    const hint = t.header(1).querySelector<HTMLElement>('.ge-table-sort-hint-div')!;
    expect(Math.abs(offsetFromCellCentre(t.header(1), hint))).toBeLessThanOrEqual(1);

    t.api.sortByColumn(1, 'desc');
    const icon = t.header(1).querySelector<HTMLElement>('.ge-table-sorted-icon-div')!;
    expect(icon.textContent).toBe('↓');
    expect(Math.abs(offsetFromCellCentre(t.header(1), icon))).toBeLessThanOrEqual(1);
    // … and still at the end of the cell, 20 px wide
    expect(Math.round(icon.getBoundingClientRect().right)).toBe(Math.round(t.header(1).getBoundingClientRect().right));
    expect(Math.round(icon.getBoundingClientRect().width)).toBe(20);
  });
});

describe('12: state', () => {

  it('one onStateChanged with the sort after the click; autoRestoreSortingState restores it', async () => {
    const storage = memoryStorage();
    const changes: GeStateChangeEvent[] = [];
    const listener = new EventAdapter();
    listener.onStateChanged = e => changes.push(e);
    const tableOptions: Partial<TableOptionsIf> = {
      autoRestoreOptions: {
        ...new AutoRestoreOptions<Row>(), getStorageKeyFn: () => 'sort-click-', storage, autoRestoreSortingState: true,
      },
      stateChangedDebounceDelay: 10,
    };
    const first = await mountSortTable({ listener, tableOptions });
    await userEvent.click(first.header(2));
    await userEvent.click(first.header(2));
    await vi.waitFor(() => expect(changes).toHaveLength(1));
    expect(first.api.getState(['sort']).sort).toEqual([{ property: 'value', sortState: 'desc' }]);
    first.destroy();

    const second = await mountSortTable({ tableOptions });
    expect(second.state(2)).toBe('desc');
    expect(second.firstId()).toBe('29');
  });
});

// Cells of rows that stay visible are kept (prompt 029, since 1.1.120).
//
// Before: every render pass – also a pure scroll step, a click, an arrow key – emptied the areas and built every
// visible cell again. A renderer that creates an <img>, <canvas>, <input> or a framework component got a new element
// per scroll step: images were loaded again (flicker), inputs lost focus and caret.
// Now: a scroll step builds only the rows that come into view; a change of selection or focus builds only the rows
// whose selection or focus changed. Everything else (repaint, updateCells, setRows, sorting …) builds as before.
//
// The oracle: a second table with `keepCellsOnScroll: false` (the behaviour of 1.1.119) gets the same steps – the DOM
// of the nine areas must be the same.
import { afterEach, describe, expect, it, vi } from 'vitest';
import { userEvent } from 'vitest/browser';
import {
  AreaModelObjectArrayWithColumndefs,
  CellRange,
  ColumnDef,
  CoverGridFactory,
  EventAdapter,
  FocusModel,
  InputCellRenderer,
  RowGroupFactory,
  SelectionModel,
  SimpleDomService,
  TableFactory,
  TableOptions,
  TableScope,
  TrueFn,
  px100,
} from '@guiexpert/table';
import type { AreaIdent, AreaModelIf, CellRendererIf, DomServiceIf, TableModelIf, TableOptionsIf } from '@guiexpert/table';
import { areaRows, destroyAllTables, DIRECTIONS, getCellDiv, mountTable, nextFrame, renderedRows, stylePx } from '../../../test-utils/mount-table';
import type { MountedTable } from '../../../test-utils/mount-table';
import { countCellBuilds, countRenders } from '../../../test-utils/perf-counters';
import { axeViolations } from '../../../test-utils/axe';
import { createOrderModel, createOrders } from '../../../test-utils/master-detail-fixtures';
import { realMouse } from '../../../test-utils/real-mouse';

const ROW = 34; // default row height

afterEach(async () => {
  vi.restoreAllMocks();
  destroyAllTables();
  extraHosts.splice(0).forEach(host => host.remove());
  localStorage.clear(); // the default options of a cover grid store its scroll position
  await realMouse.move(0, 0);
});

const extraHosts: HTMLElement[] = [];

/** Creates one element per cell and records calls and cleanups. */
class ProbeRenderer implements CellRendererIf {
  calls: string[] = [];
  cleanups: string[] = [];

  constructor(private readonly tag: 'span' | 'input' | 'img' = 'span') {
  }

  render(cell: HTMLDivElement, rowIndex: number, columnIndex: number, areaIdent: AreaIdent, _m: AreaModelIf, value: unknown) {
    const el = document.createElement(this.tag);
    el.className = 'probe';
    if (el instanceof HTMLInputElement) {
      el.value = `${value}`;
      el.tabIndex = -1;
      el.setAttribute('aria-label', `input ${rowIndex}`);
    } else if (el instanceof HTMLImageElement) {
      el.alt = `${value}`;
    } else {
      el.textContent = `${value}`;
    }
    cell.appendChild(el);
    const key = `${areaIdent} ${rowIndex}/${columnIndex}`;
    this.calls.push(key);
    return () => this.cleanups.push(key);
  }
}

interface ModelOptions {
  rows?: number;
  columns?: number;
  fixedLeft?: number;
  fixedRight?: number;
  rowNumbers?: boolean;
  probe?: CellRendererIf;
  /** the column with the probe renderer (index among the data columns) */
  probeColumn?: number;
}

type DataRow = Record<string, string>;

function createDataRows(rows: number, columns: number, prefix = 'r'): DataRow[] {
  return Array.from({ length: rows }, (_, r) => {
    const row: DataRow = {};
    for (let c = 0; c < columns; c++) row['c' + c] = `${prefix}${r}c${c}`;
    return row;
  });
}

function createColumnDefs(columns: number, probe?: CellRendererIf, probeColumn = 1) {
  return Array.from({ length: columns }, (_, c) => ColumnDef.create({
    property: 'c' + c, headerLabel: 'C' + c, width: px100,
    bodyRenderer: c === probeColumn ? probe : undefined,
  }));
}

function createModel(o: ModelOptions = {}): TableModelIf {
  const columns = o.columns ?? 3;
  return TableFactory.createTableModel({
    rows: createDataRows(o.rows ?? 1_000, columns),
    columnDefs: createColumnDefs(columns, o.probe, o.probeColumn),
    fixedLeftColumnCount: o.fixedLeft ?? 0,
    fixedRightColumnCount: o.fixedRight ?? 0,
    rowNumbersVisible: o.rowNumbers,
  });
}

/**
 * Waits for the first ResizeObserver callback after mounting (it renders once – not part of what a test counts).
 * `resizeEventDebounceDelay: 10` must come AFTER the options of a test: a complete options object (e.g.
 * `createCoverGridDefaultOptions()`) brings the default of 500 ms – that full render then arrived 500 ms after
 * mounting, in the middle of the test on a slow CI runner (v1.1.120 was not published because of it).
 */
async function settle() {
  await nextFrame();
  await new Promise(resolve => setTimeout(resolve, 40));
  await nextFrame();
}

async function mount(model: TableModelIf, direction: 'ltr' | 'rtl', tableOptions: Partial<TableOptionsIf> = {},
                     size: { width?: number; height?: number } = {}) {
  const table = mountTable(model, { ...size, tableOptions: { direction, ...tableOptions, resizeEventDebounceDelay: 10 } });
  await settle();
  return table;
}

const viewportOf = (host: HTMLElement) => host.querySelector<HTMLElement>('.ge-table-scroll-viewport')!;

/** Scrolls the viewport like the user does (native scroll event) and waits for its render pass. */
async function scrollTo(host: HTMLElement, top: number, left?: number) {
  const viewport = viewportOf(host);
  viewport.scrollTop = top;
  if (left !== undefined) {
    viewport.scrollLeft = host.getAttribute('dir') === 'rtl' ? -left : left;
  }
  await nextFrame();
}

const rowIndexes = (host: HTMLElement, side: 'west' | 'center' | 'east' = 'center') =>
  renderedRows(host, side).map(row => Number(row.getAttribute('data-row-index')));

const rowDiv = (host: HTMLElement, rowIndex: number, side: 'west' | 'center' | 'east' = 'center') =>
  host.querySelector<HTMLElement>(`.ge-table-body-${side} .ge-table-row-div[data-row-index="${rowIndex}"]`);

/** The element the probe renderer created in a body row. */
function probeOf(host: HTMLElement, rowIndex: number): HTMLElement {
  const el = host.querySelector<HTMLElement>(`.ge-table-row-div[data-area="body"][data-row-index="${rowIndex}"] .probe`);
  if (!el) throw new Error(`row ${rowIndex} has no probe element`);
  return el;
}

const SIDES = ['west', 'center', 'east'] as const;
const AREAS = ['header', 'body', 'footer'] as const;

/** The DOM of the nine areas (+ what the host says about the active cell), ids made comparable. */
function domOf(host: HTMLElement): string {
  const parts: string[] = [];
  for (const area of AREAS) {
    for (const side of SIDES) {
      const el = host.querySelector<HTMLElement>(`.ge-table-${area}-${side}`);
      parts.push(`<!-- ${area}-${side} -->\n${(el?.innerHTML ?? '(missing)').replace(/></g, '>\n<')}`);
    }
  }
  const active = host.getAttribute('aria-activedescendant');
  const activeCell = active ? document.getElementById(active) : null;
  parts.push(`active: ${activeCell ? `${activeCell.getAttribute('data-row-index')}/${activeCell.getAttribute('data-col-index')}` : active ?? '-'}`);
  parts.push(`rowcount: ${host.getAttribute('aria-rowcount')}`);
  // ids: the active cell is compared above, and only it has one. The attribute itself is left out: Chromium adds the
  // `style` attribute to the list when it is read first – after or before the id, depending on when a test looked.
  parts.push(`cells with an id: ${host.querySelectorAll('.ge-table-col-div[id]').length}`);
  return parts.join('\n').replace(/ id="[^"]*"/g, '');
}

interface Pair {
  keep: MountedTable;
  plain: MountedTable;
  /** runs a step on both tables */
  both(fn: (t: MountedTable, index: number) => void): void;
  scroll(top: number, left?: number): Promise<void>;
  expectSame(step: string): void;
}

/** Two tables with the same content: one keeps cells (default), one builds everything in every pass (1.1.119). */
async function mountPair(direction: 'ltr' | 'rtl',
                         create: (index: number) => { model: TableModelIf; tableOptions?: Partial<TableOptionsIf> },
                         size: { width?: number; height?: number } = {}): Promise<Pair> {
  const tables = [true, false].map((keepCellsOnScroll, index) => {
    const { model, tableOptions } = create(index);
    return mountTable(model, {
      ...size, tableOptions: { direction, ...tableOptions, resizeEventDebounceDelay: 10, keepCellsOnScroll },
    });
  });
  await settle();
  const [keep, plain] = tables;
  return {
    keep, plain,
    both: fn => tables.forEach(fn),
    async scroll(top, left) {
      for (const t of tables) {
        const viewport = viewportOf(t.host);
        viewport.scrollTop = top;
        if (left !== undefined) viewport.scrollLeft = direction === 'rtl' ? -left : left;
      }
      await nextFrame();
    },
    expectSame(step) {
      const a = domOf(keep.host).split('\n');
      const b = domOf(plain.host).split('\n');
      const at = a.findIndex((line, i) => line !== b[i]);
      if (at < 0 && a.length === b.length) {
        return;
      }
      // the first difference with the lines around it (the whole DOM of two tables is unreadable)
      const around = (lines: string[]) => lines.slice(Math.max(0, at - 3), at + 4).join('\n');
      expect(`${step}, line ${at} of ${a.length}:\n${around(a)}`).toBe(`${step}, line ${at} of ${b.length}:\n${around(b)}`);
    },
  };
}

/** Up and down, small steps and jumps, back to rows seen before. */
const SCROLL_STEPS = [340, 374, 391, 500, 3_000, 2_966, 2_949, 2_000, 2_034, 0, 17, 51, 34, 20_000, 19_966, 68];

describe.each(DIRECTIONS)('cells of visible rows are kept (%s)', direction => {

  describe('scrolling', () => {

    it('a row that stays visible keeps its row div and its cell elements – only "top" changes', async () => {
      const probe = new ProbeRenderer();
      const t = await mount(createModel({ probe }), direction);
      await scrollTo(t.host, 10 * ROW);
      const element = probeOf(t.host, 12);
      const row = rowDiv(t.host, 12)!;
      const top = stylePx(row, 'top');
      const cell = getCellDiv(t.host, 'body', 'center', 12, 0);

      await scrollTo(t.host, 11 * ROW);

      expect(probeOf(t.host, 12)).toBe(element);
      expect(element.isConnected).toBe(true);
      expect(rowDiv(t.host, 12)).toBe(row);
      expect(getCellDiv(t.host, 'body', 'center', 12, 0)).toBe(cell);
      expect(stylePx(row, 'top')).toBe(top - ROW);
    });

    it('one step builds only the cells of the rows that come into view – no header cells, 1 render', async () => {
      for (const rowCount of [10_000, 1_000_000]) {
        const probe = new ProbeRenderer();
        const t = await mount(createModel({ rows: rowCount, probe }), direction);
        await scrollTo(t.host, 10 * ROW);
        const before = new Set(rowIndexes(t.host));
        const renders = countRenders(t.scope);
        const cells = countCellBuilds(t.host);
        probe.calls.length = 0;

        await scrollTo(t.host, 11 * ROW);

        const fresh = rowIndexes(t.host).filter(i => !before.has(i));
        expect(fresh.length).toBeGreaterThan(0);
        expect(fresh.length).toBeLessThan(before.size);
        expect(renders.count()).toBe(1);
        expect(cells.count()).toBe(fresh.length * 3);
        expect(probe.calls).toEqual(fresh.map(i => `body ${i}/1`));
        t.destroy();
      }
    });

    it('the cleanup function runs once when the row leaves the view – never for a row that stays', async () => {
      const probe = new ProbeRenderer();
      const t = await mount(createModel({ probe }), direction);
      await scrollTo(t.host, 10 * ROW);
      const before = rowIndexes(t.host);
      probe.cleanups.length = 0;

      await scrollTo(t.host, 11 * ROW);
      const after = rowIndexes(t.host);
      const left = before.filter(i => !after.includes(i));
      expect(left.length).toBeGreaterThan(0);
      expect(probe.cleanups).toEqual(left.map(i => `body ${i}/1`));

      probe.cleanups.length = 0;
      await scrollTo(t.host, 500 * ROW);
      expect(probe.cleanups.slice().sort()).toEqual(after.map(i => `body ${i}/1`).sort());
    });

    it('an <input> in a cell keeps focus and caret while its row is visible', async () => {
      const probe = new ProbeRenderer('input');
      const t = await mount(createModel({ probe }), direction);
      await scrollTo(t.host, 10 * ROW);
      const input = probeOf(t.host, 14) as HTMLInputElement;
      input.focus();
      input.setSelectionRange(2, 4);
      expect(document.activeElement).toBe(input);

      await scrollTo(t.host, 11 * ROW);
      await scrollTo(t.host, 12 * ROW);

      expect(document.activeElement).toBe(input);
      expect(input.isConnected).toBe(true);
      expect([input.selectionStart, input.selectionEnd]).toEqual([2, 4]);
    });

    it('a jump far away: no row stays, nothing old in the DOM, all cleanups ran', async () => {
      const probe = new ProbeRenderer();
      const t = await mount(createModel({ rows: 10_000, probe }), direction);
      await scrollTo(t.host, 10 * ROW);
      const before = rowIndexes(t.host);
      const element = probeOf(t.host, 12);
      const cleanedBefore = probe.cleanups.length;

      await scrollTo(t.host, 5_000 * ROW);

      const after = rowIndexes(t.host);
      expect(element.isConnected).toBe(false);
      expect(after.some(i => before.includes(i))).toBe(false);
      expect(after.length).toBeLessThanOrEqual(before.length + 1);
      expect(probe.cleanups.slice(cleanedBefore).sort()).toEqual(before.map(i => `body ${i}/1`).sort());
      expect(probe.calls.length - probe.cleanups.length).toBe(after.length); // only the rows in view are alive
    });

    it('many steps: only the rows in view are in the DOM (nothing piles up), rows are in index order', async () => {
      const probe = new ProbeRenderer();
      const t = await mount(createModel({ probe, fixedLeft: 1, columns: 4 }), direction);
      const max = rowIndexes(t.host).length + 1;
      for (const top of [5, 40, 75, 110, 300, 290, 250, 100, 60, 61, 2_000, 1_990, 1_960, 1_995]) {
        await scrollTo(t.host, top);
        for (const side of ['center', 'west'] as const) {
          const indexes = rowIndexes(t.host, side);
          expect(indexes.length).toBeLessThanOrEqual(max);
          expect(indexes, `${side} rows at ${top}`).toEqual(indexes.slice().sort((a, b) => a - b));
          expect(new Set(indexes).size).toBe(indexes.length);
        }
      }
      // every cell that was built and is not in the DOM any more was cleaned up – once
      expect(probe.calls.length - probe.cleanups.length).toBe(t.host.querySelectorAll('.probe').length);
      expect(new Set(probe.cleanups.map((key, i) => `${key}#${probe.cleanups.slice(0, i).filter(k => k === key).length}`)).size)
        .toBe(probe.cleanups.length);
    });

    it('scrolling up puts the new rows before the kept ones (DOM order = row order)', async () => {
      const t = await mount(createModel(), direction);
      await scrollTo(t.host, 20 * ROW);
      const kept = rowDiv(t.host, 22)!;
      await scrollTo(t.host, 18 * ROW);
      expect(rowDiv(t.host, 22)).toBe(kept);
      const indexes = rowIndexes(t.host);
      expect(indexes[0]).toBe(18);
      expect(indexes).toEqual(indexes.slice().sort((a, b) => a - b));
    });

    it('the header is not built again by a vertical step', async () => {
      const t = await mount(createModel(), direction);
      await scrollTo(t.host, 10 * ROW);
      const headerCell = getCellDiv(t.host, 'header', 'center', 0, 1);
      await scrollTo(t.host, 11 * ROW);
      expect(getCellDiv(t.host, 'header', 'center', 0, 1)).toBe(headerCell);
      expect(headerCell.isConnected).toBe(true);
    });

    it('a horizontal step: the fixed columns keep their cells, the center is built for the new columns', async () => {
      const probe = new ProbeRenderer();
      const t = await mount(createModel({ columns: 30, fixedLeft: 1, fixedRight: 1, probe, probeColumn: 0 }), direction);
      await scrollTo(t.host, 10 * ROW, 0);
      const west = probeOf(t.host, 12);
      const east = getCellDiv(t.host, 'body', 'east', 12, 29);
      const centerRow = rowDiv(t.host, 12)!;

      await scrollTo(t.host, 10 * ROW, 450);

      expect(probeOf(t.host, 12)).toBe(west);
      expect(getCellDiv(t.host, 'body', 'east', 12, 29)).toBe(east);
      expect(rowDiv(t.host, 12)).toBe(centerRow); // the row div stays, its cells are the columns in view now
      expect(centerRow.querySelector('[data-col-index="1"]')).toBeNull();
      expect(centerRow.querySelector('[data-col-index="6"]')).not.toBeNull();
    });

    it('the scroll API keeps rows like the scroll bar (scrollToPixel, scrollToIndex, ensureRowIsVisible)', async () => {
      const probe = new ProbeRenderer();
      const t = await mount(createModel({ probe }), direction);
      t.api.scrollToPixel(0, 10 * ROW);
      await nextFrame();
      const element = probeOf(t.host, 14);
      t.api.scrollToPixel(0, 11 * ROW);
      await nextFrame();
      expect(probeOf(t.host, 14)).toBe(element);
      t.api.scrollToIndex(-1, 12);
      await nextFrame();
      expect(probeOf(t.host, 14)).toBe(element);
      const last = rowIndexes(t.host).pop()!;
      t.api.ensureRowIsVisible(last + 1);
      await nextFrame();
      expect(probeOf(t.host, 16)).toBe(probeOf(t.host, 16));
      expect(element.isConnected).toBe(rowIndexes(t.host).includes(14));
    });

    it('keepCellsOnScroll: false builds every cell in every pass (as before 1.1.120)', async () => {
      const probe = new ProbeRenderer();
      const t = await mount(createModel({ probe }), direction, { keepCellsOnScroll: false });
      await scrollTo(t.host, 10 * ROW);
      const element = probeOf(t.host, 12);
      const cells = countCellBuilds(t.host);
      await scrollTo(t.host, 11 * ROW);
      expect(probeOf(t.host, 12)).not.toBe(element);
      expect(cells.count()).toBe(t.host.querySelectorAll('.ge-table-col-div').length);
    });

    it('a renderer that throws in a scroll step: the next pass builds every row (no half-built row is kept)', async () => {
      let armed = false;
      const probe = new ProbeRenderer();
      const throwing: CellRendererIf = {
        render(cell, rowIndex, columnIndex, areaIdent, areaModel, value, domService) {
          if (armed) throw new Error('renderer failed');
          return probe.render(cell, rowIndex, columnIndex, areaIdent, areaModel, value);
        },
      };
      const t = await mount(createModel({ probe: throwing }), direction);
      await scrollTo(t.host, 10 * ROW);
      const kept = probeOf(t.host, 14);
      armed = true;
      viewportOf(t.host).scrollTop = 12 * ROW;
      expect(() => t.scope.onViewportScroll()).toThrow('renderer failed');
      armed = false;
      viewportOf(t.host).scrollTop = 13 * ROW;
      t.scope.onViewportScroll();
      const rows = rowIndexes(t.host);
      expect(rows[0]).toBe(13);
      for (const index of rows) {
        expect(rowDiv(t.host, index)!.querySelectorAll('.probe'), `row ${index}`).toHaveLength(1);
        expect(rowDiv(t.host, index)!.querySelectorAll('.ge-table-col-div'), `row ${index}`).toHaveLength(3);
      }
      expect(probeOf(t.host, 14)).not.toBe(kept); // everything was built again
      await nextFrame();
    });

    it('destroy() calls the cleanup of every cell that is still there – once', async () => {
      const probe = new ProbeRenderer();
      const t = await mount(createModel({ probe }), direction);
      await scrollTo(t.host, 10 * ROW);
      await scrollTo(t.host, 11 * ROW);
      t.destroy();
      expect(probe.cleanups.slice().sort()).toEqual(probe.calls.slice().sort());
    });

    it('a DOM service without insertBefore (an own DomServiceIf written before 1.1.120) works', async () => {
      const simple = new SimpleDomService();
      const old: DomServiceIf = {
        setStyle: (el, style, value) => simple.setStyle(el, style, value),
        addClass: (div, clazz) => simple.addClass(div as HTMLDivElement, clazz),
        removeClass: (div, clazz) => simple.removeClass(div as HTMLDivElement, clazz),
        createElement: <T>(ele: string) => simple.createElement<T>(ele),
        createText: text => simple.createText(text),
        appendText: (parent, text) => simple.appendText(parent, text),
        appendChild: (parent, child) => simple.appendChild(parent, child),
        setAttribute: (ele, key, value) => simple.setAttribute(ele, key, value),
      };
      const host = document.createElement('div');
      host.style.cssText = 'position:relative; width:800px; height:500px;';
      document.body.appendChild(host);
      extraHosts.push(host);
      const scope = new TableScope(host, createModel(), old, { ...new TableOptions(), direction }, new EventAdapter());
      scope.firstInit();
      await settle();
      await scrollTo(host, 20 * ROW);
      const kept = rowDiv(host, 22)!;
      await scrollTo(host, 18 * ROW);
      expect(rowDiv(host, 22)).toBe(kept);
      const indexes = rowIndexes(host);
      expect(indexes).toEqual(indexes.slice().sort((a, b) => a - b));
      scope.getApi().destroy();
    });
  });

  describe('everything else builds as before', () => {

    it('NOTE: a value changed in the model without repaint() shows when the row is built again – repaint() shows it at once', async () => {
      const model = createModel();
      const t = await mount(model, direction);
      await scrollTo(t.host, 10 * ROW);
      const row = t.api.getBodyModel().getRowByIndex(12) as DataRow;
      row['c0'] = 'changed';
      // NOTE: before 1.1.120 the next scroll step showed the value (every pass built every cell). Now the row keeps
      // its cells while it is visible: the app has to say that data changed (repaint, updateCells).
      await scrollTo(t.host, 11 * ROW);
      expect(getCellDiv(t.host, 'body', 'center', 12, 0).textContent).toBe('r12c0');
      t.api.repaint();
      expect(getCellDiv(t.host, 'body', 'center', 12, 0).textContent).toBe('changed');
      // … and it is there again after the row left and came back
      row['c0'] = 'again';
      await scrollTo(t.host, 100 * ROW);
      await scrollTo(t.host, 11 * ROW);
      expect(getCellDiv(t.host, 'body', 'center', 12, 0).textContent).toBe('again');
    });

    it('repaint() builds every cell again (elements are new, cleanups ran)', async () => {
      const probe = new ProbeRenderer();
      const t = await mount(createModel({ probe }), direction);
      await scrollTo(t.host, 10 * ROW);
      const element = probeOf(t.host, 12);
      const rows = rowIndexes(t.host);
      probe.cleanups.length = 0;
      t.api.repaint();
      expect(probeOf(t.host, 12)).not.toBe(element);
      expect(element.isConnected).toBe(false);
      expect(probe.cleanups).toEqual(rows.map(i => `body ${i}/1`));
    });

    it('updateCells(): the cell shows the new value, the cleanup of the replaced content runs at once, a scroll step keeps it', async () => {
      const probe = new ProbeRenderer();
      const t = await mount(createModel({ probe }), direction);
      await scrollTo(t.host, 10 * ROW);
      probe.cleanups.length = 0;
      t.api.updateCells([{ area: 'body', rowIndex: 12, columnIndex: 1, value: 'Updated', cssClasses: {} }]);
      expect(probeOf(t.host, 12).textContent).toBe('Updated');
      expect(probe.cleanups).toEqual(['body 12/1']);
      const element = probeOf(t.host, 12);
      t.api.updateCells([{ area: 'body', rowIndex: 12, columnIndex: 1, value: 'Again', cssClasses: {} }]);
      expect(probe.cleanups).toEqual(['body 12/1', 'body 12/1']);
      expect(element.isConnected).toBe(false);
      const second = probeOf(t.host, 12);
      probe.cleanups.length = 0;
      await scrollTo(t.host, 11 * ROW);
      expect(probeOf(t.host, 12)).toBe(second);
      expect(second.textContent).toBe('Again');
      await scrollTo(t.host, 100 * ROW);
      expect(probe.cleanups.filter(key => key === 'body 12/1')).toHaveLength(1);
    });

    it.each([
      ['repaint()', (t: MountedTable) => t.api.repaint()],
      ['repaintHard()', (t: MountedTable) => t.api.repaintHard()],
      ['setRows() + repaintHard()', (t: MountedTable) => {
        t.api.setRows(createDataRows(500, 3, 'n'));
        t.api.repaintHard();
      }],
      ['setRows() without a repaint (the next step shows the new rows, as before)', (t: MountedTable) => {
        t.api.setRows(createDataRows(500, 3, 'n'));
      }],
      ['removeRows() without a repaint', (t: MountedTable) => {
        t.api.removeRows([t.api.getBodyModel().getRowByIndex(11)]);
      }],
      ['updateCells() with repaintAll', (t: MountedTable) => t.api.updateCells([{ area: 'body', rowIndex: 13, columnIndex: 2, value: 'X', cssClasses: {} }], true)],
      ['sort()', (t: MountedTable) => t.api.sort((a: DataRow, b: DataRow) => (a['c0'] < b['c0'] ? 1 : -1))],
      ['a filter', (t: MountedTable) => {
        t.scope.tableOptions.externalFilterFunction = (row: DataRow) => row['c0'].includes('1');
        t.api.externalFilterChanged();
      }],
      ['setColumnWidth()', (t: MountedTable) => t.api.setColumnWidth(1, 180)],
      ['setColumnVisible(false)', (t: MountedTable) => t.api.setColumnVisible(0, false)],
      ['appendRows()', (t: MountedTable) => { t.api.appendRows(createDataRows(40, 3, 'a')); }],
      ['a selection through the model (no repaint)', (t: MountedTable) => {
        t.scope.selectionModel()?.addSelection(new CellRange(13, 0, 14, 1));
      }],
      ['a focus through the model (no repaint)', (t: MountedTable) => {
        t.scope.focusModel()?.setFocus(14, 2);
      }],
      ['a new host size', (t: MountedTable) => { t.host.style.height = '380px'; t.host.style.width = '640px'; }],
    ])('after %s the table is the same as one that builds everything', async (label, step) => {
      const p = await mountPair(direction, () => ({
        model: createModel({ probe: new ProbeRenderer() }),
        tableOptions: { getSelectionModel: sharedModel(() => new SelectionModel('range', 'multi')) },
      }));
      await p.scroll(10 * ROW);
      p.expectSame('start');
      p.both(step);
      await settle();
      p.expectSame(`after ${label}`);
      await p.scroll(11 * ROW);
      p.expectSame(`one row after ${label}`);
      await p.scroll(9 * ROW + 7);
      p.expectSame(`back after ${label}`);
      await p.scroll(0);
      p.expectSame(`top after ${label}`);
    });

    it('rows appended behind the view (no render): the row that was the last one loses its end line with the next step', async () => {
      const p = await mountPair(direction, () => ({ model: createModel({ rows: 30 }) }));
      await p.scroll(100_000); // the end
      p.expectSame('at the end');
      p.both(t => { t.api.appendRows(createDataRows(200, 3, 'a'), { follow: false }); });
      await nextFrame();
      await p.scroll(viewportOf(p.keep.host).scrollTop + 10);
      p.expectSame('after appendRows without follow + a step');
      await p.scroll(viewportOf(p.keep.host).scrollTop + ROW);
      p.expectSame('one more row');
    });

    it('a body with col-/rowspans is built completely by every step (span cells lie outside the rows)', async () => {
      class SpanBody extends AreaModelObjectArrayWithColumndefs<DataRow> {
        override getColspanAt(rowIndex: number, columnIndex: number): number {
          return rowIndex % 5 === 2 && columnIndex === 1 ? 2 : 0;
        }
      }

      const create = () => {
        const columnDefs = createColumnDefs(4);
        return TableFactory.createTableModel({
          bodyAreaModel: new SpanBody('body', createDataRows(200, 4), columnDefs, ROW),
          columnDefs,
        });
      };
      const t = await mount(create(), direction);
      await scrollTo(t.host, 10 * ROW);
      const cell = getCellDiv(t.host, 'body', 'center', 14, 0);
      await scrollTo(t.host, 11 * ROW);
      expect(getCellDiv(t.host, 'body', 'center', 14, 0)).not.toBe(cell);

      const p = await mountPair(direction, () => ({ model: create() }));
      for (const top of SCROLL_STEPS.slice(0, 6)) {
        await p.scroll(top);
        p.expectSame(`spans at ${top}`);
      }
    });
  });

  describe('the same DOM as a table that builds everything in every pass', () => {

    it('a plain table – steps up and down, jumps, selection and focus', async () => {
      const p = await mountPair(direction, () => ({
        model: createModel({ rows: 2_000, probe: new ProbeRenderer() }),
        tableOptions: {
          getSelectionModel: sharedModel(() => new SelectionModel('row', 'multi')),
          getFocusModel: sharedModel(() => new FocusModel('cell')),
        },
      }));
      p.both(t => {
        t.scope.selectionModel()!.addSelection(new CellRange(12, 0, 13, 2));
        t.scope.focusModel()!.setFocus(13, 1);
        t.api.repaint();
      });
      for (const top of SCROLL_STEPS) {
        await p.scroll(top);
        p.expectSame(`at ${top}`);
      }
    });

    it('fixed columns on both sides, row numbers, many columns – vertical and horizontal steps', async () => {
      const p = await mountPair(direction, () => ({
        model: createModel({ rows: 2_000, columns: 30, fixedLeft: 1, fixedRight: 1, rowNumbers: true, probe: new ProbeRenderer() }),
      }));
      const steps: Array<[number, number]> = [[340, 0], [374, 0], [374, 120], [374, 130], [408, 130], [408, 900], [391, 900],
        [3_000, 0], [2_966, 50], [0, 0], [17, 2_000], [51, 2_000]];
      for (const [top, left] of steps) {
        await p.scroll(top, left);
        p.expectSame(`at ${top}/${left}`);
      }
    });

    it('variable row heights', async () => {
      class Heights extends AreaModelObjectArrayWithColumndefs<DataRow> {
        override getRowHeight(rowIndex: number): number {
          return rowIndex % 3 === 0 ? 50 : 22;
        }
      }

      const p = await mountPair(direction, () => {
        const columnDefs = createColumnDefs(3, new ProbeRenderer());
        return {
          model: TableFactory.createTableModel({
            bodyAreaModel: new Heights('body', createDataRows(1_000, 3), columnDefs, ROW), columnDefs,
          }),
        };
      });
      for (const top of SCROLL_STEPS) {
        await p.scroll(top);
        p.expectSame(`at ${top}`);
      }
      const kept = rowDiv(p.keep.host, 4)!;
      await p.scroll(90);
      expect(rowDiv(p.keep.host, 4)).toBe(kept);
      p.expectSame('one more step');
    });

    it('open detail rows (master/detail)', async () => {
      const p = await mountPair(direction, () => ({
        model: createOrderModel(createOrders(200), 1),
        tableOptions: {
          masterDetail: { detailHeight: 90, detailRenderer: (el: HTMLElement, order: { id: number }) => { el.textContent = `detail ${order.id}`; } },
        },
      }));
      p.both(t => {
        t.api.setDetailExpanded(3, true);
        t.api.setDetailExpanded(12, true);
      });
      await nextFrame();
      const layer = (t: MountedTable) => Array.from(t.host.querySelectorAll<HTMLElement>('.ge-table-detail-layer > .ge-table-detail-row'))
        .map(row => `${row.textContent}@${row.style.top}/${row.classList.contains('ge-table-detail-row-parked')}`).join('|');
      for (const top of [0, 20, 54, 88, 150, 400, 366, 100, 66, 0]) {
        await p.scroll(top);
        p.expectSame(`at ${top}`);
        expect(layer(p.keep), `details at ${top}`).toBe(layer(p.plain));
      }
    });

    it('a row grouping (tree rows)', async () => {
      const p = await mountPair(direction, () => {
        const rows = Array.from({ length: 600 }, (_, i) => ({ id: i, region: 'Region ' + (i % 7), amount: i * 3 }));
        return {
          model: RowGroupFactory.createTableModel({
            rows, groupBy: ['region'], aggregations: { amount: 'sum' },
            columnDefs: [
              ColumnDef.create({ property: 'id', headerLabel: 'Id', width: px100 }),
              ColumnDef.create({ property: 'region', headerLabel: 'Region', width: px100 }),
              ColumnDef.create({ property: 'amount', headerLabel: 'Amount', width: px100 }),
            ],
          }),
        };
      });
      for (const top of SCROLL_STEPS.slice(0, 10)) {
        await p.scroll(top);
        p.expectSame(`at ${top}`);
      }
    });

    it('a cover grid: tiles with <img> keep their element', async () => {
      const create = () => {
        const tiles = new ProbeRenderer('img');
        const books = Array.from({ length: 400 }, (_, i) => 'Book ' + i);
        const model = CoverGridFactory.createCoverGridModel(books, tiles, 150, 200);
        return { model, tableOptions: CoverGridFactory.createCoverGridDefaultOptions(200) };
      };
      const p = await mountPair(direction, create, { width: 620 });
      for (const top of [0, 200, 230, 430, 400, 5_000, 4_800, 0]) {
        await p.scroll(top);
        p.expectSame(`at ${top}`);
      }
      await p.scroll(200);
      const img = p.keep.host.querySelector<HTMLImageElement>('.ge-table-row-div[data-row-index="2"] img')!;
      await p.scroll(400);
      expect(p.keep.host.querySelector('.ge-table-row-div[data-row-index="2"] img')).toBe(img);
      expect(img.isConnected).toBe(true);
    });
  });

  describe('accessibility', () => {

    it('aria-activedescendant stays while the focused row is visible and goes when it leaves', async () => {
      const fm = new FocusModel('cell');
      const t = await mount(createModel(), direction, { getFocusModel: () => fm });
      await scrollTo(t.host, 10 * ROW);
      fm.setFocus(14, 1);
      t.api.repaint();
      const id = t.host.getAttribute('aria-activedescendant')!;
      const cell = getCellDiv(t.host, 'body', 'center', 14, 1);
      expect(cell.id).toBe(id);

      await scrollTo(t.host, 11 * ROW);
      expect(t.host.getAttribute('aria-activedescendant')).toBe(id);
      expect(document.getElementById(id)).toBe(cell);

      await scrollTo(t.host, 100 * ROW);
      expect(t.host.hasAttribute('aria-activedescendant')).toBe(false);

      await scrollTo(t.host, 11 * ROW);
      expect(document.getElementById(t.host.getAttribute('aria-activedescendant')!))
        .toBe(getCellDiv(t.host, 'body', 'center', 14, 1));
    });

    it('no axe violations after scrolling with kept rows', async () => {
      const fm = new FocusModel('cell');
      const t = await mount(createModel({ fixedLeft: 1, columns: 5, rowNumbers: true }), direction,
        { getFocusModel: () => fm, ariaLabel: 'Orders' });
      fm.setFocus(14, 2);
      t.api.repaint();
      await scrollTo(t.host, 10 * ROW);
      await scrollTo(t.host, 11 * ROW);
      await scrollTo(t.host, 9 * ROW);
      expect(await axeViolations(t.host)).toEqual([]);
    });
  });

  describe('repaints that were asked for but did not run yet', () => {

    it('focusFrame "keyboard": a key, then a scroll step before the scheduled repaint – the frame is there', async () => {
      const fm = new FocusModel('cell');
      const t = await mount(createModel(), direction, { getFocusModel: () => fm, focusFrame: 'keyboard' });
      fm.setFocus(5, 1);
      t.api.repaint();
      expect(t.host.querySelectorAll('.ge-table-focus-border')).toHaveLength(0);
      t.host.dispatchEvent(new KeyboardEvent('keydown', { key: 'F9', bubbles: true })); // the frame is due now
      viewportOf(t.host).scrollTop = ROW;
      t.scope.onViewportScroll(); // the scroll step comes first and cancels the scheduled repaint
      expect(t.host.querySelectorAll('.ge-table-focus-border').length).toBeGreaterThan(0);
      await settle();
      expect(t.host.querySelectorAll('.ge-table-focus-border').length).toBeGreaterThan(0);
    });

    it('a click, then the button pressed again and a scroll step: focus and selection of the click are drawn', async () => {
      const fm = new FocusModel('cell');
      const sm = new SelectionModel('row', 'single');
      const t = await mount(createModel(), direction, { getFocusModel: () => fm, getSelectionModel: () => sm });
      const target = getCellDiv(t.host, 'body', 'center', 4, 1);
      target.dispatchEvent(new MouseEvent('mousedown', { bubbles: true, detail: 1, buttons: 1 }));
      target.dispatchEvent(new MouseEvent('mouseup', { bubbles: true, detail: 1 }));
      target.dispatchEvent(new MouseEvent('click', { bubbles: true, detail: 1 }));   // schedules the repaint (1 ms)
      expect(fm.getFocus()).toEqual([4, 1]);
      target.dispatchEvent(new MouseEvent('mousedown', { bubbles: true, detail: 2, buttons: 1 })); // holds it back
      viewportOf(t.host).scrollTop = ROW;
      t.scope.onViewportScroll();
      const cell = getCellDiv(t.host, 'body', 'center', 4, 1);
      expect(cell.classList.contains('ge-table-body-center-selected-range')).toBe(true);
      expect(rowDiv(t.host, 4)!.querySelectorAll('.ge-table-focus-border').length).toBeGreaterThan(0);
      cell.dispatchEvent(new MouseEvent('mouseup', { bubbles: true, detail: 2 }));
      await settle();
    });

    it('a write that repaints after the click (deferred), then a scroll step: the new value is drawn', async () => {
      const t = await mount(createModel(), direction);
      await scrollTo(t.host, 10 * ROW);
      const row = t.api.getBodyModel().getRowByIndex(12) as DataRow;
      row['c0'] = 'written';
      t.scope.debounceRepaint();          // "data changed, repaint soon" (an editor that commits on a mouse click)
      viewportOf(t.host).scrollTop = 11 * ROW;
      t.scope.onViewportScroll();
      expect(getCellDiv(t.host, 'body', 'center', 12, 0).textContent).toBe('written');
      await settle();
    });
  });

  describe('selection and focus are drawn on the kept rows – no cell is built', () => {

    async function mountSelectable(tableOptions: Partial<TableOptionsIf> = {}) {
      const probe = new ProbeRenderer();
      const fm = new FocusModel('cell');
      const sm = new SelectionModel('row', 'single');
      const t = await mount(createModel({ probe }), direction,
        { getFocusModel: () => fm, getSelectionModel: () => sm, ...tableOptions });
      return { ...t, probe, fm, sm };
    }

    async function click(host: HTMLElement, row: number, col: number) {
      await userEvent.click(getCellDiv(host, 'body', 'center', row, col));
      await settle();
    }

    const isSelected = (host: HTMLElement, row: number) =>
      getCellDiv(host, 'body', 'center', row, 0).classList.contains('ge-table-body-center-selected-range');

    it('a click: selection and focus move – every row keeps its cells (also the clicked one and the one that was selected), the header too', async () => {
      const t = await mountSelectable();
      await click(t.host, 3, 0);
      const was = probeOf(t.host, 3);
      const clicked = probeOf(t.host, 6);
      const other = probeOf(t.host, 5);
      const headerCell = getCellDiv(t.host, 'header', 'center', 0, 1);
      const cells = countCellBuilds(t.host);
      t.probe.calls.length = 0;
      t.probe.cleanups.length = 0;

      await click(t.host, 6, 0);

      expect(isSelected(t.host, 6)).toBe(true);
      expect(isSelected(t.host, 3)).toBe(false);
      expect(rowDiv(t.host, 6)!.querySelectorAll('.ge-table-focus-border')).toHaveLength(4);
      expect(rowDiv(t.host, 3)!.querySelectorAll('.ge-table-focus-border')).toHaveLength(0);
      expect(rowDiv(t.host, 6)!.getAttribute('aria-selected')).toBe('true');
      expect(rowDiv(t.host, 3)!.getAttribute('aria-selected')).toBe('false');
      expect([probeOf(t.host, 3), probeOf(t.host, 6), probeOf(t.host, 5)]).toEqual([was, clicked, other]);
      expect(probeOf(t.host, 6)).toBe(clicked);
      expect(getCellDiv(t.host, 'header', 'center', 0, 1)).toBe(headerCell);
      expect(cells.count()).toBe(0);
      expect(t.probe.calls).toEqual([]);
      expect(t.probe.cleanups).toEqual([]);
      const active = getCellDiv(t.host, 'body', 'center', 6, 0);
      expect(t.host.getAttribute('aria-activedescendant')).toBe(active.id);
      expect(t.host.querySelectorAll('.ge-table-col-div[id]')).toHaveLength(1); // only the active cell has an id
    });

    it('a model that marks the selected row with a class of its own (getCustomClassesAt): that row is built again', async () => {
      const sm = new SelectionModel('row', 'single');
      const fm = new FocusModel('cell');
      class Marked extends AreaModelObjectArrayWithColumndefs<DataRow> {
        override getCustomClassesAt(rowIndex: number, columnIndex: number): string[] {
          const ret = super.getCustomClassesAt(rowIndex, columnIndex);
          if (sm.isSelected(rowIndex, columnIndex)) ret.push('my-selected');
          return ret;
        }
      }

      const probe = new ProbeRenderer();
      const columnDefs = createColumnDefs(3, probe);
      const model = TableFactory.createTableModel({ bodyAreaModel: new Marked('body', createDataRows(200, 3), columnDefs, ROW), columnDefs });
      const t = await mount(model, direction, { getFocusModel: () => fm, getSelectionModel: () => sm });
      await click(t.host, 3, 0);
      expect(getCellDiv(t.host, 'body', 'center', 3, 2).classList.contains('my-selected')).toBe(true);
      const other = probeOf(t.host, 5);
      const cells = countCellBuilds(t.host);
      await click(t.host, 6, 0);
      expect(getCellDiv(t.host, 'body', 'center', 6, 2).classList.contains('my-selected')).toBe(true);
      expect(getCellDiv(t.host, 'body', 'center', 3, 2).classList.contains('my-selected')).toBe(false);
      expect(probeOf(t.host, 5)).toBe(other);
      expect(cells.count()).toBe(2 * 3); // the two rows whose classes changed
    });

    it('arrow down: the focus frame moves, no cell is built – when the table scrolls to show the row, only the new row', async () => {
      const t = await mountSelectable();
      await click(t.host, 3, 0);
      const other = probeOf(t.host, 8);
      const target = probeOf(t.host, 4);
      const cells = countCellBuilds(t.host);

      await userEvent.keyboard('{ArrowDown}');
      await settle();
      expect(t.fm.getFocus()).toEqual([4, 0]);
      expect(rowDiv(t.host, 4)!.querySelectorAll('.ge-table-focus-border')).toHaveLength(4);
      expect(rowDiv(t.host, 3)!.querySelectorAll('.ge-table-focus-border')).toHaveLength(0);
      expect(probeOf(t.host, 8)).toBe(other);
      expect(probeOf(t.host, 4)).toBe(target);
      expect(cells.count()).toBe(0);

      // down to the edge and beyond: the table scrolls, rows that stay keep their cells
      const last = t.api.getLastFullVisibleRowIndex();
      for (let row = 4; row < last; row++) {
        await userEvent.keyboard('{ArrowDown}');
      }
      await settle();
      expect(t.fm.getFocus()).toEqual([last, 0]);
      const stays = probeOf(t.host, last - 3);
      cells.reset();
      await userEvent.keyboard('{ArrowDown}');
      await settle();
      expect(t.fm.getFocus()).toEqual([last + 1, 0]);
      expect(t.api.getLastFullVisibleRowIndex()).toBe(last + 1);
      expect(probeOf(t.host, last - 3)).toBe(stays);
      expect(cells.count()).toBeGreaterThan(0);
      expect(cells.count()).toBeLessThanOrEqual(2 * 3); // only the row(s) that came into view
    });

    it('Shift+arrow (range selection): the selection grows, no cell is built', async () => {
      const probe = new ProbeRenderer();
      const fm = new FocusModel('cell');
      const sm = new SelectionModel('range', 'multi');
      const t = await mount(createModel({ probe }), direction,
        { getFocusModel: () => fm, getSelectionModel: () => sm, editing: {} });
      await click(t.host, 3, 0);
      const other = probeOf(t.host, 8);
      const cells = countCellBuilds(t.host);
      await userEvent.keyboard('{Shift>}{ArrowDown}{/Shift}');
      await settle();
      expect(sm.isSelected(4, 0)).toBe(true);
      expect(getCellDiv(t.host, 'body', 'center', 4, 0).classList.contains('ge-table-body-center-selected-range')).toBe(true);
      expect(probeOf(t.host, 8)).toBe(other);
      expect(cells.count()).toBe(0);
    });

    it('the same DOM as a table that builds everything: clicks, arrow keys, header focus', async () => {
      const p = await mountPair(direction, () => ({
        model: createModel({ probe: new ProbeRenderer(), fixedLeft: 1, columns: 5 }),
        tableOptions: {
          getSelectionModel: sharedModel(() => new SelectionModel('range', 'multi')),
          getFocusModel: sharedModel(() => new FocusModel('cell')),
        },
      }));
      const press = async (key: string, label: string) => {
        for (const t of [p.keep, p.plain]) {
          t.host.focus();
          await userEvent.keyboard(key);
        }
        await settle();
        p.expectSame(label);
      };
      for (const t of [p.keep, p.plain]) {
        await userEvent.click(getCellDiv(t.host, 'body', 'center', 2, 2));
      }
      await settle();
      p.expectSame('click 2/2');
      await press('{ArrowDown}', 'down');
      await press('{ArrowRight}', 'right');
      await press('{ArrowUp}{ArrowUp}{ArrowUp}', 'up to row 0');
      await press('{ArrowUp}', 'into the header');
      await press('{ArrowRight}', 'header right');
      await press('{ArrowDown}', 'back into the body');
      await press('{PageDown}', 'page down');
      await press('{ArrowDown}{ArrowDown}', 'down twice');
      await press('{Home}', 'home');
      for (const t of [p.keep, p.plain]) {
        await userEvent.click(getCellDiv(t.host, 'body', 'west', t.api.getFirstFullVisibleRowIndex() + 2, 0));
      }
      await settle();
      p.expectSame('click in the fixed column');
    });

    it('a cover grid: arrow keys move the focus, the other tiles keep their <img>', async () => {
      const tiles = new ProbeRenderer('img');
      const books = Array.from({ length: 200 }, (_, i) => 'Book ' + i);
      const model = CoverGridFactory.createCoverGridModel(books, tiles, 150, 200);
      const t = await mount(model, direction,
        { ...CoverGridFactory.createCoverGridDefaultOptions(200), focusFrame: 'always' }, { width: 620 });
      await realMouse.moveTo(getCellDiv(t.host, 'body', 'center', 0, 0));
      await realMouse.click();
      await settle();
      expect(t.scope.focusModel()!.getFocus()).toEqual([0, 0]);
      const img = t.host.querySelector('.ge-table-row-div[data-row-index="1"] img')!;
      tiles.calls.length = 0;
      await userEvent.keyboard('{ArrowRight}');
      await settle();
      expect(t.scope.focusModel()!.getFocus()).toEqual([0, 1]);
      expect(t.host.querySelector('.ge-table-row-div[data-row-index="1"] img')).toBe(img);
      expect(tiles.calls).toEqual([]); // no tile was built: the frame moved
    });
  });
});

// Found by the review of the change (01.12.2026): places where "the next render pass builds everything" used to heal
// or refresh something, and a pass that keeps rows did not.
describe.each(DIRECTIONS)('kept rows: what a full pass used to do on the side (%s)', direction => {

  it.each([true, false])('an open in-cell editor gets the focus back after a click on another cell (keepCellsOnScroll: %s)', async keepCellsOnScroll => {
    const fm = new FocusModel('cell');
    const sm = new SelectionModel('range', 'multi');
    const columnDefs = [0, 1, 2].map(c => ColumnDef.create({ property: 'c' + c, headerLabel: 'C' + c, width: px100, editable: TrueFn }));
    const model = TableFactory.createTableModel({ rows: createDataRows(100, 3), columnDefs });
    const t = await mount(model, direction, {
      keepCellsOnScroll, getFocusModel: () => fm, getSelectionModel: () => sm, getEditRenderer: () => new InputCellRenderer(),
    });
    await userEvent.dblClick(getCellDiv(t.host, 'body', 'center', 3, 1));
    await settle();
    const editor = () => getCellDiv(t.host, 'body', 'center', 3, 1).querySelector('input');
    expect(editor()).not.toBeNull();
    expect(document.activeElement).toBe(editor());

    await userEvent.click(getCellDiv(t.host, 'body', 'center', 6, 2)); // the text was not changed: the editor stays open
    await settle();

    expect(editor()).not.toBeNull();
    expect(document.activeElement).toBe(editor()); // typing and Escape go to the editor (the grid ignores arrows while editing)
  });

  it('a model that marks the active row with a class: every side of both rows follows (fixed column, cell selection)', async () => {
    const p = await mountPair(direction, () => {
      const fm = new FocusModel('cell');
      class ActiveRow extends AreaModelObjectArrayWithColumndefs<DataRow> {
        override getCustomClassesAt(rowIndex: number, columnIndex: number): string[] {
          const ret = super.getCustomClassesAt(rowIndex, columnIndex);
          if (fm.getFocus()[0] === rowIndex) ret.push('my-active-row');
          if (fm.getFocus()[1] === columnIndex) ret.push('my-active-column');
          return ret;
        }
      }
      const columnDefs = createColumnDefs(5, new ProbeRenderer());
      return {
        model: TableFactory.createTableModel({
          bodyAreaModel: new ActiveRow('body', createDataRows(200, 5), columnDefs, ROW), columnDefs, fixedLeftColumnCount: 1,
        }),
        tableOptions: { getFocusModel: () => fm, getSelectionModel: sharedModel(() => new SelectionModel('range', 'multi')) },
      };
    });
    const press = async (key: string, label: string) => {
      for (const t of [p.keep, p.plain]) {
        t.host.focus();
        await userEvent.keyboard(key);
      }
      await settle();
      p.expectSame(label);
    };
    for (const t of [p.keep, p.plain]) {
      await userEvent.click(getCellDiv(t.host, 'body', 'center', 2, 2));
    }
    await settle();
    p.expectSame('click 2/2');
    expect(getCellDiv(p.keep.host, 'body', 'west', 2, 0).classList.contains('my-active-row')).toBe(true);
    await press('{ArrowDown}', 'down');
    expect(getCellDiv(p.keep.host, 'body', 'west', 2, 0).classList.contains('my-active-row')).toBe(false);
    await press('{ArrowRight}', 'right (the marked column changes in every row)');
    for (const t of [p.keep, p.plain]) {
      await userEvent.click(getCellDiv(t.host, 'body', 'center', 6, 1));
    }
    await settle();
    p.expectSame('click 6/1');
    await p.scroll(ROW);
    p.expectSame('one row down');
  });

  it('updateCells() on a cell with a row drag handle: the handle is back with the next pass (as before)', async () => {
    const p = await mountPair(direction, () => ({
      model: TableFactory.createTableModel({ rows: createDataRows(200, 3), columnDefs: createColumnDefs(3, new ProbeRenderer()), rowDrag: true }),
    }));
    await p.scroll(10 * ROW);
    p.expectSame('start');
    p.both(t => t.api.updateCells([{ area: 'body', rowIndex: 13, columnIndex: 0, value: 'changed', cssClasses: {} }]));
    await p.scroll(11 * ROW);
    p.expectSame('one row after updateCells()');
    expect(getCellDiv(p.keep.host, 'body', 'center', 13, 0).querySelector('[data-ge-action="drag-row"]')).not.toBeNull();
    expect(getCellDiv(p.keep.host, 'body', 'center', 13, 0).textContent).toContain('changed');
  });

  it('updateCells() with a value that changes the custom class of the cell: the old class is gone with the next pass', async () => {
    class ByValue extends AreaModelObjectArrayWithColumndefs<DataRow> {
      override getCustomClassesAt(rowIndex: number, columnIndex: number): string[] {
        const ret = super.getCustomClassesAt(rowIndex, columnIndex);
        ret.push(`${this.getValueAt(rowIndex, columnIndex)}`.startsWith('up') ? 'my-up' : 'my-down');
        return ret;
      }
    }

    const p = await mountPair(direction, () => {
      const columnDefs = createColumnDefs(3);
      return { model: TableFactory.createTableModel({ bodyAreaModel: new ByValue('body', createDataRows(200, 3), columnDefs, ROW), columnDefs }) };
    });
    await p.scroll(10 * ROW);
    p.both(t => t.api.updateCells([{ area: 'body', rowIndex: 13, columnIndex: 1, value: 'up 1', cssClasses: {} }]));
    await p.scroll(11 * ROW);
    p.expectSame('one row after updateCells()');
    const cell = getCellDiv(p.keep.host, 'body', 'center', 13, 1);
    expect([cell.classList.contains('my-up'), cell.classList.contains('my-down')]).toEqual([true, false]);
  });

  it('rows appended behind the view with a footer: the footer rows get their new aria-rowindex with the next step', async () => {
    const p = await mountPair(direction, () => ({
      model: TableFactory.createTableModel({ rows: createDataRows(30, 3), columnDefs: createColumnDefs(3), footerData: [['a', 'b', 'c']] }),
    }));
    await p.scroll(100_000);
    p.expectSame('at the end');
    const footerRow = () => areaRows(p.keep.host, 'footer')[0].getAttribute('aria-rowindex');
    const before = footerRow();
    p.both(t => { t.api.appendRows(createDataRows(200, 3, 'a'), { follow: false }); });
    await nextFrame();
    await p.scroll(viewportOf(p.keep.host).scrollTop + 10);
    p.expectSame('after appendRows without follow + a step');
    expect(Number(footerRow())).toBe(Number(before) + 200);
  });

  it.each([true, false])('updateCells() on a footer cell: the cleanups of the replaced contents run with the next pass (keepCellsOnScroll: %s)', async keepCellsOnScroll => {
    const footer = new ProbeRenderer();
    const columnDefs = [0, 1, 2].map(c => ColumnDef.create({
      property: 'c' + c, headerLabel: 'C' + c, width: px100, footerRenderer: c === 1 ? footer : undefined,
    }));
    const model = TableFactory.createTableModel({ rows: createDataRows(200, 3), columnDefs, footerData: [['a', 'b', 'c']] });
    const t = await mount(model, direction, { keepCellsOnScroll });
    await scrollTo(t.host, 10 * ROW);
    footer.cleanups.length = 0;
    for (const value of ['x', 'y', 'z']) {
      t.api.updateCells([{ area: 'footer', rowIndex: 0, columnIndex: 1, value, cssClasses: {} }]);
    }
    await scrollTo(t.host, 11 * ROW);
    expect(footer.cleanups.length).toBeGreaterThanOrEqual(3); // not piling up until the next repaint
    expect(t.host.querySelectorAll('.ge-table-footer-center .probe')).toHaveLength(1);
  });

  it('column filters the app applies itself (managed: false): the funnel in the header shows the filter with the next pass', async () => {
    const p = await mountPair(direction, () => ({
      model: createModel({ rows: 200 }),
      tableOptions: { columnFilterMenu: true, columnFilter: { managed: false } },
    }));
    await p.scroll(10 * ROW);
    p.expectSame('start');
    p.both(t => t.api.setColumnFilter('c1', { condition: { operator: 'contains', value: 'r1' } }));
    await p.scroll(11 * ROW);
    p.expectSame('one row after setColumnFilter()');
  });

  it.each(['a scroll step', 'repaint()'])('a renderer that repaints the table from render() (%s): no error, the rows are right afterwards', async how => {
    let reenter = false;
    let api: MountedTable['api'] | undefined;
    const probe = new ProbeRenderer();
    const renderer: CellRendererIf = {
      render(cell, rowIndex, columnIndex, areaIdent, areaModel, value) {
        if (reenter) {
          reenter = false;
          api!.repaint(); // e.g. a focusout handler that applies a filter while the table builds the editor
        }
        return probe.render(cell, rowIndex, columnIndex, areaIdent, areaModel, value);
      },
    };
    const t = await mount(createModel({ probe: renderer }), direction);
    api = t.api;
    await scrollTo(t.host, 10 * ROW);
    reenter = true;
    viewportOf(t.host).scrollTop = 12 * ROW;
    expect(() => (how === 'repaint()' ? t.api.repaint() : t.scope.onViewportScroll())).not.toThrow();
    await nextFrame();
    const check = () => {
      const rows = rowIndexes(t.host);
      expect(rows[0]).toBe(12);
      expect(rows).toEqual(rows.map((_, i) => 12 + i));
      return rows;
    };
    check();
    await scrollTo(t.host, 13 * ROW); // the pass after it builds everything
    for (const index of rowIndexes(t.host)) {
      expect(rowDiv(t.host, index)!.querySelectorAll('.ge-table-col-div'), `row ${index}`).toHaveLength(3);
      expect(rowDiv(t.host, index)!.querySelectorAll('.probe'), `row ${index}`).toHaveLength(1);
    }
    t.destroy();
    expect(probe.cleanups.slice().sort()).toEqual(probe.calls.slice().sort());
  });
});

/** One model per table of a pair (called once per table – the getter of a table must return the same model). */
function sharedModel<T>(create: () => T): () => T {
  let model: T | undefined;
  return () => model ?? (model = create());
}

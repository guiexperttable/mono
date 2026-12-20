// Helpers for browser tests (*.browser.spec.ts): mount a real table into the document of the test browser.
//
//   afterEach(destroyAllTables);
//
//   it('…', async () => {
//     const { api, host } = mountTable(TableFactory.createTableModel({ rows, properties: ['id', 'name'] }));
//     await nextFrame();
//     expect(renderedRows(host).length).toBeLessThan(40);
//   });
//
// Lives outside src/ on purpose: it must not end up in the npm package.
import '../css/main.css';
import { EventAdapter, SimpleDomService, TableOptions, TableScope } from '@guiexpert/table';
import type { AreaIdent, EventListenerIf, SideIdent, TableApi, TableModelIf, TableOptionsIf } from '@guiexpert/table';

export interface MountedTable {
  host: HTMLDivElement;
  scope: TableScope;
  api: TableApi;
  /** Calls `api.destroy()` and removes the host div. Safe to call twice. */
  destroy(): void;
}

export interface MountOptions {
  /** Merged into `new TableOptions()`. */
  tableOptions?: Partial<TableOptionsIf>;
  eventListener?: EventListenerIf;
  /** Size of the host div in px (default 800 × 500). */
  width?: number;
  height?: number;
  /**
   * `tableOptions.resizeEventDebounceDelay` of this table, whatever `tableOptions` says. Without it a test gets
   * {@link TEST_RESIZE_DEBOUNCE_DELAY} (10 ms) instead of the default of the table (500 ms) – see {@link mountTable}.
   * Set 500 here for a test about the default itself.
   */
  resizeEventDebounceDelay?: number;
}

/**
 * The debounce delay of the resize handler in browser tests (the table's default is 500 ms).
 *
 * The first `ResizeObserver` callback of a table renders everything once. With 500 ms that render came 500 ms after
 * mounting: never in a fast test, but in the middle of one on a slow CI runner – it replaced the cells a test held on
 * to, or was counted by a test that counts renders. v1.1.120 and v1.1.122 were not published at first because of it.
 */
export const TEST_RESIZE_DEBOUNCE_DELAY = 10;

const DEFAULT_RESIZE_DEBOUNCE_DELAY = new TableOptions().resizeEventDebounceDelay;

/** Tables whose first resize render is still to come – {@link nextFrame} waits for them. */
const pendingFirstResize = new Set<Promise<void>>();

/**
 * Resolves when the table of `host` has handled its first `ResizeObserver` callback (debounced by `delay`).
 * An observer of its own, created after the table's: its callback runs after the table's in the same delivery, and
 * its timer of the same delay fires after the table's timer. Nothing of the table is touched.
 */
function watchFirstResize(host: HTMLElement, delay: number): { done: Promise<void>; cancel(): void } {
  let finish: () => void = () => undefined;
  const done = new Promise<void>(resolve => {
    let timer: ReturnType<typeof setTimeout> | undefined;
    const observer = new ResizeObserver(() => {
      observer.disconnect();
      clearTimeout(timer);
      timer = setTimeout(finish, delay);
    });
    finish = () => {
      observer.disconnect();
      clearTimeout(timer);
      pendingFirstResize.delete(done);
      resolve();
    };
    observer.observe(host);
    timer = setTimeout(finish, delay + 250); // a host that is never laid out gets no callback
  });
  pendingFirstResize.add(done);
  return { done, cancel: () => finish() };
}

const mounted: MountedTable[] = [];

/**
 * Mounts a table into the document of the test browser.
 *
 * **The first resize render is out of the way before a test goes on:** the table gets
 * `resizeEventDebounceDelay: 10` ({@link TEST_RESIZE_DEBOUNCE_DELAY}) unless the test asks for another delay, and the
 * first `await nextFrame()` after mounting waits until the table has handled its first `ResizeObserver` callback
 * (which renders everything once). A delay of 500 in `tableOptions` counts as "not set" – a complete options object
 * (`new TableOptions()`, `createCoverGridDefaultOptions()` …) brings the default along; use
 * `MountOptions.resizeEventDebounceDelay` to really get 500. A test that sets another delay itself keeps it and is
 * not waited for.
 */
export function mountTable(tableModel: TableModelIf, opts: MountOptions = {}): MountedTable {
  const host = document.createElement('div');
  host.style.cssText = `position:relative; width:${opts.width ?? 800}px; height:${opts.height ?? 500}px;`;
  document.body.appendChild(host);

  const asked = opts.tableOptions?.resizeEventDebounceDelay;
  const ownDelay = opts.resizeEventDebounceDelay ?? (asked !== undefined && asked !== DEFAULT_RESIZE_DEBOUNCE_DELAY ? asked : undefined);
  const resizeEventDebounceDelay = ownDelay ?? TEST_RESIZE_DEBOUNCE_DELAY;
  const tableOptions: TableOptionsIf = { ...new TableOptions(), ...(opts.tableOptions ?? {}), resizeEventDebounceDelay };
  const scope = new TableScope(host, tableModel, new SimpleDomService(), tableOptions, opts.eventListener ?? new EventAdapter());
  const api = scope.getApi();

  let destroyed = false;
  let firstResize: { cancel(): void } | undefined;
  const table: MountedTable = {
    host, scope, api,
    destroy() {
      if (destroyed) return;
      destroyed = true;
      firstResize?.cancel();
      api.destroy();
      host.remove();
    },
  };
  // registered before the first render: if a renderer throws in firstInit(), destroyAllTables() still cleans up
  mounted.push(table);
  scope.firstInit();
  if (ownDelay === undefined || ownDelay <= 50) {
    firstResize = watchFirstResize(host, resizeEventDebounceDelay); // a test with a longer delay of its own times it itself
  }
  return table;
}

/** Use as `afterEach(destroyAllTables)`. */
export function destroyAllTables(): void {
  while (mounted.length) mounted.pop()!.destroy();
}

/**
 * Waits two animation frames (the table renders asynchronously after scroll/resize) – and before that, for the first
 * resize render of every table mounted with {@link mountTable} that has not had it yet.
 */
export async function nextFrame(): Promise<void> {
  if (pendingFirstResize.size) {
    await Promise.all(Array.from(pendingFirstResize));
  }
  return new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(() => resolve())));
}

/**
 * Waits until every mounted table has handled its first resize callback, then two frames – for a test that counts
 * renders or cells from here on. (`nextFrame()` does the same; the name says why a test waits.)
 */
export function settleMount(): Promise<void> {
  return nextFrame();
}

/** Row divs currently in the DOM of a body area (default: the scrollable center part). */
export function renderedRows(host: HTMLElement, side: SideIdent = 'center'): HTMLElement[] {
  return Array.from(host.querySelectorAll<HTMLElement>(`.ge-table-body-${side} .ge-table-row-div`));
}

/** Row divs currently in the DOM of any area/side, e.g. `areaRows(host, 'header', 'west')`. */
export function areaRows(host: HTMLElement, area: AreaIdent, side: SideIdent = 'center'): HTMLElement[] {
  return Array.from(host.querySelectorAll<HTMLElement>(`.ge-table-${area}-${side} .ge-table-row-div`));
}

/**
 * The rendered cell div (`.ge-table-col-div`) of a cell, or `null` if it is not in the DOM (virtual scrolling).
 * Also finds col-/rowspan cells, which are drawn directly into the area (not into a row div).
 */
export function cellDiv(host: HTMLElement, area: AreaIdent, side: SideIdent, rowIndex: number, columnIndex: number): HTMLElement | null {
  return host.querySelector<HTMLElement>(
    `.ge-table-${area}-${side} .ge-table-col-div[data-row-index="${rowIndex}"][data-col-index="${columnIndex}"]`);
}

/** Like {@link cellDiv}, but fails if the cell is not rendered. */
export function getCellDiv(host: HTMLElement, area: AreaIdent, side: SideIdent, rowIndex: number, columnIndex: number): HTMLElement {
  const cell = cellDiv(host, area, side, rowIndex, columnIndex);
  if (!cell) throw new Error(`cell ${area}/${side} ${rowIndex}/${columnIndex} is not rendered`);
  return cell;
}

/** Column indices of the cell divs that are direct children of a row div (DOM order). */
export function columnIndices(rowDiv: HTMLElement): number[] {
  return Array.from(rowDiv.querySelectorAll<HTMLElement>(':scope > .ge-table-col-div'),
    e => Number(e.getAttribute('data-col-index')));
}

/** A pixel value of an inline style as number, e.g. `stylePx(cell, 'left')` → 100. */
export function stylePx(element: HTMLElement, property: 'left' | 'right' | 'top' | 'width' | 'height'): number {
  return parseFloat(element.style[property]);
}

/**
 * The position of an element from the **start** of its parent row/area – `style.left`, in a right-to-left table
 * (`dir="rtl"` on the host, since 1.1.98) `style.right`. Lets one expectation cover both directions.
 */
export function startPx(element: HTMLElement): number {
  const rtl = element.closest('.ge-table')?.getAttribute('dir') === 'rtl';
  return parseFloat(rtl ? element.style.right : element.style.left);
}

/** Both writing directions, for `describe.each(DIRECTIONS)`. */
export const DIRECTIONS = ['ltr', 'rtl'] as const;

/** Creates `count` simple row objects `{ id, name, value }`. */
export function createRows(count: number): { id: number; name: string; value: number }[] {
  return Array.from({ length: count }, (_, i) => ({ id: i, name: 'Name ' + i, value: i * 3 }));
}

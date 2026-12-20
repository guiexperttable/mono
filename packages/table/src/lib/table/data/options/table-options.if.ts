import type { MasterDetailOptionsIf } from "../../master-detail/master-detail-options.if";
import type { RowDragOptionsIf } from "../../row-drag/row-drag-options.if";
import type { FillHandleOptionsIf } from "../../fill/fill-handle-options.if";
import type { ClipboardOptionsIf } from "../../clipboard/clipboard-options.if";
import type { UndoOptionsIf } from "../../undo/undo-options.if";
import type { CellFormulaOptionsIf } from "../../sheet/cell-formula-options.if";
import type { SpreadsheetOptionsIf } from "../../spreadsheet/spreadsheet-options.if";
import type { EditingOptionsIf } from "../../sheet-editing/editing-options.if";
import type { BatchEditOptionsIf } from "../../batch-edit/batch-edit-options.if";
import { DefaultRowHeightsIf } from "./default-row-heights.if";
import { TreeOptionsIf } from "./tree-options.if";
import { FilterFunction } from "../common/filter-function";
import { SortState } from "../common/sort-state.type";
import { SortedOptionsIf } from "./sorted-options.if";
import type { ColumnSortTrigger } from "./column-sort-trigger.type";
import { AutoRestoreOptionsIf } from "./auto-restore-options.if";
import { GetEditRenderer } from "../../renderer/edit/edit-cell-renderer.type";
import { SelectionModelIf } from "../../selection/selection-model.if";
import { GetT } from "../common/get-t";
import { FocusModelIf } from "../../focus/focus-model.if";
import { ShortcutActionIdMapping } from "../../action/shortcut-actionid-mapping.type";
import { HeaderGroupOptionsIf } from './header-group-options.if';
import { AriaTextsIf } from "../../aria/aria-texts.if";
import { TableStateIf } from "../../state/table-state.if";
import { OverlayOptionsIf } from "./overlay-options.if";
import type { TableDirection } from "../../rtl/table-direction.type";
import type { FocusFrameMode } from "../../focus/focus-frame.type";
import type { CoverGridFillOptionsIf } from "../../cover-grid/cover-grid-fill-options.if";
import type { ColumnAutoWidthOptionsIf } from "../../column-drag/column-auto-width-options.if";
import type {
  ColumnFilterMenuOptionsIf,
  ColumnFilterOptionsIf,
  ColumnFilterTextsIf,
  FilterRowOptionsIf,
} from "../../column-filter/column-filter-options.if";

/**
 * Represents the options for configuring a table.
 *
 * | Class Property                   | Description                                                                                   |
 * |----------------------------------|-----------------------------------------------------------------------------------------------|
 * | headerSeparatorBorderVisible     | Indicates whether the header separator border is visible.                                      |
 * | footerSeparatorBorderVisible     | Indicates whether the footer separator border is visible or not.                                |
 * | fixedEastSeparatorBorderVisible  | Determines whether the fixed east separator border is visible.                                  |
 * | fixedWestSeparatorBorderVisible  | Indicates whether the fixed west separator border should be visible.                            |
 * | verticalBorderVisible            | Indicates whether the vertical border is visible.                                               |
 * | horizontalBorderVisible          | Represents the visibility of the horizontal border.                                             |
 * | overflowX                        | Determines the behavior of horizontal overflow for the table body (scroll port).               |
 * | overflowY                        | Determines the behavior of vertical overflow for the table body (scroll port).                 |
 * | tableTopBorderVisible            | Indicates whether the top border of a table is visible or hidden.                                |
 * | tableBottomBorderVisible         | Specifies whether the bottom border of a table is visible.                                       |
 * | hoverRowVisible                  | Flag indicating whether the hover color of a row is visible or not in general.                  |
 * | hoverColumnVisible               | Flag indicating whether the hover color of a column is visible or not in general.               |
 * | columnsResizable                 | Represents whether the columns are resizable.                                                    |
 * | columnsDraggable                 | Flag indicating whether the columns are draggable.                                               |
 * | columnResizeHandleWidthInPx      | The width of the column resize handle in pixels.                                                 |
 * | headerVerticalSeparator          | Represents whether a vertical separator should be displayed in a header.                        |
 * | footerVerticalSeparator          | Indicates whether a vertical separator should be displayed in the footer.                       |
 * | defaultRowHeights                | Represents the default row heights for a given table.                                            |
 * | headerToggleExpandCollapseIcons  | Indicates whether to show toggle icons in the header.                                            |
 * | treeOptions                      | Represents the options for configuring a tree.                                                   |
 * | headerGroupOptions               | Represents the options for expnded/collapsed icons of the header groups.                                                   |
 * | showCheckboxWihoutExtraColumn    | Indicates whether to show checkbox without an extra column.                                       |
 * | externalFilterFunction           | Represents the external filter function used to filter table rows.                                |
 * | sortedOptions                    | Represents a sorted options object.                                                              |
 * | sortOrder                        | Represents the sort order of the columns.                                                        |
 * | columnSortTrigger                | What sorts a column with the mouse: "click" (default), "doubleClick" or "none".                  |
 * | autoRestoreOptions               | Represents auto restoration options.                                                             |
 * | getEditRenderer                  | Retrieves the edit renderer for a specific action.                                                |
 * | getSelectionModel                | Retrieves the selection model for a specific object.                                              |
 * | getFocusModel                    | Retrieves the focus model of the component.                                                       |
 * | shortcutActionIdMapping          | Represents a mapping of shortcut action IDs.                                                     |
 *
 * Start from the defaults in {@link TableOptions} and change only what you need.
 *
 * @example
 * const tableOptions: TableOptionsIf = {
 *   ...new TableOptions(),
 *   hoverColumnVisible: false,
 *   columnsDraggable: false,
 *   defaultRowHeights: { header: 40, body: 30, footer: 36 }
 * };
 *
 * @see Training: [TableOptions: behaviour and look](https://gui.expert/training/table-options/)
 *
 * @category Options
 */
export interface TableOptionsIf {


  /**
   * The delay in milliseconds used for debouncing the resize event.
   *
   * @type {number}
   */
  resizeEventDebounceDelay: number;

  /**
   * Indicates whether the header separator border is visible.
   *
   * @type {boolean}
   */
  headerSeparatorBorderVisible: boolean;
  /**
   * Indicates whether the footer separator border is visible or not.
   *
   * @type {boolean}
   */
  footerSeparatorBorderVisible: boolean;
  /**
   * Determines whether the fixed east separator border is visible.
   *
   * @type {boolean}
   */
  fixedEastSeparatorBorderVisible: boolean;
  /**
   * Indicates whether the fixed west separator border should be visible.
   *
   * @type {boolean}
   */
  fixedWestSeparatorBorderVisible: boolean;
  /**
   * Indicates whether the vertical border is visible.
   *
   * @type {boolean}
   */
  verticalBorderVisible: boolean;
  /**
   * Represents the visibility of the horizontal border.
   *
   * @type {boolean}
   */
  horizontalBorderVisible: boolean;

  /**
   * The css `overflow-x` of the scroll viewport (`.ge-table-scroll-viewport`): `"auto"` (default) shows the horizontal
   * scroll bar only when the columns are wider than the table, `"scroll"` always.
   *
   * To hide the scroll bars completely use CSS – there is no `"hidden"` (wheel, touch, keyboard and the API still
   * scroll, the table lays out without the bars):
   * ```css
   * .my-table .ge-table-scroll-viewport { scrollbar-width: none; }
   * ```
   */
  overflowX: "auto" | "scroll";
  /**
   * The css `overflow-y` of the scroll viewport (`.ge-table-scroll-viewport`): `"auto"` (default) shows the vertical
   * scroll bar only when the rows are higher than the body, `"scroll"` always.
   *
   * To hide the scroll bars completely use CSS – there is no `"hidden"` (wheel, touch, keyboard and the API still
   * scroll, the table lays out without the bars):
   * ```css
   * .my-table .ge-table-scroll-viewport { scrollbar-width: none; }
   * ```
   */
  overflowY: "auto" | "scroll";

  /**
   * Indicates whether the top border of a table is visible or hidden.
   *
   * @type {boolean}
   */
  tableTopBorderVisible: boolean;
  /**
   * Specifies whether the bottom border of a table is visible.
   *
   * @type {boolean}
   */
  tableBottomBorderVisible: boolean;
  /**
   * Flag indicating whether the hover color of a row is visible or not in general.
   * If true, the row get the hover background color while the mouse is over the row.
   *
   * @type {boolean}
   */
  hoverRowVisible: boolean;
  /**
   * Flag indicating whether the hover color of a column is visible or not in general.
   * If true, the column get the hover background color while the mouse is over the column.
   *
   * @typedef {boolean} hoverColumnVisible
   */
  hoverColumnVisible: boolean;
  /**
   * The user can change column widths by dragging the handle at the end of a header cell (and fit a width to the
   * content by a double click on it, {@link columnAutoWidth}). A single column is locked with
   * `ColumnDef.resizable: false`. Events: {@link EventListenerIf.onColumnResizeStart} / `onColumnResizeEnd`.
   *
   * @type {boolean}
   */
  columnsResizable: boolean;
  /**
   * The user can move columns by dragging a header cell. A single column is locked with `ColumnDef.movable: false`;
   * a column stays in its area (fixed west, center, fixed east – since 1.1.110). Events:
   * {@link EventListenerIf.onColumnMoveStart} / `onColumnMoveEnd`.
   *
   * @type {boolean}
   */
  columnsDraggable: boolean;
  /**
   * The width of the column resize handle in pixels.
   *
   * @type {number}
   */
  columnResizeHandleWidthInPx: number;

  /**
   * Represents whether a vertical separator should be displayed in a header.
   *
   * @type {boolean}
   * @since 1.0.0
   */
  headerVerticalSeparator: boolean;
  /**
   * Indicates whether a vertical separator should be displayed in the footer.
   *
   * @type {boolean}
   */
  footerVerticalSeparator: boolean;

  /**
   * Row heights of header, body and footer in px (default 34 / 34 / 34). Read by {@link TableFactory.createTableModel}
   * when it creates the area models – pass the options there as `tableOptions`, too.
   */
  defaultRowHeights: DefaultRowHeightsIf;

  /** Reserved – currently not evaluated (tree tables always show the expand-all / collapse-all icon in the top left header cell). */
  headerToggleExpandCollapseIcons: boolean;

  /** Icons and behaviour of tree tables (arrows, indentation). See {@link TreeOptionsIf}. */
  treeOptions: TreeOptionsIf;

  /** Icons of collapsible header groups ({@link AreaModelCellGroups}). */
  headerGroupOptions: HeaderGroupOptionsIf;

  /**
   * Indicates whether to show checkbox without an extra column.
   * If true and the row is checkable, a checkbox is rendered in the first column.
   * If false and the row is checkable, a checkbox is rendered in an extra column left to the first column.
   *
   * @see Training: [Tree table with checkboxes](https://gui.expert/training/tree-table/)
   */
  showCheckboxWihoutExtraColumn: boolean;

  /**
   * Your filter: called for every row, return `true` to show it. After changing the filter criteria call
   * {@link TableApi.externalFilterChanged} – the table filters again and keeps the sort order.
   *
   * @example
   * const filter = { text: "" };
   * const tableOptions: TableOptionsIf = {
   *   ...new TableOptions(),
   *   externalFilterFunction: (order: Order) => order.customer.toLowerCase().includes(filter.text)
   * };
   * searchInput.addEventListener("input", () => {
   *   filter.text = searchInput.value.toLowerCase();
   *   tableApi.externalFilterChanged();
   * });
   *
   * @see Training: [Filtering with a live search](https://gui.expert/training/filtering/)
   */
  externalFilterFunction: FilterFunction<any> | undefined;

  /** The sort icons shown in sortable header cells. */
  sortedOptions: SortedOptionsIf;

  /**
   * The order of the sort states on repeated clicks on a header, default `["asc", "desc"]`.
   * Add `""` to get "unsorted" as third state. Per column: {@link ColumnDefIf.sortStatesOrder}.
   */
  sortOrder: SortState[],

  /**
   * What sorts a column with the mouse. Default `"click"` (since 1.1.122): a single click on the header of a
   * sortable column ({@link ColumnDefIf.sortable}) sorts it – left button, no Shift/Ctrl/⌘/Alt, no drag, on the
   * lowest header cell of the column (not on the resize handle, the funnel of the filter menu or a group toggle).
   * A header that sorts shows a faint arrow while the mouse is over it.
   *
   * - `"doubleClick"`: a double click sorts, a single click does nothing – the behaviour up to 1.1.121.
   * - `"none"`: the mouse does not sort. Use it if your own click handler calls {@link TableApi.sortByColumn}
   *   and reports clicks with a delay (the Angular and Vue wrappers: `debounceMouseClickDelay`) – otherwise the
   *   column is sorted twice per click.
   *
   * `onMouseClicked` is reported first; if its handler sorted through {@link TableApi.sortByColumn}, the table does
   * not sort again. Enter on the focused header cell and `sortByColumn` sort in every mode.
   *
   * @example
   * // sort on a double click, as before 1.1.122
   * const tableOptions: TableOptionsIf = { ...new TableOptions(), columnSortTrigger: "doubleClick" };
   *
   * @since 1.1.122
   */
  columnSortTrigger?: ColumnSortTrigger;

  /**
   * Remember sorting, scroll position and expanded tree nodes in `localStorage`. Off by default.
   *
   * @see {@link AutoRestoreOptions}
   * @see Training: [Remember the state](https://gui.expert/training/persist-state/)
   */
  autoRestoreOptions?: AutoRestoreOptionsIf<any>;

  /**
   * The editor for a cell, if the column has no own {@link ColumnDefIf.getEditRenderer}.
   * Default: a text input ({@link InputCellRenderer}).
   *
   * @see Training: [Inline editing](https://gui.expert/training/inline-editing/)
   */
  getEditRenderer?: GetEditRenderer;

  /**
   * Returns the selection model of the table. Without it every table creates its own `new SelectionModel()`
   * of type `"none"` – nothing can be selected.
   *
   * @example
   * const selectionModel = new SelectionModel("row", "single");
   * const tableOptions: TableOptionsIf = { ...new TableOptions(), getSelectionModel: () => selectionModel };
   *
   * @see Training: [Select cells, rows and ranges](https://gui.expert/training/selection-and-copy/)
   */
  getSelectionModel?: GetT<SelectionModelIf>;

  /** Returns the focus model of the table. Default: every table creates its own {@link FocusModel}. */
  getFocusModel?: GetT<FocusModelIf>;

  /**
   * Own keyboard shortcuts: maps a shortcut (e.g. `"ctrl+c"`, `"f2"`) to an {@link ActionId}.
   * Default: {@link WindowsShortcutActionIdMapping} resp. {@link OsxShortcutActionIdMapping}.
   */
  shortcutActionIdMapping?: ShortcutActionIdMapping;

  /** Switch off all keyboard shortcuts of the table (copy, select all, navigation, F2 …). */
  shortcutActionsDisabled: boolean;

  /**
   * The accessible name of the table for screen readers (`aria-label` of the grid), e.g. `"Orders"`.
   * Prefer {@link ariaLabelledBy} if the page shows a title.
   *
   * @example
   * const tableOptions: TableOptionsIf = { ...new TableOptions(), ariaLabel: "Orders" };
   *
   * @since 1.1.91
   * @see [Live demo: accessible order table](https://gui.expert/showcase/accessibility/run/) · Training: [Accessible tables: keyboard and screen readers](https://gui.expert/training/accessibility/)
   */
  ariaLabel?: string;

  /**
   * The id of the element that names the table, e.g. a heading above it (`aria-labelledby` of the grid).
   * Takes precedence over {@link ariaLabel}.
   *
   * @example
   * // <h2 id="orders-title">Orders 2026</h2> <div class="table-div"></div>
   * const tableOptions: TableOptionsIf = { ...new TableOptions(), ariaLabelledBy: "orders-title" };
   *
   * @since 1.1.91
   */
  ariaLabelledBy?: string;

  /**
   * The id of an element that describes the table, e.g. a hint below it (`aria-describedby` of the grid).
   *
   * @example
   * // <p id="orders-hint">Click a header to sort.</p>
   * const tableOptions: TableOptionsIf = { ...new TableOptions(), ariaDescribedBy: "orders-hint" };
   *
   * @since 1.1.91
   */
  ariaDescribedBy?: string;

  /**
   * Own texts for screen readers – announcements (sorting, filter, copy, select all) and the names of the row
   * checkboxes and header group toggles. Functions you leave out keep their English default ({@link AriaTexts}).
   *
   * @example
   * const tableOptions: TableOptionsIf = {
   *   ...new TableOptions(),
   *   ariaTexts: {
   *     filtered: (rowCount: number) => `${rowCount} Zeilen`,
   *     copied: (cellCount: number) => `${cellCount} Zellen kopiert`,
   *     selectRow: (rowNumber: number) => `Zeile ${rowNumber} auswählen`,
   *   },
   * };
   *
   * @since 1.1.91
   */
  ariaTexts?: Partial<AriaTextsIf>;

  /**
   * Texts and behaviour of the overlays over the body: "Loading…" ({@link TableApi.showLoadingOverlay}),
   * "No rows to show" (empty body, automatic) and "No matching rows" (the filter hides all rows).
   * Fields you leave out keep their default ({@link OverlayOptions}).
   *
   * @example
   * const tableOptions: TableOptionsIf = {
   *   ...new TableOptions(),
   *   overlayOptions: { noRowsText: "No orders yet", blockInteractionWhileLoading: false },
   * };
   *
   * @since 1.1.92
   * @see [Live demo: loading & empty states](https://gui.expert/showcase/overlays/run/) · Training: [Loading and empty tables](https://gui.expert/training/live-data/#overlays)
   */
  overlayOptions?: Partial<OverlayOptionsIf>;

  /**
   * Row drag: managed or events only, multi-row drag, tree drop, auto-scroll (see {@link RowDragOptionsIf}). The drag
   * handles come from {@link ColumnDefIf.rowDrag}. Fields you leave out keep their default ({@link RowDragOptions}).
   *
   * @example
   * const tableOptions: TableOptionsIf = {
   *   ...new TableOptions(),
   *   rowDragOptions: { managed: false },   // only events – e.g. the server decides
   * };
   *
   * @since 1.1.95
   * @see [Live demo: row drag](https://gui.expert/showcase/rowdrag/run/) · Training: [Dragging rows into order](https://gui.expert/training/events-and-context-menu/#row-drag)
   */
  rowDragOptions?: Partial<RowDragOptionsIf>;

  /**
   * Fitting a column width to its content: double click on the resize handle (on by default), the number of body
   * rows that are measured, an own measurement (see {@link ColumnAutoWidthOptionsIf}). Also used by
   * {@link TableApi.autoResizeColumn} and {@link TableApi.autoResizeColumns}.
   *
   * @example
   * const tableOptions: TableOptionsIf = {
   *   ...new TableOptions(),
   *   columnAutoWidth: { getWidth: ctx => ctx.property === "id" ? 80 : undefined },
   * };
   *
   * @since 1.1.110
   */
  columnAutoWidth?: Partial<ColumnAutoWidthOptionsIf>;

  /**
   * The fill handle: a small square at the bottom right corner of the selected range. Dragging it fills the
   * neighbouring cells (copy, or a series: 1, 2, 3 …, dates, `Item 1` → `Item 2`); ⌥/Alt switches between series and
   * copy. Keyboard: Ctrl/⌘+D fills down, Ctrl/⌘+R fills right. Needs a selection model of the type `"range"`;
   * only editable cells are filled. `true` = defaults ({@link FillHandleOptions}).
   *
   * @example
   * const selectionModel = new SelectionModel("range", "multi");   // one model – not a new one per call
   * const tableOptions: TableOptionsIf = {
   *   ...new TableOptions(),
   *   getSelectionModel: () => selectionModel,
   *   fillHandle: true,
   * };
   *
   * @since 1.1.96
   * @see [Live demo: fill handle & batch edit](https://gui.expert/showcase/batchedit/run/) · Training: [Fill handle and batch edit](https://gui.expert/training/inline-editing/#fill-batch)
   */
  fillHandle?: boolean | Partial<FillHandleOptionsIf>;

  /**
   * Excel-style editing: typing on a focused cell opens the editor (the text is replaced), Enter edits, Enter/Tab
   * commit and move on, Shift+arrows extend the selection, Ctrl/⌘+arrows jump to the edge of the data, Delete
   * clears the selected cells, Ctrl/⌘+Enter writes into all selected cells. The editor lives above the cell and
   * survives scrolling. `true` = defaults ({@link EditingOptions}); without the option the table behaves as before
   * (F2/double click edit, Enter activates, Tab leaves the table).
   *
   * @example
   * const selectionModel = new SelectionModel("range", "multi");
   * const tableOptions: TableOptionsIf = {
   *   ...new TableOptions(),
   *   getSelectionModel: () => selectionModel,
   *   editing: { defaultEditable: true },   // every data column can be edited
   * };
   *
   * @since 1.1.99
   */
  editing?: boolean | Partial<EditingOptionsIf>;

  /**
   * Copy, cut and paste like Excel and Google Sheets: Ctrl/⌘+C puts tab-separated text (with Excel's quoting) and an
   * HTML table into the clipboard, Ctrl/⌘+X marks the range (dashed frame) and moves it on paste, Ctrl/⌘+V pastes
   * from the anchor – tiled over a selected range, cut off at the last column, skipping read-only cells; **one**
   * `onModelChanged` with `source: "paste"` (or `"cut"`). `true` = defaults ({@link ClipboardOptions}); without the
   * option Ctrl/⌘+C copies as before and Ctrl/⌘+X/V do nothing.
   *
   * @example
   * const tableOptions: TableOptionsIf = {
   *   ...new TableOptions(),
   *   getSelectionModel: () => new SelectionModel("range", "multi"),
   *   editing: true,
   *   clipboard: true,
   * };
   *
   * @since 1.1.99
   */
  clipboard?: boolean | Partial<ClipboardOptionsIf>;

  /**
   * Undo and redo: Ctrl/⌘+Z undoes the last change – an edit, a fill, a paste, a cut, Delete – as **one** step,
   * Ctrl+Y or Ctrl/⌘+Shift+Z redoes it (source `"undo"`/`"redo"` in `onModelChanged`). Cells are found by their row
   * object (sorting and filtering in between don't matter). `true` = defaults ({@link UndoOptions}); without the option
   * Ctrl/⌘+Z does nothing (as before). In a batch edit the marked values are undone; commit and cancel empty the
   * history.
   *
   * @example
   * const tableOptions: TableOptionsIf = {
   *   ...new TableOptions(),
   *   editing: true,
   *   clipboard: true,
   *   undo: true,
   * };
   *
   * @since 1.1.99
   */
  undo?: boolean | Partial<UndoOptionsIf>;

  /**
   * Cell formulas like in Excel: a text with a leading `=` in the data (`row.total = "=B2*C2"`) is calculated –
   * references `A1`, `$B$3`, `B2:D10`, `A:A`, ≈ 70 functions, dependencies are recalculated after every write.
   * Row 1 is the first row of `getAllRows()` (sorting and filtering keep the references), column A the first data
   * column (row numbers and checkboxes don't count). The data keep the formula text; sorting, filters, totals, copy
   * and the Excel export use the results. `'=…` is the text `=…`. `true` = every data column with the defaults of
   * {@link CellFormulaOptions}; `{ columns: ["total"] }` = only these properties. Flat bodies only (objects or
   * arrays; a tree, row grouping, pivot table or master/detail: a warning, no formulas). Not set: `"=1+1"` is text.
   *
   * @example
   * const tableOptions: TableOptionsIf = {
   *   ...new TableOptions(),
   *   editing: { defaultEditable: true },
   *   cellFormulas: true,
   * };
   *
   * @since 1.1.99
   */
  cellFormulas?: boolean | Partial<CellFormulaOptionsIf>;

  /**
   * Preset „like a spreadsheet“ for existing models: switches on `editing` (with `defaultEditable`), `clipboard`,
   * `undo`, `cellFormulas` and `fillHandle` – unless the options set them themselves – and a range selection.
   * An object switches single parts off (`false`) or configures them ({@link SpreadsheetOptionsIf}). For a new, empty
   * sheet use {@link SpreadsheetFactory}; column letters above existing headers: `TableFactory.createTableModel({ …,
   * columnLetters: true })`.
   *
   * @example
   * const tableOptions: TableOptionsIf = { ...new TableOptions(), spreadsheet: true };
   *
   * @since 1.1.99
   */
  spreadsheet?: boolean | Partial<SpreadsheetOptionsIf>;

  /**
   * Batch edit always on: edited and filled values are collected (marked `ge-table-cell-pending`) and written with
   * {@link TableApi.commitBatchEdit} or discarded with {@link TableApi.cancelBatchEdit}. Without it, start a batch
   * edit with {@link TableApi.startBatchEdit} (it ends with commit or cancel).
   *
   * @example
   * const tableOptions: TableOptionsIf = { ...new TableOptions(), batchEdit: true };
   *
   * @since 1.1.96
   * @see [Live demo: fill handle & batch edit](https://gui.expert/showcase/batchedit/run/) · Training: [Fill handle and batch edit](https://gui.expert/training/inline-editing/#fill-batch)
   */
  batchEdit?: boolean | Partial<BatchEditOptionsIf>;

  /**
   * Master/detail: master rows get an expand icon; below an expanded row a detail row over the full width shows any
   * content (a nested table, a form, a framework component – see {@link MasterDetailOptionsIf}). Only for flat body
   * models. Fields you leave out keep their default ({@link MasterDetailOptions}); `detailRenderer` is required.
   *
   * @example
   * const tableOptions: TableOptionsIf = {
   *   ...new TableOptions(),
   *   masterDetail: {
   *     detailHeight: "auto",
   *     detailRenderer: (container, row) => { container.textContent = `Notes: ${row.notes}`; }
   *   }
   * };
   *
   * @since 1.1.97
   * @see [Live demo: master/detail](https://gui.expert/showcase/masterdetail/run/) · Training: [Master/detail](https://gui.expert/training/master-detail/)
   */
  masterDetail?: Partial<MasterDetailOptionsIf>;

  /**
   * Writing direction: `"ltr"` (default), `"rtl"` for Arabic, Hebrew, Persian, Urdu … (first column on the right,
   * horizontal scrolling, fixed columns, tree indent, resize handles and arrow keys mirrored) or `"auto"` (the
   * direction of the page: `dir="rtl"` on `<html>` or a parent element). Read once when the table is built – a new
   * options object rebuilds the table in the wrappers.
   *
   * In right-to-left, the "left" and "right" in names of the API mean **start** and **end**:
   * `fixedLeftColumnCount` fixes columns at the start (right), `fixedRightColumnCount` at the end (left),
   * `ge-table-text-align-left` aligns to the start. The table sets `dir` on its host element (also `dir="ltr"`).
   *
   * @example
   * const tableOptions: TableOptionsIf = { ...new TableOptions(), direction: "rtl" };
   *
   * @since 1.1.98
   * @see [Live demo: right-to-left](https://gui.expert/showcase/rtl/run/) · Training: [Right-to-left](https://gui.expert/training/theming-dark-mode/#rtl)
   */
  direction?: TableDirection;

  /**
   * When the frame around the focused cell is drawn: `"always"` (default – after a click and after a key),
   * `"keyboard"` (only while the table is used with the keyboard, like CSS `:focus-visible`; a mouse press hides it)
   * or `"never"`. The focused cell itself is not affected: arrow keys, Enter and `aria-activedescendant` work in all
   * three modes.
   *
   * Use it instead of hiding `.ge-table-focus-border` with CSS. The type of a {@link FocusModel}
   * (`new FocusModel("none")`) does **not** hide the frame.
   *
   * @example
   * const tableOptions: TableOptionsIf = { ...new TableOptions(), focusFrame: "never" };
   *
   * @since 1.1.115
   */
  focusFrame?: FocusFrameMode;

  /**
   * A cover grid ({@link CoverGridFactory.createCoverGridModel}) fills the whole width: as many tiles of `tileWidth`
   * per row as fit (at least 1), stretched until the last one ends flush with the edge (also next to a classic scroll
   * bar); with `aspectRatio` the height grows with the width (`round(width × aspectRatio) + extraHeight`). A resize is
   * taken over in the same frame with one render (not after {@link resizeEventDebounceDelay}), the top item and the
   * focused item stay. `true` = `{ tileWidth: coverWidth }`, height unchanged. Change it at runtime with
   * {@link TableApi.setCoverGridFill} (the options object stays as it is). `false` switches off a fill that was set
   * on the model. Only for a cover grid body – any other body: a console warning, no effect.
   *
   * Replaces the code apps wrote before 1.1.117: an own `ResizeObserver`, `recalcColumnWidths()` and a function that
   * set `coverWidth`/`coverHeight` (`fitCoversToWidth` in the demo models).
   *
   * @example
   * const tableOptions: TableOptionsIf = {
   *   ...CoverGridFactory.createCoverGridDefaultOptions(264, () => "books"),
   *   coverGridFill: { tileWidth: 165, aspectRatio: 220 / 165, extraHeight: 44 }
   * };
   *
   * @since 1.1.117
   * @see [Live demo: cover grid](https://gui.expert/showcase/covergrid/run/)
   */
  coverGridFill?: boolean | Partial<CoverGridFillOptionsIf>;

  /**
   * Rows that stay visible keep their cells (default `true`, since 1.1.120): a scroll step builds only the rows that
   * come into view – the others keep their row element **with** its cells, only its position changes. The same for a
   * change of selection or focus (a click, an arrow key): only the rows whose selection or focus changed are built.
   * A cell renderer therefore runs **once when its row comes into view** (and with every `repaint()`,
   * `updateCells()`, sorting, filter … as before), its cleanup function once when the row leaves the view or is built
   * again. An `<img>`, `<canvas>`, `<video>`, `<input>` or framework component in a cell is not created again while
   * its row is visible: no reloading images, focus and caret stay.
   *
   * Before 1.1.120 every render pass – also every scroll step – emptied the table and built every visible cell again.
   * Consequence of the new default: data you change **without telling the table** (no `repaint()`, no
   * `updateCells()`) no longer shows up with the next scroll step or click, but when the row is built again.
   * `false` brings back the old behaviour (every pass builds every cell).
   *
   * Horizontal scrolling builds the cells of the scrollable columns as before (the fixed columns stay); a body with
   * col-/rowspans is always built completely.
   *
   * @example
   * // a renderer that must run for every scroll step (rare): switch it off
   * const tableOptions: TableOptionsIf = { ...new TableOptions(), keepCellsOnScroll: false };
   *
   * @since 1.1.120
   */
  keepCellsOnScroll?: boolean;

  /**
   * The state the table starts with: column layout, sorting, tree, checked and selected rows … – e.g. loaded from
   * your server ({@link TableApi.getState}, {@link EventListenerIf.onStateChanged}). A state stored by
   * {@link autoRestoreOptions} wins over it, part by part.
   *
   * @example
   * const saved = (await (await fetch("/api/prefs/orders")).json()) as TableStateIf | null;
   * const tableOptions: TableOptionsIf = { ...new TableOptions(), initialState: saved ?? undefined };
   *
   * @since 1.1.92
   * @see [Live demo: persisted layout](https://gui.expert/showcase/state/run/) · Training: [Remember the state](https://gui.expert/training/persist-state/)
   */
  initialState?: Partial<TableStateIf>;

  /**
   * Delay in ms between the last change of the state (resize, sort, scroll …) and
   * {@link EventListenerIf.onStateChanged} / the save of {@link autoRestoreOptions}. Default 300.
   *
   * @since 1.1.92
   */
  stateChangedDebounceDelay?: number;

  /**
   * Persistent filter row below the column titles ({@link FilterRowOptions}).
   * `true` uses the defaults; an object overrides single fields (`visible`, `debounce`, `height`, `placeholder`,
   * `clearButtonVisible`, `minInputWidthInPx`). Omitted / `false` (default) keeps the header unchanged.
   *
   * @example
   * const tableOptions: TableOptionsIf = { ...new TableOptions(), filterRow: true };
   *
   * @since 1.1.114
   */
  filterRow?: boolean | Partial<FilterRowOptionsIf>;

  /**
   * Per-column filter menu popup ({@link ColumnFilterMenuOptions}): adds a funnel button to every filterable header
   * cell that opens a top-layer dialog with comparison operators and a searchable virtualized value checklist.
   * `true` uses the defaults; an object overrides single fields (`showCondition`, `showValues`, `applyOnChange`,
   * `maxValues`). Omitted / `false` (default) renders no funnel buttons.
   *
   * @example
   * const tableOptions: TableOptionsIf = { ...new TableOptions(), columnFilterMenu: true };
   *
   * @since 1.1.114
   */
  columnFilterMenu?: boolean | Partial<ColumnFilterMenuOptionsIf>;

  /**
   * Global options for built-in column filters ({@link TableApi.setColumnFilter}): `managed: false` disables
   * client-side filtering and reports changes via {@link EventListenerIf.onFilterChanged} (for server-side filtering),
   * `caseSensitive`, `locale` and `maxValues`.
   *
   * @example
   * const tableOptions: TableOptionsIf = { ...new TableOptions(), columnFilter: { caseSensitive: true } };
   *
   * @since 1.1.114
   */
  columnFilter?: Partial<ColumnFilterOptionsIf>;

  /**
   * Localizable UI texts for the filter row, filter menu and column chooser ({@link ColumnFilterTexts}).
   *
   * @example
   * const tableOptions: TableOptionsIf = {
   *   ...new TableOptions(),
   *   columnFilterTexts: { searchPlaceholder: "Suchen", ok: "OK", cancel: "Abbrechen" }
   * };
   *
   * @since 1.1.114
   */
  columnFilterTexts?: Partial<ColumnFilterTextsIf>;
}

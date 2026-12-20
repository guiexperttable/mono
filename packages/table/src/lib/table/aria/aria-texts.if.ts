import { SortState } from "../data/common/sort-state.type";

/**
 * The texts the table speaks to screen reader users: announcements of the live region (sorting, filter, copy,
 * select all) and the accessible names of controls the table renders (row checkboxes, header group toggles).
 *
 * The defaults are English ({@link AriaTexts}). Override single functions – e.g. for another language – with
 * {@link TableOptionsIf.ariaTexts}; the others keep their default.
 *
 * Every function returns plain text. It is written with `textContent` / `setAttribute`, never as HTML,
 * so data in it (column labels, group labels) needs no escaping.
 *
 * @example
 * const tableOptions: TableOptionsIf = {
 *   ...new TableOptions(),
 *   ariaTexts: {
 *     filtered: (rowCount: number) => `${rowCount} Zeilen`,
 *     sorted: (column: string, state: SortState) => state ? `Sortiert nach ${column}` : `Sortierung entfernt`,
 *   },
 * };
 *
 * @since 1.1.91
 * @see Training: [Accessible tables: keyboard and screen readers](https://gui.expert/training/accessibility/)
 * @category Accessibility
 */
export interface AriaTextsIf {

  /**
   * Announced after a column was sorted (a click on the header, Enter on a header cell, {@link TableApi.sortByColumn}).
   *
   * @param {string} columnLabel - the header label of the column
   * @param {SortState} sortState - the new sort state, `""` = unsorted
   * @returns {string} default: `"Sorted by Total, descending"`, `"Sorting of Total removed"`
   */
  sorted(columnLabel: string, sortState: SortState): string;

  /**
   * Announced after the external filter changed ({@link TableApi.externalFilterChanged}).
   *
   * @param {number} rowCount - the number of rows the body shows now
   * @returns {string} default: `"42 rows"`, `"1 row"`, `"No rows"`
   */
  filtered(rowCount: number): string;

  /**
   * Announced after cells were copied to the clipboard (Ctrl/⌘+C, {@link TableApi.copyToClipboard}).
   *
   * @param {number} cellCount - the number of copied cells
   * @returns {string} default: `"12 cells copied"`, `"1 cell copied"`
   */
  copied(cellCount: number): string;

  /**
   * Announced after Ctrl/⌘+A.
   *
   * @returns {string} default: `"All cells selected"`
   */
  allSelected(): string;

  /**
   * Announced after the selection was cleared by the keyboard (e.g. Ctrl+Shift+A).
   *
   * @returns {string} default: `"Selection cleared"`
   */
  selectionCleared(): string;

  /**
   * The accessible name of the checkbox of a body row.
   *
   * @param {number} rowNumber - 1-based number of the row in the body
   * @returns {string} default: `"Select row 5"`
   */
  selectRow(rowNumber: number): string;

  /**
   * The accessible name of the checkbox in the header (checks all rows).
   *
   * @returns {string} default: `"Select all rows"`
   */
  selectAllRows(): string;

  /**
   * The accessible name of the toggle button of a collapsed header group.
   *
   * @param {string} groupLabel - the label of the group
   * @returns {string} default: `"Expand group Q1"`
   */
  expandGroup(groupLabel: string): string;

  /**
   * The accessible name of the toggle button of an expanded header group.
   *
   * @param {string} groupLabel - the label of the group
   * @returns {string} default: `"Collapse group Q1"`
   */
  collapseGroup(groupLabel: string): string;

  /**
   * Announced when a row drag starts (optional – {@link AriaTexts} has a default).
   *
   * @param {number} rowCount - number of dragged rows
   * @returns {string} default: `"Dragging 1 row. Press Escape to cancel."`
   * @since 1.1.95
   */
  rowDragStarted?(rowCount: number): string;

  /**
   * Announced after rows were moved by drag and drop or Ctrl+Alt+↑/↓ (optional – {@link AriaTexts} has a default).
   *
   * @param {number} position - 1-based position of the first moved row
   * @param {number} rowCount - number of displayed rows
   * @returns {string} default: `"Row moved to position 7 of 20"`
   * @since 1.1.95
   */
  rowMoved?(position: number, rowCount: number): string;

  /**
   * Announced when rows cannot be moved: the table is sorted or filtered (managed row drag), or the row cannot move
   * further (optional – {@link AriaTexts} has a default).
   *
   * @returns {string} default: `"Rows cannot be moved while the table is sorted or filtered"`
   * @since 1.1.95
   */
  rowMoveNotPossible?(): string;

  /**
   * Announced when a row drag was cancelled (Escape) – optional, {@link AriaTexts} has a default.
   *
   * @returns {string} default: `"Drag cancelled"`
   * @since 1.1.95
   */
  rowDragCancelled?(): string;

  /**
   * Announced after a fill (fill handle, Ctrl/⌘+D, Ctrl/⌘+R) – optional, {@link AriaTexts} has a default.
   *
   * @param {number} cellCount - the number of filled cells
   * @returns {string} default: `"3 cells filled"`
   * @since 1.1.96
   */
  cellsFilled?(cellCount: number): string;

  /**
   * Announced when a fill is refused because it covers too many cells ({@link FillHandleOptionsIf.maxCells}).
   *
   * @param {number} maxCells - the limit
   * @returns {string} default: `"Too many cells to fill (at most 100000)"`
   * @since 1.1.96
   */
  fillTooLarge?(maxCells: number): string;

  /**
   * Announced after a value was marked in a batch edit (or set back).
   *
   * @param {number} pendingCount - the number of pending cells
   * @returns {string} default: `"3 changes not saved"`, `"No unsaved changes"`
   * @since 1.1.96
   */
  pendingChanges?(pendingCount: number): string;

  /**
   * Announced after {@link TableApi.commitBatchEdit}.
   *
   * @param {number} cellCount - the number of written cells
   * @returns {string} default: `"3 changes saved"`
   * @since 1.1.96
   */
  changesCommitted?(cellCount: number): string;

  /**
   * Announced after {@link TableApi.cancelBatchEdit}.
   *
   * @returns {string} default: `"Changes discarded"`
   * @since 1.1.96
   */
  changesDiscarded?(): string;

  /**
   * Announced when invalid values block {@link TableApi.commitBatchEdit}.
   *
   * @param {number} invalidCount - the number of invalid cells
   * @returns {string} default: `"2 invalid values – nothing saved"`
   * @since 1.1.96
   */
  commitBlocked?(invalidCount: number): string;

  /**
   * Announced when an edited value is invalid ({@link ColumnDefIf.validate}) and not written (without batch edit).
   *
   * @param {string} message - the message of the validator
   * @returns {string} default: `"Invalid value: <message>"`
   * @since 1.1.96
   */
  invalidValue?(message: string): string;

  /**
   * Announced after a detail row was expanded (master/detail).
   *
   * @returns {string} default: `"Details expanded"`
   * @since 1.1.97
   */
  detailExpanded?(): string;

  /**
   * Announced after a detail row was collapsed (master/detail).
   *
   * @returns {string} default: `"Details collapsed"`
   * @since 1.1.97
   */
  detailCollapsed?(): string;

  /**
   * Announced when the cell editor opens (Excel-style editing).
   *
   * @param {string} columnLabel - the column label
   * @returns {string} default: `"Editing Price"`
   * @since 1.1.99
   */
  editingStarted?(columnLabel: string): string;

  /**
   * Announced when a key is typed on a cell that cannot be edited (Excel-style editing).
   *
   * @returns {string} default: `"Read only"`
   * @since 1.1.99
   */
  readOnlyCell?(): string;

  /**
   * Announced after Delete/Backspace cleared cells.
   *
   * @param {number} cellCount - the number of cleared cells
   * @returns {string} default: `"8 cells cleared"`
   * @since 1.1.99
   */
  cellsCleared?(cellCount: number): string;

  /**
   * Announced when more cells should be cleared than `EditingOptionsIf.maxClearCells` allows.
   *
   * @param {number} maxCells - the limit
   * @returns {string} default: `"Too many cells to clear (at most 1000000)"`
   * @since 1.1.99
   */
  clearTooLarge?(maxCells: number): string;

  /**
   * Announced when Shift+arrows change the selected range (the focus stays on the active cell).
   *
   * @param {number} rowCount - rows of the range
   * @param {number} columnCount - shown columns of the range
   * @returns {string} default: `"3 rows, 2 columns selected"`
   * @since 1.1.99
   */
  rangeSelected?(rowCount: number, columnCount: number): string;

  /**
   * Announced after Shift+Space selected the rows of the active cell.
   *
   * @param {number} rowCount - number of selected rows
   * @returns {string} default: `"Row selected"`
   * @since 1.1.99
   */
  rowSelected?(rowCount: number): string;

  /**
   * Announced after Ctrl+Space selected the columns of the active cell.
   *
   * @param {number} columnCount - number of selected columns
   * @returns {string} default: `"Column selected"`
   * @since 1.1.99
   */
  columnSelected?(columnCount: number): string;

  /**
   * The description of the grid with Excel-style editing (`aria-description` of the host): how it is used.
   *
   * @returns {string} default: `"Type to edit a cell, Enter to edit or commit, Escape to cancel. Tab in the last column leaves the table."`
   * @since 1.1.99
   */
  gridEditingHint?(): string;

  /**
   * Announced after Ctrl/⌘+V (copy, cut and paste, `tableOptions.clipboard`).
   *
   * @param {number} cellCount - the number of pasted cells
   * @param {number} skippedCount - cells left out (read only, invalid, cut off at the last column)
   * @returns {string} default: `"6 cells pasted"`, `"4 cells pasted, 2 skipped"`
   * @since 1.1.99
   */
  cellsPasted?(cellCount: number, skippedCount: number): string;

  /**
   * Announced when more cells should be pasted than `ClipboardOptionsIf.maxPasteCells` allows.
   *
   * @param {number} maxCells - the limit
   * @returns {string} default: `"Too many cells to paste (at most 1000000)"`
   * @since 1.1.99
   */
  pasteTooLarge?(maxCells: number): string;

  /**
   * Announced when more cells should be copied than `CopyService.maxCopyCells` allows.
   *
   * @param {number} maxCells - the limit
   * @returns {string} default: `"Too many cells to copy (at most 1000000)"`
   * @since 1.1.99
   */
  copyTooLarge?(maxCells: number): string;

  /**
   * Announced after Ctrl/⌘+X: the cells are marked and move on the next paste.
   *
   * @param {number} cellCount - the number of cut cells
   * @returns {string} default: `"6 cells cut, paste to move them"`
   * @since 1.1.99
   */
  cutMarked?(cellCount: number): string;

  /**
   * Announced when several ranges are selected and only the last one is copied (like Google Sheets).
   *
   * @returns {string} default: `"Only the last selected range was copied"`
   * @since 1.1.99
   */
  copiedLastRangeOnly?(): string;

  /**
   * Announced after Ctrl/⌘+Z (undo and redo, `tableOptions.undo`).
   *
   * @param {string} label - the step: `"Edit"`, `"Paste"`, `"Fill"` …
   * @param {number} cellCount - cells written back
   * @returns {string} default: `"Undo Paste, 6 cells"`
   * @since 1.1.99
   */
  undone?(label: string, cellCount: number): string;

  /**
   * Announced after Ctrl+Y / Ctrl/⌘+Shift+Z.
   *
   * @param {string} label - the step
   * @param {number} cellCount - cells written again
   * @returns {string} default: `"Redo Paste, 6 cells"`
   * @since 1.1.99
   */
  redone?(label: string, cellCount: number): string;

  /** @returns {string} default: `"Nothing to undo"` @since 1.1.99 */
  nothingToUndo?(): string;

  /** @returns {string} default: `"Nothing to redo"` @since 1.1.99 */
  nothingToRedo?(): string;

  /**
   * Added to the undo/redo announcement when cells were left out (changed meanwhile, row gone, read only).
   *
   * @param {number} cellCount - cells left out
   * @returns {string} default: `"2 cells skipped"`
   * @since 1.1.99
   */
  undoSkipped?(cellCount: number): string;

  /**
   * Announced when one change has more cells than `UndoOptionsIf.maxCells`: the history is emptied.
   *
   * @param {number} maxCells - the limit
   * @returns {string} default: `"This change cannot be undone (more than 1000000 cells)"`
   * @since 1.1.99
   */
  undoHistoryCleared?(maxCells: number): string;

  /**
   * Announced when a cell formula with a syntax error is stored (it shows `#ERROR!`, `tableOptions.cellFormulas`).
   *
   * @param {string} message - the parser's message
   * @returns {string} default: `"Formula error: <message>"`
   * @since 1.1.99
   */
  formulaError?(message: string): string;

  /**
   * The label of the list of function suggestions while a cell formula is typed.
   *
   * @returns {string} default: `"Functions"`
   * @since 1.1.99
   */
  functionSuggestions?(): string;

  /**
   * Announced when a reference is inserted by pointing (arrow keys or a click while typing a formula).
   *
   * @param {string} reference - e.g. `"B2"` or `"B2:B4"`
   * @returns {string} default: the reference
   * @since 1.1.99
   */
  referenceInserted?(reference: string): string;

  /**
   * Announced after rows were inserted (`TableApi.insertRows`).
   *
   * @param {number} count - the rows
   * @returns {string} default: `"3 rows inserted"`
   * @since 1.1.99
   */
  rowsInserted?(count: number): string;

  /**
   * Announced after rows were deleted (`TableApi.deleteRows`).
   *
   * @param {number} count - the rows
   * @returns {string} default: `"3 rows deleted"`
   * @since 1.1.99
   */
  rowsDeleted?(count: number): string;

  /**
   * Announced after columns were inserted (`TableApi.insertColumns`).
   *
   * @param {number} count - the columns
   * @returns {string} default: `"2 columns inserted"`
   * @since 1.1.99
   */
  columnsInserted?(count: number): string;

  /**
   * Announced after columns were deleted (`TableApi.deleteColumns`).
   *
   * @param {number} count - the columns
   * @returns {string} default: `"2 columns deleted"`
   * @since 1.1.99
   */
  columnsDeleted?(count: number): string;

  /**
   * Accessible name of a column filter input in the persistent filter row ({@link TableOptionsIf.filterRow}).
   *
   * @param {string} columnLabel - the header label of the column
   * @returns {string} default: `"Filter Region"`
   * @since 1.1.114
   */
  filterInput?(columnLabel: string): string;

  /**
   * Accessible name of the clear (`×`) button of a column filter input ({@link TableOptionsIf.filterRow}).
   *
   * @param {string} columnLabel - the header label of the column
   * @returns {string} default: `"Clear filter for Region"`
   * @since 1.1.114
   */
  clearColumnFilter?(columnLabel: string): string;

  /**
   * Accessible name of the header funnel button when the column has no active filter ({@link TableOptionsIf.columnFilterMenu}).
   *
   * @param {string} columnLabel - the header label of the column
   * @returns {string} default: `"Filter menu for Region"`
   * @since 1.1.114
   */
  filterColumn?(columnLabel: string): string;

  /**
   * Accessible name of the header funnel button when the column has an active filter ({@link TableOptionsIf.columnFilterMenu}).
   *
   * @param {string} columnLabel - the header label of the column
   * @returns {string} default: `"Filter menu for Region (active)"`
   * @since 1.1.114
   */
  filterColumnActive?(columnLabel: string): string;

  /**
   * Accessible name of the per-column filter menu dialog ({@link TableOptionsIf.columnFilterMenu}).
   *
   * @param {string} columnLabel - the header label of the column
   * @returns {string} default: `"Filter Region"`
   * @since 1.1.114
   */
  filterMenuDialog?(columnLabel: string): string;

  /**
   * Accessible name of the column chooser dialog ({@link TableApi.showColumnChooser}).
   *
   * @returns {string} default: `"Choose columns"`
   * @since 1.1.114
   */
  columnChooserDialog?(): string;
}

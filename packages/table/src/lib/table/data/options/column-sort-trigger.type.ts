/**
 * What sorts a column with the mouse ({@link TableOptionsIf.columnSortTrigger}):
 *
 * - `"click"` (default since 1.1.122): a single click on the header of a sortable column sorts – the next state of
 *   {@link TableOptionsIf.sortOrder} per click (a double click = two steps);
 * - `"doubleClick"`: a double click sorts, a single click does nothing (the behaviour up to 1.1.121);
 * - `"none"`: the mouse does not sort – for apps that sort in their own click handler
 *   ({@link TableApi.sortByColumn}).
 *
 * Enter on the focused header cell and {@link TableApi.sortByColumn} sort in every mode.
 *
 * @example
 * const tableOptions: TableOptionsIf = { ...new TableOptions(), columnSortTrigger: "doubleClick" };
 *
 * @category Sorting & filtering
 * @since 1.1.122
 */
export type ColumnSortTrigger = "click" | "doubleClick" | "none";

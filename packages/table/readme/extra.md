## Quick answers

- **Hide the scroll bars:** `.my-table .ge-table-scroll-viewport { scrollbar-width: none; }` – the table uses the full
  width and height; wheel, touch, keyboard and the API still scroll.
- **Rows are appended all the time** (live log, ticker): `tableApi.repaintHard({ py })` counts the rows and shows the
  position in one render pass (`py: Number.MAX_SAFE_INTEGER` follows the end) – since 1.1.107.
- **Rows arrive all the time (log, stream)?** `tableApi.appendRows(rows, { follow: "auto", maxRows })` – in place, one
  render, selection stays (since 1.1.108); not `addRows()` (copies everything, resets filter and sort).
- **Clicks lost while the table updates?** Fixed in 1.1.108: a render between `mousedown` and `mouseup` no longer
  swallows `mouseClicked` – the table reports the click for the pressed cell itself.
- **Dragging files out of the window (Tauri, Electron)?** Call `tableApi.releaseMouse()` right before the native drag
  starts – the system takes the mouse and no `mouseup` reaches the page (since 1.1.119; the table also notices it
  with the next mouse movement without the button). `tableApi.isMouseDown()` tells the state.
- **Sort on a double click again, or not by the mouse at all:** `tableOptions.columnSortTrigger: "doubleClick"`
  resp. `"none"` – since 1.1.122 a single click on the header of a sortable column sorts.
- **Typed into the filter row and nothing changed:** the text is no filter for that column yet (`>` alone, `abc` in a
  number column) – the last valid filter stays. Since 1.1.122 the field is red with a hint, and placeholders show the
  syntax (`>100, 10..20`).
- **Own area model with other row heights:** return them from `getRowHeight(i)` and, if all are equal,
  `getConstantRowHeight()` – the scroll height follows them (since 1.1.107; `defaultRowHeights` is only the default).
- **`repaint()` or `repaintHard()`?** `repaint()` for changed values, `repaintHard()` when rows were added or removed.
- **Own keys** (Delete, Enter): `keydown` on the host + `tableApi.getActiveCell()` – there is no keyboard event.
- **Selected rows:** `selectionModel.getMergedRowIndices(n)` → `tableApi.getBodyModel().getRowByIndex(i)` (pass your own
  `SelectionModel` – the default type is `"none"`).
- **Save the column layout when the user drags a column:** `onColumnResizeEnd` / `onColumnMoveEnd` (wrappers
  `columnResizeEnd`, `columnMoveEnd`) – once per drag, after the change, only for the user (since 1.1.110). Lock one
  column: `ColumnDef.resizable: false`, `movable: false`.
- **Built-in column filters, value checklist or column chooser:** `filterRow: true`, `columnFilterMenu: true`,
  `tableApi.showColumnChooser(button)` (since 1.1.114); `onFilterChanged` (wrapper `filterChanged`), server-side mode
  via `columnFilter: { managed: false }`.
- **Open a row or a cover with Enter or a double click:** `listener.onCellActivated = evt => open(evt.row ?? evt.value)`
  (wrappers `cellActivated`, since 1.1.115) – one handler for keyboard and mouse.
- **Hide the focus frame:** `tableOptions.focusFrame: "never"`, or `"keyboard"` to show it only while the table is used
  with the keyboard (since 1.1.115) – not with CSS.
- **Cover grid warns "the body model has no row objects"?** Fixed in 1.1.116 – the scroll state stores the first
  visible item, no warning. Do not set `getRowId: (_row, rowIndex) => rowIndex` for a cover grid.
- **Cover grid tiles should fill the whole width?** `tableOptions.coverGridFill: { tileWidth: 165, aspectRatio: 220 / 165 }`
  (since 1.1.117) – no own `ResizeObserver`; size slider: `tableApi.setCoverGridFill({ tileWidth })`.
- **Pictures in cells flicker while scrolling, an input in a cell loses the focus?** Fixed in 1.1.120: rows that stay
  visible keep their cells – `render()` runs once per row in view, its cleanup once when the row leaves. A click or an
  arrow key builds no cell either. No cache "URL → element" needed.
- **A changed row object does not show after scrolling?** Since 1.1.120 a visible row keeps its cells: call
  `tableApi.updateCells(...)`, `repaint()` or `repaintHard()`. Old behaviour: `tableOptions.keepCellsOnScroll: false`.
- **AI assistants:** `llms.txt` in this package – recipes and pitfalls, every snippet compiled against the API.
- **Nothing visible?** The host div needs a fixed height and the stylesheet `@guiexpert/table/css/main.css`.

More: [FAQ in the developer guide](https://github.com/guiexperttable/mono/blob/main/instructions.md#626-faq--quick-answers).

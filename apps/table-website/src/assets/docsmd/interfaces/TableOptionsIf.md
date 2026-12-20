[GuiExpert Table API](../README.md) / [Exports](../modules.md) / TableOptionsIf

# Interface: TableOptionsIf

Represents the options for configuring a table.

| Class Property                   | Description                                                                                   |
|----------------------------------|-----------------------------------------------------------------------------------------------|
| headerSeparatorBorderVisible     | Indicates whether the header separator border is visible.                                      |
| footerSeparatorBorderVisible     | Indicates whether the footer separator border is visible or not.                                |
| fixedEastSeparatorBorderVisible  | Determines whether the fixed east separator border is visible.                                  |
| fixedWestSeparatorBorderVisible  | Indicates whether the fixed west separator border should be visible.                            |
| verticalBorderVisible            | Indicates whether the vertical border is visible.                                               |
| horizontalBorderVisible          | Represents the visibility of the horizontal border.                                             |
| overflowX                        | Determines the behavior of horizontal overflow for the table body (scroll port).               |
| overflowY                        | Determines the behavior of vertical overflow for the table body (scroll port).                 |
| tableTopBorderVisible            | Indicates whether the top border of a table is visible or hidden.                                |
| tableBottomBorderVisible         | Specifies whether the bottom border of a table is visible.                                       |
| hoverRowVisible                  | Flag indicating whether the hover color of a row is visible or not in general.                  |
| hoverColumnVisible               | Flag indicating whether the hover color of a column is visible or not in general.               |
| columnsResizable                 | Represents whether the columns are resizable.                                                    |
| columnsDraggable                 | Flag indicating whether the columns are draggable.                                               |
| columnResizeHandleWidthInPx      | The width of the column resize handle in pixels.                                                 |
| headerVerticalSeparator          | Represents whether a vertical separator should be displayed in a header.                        |
| footerVerticalSeparator          | Indicates whether a vertical separator should be displayed in the footer.                       |
| defaultRowHeights                | Represents the default row heights for a given table.                                            |
| headerToggleExpandCollapseIcons  | Indicates whether to show toggle icons in the header.                                            |
| treeOptions                      | Represents the options for configuring a tree.                                                   |
| headerGroupOptions               | Represents the options for expnded/collapsed icons of the header groups.                                                   |
| showCheckboxWihoutExtraColumn    | Indicates whether to show checkbox without an extra column.                                       |
| externalFilterFunction           | Represents the external filter function used to filter table rows.                                |
| sortedOptions                    | Represents a sorted options object.                                                              |
| sortOrder                        | Represents the sort order of the columns.                                                        |
| columnSortTrigger                | What sorts a column with the mouse: "click" (default), "doubleClick" or "none".                  |
| autoRestoreOptions               | Represents auto restoration options.                                                             |
| getEditRenderer                  | Retrieves the edit renderer for a specific action.                                                |
| getSelectionModel                | Retrieves the selection model for a specific object.                                              |
| getFocusModel                    | Retrieves the focus model of the component.                                                       |
| shortcutActionIdMapping          | Represents a mapping of shortcut action IDs.                                                     |

Start from the defaults in [TableOptions](../classes/TableOptions.md) and change only what you need.

**`Example`**

```ts
const tableOptions: TableOptionsIf = {
  ...new TableOptions(),
  hoverColumnVisible: false,
  columnsDraggable: false,
  defaultRowHeights: { header: 40, body: 30, footer: 36 }
};
```

**`See`**

Training: [TableOptions: behaviour and look](https://gui.expert/training/table-options/)

## Implemented by

- [`TableOptions`](../classes/TableOptions.md)

## Table of contents

### Properties

- [ariaDescribedBy](TableOptionsIf.md#ariadescribedby)
- [ariaLabel](TableOptionsIf.md#arialabel)
- [ariaLabelledBy](TableOptionsIf.md#arialabelledby)
- [ariaTexts](TableOptionsIf.md#ariatexts)
- [autoRestoreOptions](TableOptionsIf.md#autorestoreoptions)
- [batchEdit](TableOptionsIf.md#batchedit)
- [cellFormulas](TableOptionsIf.md#cellformulas)
- [clipboard](TableOptionsIf.md#clipboard)
- [columnAutoWidth](TableOptionsIf.md#columnautowidth)
- [columnFilter](TableOptionsIf.md#columnfilter)
- [columnFilterMenu](TableOptionsIf.md#columnfiltermenu)
- [columnFilterTexts](TableOptionsIf.md#columnfiltertexts)
- [columnResizeHandleWidthInPx](TableOptionsIf.md#columnresizehandlewidthinpx)
- [columnSortTrigger](TableOptionsIf.md#columnsorttrigger)
- [columnsDraggable](TableOptionsIf.md#columnsdraggable)
- [columnsResizable](TableOptionsIf.md#columnsresizable)
- [coverGridFill](TableOptionsIf.md#covergridfill)
- [defaultRowHeights](TableOptionsIf.md#defaultrowheights)
- [direction](TableOptionsIf.md#direction)
- [editing](TableOptionsIf.md#editing)
- [externalFilterFunction](TableOptionsIf.md#externalfilterfunction)
- [fillHandle](TableOptionsIf.md#fillhandle)
- [filterRow](TableOptionsIf.md#filterrow)
- [fixedEastSeparatorBorderVisible](TableOptionsIf.md#fixedeastseparatorbordervisible)
- [fixedWestSeparatorBorderVisible](TableOptionsIf.md#fixedwestseparatorbordervisible)
- [focusFrame](TableOptionsIf.md#focusframe)
- [footerSeparatorBorderVisible](TableOptionsIf.md#footerseparatorbordervisible)
- [footerVerticalSeparator](TableOptionsIf.md#footerverticalseparator)
- [getEditRenderer](TableOptionsIf.md#geteditrenderer)
- [getFocusModel](TableOptionsIf.md#getfocusmodel)
- [getSelectionModel](TableOptionsIf.md#getselectionmodel)
- [headerGroupOptions](TableOptionsIf.md#headergroupoptions)
- [headerSeparatorBorderVisible](TableOptionsIf.md#headerseparatorbordervisible)
- [headerToggleExpandCollapseIcons](TableOptionsIf.md#headertoggleexpandcollapseicons)
- [headerVerticalSeparator](TableOptionsIf.md#headerverticalseparator)
- [horizontalBorderVisible](TableOptionsIf.md#horizontalbordervisible)
- [hoverColumnVisible](TableOptionsIf.md#hovercolumnvisible)
- [hoverRowVisible](TableOptionsIf.md#hoverrowvisible)
- [initialState](TableOptionsIf.md#initialstate)
- [keepCellsOnScroll](TableOptionsIf.md#keepcellsonscroll)
- [masterDetail](TableOptionsIf.md#masterdetail)
- [overflowX](TableOptionsIf.md#overflowx)
- [overflowY](TableOptionsIf.md#overflowy)
- [overlayOptions](TableOptionsIf.md#overlayoptions)
- [resizeEventDebounceDelay](TableOptionsIf.md#resizeeventdebouncedelay)
- [rowDragOptions](TableOptionsIf.md#rowdragoptions)
- [shortcutActionIdMapping](TableOptionsIf.md#shortcutactionidmapping)
- [shortcutActionsDisabled](TableOptionsIf.md#shortcutactionsdisabled)
- [showCheckboxWihoutExtraColumn](TableOptionsIf.md#showcheckboxwihoutextracolumn)
- [sortOrder](TableOptionsIf.md#sortorder)
- [sortedOptions](TableOptionsIf.md#sortedoptions)
- [spreadsheet](TableOptionsIf.md#spreadsheet)
- [stateChangedDebounceDelay](TableOptionsIf.md#statechangeddebouncedelay)
- [tableBottomBorderVisible](TableOptionsIf.md#tablebottombordervisible)
- [tableTopBorderVisible](TableOptionsIf.md#tabletopbordervisible)
- [treeOptions](TableOptionsIf.md#treeoptions)
- [undo](TableOptionsIf.md#undo)
- [verticalBorderVisible](TableOptionsIf.md#verticalbordervisible)

## Properties

### ariaDescribedBy

• `Optional` **ariaDescribedBy**: `string`

The id of an element that describes the table, e.g. a hint below it (`aria-describedby` of the grid).

**`Example`**

```ts
// <p id="orders-hint">Click a header to sort.</p>
const tableOptions: TableOptionsIf = { ...new TableOptions(), ariaDescribedBy: "orders-hint" };
```

**`Since`**

1.1.91

#### Defined in

[src/lib/table/data/options/table-options.if.ts:368](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/data/options/table-options.if.ts#L368)

___

### ariaLabel

• `Optional` **ariaLabel**: `string`

The accessible name of the table for screen readers (`aria-label` of the grid), e.g. `"Orders"`.
Prefer [ariaLabelledBy](TableOptionsIf.md#arialabelledby) if the page shows a title.

**`Example`**

```ts
const tableOptions: TableOptionsIf = { ...new TableOptions(), ariaLabel: "Orders" };
```

**`Since`**

1.1.91

**`See`**

[Live demo: accessible order table](https://gui.expert/showcase/accessibility/run/) · Training: [Accessible tables: keyboard and screen readers](https://gui.expert/training/accessibility/)

#### Defined in

[src/lib/table/data/options/table-options.if.ts:345](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/data/options/table-options.if.ts#L345)

___

### ariaLabelledBy

• `Optional` **ariaLabelledBy**: `string`

The id of the element that names the table, e.g. a heading above it (`aria-labelledby` of the grid).
Takes precedence over [ariaLabel](TableOptionsIf.md#arialabel).

**`Example`**

```ts
// <h2 id="orders-title">Orders 2026</h2> <div class="table-div"></div>
const tableOptions: TableOptionsIf = { ...new TableOptions(), ariaLabelledBy: "orders-title" };
```

**`Since`**

1.1.91

#### Defined in

[src/lib/table/data/options/table-options.if.ts:357](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/data/options/table-options.if.ts#L357)

___

### ariaTexts

• `Optional` **ariaTexts**: `Partial`\<[`AriaTextsIf`](AriaTextsIf.md)\>

Own texts for screen readers – announcements (sorting, filter, copy, select all) and the names of the row
checkboxes and header group toggles. Functions you leave out keep their English default ([AriaTexts](../classes/AriaTexts.md)).

**`Example`**

```ts
const tableOptions: TableOptionsIf = {
  ...new TableOptions(),
  ariaTexts: {
    filtered: (rowCount: number) => `${rowCount} Zeilen`,
    copied: (cellCount: number) => `${cellCount} Zellen kopiert`,
    selectRow: (rowNumber: number) => `Zeile ${rowNumber} auswählen`,
  },
};
```

**`Since`**

1.1.91

#### Defined in

[src/lib/table/data/options/table-options.if.ts:386](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/data/options/table-options.if.ts#L386)

___

### autoRestoreOptions

• `Optional` **autoRestoreOptions**: [`AutoRestoreOptionsIf`](AutoRestoreOptionsIf.md)\<`any`\>

Remember sorting, scroll position and expanded tree nodes in `localStorage`. Off by default.

**`See`**

 - [AutoRestoreOptions](../classes/AutoRestoreOptions.md)
 - Training: [Remember the state](https://gui.expert/training/persist-state/)

#### Defined in

[src/lib/table/data/options/table-options.if.ts:301](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/data/options/table-options.if.ts#L301)

___

### batchEdit

• `Optional` **batchEdit**: `boolean` \| `Partial`\<[`BatchEditOptionsIf`](BatchEditOptionsIf.md)\>

Batch edit always on: edited and filled values are collected (marked `ge-table-cell-pending`) and written with
[TableApi.commitBatchEdit](../classes/TableApi.md#commitbatchedit) or discarded with [TableApi.cancelBatchEdit](../classes/TableApi.md#cancelbatchedit). Without it, start a batch
edit with [TableApi.startBatchEdit](../classes/TableApi.md#startbatchedit) (it ends with commit or cancel).

**`Example`**

```ts
const tableOptions: TableOptionsIf = { ...new TableOptions(), batchEdit: true };
```

**`Since`**

1.1.96

**`See`**

[Live demo: fill handle & batch edit](https://gui.expert/showcase/batchedit/run/) · Training: [Fill handle and batch edit](https://gui.expert/training/inline-editing/#fill-batch)

#### Defined in

[src/lib/table/data/options/table-options.if.ts:555](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/data/options/table-options.if.ts#L555)

___

### cellFormulas

• `Optional` **cellFormulas**: `boolean` \| `Partial`\<[`CellFormulaOptionsIf`](CellFormulaOptionsIf.md)\>

Cell formulas like in Excel: a text with a leading `=` in the data (`row.total = "=B2*C2"`) is calculated –
references `A1`, `$B$3`, `B2:D10`, `A:A`, ≈ 70 functions, dependencies are recalculated after every write.
Row 1 is the first row of `getAllRows()` (sorting and filtering keep the references), column A the first data
column (row numbers and checkboxes don't count). The data keep the formula text; sorting, filters, totals, copy
and the Excel export use the results. `'=…` is the text `=…`. `true` = every data column with the defaults of
[CellFormulaOptions](../classes/CellFormulaOptions.md); `{ columns: ["total"] }` = only these properties. Flat bodies only (objects or
arrays; a tree, row grouping, pivot table or master/detail: a warning, no formulas). Not set: `"=1+1"` is text.

**`Example`**

```ts
const tableOptions: TableOptionsIf = {
  ...new TableOptions(),
  editing: { defaultEditable: true },
  cellFormulas: true,
};
```

**`Since`**

1.1.99

#### Defined in

[src/lib/table/data/options/table-options.if.ts:528](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/data/options/table-options.if.ts#L528)

___

### clipboard

• `Optional` **clipboard**: `boolean` \| `Partial`\<[`ClipboardOptionsIf`](ClipboardOptionsIf.md)\>

Copy, cut and paste like Excel and Google Sheets: Ctrl/⌘+C puts tab-separated text (with Excel's quoting) and an
HTML table into the clipboard, Ctrl/⌘+X marks the range (dashed frame) and moves it on paste, Ctrl/⌘+V pastes
from the anchor – tiled over a selected range, cut off at the last column, skipping read-only cells; **one**
`onModelChanged` with `source: "paste"` (or `"cut"`). `true` = defaults ([ClipboardOptions](../classes/ClipboardOptions.md)); without the
option Ctrl/⌘+C copies as before and Ctrl/⌘+X/V do nothing.

**`Example`**

```ts
const tableOptions: TableOptionsIf = {
  ...new TableOptions(),
  getSelectionModel: () => new SelectionModel("range", "multi"),
  editing: true,
  clipboard: true,
};
```

**`Since`**

1.1.99

#### Defined in

[src/lib/table/data/options/table-options.if.ts:489](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/data/options/table-options.if.ts#L489)

___

### columnAutoWidth

• `Optional` **columnAutoWidth**: `Partial`\<[`ColumnAutoWidthOptionsIf`](ColumnAutoWidthOptionsIf.md)\>

Fitting a column width to its content: double click on the resize handle (on by default), the number of body
rows that are measured, an own measurement (see [ColumnAutoWidthOptionsIf](ColumnAutoWidthOptionsIf.md)). Also used by
[TableApi.autoResizeColumn](../classes/TableApi.md#autoresizecolumn) and [TableApi.autoResizeColumns](../classes/TableApi.md#autoresizecolumns).

**`Example`**

```ts
const tableOptions: TableOptionsIf = {
  ...new TableOptions(),
  columnAutoWidth: { getWidth: ctx => ctx.property === "id" ? 80 : undefined },
};
```

**`Since`**

1.1.110

#### Defined in

[src/lib/table/data/options/table-options.if.ts:432](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/data/options/table-options.if.ts#L432)

___

### columnFilter

• `Optional` **columnFilter**: `Partial`\<[`ColumnFilterOptionsIf`](ColumnFilterOptionsIf.md)\>

Global options for built-in column filters ([TableApi.setColumnFilter](../classes/TableApi.md#setcolumnfilter)): `managed: false` disables
client-side filtering and reports changes via [EventListenerIf.onFilterChanged](EventListenerIf.md#onfilterchanged) (for server-side filtering),
`caseSensitive`, `locale` and `maxValues`.

**`Example`**

```ts
const tableOptions: TableOptionsIf = { ...new TableOptions(), columnFilter: { caseSensitive: true } };
```

**`Since`**

1.1.114

#### Defined in

[src/lib/table/data/options/table-options.if.ts:715](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/data/options/table-options.if.ts#L715)

___

### columnFilterMenu

• `Optional` **columnFilterMenu**: `boolean` \| `Partial`\<[`ColumnFilterMenuOptionsIf`](ColumnFilterMenuOptionsIf.md)\>

Per-column filter menu popup ([ColumnFilterMenuOptions](../classes/ColumnFilterMenuOptions.md)): adds a funnel button to every filterable header
cell that opens a top-layer dialog with comparison operators and a searchable virtualized value checklist.
`true` uses the defaults; an object overrides single fields (`showCondition`, `showValues`, `applyOnChange`,
`maxValues`). Omitted / `false` (default) renders no funnel buttons.

**`Example`**

```ts
const tableOptions: TableOptionsIf = { ...new TableOptions(), columnFilterMenu: true };
```

**`Since`**

1.1.114

#### Defined in

[src/lib/table/data/options/table-options.if.ts:703](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/data/options/table-options.if.ts#L703)

___

### columnFilterTexts

• `Optional` **columnFilterTexts**: `Partial`\<[`ColumnFilterTextsIf`](ColumnFilterTextsIf.md)\>

Localizable UI texts for the filter row, filter menu and column chooser ([ColumnFilterTexts](../classes/ColumnFilterTexts.md)).

**`Example`**

```ts
const tableOptions: TableOptionsIf = {
  ...new TableOptions(),
  columnFilterTexts: { searchPlaceholder: "Suchen", ok: "OK", cancel: "Abbrechen" }
};
```

**`Since`**

1.1.114

#### Defined in

[src/lib/table/data/options/table-options.if.ts:728](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/data/options/table-options.if.ts#L728)

___

### columnResizeHandleWidthInPx

• **columnResizeHandleWidthInPx**: `number`

The width of the column resize handle in pixels.

#### Defined in

[src/lib/table/data/options/table-options.if.ts:205](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/data/options/table-options.if.ts#L205)

___

### columnSortTrigger

• `Optional` **columnSortTrigger**: [`ColumnSortTrigger`](../modules.md#columnsorttrigger)

What sorts a column with the mouse. Default `"click"` (since 1.1.122): a single click on the header of a
sortable column ([ColumnDefIf.sortable](ColumnDefIf.md#sortable)) sorts it – left button, no Shift/Ctrl/⌘/Alt, no drag, on the
lowest header cell of the column (not on the resize handle, the funnel of the filter menu or a group toggle).
A header that sorts shows a faint arrow while the mouse is over it.

- `"doubleClick"`: a double click sorts, a single click does nothing – the behaviour up to 1.1.121.
- `"none"`: the mouse does not sort. Use it if your own click handler calls [TableApi.sortByColumn](../classes/TableApi.md#sortbycolumn)
  and reports clicks with a delay (the Angular and Vue wrappers: `debounceMouseClickDelay`) – otherwise the
  column is sorted twice per click.

`onMouseClicked` is reported first; if its handler sorted through [TableApi.sortByColumn](../classes/TableApi.md#sortbycolumn), the table does
not sort again. Enter on the focused header cell and `sortByColumn` sort in every mode.

**`Example`**

```ts
// sort on a double click, as before 1.1.122
const tableOptions: TableOptionsIf = { ...new TableOptions(), columnSortTrigger: "doubleClick" };
```

**`Since`**

1.1.122

#### Defined in

[src/lib/table/data/options/table-options.if.ts:293](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/data/options/table-options.if.ts#L293)

___

### columnsDraggable

• **columnsDraggable**: `boolean`

The user can move columns by dragging a header cell. A single column is locked with `ColumnDef.movable: false`;
a column stays in its area (fixed west, center, fixed east – since 1.1.110). Events:
[EventListenerIf.onColumnMoveStart](EventListenerIf.md#oncolumnmovestart) / `onColumnMoveEnd`.

#### Defined in

[src/lib/table/data/options/table-options.if.ts:199](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/data/options/table-options.if.ts#L199)

___

### columnsResizable

• **columnsResizable**: `boolean`

The user can change column widths by dragging the handle at the end of a header cell (and fit a width to the
content by a double click on it, [columnAutoWidth](TableOptionsIf.md#columnautowidth)). A single column is locked with
`ColumnDef.resizable: false`. Events: [EventListenerIf.onColumnResizeStart](EventListenerIf.md#oncolumnresizestart) / `onColumnResizeEnd`.

#### Defined in

[src/lib/table/data/options/table-options.if.ts:191](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/data/options/table-options.if.ts#L191)

___

### coverGridFill

• `Optional` **coverGridFill**: `boolean` \| `Partial`\<[`CoverGridFillOptionsIf`](CoverGridFillOptionsIf.md)\>

A cover grid ([CoverGridFactory.createCoverGridModel](../classes/CoverGridFactory.md#createcovergridmodel)) fills the whole width: as many tiles of `tileWidth`
per row as fit (at least 1), stretched until the last one ends flush with the edge (also next to a classic scroll
bar); with `aspectRatio` the height grows with the width (`round(width × aspectRatio) + extraHeight`). A resize is
taken over in the same frame with one render (not after [resizeEventDebounceDelay](TableOptionsIf.md#resizeeventdebouncedelay)), the top item and the
focused item stay. `true` = `{ tileWidth: coverWidth }`, height unchanged. Change it at runtime with
[TableApi.setCoverGridFill](../classes/TableApi.md#setcovergridfill) (the options object stays as it is). `false` switches off a fill that was set
on the model. Only for a cover grid body – any other body: a console warning, no effect.

Replaces the code apps wrote before 1.1.117: an own `ResizeObserver`, `recalcColumnWidths()` and a function that
set `coverWidth`/`coverHeight` (`fitCoversToWidth` in the demo models).

**`Example`**

```ts
const tableOptions: TableOptionsIf = {
  ...CoverGridFactory.createCoverGridDefaultOptions(264, () => "books"),
  coverGridFill: { tileWidth: 165, aspectRatio: 220 / 165, extraHeight: 44 }
};
```

**`Since`**

1.1.117

**`See`**

[Live demo: cover grid](https://gui.expert/showcase/covergrid/run/)

#### Defined in

[src/lib/table/data/options/table-options.if.ts:631](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/data/options/table-options.if.ts#L631)

___

### defaultRowHeights

• **defaultRowHeights**: [`DefaultRowHeightsIf`](DefaultRowHeightsIf.md)

Row heights of header, body and footer in px (default 34 / 34 / 34). Read by [TableFactory.createTableModel](../classes/TableFactory.md#createtablemodel)
when it creates the area models – pass the options there as `tableOptions`, too.

#### Defined in

[src/lib/table/data/options/table-options.if.ts:225](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/data/options/table-options.if.ts#L225)

___

### direction

• `Optional` **direction**: [`TableDirection`](../modules.md#tabledirection)

Writing direction: `"ltr"` (default), `"rtl"` for Arabic, Hebrew, Persian, Urdu … (first column on the right,
horizontal scrolling, fixed columns, tree indent, resize handles and arrow keys mirrored) or `"auto"` (the
direction of the page: `dir="rtl"` on `<html>` or a parent element). Read once when the table is built – a new
options object rebuilds the table in the wrappers.

In right-to-left, the "left" and "right" in names of the API mean **start** and **end**:
`fixedLeftColumnCount` fixes columns at the start (right), `fixedRightColumnCount` at the end (left),
`ge-table-text-align-left` aligns to the start. The table sets `dir` on its host element (also `dir="ltr"`).

**`Example`**

```ts
const tableOptions: TableOptionsIf = { ...new TableOptions(), direction: "rtl" };
```

**`Since`**

1.1.98

**`See`**

[Live demo: right-to-left](https://gui.expert/showcase/rtl/run/) · Training: [Right-to-left](https://gui.expert/training/theming-dark-mode/#rtl)

#### Defined in

[src/lib/table/data/options/table-options.if.ts:592](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/data/options/table-options.if.ts#L592)

___

### editing

• `Optional` **editing**: `boolean` \| `Partial`\<[`EditingOptionsIf`](EditingOptionsIf.md)\>

Excel-style editing: typing on a focused cell opens the editor (the text is replaced), Enter edits, Enter/Tab
commit and move on, Shift+arrows extend the selection, Ctrl/⌘+arrows jump to the edge of the data, Delete
clears the selected cells, Ctrl/⌘+Enter writes into all selected cells. The editor lives above the cell and
survives scrolling. `true` = defaults ([EditingOptions](../classes/EditingOptions.md)); without the option the table behaves as before
(F2/double click edit, Enter activates, Tab leaves the table).

**`Example`**

```ts
const selectionModel = new SelectionModel("range", "multi");
const tableOptions: TableOptionsIf = {
  ...new TableOptions(),
  getSelectionModel: () => selectionModel,
  editing: { defaultEditable: true },   // every data column can be edited
};
```

**`Since`**

1.1.99

#### Defined in

[src/lib/table/data/options/table-options.if.ts:470](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/data/options/table-options.if.ts#L470)

___

### externalFilterFunction

• **externalFilterFunction**: `undefined` \| [`FilterFunction`](../modules.md#filterfunction)\<`any`\>

Your filter: called for every row, return `true` to show it. After changing the filter criteria call
[TableApi.externalFilterChanged](../classes/TableApi.md#externalfilterchanged) – the table filters again and keeps the sort order.

**`Example`**

```ts
const filter = { text: "" };
const tableOptions: TableOptionsIf = {
  ...new TableOptions(),
  externalFilterFunction: (order: Order) => order.customer.toLowerCase().includes(filter.text)
};
searchInput.addEventListener("input", () => {
  filter.text = searchInput.value.toLowerCase();
  tableApi.externalFilterChanged();
});
```

**`See`**

Training: [Filtering with a live search](https://gui.expert/training/filtering/)

#### Defined in

[src/lib/table/data/options/table-options.if.ts:262](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/data/options/table-options.if.ts#L262)

___

### fillHandle

• `Optional` **fillHandle**: `boolean` \| `Partial`\<[`FillHandleOptionsIf`](FillHandleOptionsIf.md)\>

The fill handle: a small square at the bottom right corner of the selected range. Dragging it fills the
neighbouring cells (copy, or a series: 1, 2, 3 …, dates, `Item 1` → `Item 2`); ⌥/Alt switches between series and
copy. Keyboard: Ctrl/⌘+D fills down, Ctrl/⌘+R fills right. Needs a selection model of the type `"range"`;
only editable cells are filled. `true` = defaults ([FillHandleOptions](../classes/FillHandleOptions.md)).

**`Example`**

```ts
const selectionModel = new SelectionModel("range", "multi");   // one model – not a new one per call
const tableOptions: TableOptionsIf = {
  ...new TableOptions(),
  getSelectionModel: () => selectionModel,
  fillHandle: true,
};
```

**`Since`**

1.1.96

**`See`**

[Live demo: fill handle & batch edit](https://gui.expert/showcase/batchedit/run/) · Training: [Fill handle and batch edit](https://gui.expert/training/inline-editing/#fill-batch)

#### Defined in

[src/lib/table/data/options/table-options.if.ts:451](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/data/options/table-options.if.ts#L451)

___

### filterRow

• `Optional` **filterRow**: `boolean` \| `Partial`\<[`FilterRowOptionsIf`](FilterRowOptionsIf.md)\>

Persistent filter row below the column titles ([FilterRowOptions](../classes/FilterRowOptions.md)).
`true` uses the defaults; an object overrides single fields (`visible`, `debounce`, `height`, `placeholder`,
`clearButtonVisible`, `minInputWidthInPx`). Omitted / `false` (default) keeps the header unchanged.

**`Example`**

```ts
const tableOptions: TableOptionsIf = { ...new TableOptions(), filterRow: true };
```

**`Since`**

1.1.114

#### Defined in

[src/lib/table/data/options/table-options.if.ts:690](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/data/options/table-options.if.ts#L690)

___

### fixedEastSeparatorBorderVisible

• **fixedEastSeparatorBorderVisible**: `boolean`

Determines whether the fixed east separator border is visible.

#### Defined in

[src/lib/table/data/options/table-options.if.ts:115](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/data/options/table-options.if.ts#L115)

___

### fixedWestSeparatorBorderVisible

• **fixedWestSeparatorBorderVisible**: `boolean`

Indicates whether the fixed west separator border should be visible.

#### Defined in

[src/lib/table/data/options/table-options.if.ts:121](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/data/options/table-options.if.ts#L121)

___

### focusFrame

• `Optional` **focusFrame**: [`FocusFrameMode`](../modules.md#focusframemode)

When the frame around the focused cell is drawn: `"always"` (default – after a click and after a key),
`"keyboard"` (only while the table is used with the keyboard, like CSS `:focus-visible`; a mouse press hides it)
or `"never"`. The focused cell itself is not affected: arrow keys, Enter and `aria-activedescendant` work in all
three modes.

Use it instead of hiding `.ge-table-focus-border` with CSS. The type of a [FocusModel](../classes/FocusModel.md)
(`new FocusModel("none")`) does **not** hide the frame.

**`Example`**

```ts
const tableOptions: TableOptionsIf = { ...new TableOptions(), focusFrame: "never" };
```

**`Since`**

1.1.115

#### Defined in

[src/lib/table/data/options/table-options.if.ts:608](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/data/options/table-options.if.ts#L608)

___

### footerSeparatorBorderVisible

• **footerSeparatorBorderVisible**: `boolean`

Indicates whether the footer separator border is visible or not.

#### Defined in

[src/lib/table/data/options/table-options.if.ts:109](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/data/options/table-options.if.ts#L109)

___

### footerVerticalSeparator

• **footerVerticalSeparator**: `boolean`

Indicates whether a vertical separator should be displayed in the footer.

#### Defined in

[src/lib/table/data/options/table-options.if.ts:219](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/data/options/table-options.if.ts#L219)

___

### getEditRenderer

• `Optional` **getEditRenderer**: [`GetEditRenderer`](../modules.md#geteditrenderer)

The editor for a cell, if the column has no own [ColumnDefIf.getEditRenderer](ColumnDefIf.md#geteditrenderer).
Default: a text input ([InputCellRenderer](../classes/InputCellRenderer.md)).

**`See`**

Training: [Inline editing](https://gui.expert/training/inline-editing/)

#### Defined in

[src/lib/table/data/options/table-options.if.ts:309](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/data/options/table-options.if.ts#L309)

___

### getFocusModel

• `Optional` **getFocusModel**: [`GetT`](../modules.md#gett)\<[`FocusModelIf`](FocusModelIf.md)\>

Returns the focus model of the table. Default: every table creates its own [FocusModel](../classes/FocusModel.md).

#### Defined in

[src/lib/table/data/options/table-options.if.ts:324](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/data/options/table-options.if.ts#L324)

___

### getSelectionModel

• `Optional` **getSelectionModel**: [`GetT`](../modules.md#gett)\<[`SelectionModelIf`](SelectionModelIf.md)\>

Returns the selection model of the table. Without it every table creates its own `new SelectionModel()`
of type `"none"` – nothing can be selected.

**`Example`**

```ts
const selectionModel = new SelectionModel("row", "single");
const tableOptions: TableOptionsIf = { ...new TableOptions(), getSelectionModel: () => selectionModel };
```

**`See`**

Training: [Select cells, rows and ranges](https://gui.expert/training/selection-and-copy/)

#### Defined in

[src/lib/table/data/options/table-options.if.ts:321](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/data/options/table-options.if.ts#L321)

___

### headerGroupOptions

• **headerGroupOptions**: [`HeaderGroupOptionsIf`](HeaderGroupOptionsIf.md)

Icons of collapsible header groups ([AreaModelCellGroups](../classes/AreaModelCellGroups.md)).

#### Defined in

[src/lib/table/data/options/table-options.if.ts:234](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/data/options/table-options.if.ts#L234)

___

### headerSeparatorBorderVisible

• **headerSeparatorBorderVisible**: `boolean`

Indicates whether the header separator border is visible.

#### Defined in

[src/lib/table/data/options/table-options.if.ts:103](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/data/options/table-options.if.ts#L103)

___

### headerToggleExpandCollapseIcons

• **headerToggleExpandCollapseIcons**: `boolean`

Reserved – currently not evaluated (tree tables always show the expand-all / collapse-all icon in the top left header cell).

#### Defined in

[src/lib/table/data/options/table-options.if.ts:228](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/data/options/table-options.if.ts#L228)

___

### headerVerticalSeparator

• **headerVerticalSeparator**: `boolean`

Represents whether a vertical separator should be displayed in a header.

**`Since`**

1.0.0

#### Defined in

[src/lib/table/data/options/table-options.if.ts:213](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/data/options/table-options.if.ts#L213)

___

### horizontalBorderVisible

• **horizontalBorderVisible**: `boolean`

Represents the visibility of the horizontal border.

#### Defined in

[src/lib/table/data/options/table-options.if.ts:133](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/data/options/table-options.if.ts#L133)

___

### hoverColumnVisible

• **hoverColumnVisible**: `boolean`

Flag indicating whether the hover color of a column is visible or not in general.
If true, the column get the hover background color while the mouse is over the column.

#### Defined in

[src/lib/table/data/options/table-options.if.ts:183](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/data/options/table-options.if.ts#L183)

___

### hoverRowVisible

• **hoverRowVisible**: `boolean`

Flag indicating whether the hover color of a row is visible or not in general.
If true, the row get the hover background color while the mouse is over the row.

#### Defined in

[src/lib/table/data/options/table-options.if.ts:176](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/data/options/table-options.if.ts#L176)

___

### initialState

• `Optional` **initialState**: `Partial`\<[`TableStateIf`](TableStateIf.md)\>

The state the table starts with: column layout, sorting, tree, checked and selected rows … – e.g. loaded from
your server ([TableApi.getState](../classes/TableApi.md#getstate), [EventListenerIf.onStateChanged](EventListenerIf.md#onstatechanged)). A state stored by
[autoRestoreOptions](TableOptionsIf.md#autorestoreoptions) wins over it, part by part.

**`Example`**

```ts
const saved = (await (await fetch("/api/prefs/orders")).json()) as TableStateIf | null;
const tableOptions: TableOptionsIf = { ...new TableOptions(), initialState: saved ?? undefined };
```

**`Since`**

1.1.92

**`See`**

[Live demo: persisted layout](https://gui.expert/showcase/state/run/) · Training: [Remember the state](https://gui.expert/training/persist-state/)

#### Defined in

[src/lib/table/data/options/table-options.if.ts:670](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/data/options/table-options.if.ts#L670)

___

### keepCellsOnScroll

• `Optional` **keepCellsOnScroll**: `boolean`

Rows that stay visible keep their cells (default `true`, since 1.1.120): a scroll step builds only the rows that
come into view – the others keep their row element **with** its cells, only its position changes. The same for a
change of selection or focus (a click, an arrow key): only the rows whose selection or focus changed are built.
A cell renderer therefore runs **once when its row comes into view** (and with every `repaint()`,
`updateCells()`, sorting, filter … as before), its cleanup function once when the row leaves the view or is built
again. An `<img>`, `<canvas>`, `<video>`, `<input>` or framework component in a cell is not created again while
its row is visible: no reloading images, focus and caret stay.

Before 1.1.120 every render pass – also every scroll step – emptied the table and built every visible cell again.
Consequence of the new default: data you change **without telling the table** (no `repaint()`, no
`updateCells()`) no longer shows up with the next scroll step or click, but when the row is built again.
`false` brings back the old behaviour (every pass builds every cell).

Horizontal scrolling builds the cells of the scrollable columns as before (the fixed columns stay); a body with
col-/rowspans is always built completely.

**`Example`**

```ts
// a renderer that must run for every scroll step (rare): switch it off
const tableOptions: TableOptionsIf = { ...new TableOptions(), keepCellsOnScroll: false };
```

**`Since`**

1.1.120

#### Defined in

[src/lib/table/data/options/table-options.if.ts:656](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/data/options/table-options.if.ts#L656)

___

### masterDetail

• `Optional` **masterDetail**: `Partial`\<[`MasterDetailOptionsIf`](MasterDetailOptionsIf.md)\<`any`\>\>

Master/detail: master rows get an expand icon; below an expanded row a detail row over the full width shows any
content (a nested table, a form, a framework component – see [MasterDetailOptionsIf](MasterDetailOptionsIf.md)). Only for flat body
models. Fields you leave out keep their default ([MasterDetailOptions](../classes/MasterDetailOptions.md)); `detailRenderer` is required.

**`Example`**

```ts
const tableOptions: TableOptionsIf = {
  ...new TableOptions(),
  masterDetail: {
    detailHeight: "auto",
    detailRenderer: (container, row) => { container.textContent = `Notes: ${row.notes}`; }
  }
};
```

**`Since`**

1.1.97

**`See`**

[Live demo: master/detail](https://gui.expert/showcase/masterdetail/run/) · Training: [Master/detail](https://gui.expert/training/master-detail/)

#### Defined in

[src/lib/table/data/options/table-options.if.ts:574](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/data/options/table-options.if.ts#L574)

___

### overflowX

• **overflowX**: ``"auto"`` \| ``"scroll"``

The css `overflow-x` of the scroll viewport (`.ge-table-scroll-viewport`): `"auto"` (default) shows the horizontal
scroll bar only when the columns are wider than the table, `"scroll"` always.

To hide the scroll bars completely use CSS – there is no `"hidden"` (wheel, touch, keyboard and the API still
scroll, the table lays out without the bars):
```css
.my-table .ge-table-scroll-viewport { scrollbar-width: none; }
```

#### Defined in

[src/lib/table/data/options/table-options.if.ts:145](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/data/options/table-options.if.ts#L145)

___

### overflowY

• **overflowY**: ``"auto"`` \| ``"scroll"``

The css `overflow-y` of the scroll viewport (`.ge-table-scroll-viewport`): `"auto"` (default) shows the vertical
scroll bar only when the rows are higher than the body, `"scroll"` always.

To hide the scroll bars completely use CSS – there is no `"hidden"` (wheel, touch, keyboard and the API still
scroll, the table lays out without the bars):
```css
.my-table .ge-table-scroll-viewport { scrollbar-width: none; }
```

#### Defined in

[src/lib/table/data/options/table-options.if.ts:156](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/data/options/table-options.if.ts#L156)

___

### overlayOptions

• `Optional` **overlayOptions**: `Partial`\<[`OverlayOptionsIf`](OverlayOptionsIf.md)\>

Texts and behaviour of the overlays over the body: "Loading…" ([TableApi.showLoadingOverlay](../classes/TableApi.md#showloadingoverlay)),
"No rows to show" (empty body, automatic) and "No matching rows" (the filter hides all rows).
Fields you leave out keep their default ([OverlayOptions](../classes/OverlayOptions.md)).

**`Example`**

```ts
const tableOptions: TableOptionsIf = {
  ...new TableOptions(),
  overlayOptions: { noRowsText: "No orders yet", blockInteractionWhileLoading: false },
};
```

**`Since`**

1.1.92

**`See`**

[Live demo: loading & empty states](https://gui.expert/showcase/overlays/run/) · Training: [Loading and empty tables](https://gui.expert/training/live-data/#overlays)

#### Defined in

[src/lib/table/data/options/table-options.if.ts:402](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/data/options/table-options.if.ts#L402)

___

### resizeEventDebounceDelay

• **resizeEventDebounceDelay**: `number`

The delay in milliseconds used for debouncing the resize event.

#### Defined in

[src/lib/table/data/options/table-options.if.ts:96](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/data/options/table-options.if.ts#L96)

___

### rowDragOptions

• `Optional` **rowDragOptions**: `Partial`\<[`RowDragOptionsIf`](RowDragOptionsIf.md)\>

Row drag: managed or events only, multi-row drag, tree drop, auto-scroll (see [RowDragOptionsIf](RowDragOptionsIf.md)). The drag
handles come from [ColumnDefIf.rowDrag](ColumnDefIf.md#rowdrag). Fields you leave out keep their default ([RowDragOptions](../classes/RowDragOptions.md)).

**`Example`**

```ts
const tableOptions: TableOptionsIf = {
  ...new TableOptions(),
  rowDragOptions: { managed: false },   // only events – e.g. the server decides
};
```

**`Since`**

1.1.95

**`See`**

[Live demo: row drag](https://gui.expert/showcase/rowdrag/run/) · Training: [Dragging rows into order](https://gui.expert/training/events-and-context-menu/#row-drag)

#### Defined in

[src/lib/table/data/options/table-options.if.ts:417](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/data/options/table-options.if.ts#L417)

___

### shortcutActionIdMapping

• `Optional` **shortcutActionIdMapping**: [`ShortcutActionIdMapping`](../modules.md#shortcutactionidmapping)

Own keyboard shortcuts: maps a shortcut (e.g. `"ctrl+c"`, `"f2"`) to an [ActionId](../modules.md#actionid).
Default: [WindowsShortcutActionIdMapping](../classes/WindowsShortcutActionIdMapping.md) resp. [OsxShortcutActionIdMapping](../classes/OsxShortcutActionIdMapping.md).

#### Defined in

[src/lib/table/data/options/table-options.if.ts:330](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/data/options/table-options.if.ts#L330)

___

### shortcutActionsDisabled

• **shortcutActionsDisabled**: `boolean`

Switch off all keyboard shortcuts of the table (copy, select all, navigation, F2 …).

#### Defined in

[src/lib/table/data/options/table-options.if.ts:333](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/data/options/table-options.if.ts#L333)

___

### showCheckboxWihoutExtraColumn

• **showCheckboxWihoutExtraColumn**: `boolean`

Indicates whether to show checkbox without an extra column.
If true and the row is checkable, a checkbox is rendered in the first column.
If false and the row is checkable, a checkbox is rendered in an extra column left to the first column.

**`See`**

Training: [Tree table with checkboxes](https://gui.expert/training/tree-table/)

#### Defined in

[src/lib/table/data/options/table-options.if.ts:243](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/data/options/table-options.if.ts#L243)

___

### sortOrder

• **sortOrder**: [`SortState`](../modules.md#sortstate)[]

The order of the sort states on repeated clicks on a header, default `["asc", "desc"]`.
Add `""` to get "unsorted" as third state. Per column: [ColumnDefIf.sortStatesOrder](ColumnDefIf.md#sortstatesorder).

#### Defined in

[src/lib/table/data/options/table-options.if.ts:271](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/data/options/table-options.if.ts#L271)

___

### sortedOptions

• **sortedOptions**: [`SortedOptionsIf`](SortedOptionsIf.md)

The sort icons shown in sortable header cells.

#### Defined in

[src/lib/table/data/options/table-options.if.ts:265](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/data/options/table-options.if.ts#L265)

___

### spreadsheet

• `Optional` **spreadsheet**: `boolean` \| `Partial`\<[`SpreadsheetOptionsIf`](SpreadsheetOptionsIf.md)\>

Preset „like a spreadsheet“ for existing models: switches on `editing` (with `defaultEditable`), `clipboard`,
`undo`, `cellFormulas` and `fillHandle` – unless the options set them themselves – and a range selection.
An object switches single parts off (`false`) or configures them ([SpreadsheetOptionsIf](SpreadsheetOptionsIf.md)). For a new, empty
sheet use [SpreadsheetFactory](../classes/SpreadsheetFactory.md); column letters above existing headers: `TableFactory.createTableModel({ …,
columnLetters: true })`.

**`Example`**

```ts
const tableOptions: TableOptionsIf = { ...new TableOptions(), spreadsheet: true };
```

**`Since`**

1.1.99

#### Defined in

[src/lib/table/data/options/table-options.if.ts:542](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/data/options/table-options.if.ts#L542)

___

### stateChangedDebounceDelay

• `Optional` **stateChangedDebounceDelay**: `number`

Delay in ms between the last change of the state (resize, sort, scroll …) and
[EventListenerIf.onStateChanged](EventListenerIf.md#onstatechanged) / the save of [autoRestoreOptions](TableOptionsIf.md#autorestoreoptions). Default 300.

**`Since`**

1.1.92

#### Defined in

[src/lib/table/data/options/table-options.if.ts:678](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/data/options/table-options.if.ts#L678)

___

### tableBottomBorderVisible

• **tableBottomBorderVisible**: `boolean`

Specifies whether the bottom border of a table is visible.

#### Defined in

[src/lib/table/data/options/table-options.if.ts:169](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/data/options/table-options.if.ts#L169)

___

### tableTopBorderVisible

• **tableTopBorderVisible**: `boolean`

Indicates whether the top border of a table is visible or hidden.

#### Defined in

[src/lib/table/data/options/table-options.if.ts:163](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/data/options/table-options.if.ts#L163)

___

### treeOptions

• **treeOptions**: [`TreeOptionsIf`](TreeOptionsIf.md)

Icons and behaviour of tree tables (arrows, indentation). See [TreeOptionsIf](TreeOptionsIf.md).

#### Defined in

[src/lib/table/data/options/table-options.if.ts:231](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/data/options/table-options.if.ts#L231)

___

### undo

• `Optional` **undo**: `boolean` \| `Partial`\<[`UndoOptionsIf`](UndoOptionsIf.md)\>

Undo and redo: Ctrl/⌘+Z undoes the last change – an edit, a fill, a paste, a cut, Delete – as **one** step,
Ctrl+Y or Ctrl/⌘+Shift+Z redoes it (source `"undo"`/`"redo"` in `onModelChanged`). Cells are found by their row
object (sorting and filtering in between don't matter). `true` = defaults ([UndoOptions](../classes/UndoOptions.md)); without the option
Ctrl/⌘+Z does nothing (as before). In a batch edit the marked values are undone; commit and cancel empty the
history.

**`Example`**

```ts
const tableOptions: TableOptionsIf = {
  ...new TableOptions(),
  editing: true,
  clipboard: true,
  undo: true,
};
```

**`Since`**

1.1.99

#### Defined in

[src/lib/table/data/options/table-options.if.ts:508](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/data/options/table-options.if.ts#L508)

___

### verticalBorderVisible

• **verticalBorderVisible**: `boolean`

Indicates whether the vertical border is visible.

#### Defined in

[src/lib/table/data/options/table-options.if.ts:127](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/data/options/table-options.if.ts#L127)

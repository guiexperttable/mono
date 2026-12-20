[GuiExpert Table API](../README.md) / [Exports](../modules.md) / TableOptions

# Class: TableOptions

All default options of a table – see [TableOptionsIf](../interfaces/TableOptionsIf.md) for the meaning of each field.

Use it with the spread pattern: all defaults, plus your changes.

**`Example`**

```ts
const tableOptions: TableOptionsIf = {
  ...new TableOptions(),
  hoverColumnVisible: false,
  verticalBorderVisible: false,
  defaultRowHeights: { header: 40, body: 30, footer: 36 },
  externalFilterFunction: (order: Order) => order.total > 1000
};
```

**`See`**

Training: [TableOptions: behaviour and look](https://gui.expert/training/table-options/)

## Implements

- [`TableOptionsIf`](../interfaces/TableOptionsIf.md)

## Table of contents

### Constructors

- [constructor](TableOptions.md#constructor)

### Properties

- [ariaDescribedBy](TableOptions.md#ariadescribedby)
- [ariaLabel](TableOptions.md#arialabel)
- [ariaLabelledBy](TableOptions.md#arialabelledby)
- [ariaTexts](TableOptions.md#ariatexts)
- [batchEdit](TableOptions.md#batchedit)
- [cellFormulas](TableOptions.md#cellformulas)
- [clipboard](TableOptions.md#clipboard)
- [columnAutoWidth](TableOptions.md#columnautowidth)
- [columnFilter](TableOptions.md#columnfilter)
- [columnFilterMenu](TableOptions.md#columnfiltermenu)
- [columnFilterTexts](TableOptions.md#columnfiltertexts)
- [columnResizeHandleWidthInPx](TableOptions.md#columnresizehandlewidthinpx)
- [columnSortTrigger](TableOptions.md#columnsorttrigger)
- [columnsDraggable](TableOptions.md#columnsdraggable)
- [columnsResizable](TableOptions.md#columnsresizable)
- [coverGridFill](TableOptions.md#covergridfill)
- [defaultRowHeights](TableOptions.md#defaultrowheights)
- [direction](TableOptions.md#direction)
- [editing](TableOptions.md#editing)
- [externalFilterFunction](TableOptions.md#externalfilterfunction)
- [fillHandle](TableOptions.md#fillhandle)
- [filterRow](TableOptions.md#filterrow)
- [fixedEastSeparatorBorderVisible](TableOptions.md#fixedeastseparatorbordervisible)
- [fixedWestSeparatorBorderVisible](TableOptions.md#fixedwestseparatorbordervisible)
- [focusFrame](TableOptions.md#focusframe)
- [footerSeparatorBorderVisible](TableOptions.md#footerseparatorbordervisible)
- [footerVerticalSeparator](TableOptions.md#footerverticalseparator)
- [getEditRenderer](TableOptions.md#geteditrenderer)
- [getFocusModel](TableOptions.md#getfocusmodel)
- [getSelectionModel](TableOptions.md#getselectionmodel)
- [headerGroupOptions](TableOptions.md#headergroupoptions)
- [headerSeparatorBorderVisible](TableOptions.md#headerseparatorbordervisible)
- [headerToggleExpandCollapseIcons](TableOptions.md#headertoggleexpandcollapseicons)
- [headerVerticalSeparator](TableOptions.md#headerverticalseparator)
- [horizontalBorderVisible](TableOptions.md#horizontalbordervisible)
- [hoverColumnVisible](TableOptions.md#hovercolumnvisible)
- [hoverRowVisible](TableOptions.md#hoverrowvisible)
- [keepCellsOnScroll](TableOptions.md#keepcellsonscroll)
- [masterDetail](TableOptions.md#masterdetail)
- [overflowX](TableOptions.md#overflowx)
- [overflowY](TableOptions.md#overflowy)
- [overlayOptions](TableOptions.md#overlayoptions)
- [resizeEventDebounceDelay](TableOptions.md#resizeeventdebouncedelay)
- [rowDragOptions](TableOptions.md#rowdragoptions)
- [shortcutActionIdMapping](TableOptions.md#shortcutactionidmapping)
- [shortcutActionsDisabled](TableOptions.md#shortcutactionsdisabled)
- [showCheckboxWihoutExtraColumn](TableOptions.md#showcheckboxwihoutextracolumn)
- [sortOrder](TableOptions.md#sortorder)
- [sortedOptions](TableOptions.md#sortedoptions)
- [spreadsheet](TableOptions.md#spreadsheet)
- [tableBottomBorderVisible](TableOptions.md#tablebottombordervisible)
- [tableTopBorderVisible](TableOptions.md#tabletopbordervisible)
- [treeOptions](TableOptions.md#treeoptions)
- [undo](TableOptions.md#undo)
- [verticalBorderVisible](TableOptions.md#verticalbordervisible)

## Constructors

### constructor

• **new TableOptions**(): [`TableOptions`](TableOptions.md)

#### Returns

[`TableOptions`](TableOptions.md)

## Properties

### ariaDescribedBy

• `Optional` **ariaDescribedBy**: `string` = `undefined`

Id of the element that describes the table (`aria-describedby`). Default: none.

**`Since`**

1.1.91

#### Implementation of

[TableOptionsIf](../interfaces/TableOptionsIf.md).[ariaDescribedBy](../interfaces/TableOptionsIf.md#ariadescribedby)

#### Defined in

[src/lib/table/data/options/table-options.ts:137](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/data/options/table-options.ts#L137)

___

### ariaLabel

• `Optional` **ariaLabel**: `string` = `undefined`

Accessible name of the table (`aria-label`). Default: none.

**`Since`**

1.1.91

#### Implementation of

[TableOptionsIf](../interfaces/TableOptionsIf.md).[ariaLabel](../interfaces/TableOptionsIf.md#arialabel)

#### Defined in

[src/lib/table/data/options/table-options.ts:131](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/data/options/table-options.ts#L131)

___

### ariaLabelledBy

• `Optional` **ariaLabelledBy**: `string` = `undefined`

Id of the element that names the table (`aria-labelledby`). Default: none.

**`Since`**

1.1.91

#### Implementation of

[TableOptionsIf](../interfaces/TableOptionsIf.md).[ariaLabelledBy](../interfaces/TableOptionsIf.md#arialabelledby)

#### Defined in

[src/lib/table/data/options/table-options.ts:134](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/data/options/table-options.ts#L134)

___

### ariaTexts

• `Optional` **ariaTexts**: `Partial`\<[`AriaTextsIf`](../interfaces/AriaTextsIf.md)\> = `undefined`

Own screen reader texts; missing functions use the English defaults ([AriaTexts](AriaTexts.md)).

**`Since`**

1.1.91

#### Implementation of

[TableOptionsIf](../interfaces/TableOptionsIf.md).[ariaTexts](../interfaces/TableOptionsIf.md#ariatexts)

#### Defined in

[src/lib/table/data/options/table-options.ts:140](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/data/options/table-options.ts#L140)

___

### batchEdit

• `Optional` **batchEdit**: `boolean` \| `Partial`\<[`BatchEditOptionsIf`](../interfaces/BatchEditOptionsIf.md)\> = `undefined`

Batch edit always on: edited and filled values are collected (marked `ge-table-cell-pending`) and written with
[TableApi.commitBatchEdit](TableApi.md#commitbatchedit) or discarded with [TableApi.cancelBatchEdit](TableApi.md#cancelbatchedit). Without it, start a batch
edit with [TableApi.startBatchEdit](TableApi.md#startbatchedit) (it ends with commit or cancel).

**`Example`**

```ts
const tableOptions: TableOptionsIf = { ...new TableOptions(), batchEdit: true };
```

**`Since`**

1.1.96

**`See`**

[Live demo: fill handle & batch edit](https://gui.expert/showcase/batchedit/run/) · Training: [Fill handle and batch edit](https://gui.expert/training/inline-editing/#fill-batch)

#### Implementation of

[TableOptionsIf](../interfaces/TableOptionsIf.md).[batchEdit](../interfaces/TableOptionsIf.md#batchedit)

#### Defined in

[src/lib/table/data/options/table-options.ts:149](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/data/options/table-options.ts#L149)

___

### cellFormulas

• `Optional` **cellFormulas**: `boolean` \| `Partial`\<[`CellFormulaOptionsIf`](../interfaces/CellFormulaOptionsIf.md)\> = `undefined`

Cell formulas ([TableOptionsIf.cellFormulas](../interfaces/TableOptionsIf.md#cellformulas)). Not set = off.

**`Since`**

1.1.99

#### Implementation of

[TableOptionsIf](../interfaces/TableOptionsIf.md).[cellFormulas](../interfaces/TableOptionsIf.md#cellformulas)

#### Defined in

[src/lib/table/data/options/table-options.ts:157](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/data/options/table-options.ts#L157)

___

### clipboard

• `Optional` **clipboard**: `boolean` \| `Partial`\<[`ClipboardOptionsIf`](../interfaces/ClipboardOptionsIf.md)\> = `undefined`

Copy, cut and paste ([TableOptionsIf.clipboard](../interfaces/TableOptionsIf.md#clipboard)). Not set = off.

**`Since`**

1.1.99

#### Implementation of

[TableOptionsIf](../interfaces/TableOptionsIf.md).[clipboard](../interfaces/TableOptionsIf.md#clipboard)

#### Defined in

[src/lib/table/data/options/table-options.ts:153](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/data/options/table-options.ts#L153)

___

### columnAutoWidth

• `Optional` **columnAutoWidth**: `Partial`\<[`ColumnAutoWidthOptionsIf`](../interfaces/ColumnAutoWidthOptionsIf.md)\> = `undefined`

Fitting a column width to its content (double click on the resize handle …).

**`Since`**

1.1.110

#### Implementation of

[TableOptionsIf](../interfaces/TableOptionsIf.md).[columnAutoWidth](../interfaces/TableOptionsIf.md#columnautowidth)

#### Defined in

[src/lib/table/data/options/table-options.ts:146](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/data/options/table-options.ts#L146)

___

### columnFilter

• `Optional` **columnFilter**: `Partial`\<[`ColumnFilterOptionsIf`](../interfaces/ColumnFilterOptionsIf.md)\> = `undefined`

Global options for built-in column filters ([TableOptionsIf.columnFilter](../interfaces/TableOptionsIf.md#columnfilter)).

**`Since`**

1.1.114

#### Implementation of

[TableOptionsIf](../interfaces/TableOptionsIf.md).[columnFilter](../interfaces/TableOptionsIf.md#columnfilter)

#### Defined in

[src/lib/table/data/options/table-options.ts:179](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/data/options/table-options.ts#L179)

___

### columnFilterMenu

• `Optional` **columnFilterMenu**: `boolean` \| `Partial`\<[`ColumnFilterMenuOptionsIf`](../interfaces/ColumnFilterMenuOptionsIf.md)\> = `undefined`

Per-column filter menu popup ([TableOptionsIf.columnFilterMenu](../interfaces/TableOptionsIf.md#columnfiltermenu)). Not set = off.

**`Since`**

1.1.114

#### Implementation of

[TableOptionsIf](../interfaces/TableOptionsIf.md).[columnFilterMenu](../interfaces/TableOptionsIf.md#columnfiltermenu)

#### Defined in

[src/lib/table/data/options/table-options.ts:177](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/data/options/table-options.ts#L177)

___

### columnFilterTexts

• `Optional` **columnFilterTexts**: `Partial`\<[`ColumnFilterTextsIf`](../interfaces/ColumnFilterTextsIf.md)\> = `undefined`

UI texts for column filters ([TableOptionsIf.columnFilterTexts](../interfaces/TableOptionsIf.md#columnfiltertexts)).

**`Since`**

1.1.114

#### Implementation of

[TableOptionsIf](../interfaces/TableOptionsIf.md).[columnFilterTexts](../interfaces/TableOptionsIf.md#columnfiltertexts)

#### Defined in

[src/lib/table/data/options/table-options.ts:181](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/data/options/table-options.ts#L181)

___

### columnResizeHandleWidthInPx

• **columnResizeHandleWidthInPx**: `number` = `4`

The width of the column resize handle in pixels.

#### Implementation of

[TableOptionsIf](../interfaces/TableOptionsIf.md).[columnResizeHandleWidthInPx](../interfaces/TableOptionsIf.md#columnresizehandlewidthinpx)

#### Defined in

[src/lib/table/data/options/table-options.ts:91](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/data/options/table-options.ts#L91)

___

### columnSortTrigger

• `Optional` **columnSortTrigger**: [`ColumnSortTrigger`](../modules.md#columnsorttrigger) = `"click"`

What sorts a column with the mouse. Default `"click"` (since 1.1.122): a single click on the header of a
sortable column ([ColumnDefIf.sortable](../interfaces/ColumnDefIf.md#sortable)) sorts it – left button, no Shift/Ctrl/⌘/Alt, no drag, on the
lowest header cell of the column (not on the resize handle, the funnel of the filter menu or a group toggle).
A header that sorts shows a faint arrow while the mouse is over it.

- `"doubleClick"`: a double click sorts, a single click does nothing – the behaviour up to 1.1.121.
- `"none"`: the mouse does not sort. Use it if your own click handler calls [TableApi.sortByColumn](TableApi.md#sortbycolumn)
  and reports clicks with a delay (the Angular and Vue wrappers: `debounceMouseClickDelay`) – otherwise the
  column is sorted twice per click.

`onMouseClicked` is reported first; if its handler sorted through [TableApi.sortByColumn](TableApi.md#sortbycolumn), the table does
not sort again. Enter on the focused header cell and `sortByColumn` sort in every mode.

**`Example`**

```ts
// sort on a double click, as before 1.1.122
const tableOptions: TableOptionsIf = { ...new TableOptions(), columnSortTrigger: "doubleClick" };
```

**`Since`**

1.1.122

#### Implementation of

[TableOptionsIf](../interfaces/TableOptionsIf.md).[columnSortTrigger](../interfaces/TableOptionsIf.md#columnsorttrigger)

#### Defined in

[src/lib/table/data/options/table-options.ts:111](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/data/options/table-options.ts#L111)

___

### columnsDraggable

• **columnsDraggable**: `boolean` = `true`

The user can move columns by dragging a header cell. A single column is locked with `ColumnDef.movable: false`;
a column stays in its area (fixed west, center, fixed east – since 1.1.110). Events:
[EventListenerIf.onColumnMoveStart](../interfaces/EventListenerIf.md#oncolumnmovestart) / `onColumnMoveEnd`.

#### Implementation of

[TableOptionsIf](../interfaces/TableOptionsIf.md).[columnsDraggable](../interfaces/TableOptionsIf.md#columnsdraggable)

#### Defined in

[src/lib/table/data/options/table-options.ts:90](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/data/options/table-options.ts#L90)

___

### columnsResizable

• **columnsResizable**: `boolean` = `true`

The user can change column widths by dragging the handle at the end of a header cell (and fit a width to the
content by a double click on it, [columnAutoWidth](../interfaces/TableOptionsIf.md#columnautowidth)). A single column is locked with
`ColumnDef.resizable: false`. Events: [EventListenerIf.onColumnResizeStart](../interfaces/EventListenerIf.md#oncolumnresizestart) / `onColumnResizeEnd`.

#### Implementation of

[TableOptionsIf](../interfaces/TableOptionsIf.md).[columnsResizable](../interfaces/TableOptionsIf.md#columnsresizable)

#### Defined in

[src/lib/table/data/options/table-options.ts:89](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/data/options/table-options.ts#L89)

___

### coverGridFill

• `Optional` **coverGridFill**: `boolean` \| `Partial`\<[`CoverGridFillOptionsIf`](../interfaces/CoverGridFillOptionsIf.md)\> = `undefined`

A cover grid fills the whole width ([TableOptionsIf.coverGridFill](../interfaces/TableOptionsIf.md#covergridfill)). Not set = off.

**`Since`**

1.1.117

#### Implementation of

[TableOptionsIf](../interfaces/TableOptionsIf.md).[coverGridFill](../interfaces/TableOptionsIf.md#covergridfill)

#### Defined in

[src/lib/table/data/options/table-options.ts:168](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/data/options/table-options.ts#L168)

___

### defaultRowHeights

• **defaultRowHeights**: [`DefaultRowHeightsIf`](../interfaces/DefaultRowHeightsIf.md)

Row heights of header, body and footer in px (default 34 / 34 / 34). Read by [TableFactory.createTableModel](TableFactory.md#createtablemodel)
when it creates the area models – pass the options there as `tableOptions`, too.

#### Implementation of

[TableOptionsIf](../interfaces/TableOptionsIf.md).[defaultRowHeights](../interfaces/TableOptionsIf.md#defaultrowheights)

#### Defined in

[src/lib/table/data/options/table-options.ts:93](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/data/options/table-options.ts#L93)

___

### direction

• `Optional` **direction**: [`TableDirection`](../modules.md#tabledirection) = `undefined`

Writing direction (`"ltr"` | `"rtl"` | `"auto"`). Not set = `"ltr"`; a nested table (master/detail) without its
own value takes the direction of the outer table.

**`Since`**

1.1.98

#### Implementation of

[TableOptionsIf](../interfaces/TableOptionsIf.md).[direction](../interfaces/TableOptionsIf.md#direction)

#### Defined in

[src/lib/table/data/options/table-options.ts:164](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/data/options/table-options.ts#L164)

___

### editing

• `Optional` **editing**: `boolean` \| `Partial`\<[`EditingOptionsIf`](../interfaces/EditingOptionsIf.md)\> = `undefined`

Excel-style editing ([TableOptionsIf.editing](../interfaces/TableOptionsIf.md#editing)). Not set = off.

**`Since`**

1.1.99

#### Implementation of

[TableOptionsIf](../interfaces/TableOptionsIf.md).[editing](../interfaces/TableOptionsIf.md#editing)

#### Defined in

[src/lib/table/data/options/table-options.ts:151](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/data/options/table-options.ts#L151)

___

### externalFilterFunction

• **externalFilterFunction**: `undefined` \| [`FilterFunction`](../modules.md#filterfunction)\<`any`\> = `undefined`

Your filter: called for every row, return `true` to show it. After changing the filter criteria call
[TableApi.externalFilterChanged](TableApi.md#externalfilterchanged) – the table filters again and keeps the sort order.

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

#### Implementation of

[TableOptionsIf](../interfaces/TableOptionsIf.md).[externalFilterFunction](../interfaces/TableOptionsIf.md#externalfilterfunction)

#### Defined in

[src/lib/table/data/options/table-options.ts:108](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/data/options/table-options.ts#L108)

___

### fillHandle

• `Optional` **fillHandle**: `boolean` \| `Partial`\<[`FillHandleOptionsIf`](../interfaces/FillHandleOptionsIf.md)\> = `undefined`

The fill handle: a small square at the bottom right corner of the selected range. Dragging it fills the
neighbouring cells (copy, or a series: 1, 2, 3 …, dates, `Item 1` → `Item 2`); ⌥/Alt switches between series and
copy. Keyboard: Ctrl/⌘+D fills down, Ctrl/⌘+R fills right. Needs a selection model of the type `"range"`;
only editable cells are filled. `true` = defaults ([FillHandleOptions](FillHandleOptions.md)).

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

#### Implementation of

[TableOptionsIf](../interfaces/TableOptionsIf.md).[fillHandle](../interfaces/TableOptionsIf.md#fillhandle)

#### Defined in

[src/lib/table/data/options/table-options.ts:147](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/data/options/table-options.ts#L147)

___

### filterRow

• `Optional` **filterRow**: `boolean` \| `Partial`\<[`FilterRowOptionsIf`](../interfaces/FilterRowOptionsIf.md)\> = `undefined`

Persistent filter row below the column titles ([TableOptionsIf.filterRow](../interfaces/TableOptionsIf.md#filterrow)). Not set = off.

**`Since`**

1.1.114

#### Implementation of

[TableOptionsIf](../interfaces/TableOptionsIf.md).[filterRow](../interfaces/TableOptionsIf.md#filterrow)

#### Defined in

[src/lib/table/data/options/table-options.ts:175](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/data/options/table-options.ts#L175)

___

### fixedEastSeparatorBorderVisible

• **fixedEastSeparatorBorderVisible**: `boolean` = `true`

Determines whether the fixed east separator border is visible.

#### Implementation of

[TableOptionsIf](../interfaces/TableOptionsIf.md).[fixedEastSeparatorBorderVisible](../interfaces/TableOptionsIf.md#fixedeastseparatorbordervisible)

#### Defined in

[src/lib/table/data/options/table-options.ts:79](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/data/options/table-options.ts#L79)

___

### fixedWestSeparatorBorderVisible

• **fixedWestSeparatorBorderVisible**: `boolean` = `true`

Indicates whether the fixed west separator border should be visible.

#### Implementation of

[TableOptionsIf](../interfaces/TableOptionsIf.md).[fixedWestSeparatorBorderVisible](../interfaces/TableOptionsIf.md#fixedwestseparatorbordervisible)

#### Defined in

[src/lib/table/data/options/table-options.ts:80](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/data/options/table-options.ts#L80)

___

### focusFrame

• `Optional` **focusFrame**: [`FocusFrameMode`](../modules.md#focusframemode) = `undefined`

When the focus frame is drawn ([TableOptionsIf.focusFrame](../interfaces/TableOptionsIf.md#focusframe)). Not set = `"always"`.

**`Since`**

1.1.115

#### Implementation of

[TableOptionsIf](../interfaces/TableOptionsIf.md).[focusFrame](../interfaces/TableOptionsIf.md#focusframe)

#### Defined in

[src/lib/table/data/options/table-options.ts:166](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/data/options/table-options.ts#L166)

___

### footerSeparatorBorderVisible

• **footerSeparatorBorderVisible**: `boolean` = `true`

Indicates whether the footer separator border is visible or not.

#### Implementation of

[TableOptionsIf](../interfaces/TableOptionsIf.md).[footerSeparatorBorderVisible](../interfaces/TableOptionsIf.md#footerseparatorbordervisible)

#### Defined in

[src/lib/table/data/options/table-options.ts:77](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/data/options/table-options.ts#L77)

___

### footerVerticalSeparator

• **footerVerticalSeparator**: `boolean` = `false`

Indicates whether a vertical separator should be displayed in the footer.

#### Implementation of

[TableOptionsIf](../interfaces/TableOptionsIf.md).[footerVerticalSeparator](../interfaces/TableOptionsIf.md#footerverticalseparator)

#### Defined in

[src/lib/table/data/options/table-options.ts:99](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/data/options/table-options.ts#L99)

___

### getEditRenderer

• `Optional` **getEditRenderer**: [`GetEditRenderer`](../modules.md#geteditrenderer) = `DEFAULT_GET_EDIT_RENDERER`

The editor for a cell, if the column has no own [ColumnDefIf.getEditRenderer](../interfaces/ColumnDefIf.md#geteditrenderer).
Default: a text input ([InputCellRenderer](InputCellRenderer.md)).

**`See`**

Training: [Inline editing](https://gui.expert/training/inline-editing/)

#### Implementation of

[TableOptionsIf](../interfaces/TableOptionsIf.md).[getEditRenderer](../interfaces/TableOptionsIf.md#geteditrenderer)

#### Defined in

[src/lib/table/data/options/table-options.ts:117](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/data/options/table-options.ts#L117)

___

### getFocusModel

• `Optional` **getFocusModel**: [`GetT`](../modules.md#gett)\<[`FocusModelIf`](../interfaces/FocusModelIf.md)\> = `undefined`

Focus model of the table. Not set (default): every table creates its own `new FocusModel("cell")`.

#### Implementation of

[TableOptionsIf](../interfaces/TableOptionsIf.md).[getFocusModel](../interfaces/TableOptionsIf.md#getfocusmodel)

#### Defined in

[src/lib/table/data/options/table-options.ts:128](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/data/options/table-options.ts#L128)

___

### getSelectionModel

• `Optional` **getSelectionModel**: [`GetT`](../modules.md#gett)\<[`SelectionModelIf`](../interfaces/SelectionModelIf.md)\> = `undefined`

Selection model of the table. Not set (default): every table creates its own model
(`new SelectionModel()`, type "none") – tables never share a selection.

#### Implementation of

[TableOptionsIf](../interfaces/TableOptionsIf.md).[getSelectionModel](../interfaces/TableOptionsIf.md#getselectionmodel)

#### Defined in

[src/lib/table/data/options/table-options.ts:123](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/data/options/table-options.ts#L123)

___

### headerGroupOptions

• **headerGroupOptions**: [`HeaderGroupOptions`](HeaderGroupOptions.md)

Icons of collapsible header groups ([AreaModelCellGroups](AreaModelCellGroups.md)).

#### Implementation of

[TableOptionsIf](../interfaces/TableOptionsIf.md).[headerGroupOptions](../interfaces/TableOptionsIf.md#headergroupoptions)

#### Defined in

[src/lib/table/data/options/table-options.ts:105](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/data/options/table-options.ts#L105)

___

### headerSeparatorBorderVisible

• **headerSeparatorBorderVisible**: `boolean` = `true`

Indicates whether the header separator border is visible.

#### Implementation of

[TableOptionsIf](../interfaces/TableOptionsIf.md).[headerSeparatorBorderVisible](../interfaces/TableOptionsIf.md#headerseparatorbordervisible)

#### Defined in

[src/lib/table/data/options/table-options.ts:78](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/data/options/table-options.ts#L78)

___

### headerToggleExpandCollapseIcons

• **headerToggleExpandCollapseIcons**: `boolean` = `false`

Reserved – currently not evaluated (tree tables always show the expand-all / collapse-all icon in the top left header cell).

#### Implementation of

[TableOptionsIf](../interfaces/TableOptionsIf.md).[headerToggleExpandCollapseIcons](../interfaces/TableOptionsIf.md#headertoggleexpandcollapseicons)

#### Defined in

[src/lib/table/data/options/table-options.ts:101](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/data/options/table-options.ts#L101)

___

### headerVerticalSeparator

• **headerVerticalSeparator**: `boolean` = `false`

Represents whether a vertical separator should be displayed in a header.

**`Since`**

1.0.0

#### Implementation of

[TableOptionsIf](../interfaces/TableOptionsIf.md).[headerVerticalSeparator](../interfaces/TableOptionsIf.md#headerverticalseparator)

#### Defined in

[src/lib/table/data/options/table-options.ts:102](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/data/options/table-options.ts#L102)

___

### horizontalBorderVisible

• **horizontalBorderVisible**: `boolean` = `true`

Represents the visibility of the horizontal border.

#### Implementation of

[TableOptionsIf](../interfaces/TableOptionsIf.md).[horizontalBorderVisible](../interfaces/TableOptionsIf.md#horizontalbordervisible)

#### Defined in

[src/lib/table/data/options/table-options.ts:75](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/data/options/table-options.ts#L75)

___

### hoverColumnVisible

• **hoverColumnVisible**: `boolean` = `true`

Flag indicating whether the hover color of a column is visible or not in general.
If true, the column get the hover background color while the mouse is over the column.

#### Implementation of

[TableOptionsIf](../interfaces/TableOptionsIf.md).[hoverColumnVisible](../interfaces/TableOptionsIf.md#hovercolumnvisible)

#### Defined in

[src/lib/table/data/options/table-options.ts:88](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/data/options/table-options.ts#L88)

___

### hoverRowVisible

• **hoverRowVisible**: `boolean` = `true`

Flag indicating whether the hover color of a row is visible or not in general.
If true, the row get the hover background color while the mouse is over the row.

#### Implementation of

[TableOptionsIf](../interfaces/TableOptionsIf.md).[hoverRowVisible](../interfaces/TableOptionsIf.md#hoverrowvisible)

#### Defined in

[src/lib/table/data/options/table-options.ts:87](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/data/options/table-options.ts#L87)

___

### keepCellsOnScroll

• `Optional` **keepCellsOnScroll**: `boolean` = `undefined`

Rows that stay visible keep their cells when the table scrolls or the selection changes
([TableOptionsIf.keepCellsOnScroll](../interfaces/TableOptionsIf.md#keepcellsonscroll)). Not set = `true`.

**`Since`**

1.1.120

#### Implementation of

[TableOptionsIf](../interfaces/TableOptionsIf.md).[keepCellsOnScroll](../interfaces/TableOptionsIf.md#keepcellsonscroll)

#### Defined in

[src/lib/table/data/options/table-options.ts:173](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/data/options/table-options.ts#L173)

___

### masterDetail

• `Optional` **masterDetail**: `Partial`\<[`MasterDetailOptionsIf`](../interfaces/MasterDetailOptionsIf.md)\<`any`\>\> = `undefined`

Master/detail: master rows get an expand icon; below an expanded row a detail row over the full width shows any
content (a nested table, a form, a framework component – see [MasterDetailOptionsIf](../interfaces/MasterDetailOptionsIf.md)). Only for flat body
models. Fields you leave out keep their default ([MasterDetailOptions](MasterDetailOptions.md)); `detailRenderer` is required.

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

#### Implementation of

[TableOptionsIf](../interfaces/TableOptionsIf.md).[masterDetail](../interfaces/TableOptionsIf.md#masterdetail)

#### Defined in

[src/lib/table/data/options/table-options.ts:148](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/data/options/table-options.ts#L148)

___

### overflowX

• **overflowX**: ``"auto"`` \| ``"scroll"`` = `"auto"`

The css `overflow-x` of the scroll viewport (`.ge-table-scroll-viewport`): `"auto"` (default) shows the horizontal
scroll bar only when the columns are wider than the table, `"scroll"` always.

To hide the scroll bars completely use CSS – there is no `"hidden"` (wheel, touch, keyboard and the API still
scroll, the table lays out without the bars):
```css
.my-table .ge-table-scroll-viewport { scrollbar-width: none; }
```

#### Implementation of

[TableOptionsIf](../interfaces/TableOptionsIf.md).[overflowX](../interfaces/TableOptionsIf.md#overflowx)

#### Defined in

[src/lib/table/data/options/table-options.ts:72](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/data/options/table-options.ts#L72)

___

### overflowY

• **overflowY**: ``"auto"`` \| ``"scroll"`` = `"auto"`

The css `overflow-y` of the scroll viewport (`.ge-table-scroll-viewport`): `"auto"` (default) shows the vertical
scroll bar only when the rows are higher than the body, `"scroll"` always.

To hide the scroll bars completely use CSS – there is no `"hidden"` (wheel, touch, keyboard and the API still
scroll, the table lays out without the bars):
```css
.my-table .ge-table-scroll-viewport { scrollbar-width: none; }
```

#### Implementation of

[TableOptionsIf](../interfaces/TableOptionsIf.md).[overflowY](../interfaces/TableOptionsIf.md#overflowy)

#### Defined in

[src/lib/table/data/options/table-options.ts:73](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/data/options/table-options.ts#L73)

___

### overlayOptions

• `Optional` **overlayOptions**: `Partial`\<[`OverlayOptionsIf`](../interfaces/OverlayOptionsIf.md)\> = `undefined`

Texts and behaviour of the "Loading…" / "No rows" overlays; missing fields use [OverlayOptions](OverlayOptions.md).

**`Since`**

1.1.92

#### Implementation of

[TableOptionsIf](../interfaces/TableOptionsIf.md).[overlayOptions](../interfaces/TableOptionsIf.md#overlayoptions)

#### Defined in

[src/lib/table/data/options/table-options.ts:143](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/data/options/table-options.ts#L143)

___

### resizeEventDebounceDelay

• **resizeEventDebounceDelay**: `number` = `500`

The delay in milliseconds used for debouncing the resize event.

#### Implementation of

[TableOptionsIf](../interfaces/TableOptionsIf.md).[resizeEventDebounceDelay](../interfaces/TableOptionsIf.md#resizeeventdebouncedelay)

#### Defined in

[src/lib/table/data/options/table-options.ts:115](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/data/options/table-options.ts#L115)

___

### rowDragOptions

• `Optional` **rowDragOptions**: `Partial`\<[`RowDragOptionsIf`](../interfaces/RowDragOptionsIf.md)\> = `undefined`

Row drag: managed or events only, multi-row drag, tree drop, auto-scroll (see [RowDragOptionsIf](../interfaces/RowDragOptionsIf.md)). The drag
handles come from [ColumnDefIf.rowDrag](../interfaces/ColumnDefIf.md#rowdrag). Fields you leave out keep their default ([RowDragOptions](RowDragOptions.md)).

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

#### Implementation of

[TableOptionsIf](../interfaces/TableOptionsIf.md).[rowDragOptions](../interfaces/TableOptionsIf.md#rowdragoptions)

#### Defined in

[src/lib/table/data/options/table-options.ts:144](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/data/options/table-options.ts#L144)

___

### shortcutActionIdMapping

• `Optional` **shortcutActionIdMapping**: [`ShortcutActionIdMapping`](../modules.md#shortcutactionidmapping)

Own keyboard shortcuts: maps a shortcut (e.g. `"ctrl+c"`, `"f2"`) to an [ActionId](../modules.md#actionid).
Default: [WindowsShortcutActionIdMapping](WindowsShortcutActionIdMapping.md) resp. [OsxShortcutActionIdMapping](OsxShortcutActionIdMapping.md).

#### Implementation of

[TableOptionsIf](../interfaces/TableOptionsIf.md).[shortcutActionIdMapping](../interfaces/TableOptionsIf.md#shortcutactionidmapping)

#### Defined in

[src/lib/table/data/options/table-options.ts:112](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/data/options/table-options.ts#L112)

___

### shortcutActionsDisabled

• **shortcutActionsDisabled**: `boolean` = `false`

Switch off all keyboard shortcuts of the table (copy, select all, navigation, F2 …).

#### Implementation of

[TableOptionsIf](../interfaces/TableOptionsIf.md).[shortcutActionsDisabled](../interfaces/TableOptionsIf.md#shortcutactionsdisabled)

#### Defined in

[src/lib/table/data/options/table-options.ts:113](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/data/options/table-options.ts#L113)

___

### showCheckboxWihoutExtraColumn

• **showCheckboxWihoutExtraColumn**: `boolean` = `false`

Indicates whether to show checkbox without an extra column.
If true and the row is checkable, a checkbox is rendered in the first column.
If false and the row is checkable, a checkbox is rendered in an extra column left to the first column.

**`See`**

Training: [Tree table with checkboxes](https://gui.expert/training/tree-table/)

#### Implementation of

[TableOptionsIf](../interfaces/TableOptionsIf.md).[showCheckboxWihoutExtraColumn](../interfaces/TableOptionsIf.md#showcheckboxwihoutextracolumn)

#### Defined in

[src/lib/table/data/options/table-options.ts:106](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/data/options/table-options.ts#L106)

___

### sortOrder

• **sortOrder**: [`SortState`](../modules.md#sortstate)[]

The order of the sort states on repeated clicks on a header, default `["asc", "desc"]`.
Add `""` to get "unsorted" as third state. Per column: [ColumnDefIf.sortStatesOrder](../interfaces/ColumnDefIf.md#sortstatesorder).

#### Implementation of

[TableOptionsIf](../interfaces/TableOptionsIf.md).[sortOrder](../interfaces/TableOptionsIf.md#sortorder)

#### Defined in

[src/lib/table/data/options/table-options.ts:110](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/data/options/table-options.ts#L110)

___

### sortedOptions

• **sortedOptions**: [`SortedOptions`](SortedOptions.md)

The sort icons shown in sortable header cells.

#### Implementation of

[TableOptionsIf](../interfaces/TableOptionsIf.md).[sortedOptions](../interfaces/TableOptionsIf.md#sortedoptions)

#### Defined in

[src/lib/table/data/options/table-options.ts:109](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/data/options/table-options.ts#L109)

___

### spreadsheet

• `Optional` **spreadsheet**: `boolean` \| `Partial`\<[`SpreadsheetOptionsIf`](../interfaces/SpreadsheetOptionsIf.md)\> = `undefined`

Preset like a spreadsheet ([TableOptionsIf.spreadsheet](../interfaces/TableOptionsIf.md#spreadsheet)). Not set = off.

**`Since`**

1.1.99

#### Implementation of

[TableOptionsIf](../interfaces/TableOptionsIf.md).[spreadsheet](../interfaces/TableOptionsIf.md#spreadsheet)

#### Defined in

[src/lib/table/data/options/table-options.ts:159](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/data/options/table-options.ts#L159)

___

### tableBottomBorderVisible

• **tableBottomBorderVisible**: `boolean` = `true`

Specifies whether the bottom border of a table is visible.

#### Implementation of

[TableOptionsIf](../interfaces/TableOptionsIf.md).[tableBottomBorderVisible](../interfaces/TableOptionsIf.md#tablebottombordervisible)

#### Defined in

[src/lib/table/data/options/table-options.ts:83](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/data/options/table-options.ts#L83)

___

### tableTopBorderVisible

• **tableTopBorderVisible**: `boolean` = `true`

Indicates whether the top border of a table is visible or hidden.

#### Implementation of

[TableOptionsIf](../interfaces/TableOptionsIf.md).[tableTopBorderVisible](../interfaces/TableOptionsIf.md#tabletopbordervisible)

#### Defined in

[src/lib/table/data/options/table-options.ts:82](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/data/options/table-options.ts#L82)

___

### treeOptions

• **treeOptions**: [`TreeOptions`](TreeOptions.md)

Icons and behaviour of tree tables (arrows, indentation). See [TreeOptionsIf](../interfaces/TreeOptionsIf.md).

#### Implementation of

[TableOptionsIf](../interfaces/TableOptionsIf.md).[treeOptions](../interfaces/TableOptionsIf.md#treeoptions)

#### Defined in

[src/lib/table/data/options/table-options.ts:104](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/data/options/table-options.ts#L104)

___

### undo

• `Optional` **undo**: `boolean` \| `Partial`\<[`UndoOptionsIf`](../interfaces/UndoOptionsIf.md)\> = `undefined`

Undo and redo ([TableOptionsIf.undo](../interfaces/TableOptionsIf.md#undo)). Not set = off.

**`Since`**

1.1.99

#### Implementation of

[TableOptionsIf](../interfaces/TableOptionsIf.md).[undo](../interfaces/TableOptionsIf.md#undo)

#### Defined in

[src/lib/table/data/options/table-options.ts:155](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/data/options/table-options.ts#L155)

___

### verticalBorderVisible

• **verticalBorderVisible**: `boolean` = `true`

Indicates whether the vertical border is visible.

#### Implementation of

[TableOptionsIf](../interfaces/TableOptionsIf.md).[verticalBorderVisible](../interfaces/TableOptionsIf.md#verticalbordervisible)

#### Defined in

[src/lib/table/data/options/table-options.ts:76](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/data/options/table-options.ts#L76)

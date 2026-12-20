[GuiExpert Table API](../README.md) / [Exports](../modules.md) / ColumnDef

# Class: ColumnDef

The column definition – see [ColumnDefIf](../interfaces/ColumnDefIf.md) for all fields.

Two ways to create one:

**`Example`**

```ts
// short: property, header label, width, CSS classes
new ColumnDef("customer", "Customer", px180, bodyLeft);
new ColumnDef("total", "Total", px120, allRight);          // numbers: right-aligned in header, body and footer
```

**`Example`**

```ts
// named parameters for everything else
ColumnDef.create({
  property: "status",
  headerLabel: "Status",
  width: px110,
  bodyRenderer: new StatusBadgeRenderer(),
  sortable: TrueFn,
  sortComparator: (a: string, b: string) => STATUS_ORDER.indexOf(a) - STATUS_ORDER.indexOf(b)
});
```

**`See`**

Training: [Columns with ColumnDef](https://gui.expert/training/column-definitions/),
  [Sorting](https://gui.expert/training/sorting/), [Cell renderers](https://gui.expert/training/cell-renderers/)

## Hierarchy

- **`ColumnDef`**

  ↳ [`RowGroupColumnDef`](RowGroupColumnDef.md)

  ↳ [`PivotColumnDef`](PivotColumnDef.md)

## Implements

- [`ColumnDefIf`](../interfaces/ColumnDefIf.md)

## Table of contents

### Constructors

- [constructor](ColumnDef.md#constructor)

### Properties

- [cellFormulas](ColumnDef.md#cellformulas)
- [classes](ColumnDef.md#classes)
- [editInputPipe](ColumnDef.md#editinputpipe)
- [editable](ColumnDef.md#editable)
- [editor](ColumnDef.md#editor)
- [emptyValue](ColumnDef.md#emptyvalue)
- [filter](ColumnDef.md#filter)
- [formula](ColumnDef.md#formula)
- [getEditRenderer](ColumnDef.md#geteditrenderer)
- [headerLabel](ColumnDef.md#headerlabel)
- [hideable](ColumnDef.md#hideable)
- [isVisible](ColumnDef.md#isvisible)
- [maxWidth](ColumnDef.md#maxwidth)
- [minWidth](ColumnDef.md#minwidth)
- [movable](ColumnDef.md#movable)
- [property](ColumnDef.md#property)
- [rendererMap](ColumnDef.md#renderermap)
- [resizable](ColumnDef.md#resizable)
- [rowDrag](ColumnDef.md#rowdrag)
- [showValuesAs](ColumnDef.md#showvaluesas)
- [sortComparator](ColumnDef.md#sortcomparator)
- [sortIconVisible](ColumnDef.md#sorticonvisible)
- [sortState](ColumnDef.md#sortstate)
- [sortStatesOrder](ColumnDef.md#sortstatesorder)
- [sortable](ColumnDef.md#sortable)
- [validate](ColumnDef.md#validate)
- [valueGetter](ColumnDef.md#valuegetter)
- [valueSetter](ColumnDef.md#valuesetter)
- [visible](ColumnDef.md#visible)
- [width](ColumnDef.md#width)

### Methods

- [bodyRenderer](ColumnDef.md#bodyrenderer)
- [create](ColumnDef.md#create)

## Constructors

### constructor

• **new ColumnDef**(`property`, `headerLabel`, `width?`, `classes?`, `rendererMap?`, `minWidth?`, `maxWidth?`, `sortable?`, `sortComparator?`, `sortState?`, `sortStatesOrder?`, `sortIconVisible?`, `editable?`, `getEditRenderer?`, `editInputPipe?`, `isVisible?`): [`ColumnDef`](ColumnDef.md)

#### Parameters

| Name | Type |
| :------ | :------ |
| `property` | `string` |
| `headerLabel` | `string` |
| `width` | [`SizeIf`](../interfaces/SizeIf.md) |
| `classes` | [`AreaObjectMapType`](../modules.md#areaobjectmaptype)\<`string`[]\> |
| `rendererMap` | [`AreaObjectMapType`](../modules.md#areaobjectmaptype)\<[`CellRendererIf`](../interfaces/CellRendererIf.md)\> |
| `minWidth?` | [`SizeIf`](../interfaces/SizeIf.md) |
| `maxWidth?` | [`SizeIf`](../interfaces/SizeIf.md) |
| `sortable?` | [`BooleanFunction`](../modules.md#booleanfunction) |
| `sortComparator?` | [`ValueRowSortComparator`](../modules.md#valuerowsortcomparator) |
| `sortState?` | [`SortState`](../modules.md#sortstate) |
| `sortStatesOrder?` | [`SortState`](../modules.md#sortstate)[] |
| `sortIconVisible?` | [`BooleanFunction`](../modules.md#booleanfunction) |
| `editable?` | [`BooleanFunction`](../modules.md#booleanfunction) |
| `getEditRenderer?` | [`GetEditRenderer`](../modules.md#geteditrenderer) |
| `editInputPipe?` | [`editInputPipe`](../interfaces/editInputPipe.md) |
| `isVisible` | [`BooleanFunction`](../modules.md#booleanfunction) |

#### Returns

[`ColumnDef`](ColumnDef.md)

#### Defined in

[src/lib/table/data/tablemodel/column/column-def.ts:82](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/data/tablemodel/column/column-def.ts#L82)

## Properties

### cellFormulas

• `Optional` **cellFormulas**: `boolean`

`false`: no cell formulas in this column, see [ColumnDefIf.cellFormulas](../interfaces/ColumnDefIf.md#cellformulas) (since 1.1.99).

#### Implementation of

[ColumnDefIf](../interfaces/ColumnDefIf.md).[cellFormulas](../interfaces/ColumnDefIf.md#cellformulas)

#### Defined in

[src/lib/table/data/tablemodel/column/column-def.ts:68](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/data/tablemodel/column/column-def.ts#L68)

___

### classes

• **classes**: [`AreaObjectMapType`](../modules.md#areaobjectmaptype)\<`string`[]\>

CSS classes per area – `classes.header`, `.body`, `.footer`. The constants [bodyLeft](../modules.md#bodyleft), [allRight](../modules.md#allright) …
are ready-made maps for the alignment.

#### Implementation of

[ColumnDefIf](../interfaces/ColumnDefIf.md).[classes](../interfaces/ColumnDefIf.md#classes)

#### Defined in

[src/lib/table/data/tablemodel/column/column-def.ts:86](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/data/tablemodel/column/column-def.ts#L86)

___

### editInputPipe

• `Optional` **editInputPipe**: [`editInputPipe`](../interfaces/editInputPipe.md)

Converts the text of the editor before it is written into the model, e.g. [editInputPipeForNumber](../modules.md#editinputpipefornumber).

#### Implementation of

[ColumnDefIf](../interfaces/ColumnDefIf.md).[editInputPipe](../interfaces/ColumnDefIf.md#editinputpipe)

#### Defined in

[src/lib/table/data/tablemodel/column/column-def.ts:97](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/data/tablemodel/column/column-def.ts#L97)

___

### editable

• `Optional` **editable**: [`BooleanFunction`](../modules.md#booleanfunction)

The cells of this column can be edited (double-click or F2), e.g. `TrueFn`.

**`See`**

Training: [Inline editing](https://gui.expert/training/inline-editing/)

#### Implementation of

[ColumnDefIf](../interfaces/ColumnDefIf.md).[editable](../interfaces/ColumnDefIf.md#editable)

#### Defined in

[src/lib/table/data/tablemodel/column/column-def.ts:95](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/data/tablemodel/column/column-def.ts#L95)

___

### editor

• `Optional` **editor**: [`ColumnEditorOption`](../modules.md#columneditoroption)

The editor of Excel-style editing, see [ColumnDefIf.editor](../interfaces/ColumnDefIf.md#editor) (since 1.1.99).

#### Implementation of

[ColumnDefIf](../interfaces/ColumnDefIf.md).[editor](../interfaces/ColumnDefIf.md#editor)

#### Defined in

[src/lib/table/data/tablemodel/column/column-def.ts:64](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/data/tablemodel/column/column-def.ts#L64)

___

### emptyValue

• `Optional` **emptyValue**: `unknown`

The value of a cleared cell, see [ColumnDefIf.emptyValue](../interfaces/ColumnDefIf.md#emptyvalue) (since 1.1.99).

#### Implementation of

[ColumnDefIf](../interfaces/ColumnDefIf.md).[emptyValue](../interfaces/ColumnDefIf.md#emptyvalue)

#### Defined in

[src/lib/table/data/tablemodel/column/column-def.ts:66](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/data/tablemodel/column/column-def.ts#L66)

___

### filter

• `Optional` **filter**: [`ColumnFilterColumnOption`](../modules.md#columnfiltercolumnoption)

Column filter configuration, see [ColumnDefIf.filter](../interfaces/ColumnDefIf.md#filter) (since 1.1.114).

#### Implementation of

[ColumnDefIf](../interfaces/ColumnDefIf.md).[filter](../interfaces/ColumnDefIf.md#filter)

#### Defined in

[src/lib/table/data/tablemodel/column/column-def.ts:74](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/data/tablemodel/column/column-def.ts#L74)

___

### formula

• `Optional` **formula**: `string`

The formula of a formula column, see [ColumnDefIf.formula](../interfaces/ColumnDefIf.md#formula).

#### Implementation of

[ColumnDefIf](../interfaces/ColumnDefIf.md).[formula](../interfaces/ColumnDefIf.md#formula)

#### Defined in

[src/lib/table/data/tablemodel/column/column-def.ts:59](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/data/tablemodel/column/column-def.ts#L59)

___

### getEditRenderer

• `Optional` **getEditRenderer**: [`GetEditRenderer`](../modules.md#geteditrenderer)

The editor of this column. Default: `TableOptions.getEditRenderer` (a text input, [InputCellRenderer](InputCellRenderer.md)).

**`Example`**

```ts
getEditRenderer: () => new SelectCellRenderer(["open", "paid"].map(s => new ValueLabel(s, s)))
```

#### Implementation of

[ColumnDefIf](../interfaces/ColumnDefIf.md).[getEditRenderer](../interfaces/ColumnDefIf.md#geteditrenderer)

#### Defined in

[src/lib/table/data/tablemodel/column/column-def.ts:96](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/data/tablemodel/column/column-def.ts#L96)

___

### headerLabel

• **headerLabel**: `string`

Text of the header cell (used when the header is built from the column definitions).

#### Implementation of

[ColumnDefIf](../interfaces/ColumnDefIf.md).[headerLabel](../interfaces/ColumnDefIf.md#headerlabel)

#### Defined in

[src/lib/table/data/tablemodel/column/column-def.ts:84](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/data/tablemodel/column/column-def.ts#L84)

___

### hideable

• `Optional` **hideable**: `boolean`

`false`: can't be hidden in the column chooser, see [ColumnDefIf.hideable](../interfaces/ColumnDefIf.md#hideable) (since 1.1.114).

#### Implementation of

[ColumnDefIf](../interfaces/ColumnDefIf.md).[hideable](../interfaces/ColumnDefIf.md#hideable)

#### Defined in

[src/lib/table/data/tablemodel/column/column-def.ts:76](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/data/tablemodel/column/column-def.ts#L76)

___

### isVisible

• **isVisible**: [`BooleanFunction`](../modules.md#booleanfunction)

Whether the column is shown. Hidden columns are not rendered, copied or exported.

**`Example`**

```ts
ColumnDef.create({ property: "category", headerLabel: "Category", isVisible: FalseFn })
```

#### Implementation of

[ColumnDefIf](../interfaces/ColumnDefIf.md).[isVisible](../interfaces/ColumnDefIf.md#isvisible)

#### Defined in

[src/lib/table/data/tablemodel/column/column-def.ts:98](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/data/tablemodel/column/column-def.ts#L98)

___

### maxWidth

• **maxWidth**: [`SizeIf`](../interfaces/SizeIf.md)

Upper limit for % widths and for resizing with the mouse, see [ColumnDefIf.maxWidth](../interfaces/ColumnDefIf.md#maxwidth). Default `100000px`.

#### Implementation of

[ColumnDefIf](../interfaces/ColumnDefIf.md).[maxWidth](../interfaces/ColumnDefIf.md#maxwidth)

#### Defined in

[src/lib/table/data/tablemodel/column/column-def.ts:80](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/data/tablemodel/column/column-def.ts#L80)

___

### minWidth

• **minWidth**: [`SizeIf`](../interfaces/SizeIf.md)

Lower limit for % widths and for resizing with the mouse, see [ColumnDefIf.minWidth](../interfaces/ColumnDefIf.md#minwidth). Default `0px`.

#### Implementation of

[ColumnDefIf](../interfaces/ColumnDefIf.md).[minWidth](../interfaces/ColumnDefIf.md#minwidth)

#### Defined in

[src/lib/table/data/tablemodel/column/column-def.ts:78](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/data/tablemodel/column/column-def.ts#L78)

___

### movable

• `Optional` **movable**: `boolean`

`false`: can't be moved by dragging, see [ColumnDefIf.movable](../interfaces/ColumnDefIf.md#movable) (since 1.1.110).

#### Implementation of

[ColumnDefIf](../interfaces/ColumnDefIf.md).[movable](../interfaces/ColumnDefIf.md#movable)

#### Defined in

[src/lib/table/data/tablemodel/column/column-def.ts:72](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/data/tablemodel/column/column-def.ts#L72)

___

### property

• **property**: `string`

Property of the row object shown in this column (`"customer"`). With nested objects a path like `"address.city"`.

#### Implementation of

[ColumnDefIf](../interfaces/ColumnDefIf.md).[property](../interfaces/ColumnDefIf.md#property)

#### Defined in

[src/lib/table/data/tablemodel/column/column-def.ts:83](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/data/tablemodel/column/column-def.ts#L83)

___

### rendererMap

• **rendererMap**: [`AreaObjectMapType`](../modules.md#areaobjectmaptype)\<[`CellRendererIf`](../interfaces/CellRendererIf.md)\>

Cell renderers per area – `rendererMap.header`, `.body`, `.footer`.
Without a renderer the value is shown as text.

**`Example`**

```ts
column.rendererMap.body = new NumberCellProgressBarCellRenderer(20, false);
column.rendererMap.footer = new EuroRenderer();     // an own CellRendererIf
```

**`See`**

Training: [Cell renderers](https://gui.expert/training/cell-renderers/)

#### Implementation of

[ColumnDefIf](../interfaces/ColumnDefIf.md).[rendererMap](../interfaces/ColumnDefIf.md#renderermap)

#### Defined in

[src/lib/table/data/tablemodel/column/column-def.ts:87](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/data/tablemodel/column/column-def.ts#L87)

___

### resizable

• `Optional` **resizable**: `boolean`

`false`: no resize handle, no auto width, see [ColumnDefIf.resizable](../interfaces/ColumnDefIf.md#resizable) (since 1.1.110).

#### Implementation of

[ColumnDefIf](../interfaces/ColumnDefIf.md).[resizable](../interfaces/ColumnDefIf.md#resizable)

#### Defined in

[src/lib/table/data/tablemodel/column/column-def.ts:70](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/data/tablemodel/column/column-def.ts#L70)

___

### rowDrag

• `Optional` **rowDrag**: [`RowDragColumnOption`](../modules.md#rowdragcolumnoption)

Row drag: the body cells of this column get a drag handle (`true`, or a function that decides per row – e.g. no
handle for locked rows). Dragging the handle moves the row (see [TableOptionsIf.rowDragOptions](../interfaces/TableOptionsIf.md#rowdragoptions)); the keyboard
alternative is Ctrl+Alt+↑/↓. `TableFactory.createTableModel({ rows, rowDrag: true })` sets it on the first data
column.

**`Example`**

```ts
ColumnDef.create({ property: "title", headerLabel: "Task", rowDrag: (task: { locked: boolean }) => !task.locked })
```

**`Since`**

1.1.95

#### Implementation of

[ColumnDefIf](../interfaces/ColumnDefIf.md).[rowDrag](../interfaces/ColumnDefIf.md#rowdrag)

#### Defined in

[src/lib/table/data/tablemodel/column/column-def.ts:60](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/data/tablemodel/column/column-def.ts#L60)

___

### showValuesAs

• `Optional` **showValuesAs**: [`ShowValuesAsConfig`](../modules.md#showvaluesasconfig)

„Show values as“, see [ColumnDefIf.showValuesAs](../interfaces/ColumnDefIf.md#showvaluesas).

#### Implementation of

[ColumnDefIf](../interfaces/ColumnDefIf.md).[showValuesAs](../interfaces/ColumnDefIf.md#showvaluesas)

#### Defined in

[src/lib/table/data/tablemodel/column/column-def.ts:57](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/data/tablemodel/column/column-def.ts#L57)

___

### sortComparator

• `Optional` **sortComparator**: [`ValueRowSortComparator`](../modules.md#valuerowsortcomparator)

Own comparison of two cell values (and their rows), like for `Array.prototype.sort`.

**`Example`**

```ts
sortComparator: (a: string, b: string) => a.localeCompare(b, "de")     // "Müller" before "Nordlicht"
```

**`See`**

Training: [Sorting](https://gui.expert/training/sorting/)

#### Implementation of

[ColumnDefIf](../interfaces/ColumnDefIf.md).[sortComparator](../interfaces/ColumnDefIf.md#sortcomparator)

#### Defined in

[src/lib/table/data/tablemodel/column/column-def.ts:91](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/data/tablemodel/column/column-def.ts#L91)

___

### sortIconVisible

• `Optional` **sortIconVisible**: [`BooleanFunction`](../modules.md#booleanfunction)

Show the sort icon in the header. Default: follows `sortable` resp. `sortState`.

#### Implementation of

[ColumnDefIf](../interfaces/ColumnDefIf.md).[sortIconVisible](../interfaces/ColumnDefIf.md#sorticonvisible)

#### Defined in

[src/lib/table/data/tablemodel/column/column-def.ts:94](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/data/tablemodel/column/column-def.ts#L94)

___

### sortState

• `Optional` **sortState**: [`SortState`](../modules.md#sortstate)

The sort icon shown in the header: `"asc"`, `"desc"` or `""` (none). It only sets the icon –
sort the rows once with [TableModelIf.doSort](../interfaces/TableModelIf.md#dosort) to match it.

#### Implementation of

[ColumnDefIf](../interfaces/ColumnDefIf.md).[sortState](../interfaces/ColumnDefIf.md#sortstate)

#### Defined in

[src/lib/table/data/tablemodel/column/column-def.ts:92](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/data/tablemodel/column/column-def.ts#L92)

___

### sortStatesOrder

• `Optional` **sortStatesOrder**: [`SortState`](../modules.md#sortstate)[]

Order of the sort states on repeated clicks on the header. Default: `TableOptions.sortOrder` (`["asc", "desc"]`).

#### Implementation of

[ColumnDefIf](../interfaces/ColumnDefIf.md).[sortStatesOrder](../interfaces/ColumnDefIf.md#sortstatesorder)

#### Defined in

[src/lib/table/data/tablemodel/column/column-def.ts:93](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/data/tablemodel/column/column-def.ts#L93)

___

### sortable

• `Optional` **sortable**: [`BooleanFunction`](../modules.md#booleanfunction)

The column can be sorted by a click on its header (e.g. `TrueFn`) – a double click or not by the mouse at all
with [TableOptionsIf.columnSortTrigger](../interfaces/TableOptionsIf.md#columnsorttrigger).

#### Implementation of

[ColumnDefIf](../interfaces/ColumnDefIf.md).[sortable](../interfaces/ColumnDefIf.md#sortable)

#### Defined in

[src/lib/table/data/tablemodel/column/column-def.ts:90](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/data/tablemodel/column/column-def.ts#L90)

___

### validate

• `Optional` **validate**: [`CellValidator`](../modules.md#cellvalidator)

Checks edited values, see [ColumnDefIf.validate](../interfaces/ColumnDefIf.md#validate) (since 1.1.96).

#### Implementation of

[ColumnDefIf](../interfaces/ColumnDefIf.md).[validate](../interfaces/ColumnDefIf.md#validate)

#### Defined in

[src/lib/table/data/tablemodel/column/column-def.ts:62](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/data/tablemodel/column/column-def.ts#L62)

___

### valueGetter

• `Optional` **valueGetter**: [`ValueGetter`](../modules.md#valuegetter)

A calculated column, see [ColumnDefIf.valueGetter](../interfaces/ColumnDefIf.md#valuegetter).

#### Implementation of

[ColumnDefIf](../interfaces/ColumnDefIf.md).[valueGetter](../interfaces/ColumnDefIf.md#valuegetter)

#### Defined in

[src/lib/table/data/tablemodel/column/column-def.ts:53](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/data/tablemodel/column/column-def.ts#L53)

___

### valueSetter

• `Optional` **valueSetter**: [`ValueSetter`](../modules.md#valuesetter)

Writes an edited calculated value back, see [ColumnDefIf.valueSetter](../interfaces/ColumnDefIf.md#valuesetter).

#### Implementation of

[ColumnDefIf](../interfaces/ColumnDefIf.md).[valueSetter](../interfaces/ColumnDefIf.md#valuesetter)

#### Defined in

[src/lib/table/data/tablemodel/column/column-def.ts:55](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/data/tablemodel/column/column-def.ts#L55)

___

### visible

• **visible**: `boolean` = `true`

#### Defined in

[src/lib/table/data/tablemodel/column/column-def.ts:50](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/data/tablemodel/column/column-def.ts#L50)

___

### width

• **width**: [`SizeIf`](../interfaces/SizeIf.md)

Width of the column: `px120`, `new Size(10, "%")` or `new Size(1, "weight")`. See [SizeUnitType](../modules.md#sizeunittype).

#### Implementation of

[ColumnDefIf](../interfaces/ColumnDefIf.md).[width](../interfaces/ColumnDefIf.md#width)

#### Defined in

[src/lib/table/data/tablemodel/column/column-def.ts:85](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/data/tablemodel/column/column-def.ts#L85)

## Methods

### bodyRenderer

▸ **bodyRenderer**(`bodyRenderer`): [`AreaObjectMap`](AreaObjectMap.md)\<[`CellRendererIf`](../interfaces/CellRendererIf.md)\>

#### Parameters

| Name | Type |
| :------ | :------ |
| `bodyRenderer` | [`CellRendererIf`](../interfaces/CellRendererIf.md) |

#### Returns

[`AreaObjectMap`](AreaObjectMap.md)\<[`CellRendererIf`](../interfaces/CellRendererIf.md)\>

#### Defined in

[src/lib/table/data/tablemodel/column/column-def.ts:106](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/data/tablemodel/column/column-def.ts#L106)

___

### create

▸ **create**(`param`): [`ColumnDefIf`](../interfaces/ColumnDefIf.md)

Creates a column definition from named parameters. Everything is optional; defaults: width 100 px,
visible, not editable, sortable only if `sortable` is given.

`headerRenderer` / `bodyRenderer` / `footerRenderer` and `headerClasses` / `bodyClasses` / `footerClasses`
fill [ColumnDefIf.rendererMap](../interfaces/ColumnDefIf.md#renderermap) and [ColumnDefIf.classes](../interfaces/ColumnDefIf.md#classes).

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `param` | `Object` | - |
| `param.bodyClasses?` | `string`[] | CSS classes of the body cells. |
| `param.bodyRenderer?` | [`CellRendererIf`](../interfaces/CellRendererIf.md) | Renderer of the body cells. |
| `param.cellFormulas?` | `boolean` | `false`: `"=…"` stays text in this column of a table with cell formulas (since 1.1.99). |
| `param.editInputPipe?` | [`editInputPipe`](../interfaces/editInputPipe.md) | Converts the editor text before it is stored, e.g. `editInputPipeForNumber`. |
| `param.editable?` | [`BooleanFunction`](../modules.md#booleanfunction) | Cells can be edited, e.g. `TrueFn`. |
| `param.editor?` | [`ColumnEditorOption`](../modules.md#columneditoroption) | The editor of Excel-style editing: `"text"`, `"number"`, `"date"` or a factory (since 1.1.99). |
| `param.emptyValue?` | `unknown` | The value of a cleared cell (Delete) – default `EditingOptionsIf.emptyValue` (since 1.1.99). |
| `param.filter?` | [`ColumnFilterColumnOption`](../modules.md#columnfiltercolumnoption) | Built-in column filter config (`false` = not filterable, since 1.1.114). |
| `param.footerClasses?` | `string`[] | CSS classes of the footer cells. |
| `param.footerRenderer?` | [`CellRendererIf`](../interfaces/CellRendererIf.md) | Renderer of the footer cells. |
| `param.formula?` | `string` | A formula column, e.g. `"[price] * [quantity] * 1.19"` – compiled once into the `valueGetter` (since 1.1.95, see [compileFormula](../modules.md#compileformula)). Takes precedence over `valueGetter`. |
| `param.formulaOptions?` | [`FormulaOptionsIf`](../interfaces/FormulaOptionsIf.md) | Own functions of the formula (since 1.1.95). |
| `param.getEditRenderer?` | [`GetEditRenderer`](../modules.md#geteditrenderer) | The editor of this column. |
| `param.headerClasses?` | `string`[] | CSS classes of the header cell, e.g. `["ge-table-text-align-right"]`. |
| `param.headerLabel?` | `string` | Header label. |
| `param.headerRenderer?` | [`CellRendererIf`](../interfaces/CellRendererIf.md) | Renderer of the header cell. |
| `param.hideable?` | `boolean` | `false`: cannot be hidden in the column chooser (since 1.1.114). |
| `param.isVisible?` | [`BooleanFunction`](../modules.md#booleanfunction) | Column is shown (default `TrueFn`). |
| `param.maxWidth?` | [`SizeIf`](../interfaces/SizeIf.md) | Upper limit for % widths and for resizing with the mouse (default `100000px`). |
| `param.minWidth?` | [`SizeIf`](../interfaces/SizeIf.md) | Lower limit for % widths and for resizing with the mouse (default `0px`). |
| `param.movable?` | `boolean` | `false`: the user can't move the column (since 1.1.110). |
| `param.property?` | `string` | Property of the row object, see [ColumnDefIf.property](../interfaces/ColumnDefIf.md#property). |
| `param.resizable?` | `boolean` | `false`: the user can't resize the column (since 1.1.110). |
| `param.rowDrag?` | [`RowDragColumnOption`](../modules.md#rowdragcolumnoption) | - |
| `param.showValuesAs?` | [`ShowValuesAsConfig`](../modules.md#showvaluesasconfig) | „Show values as“: `"percentOfColumnTotal"`, `"rank"` … (since 1.1.95). |
| `param.sortComparator?` | [`ValueRowSortComparator`](../modules.md#valuerowsortcomparator) | Own comparison of two cell values. |
| `param.sortIconVisible?` | [`BooleanFunction`](../modules.md#booleanfunction) | Show the sort icon (default: follows `sortable`). |
| `param.sortState?` | [`SortState`](../modules.md#sortstate) | Initial sort icon (`"asc"`, `"desc"`); sort the rows with `tableModel.doSort()` to match. |
| `param.sortStatesOrder?` | [`SortState`](../modules.md#sortstate)[] | Order of the sort states on repeated clicks on the header. |
| `param.sortable?` | [`BooleanFunction`](../modules.md#booleanfunction) | Sortable by a click on the header, e.g. `TrueFn` (see `TableOptionsIf.columnSortTrigger`). |
| `param.validate?` | [`CellValidator`](../modules.md#cellvalidator) | Checks edited values: a message for an invalid value (since 1.1.96). |
| `param.valueGetter?` | [`ValueGetter`](../modules.md#valuegetter) | A calculated column: `(row, context) => value` (since 1.1.95). |
| `param.valueSetter?` | [`ValueSetter`](../modules.md#valuesetter) | Makes a calculated column editable (since 1.1.95). |
| `param.width?` | [`SizeIf`](../interfaces/SizeIf.md) | Width, default 100 px. |

#### Returns

[`ColumnDefIf`](../interfaces/ColumnDefIf.md)

**`Example`**

```ts
ColumnDef.create({
  property: "price", headerLabel: "Price", width: px100,
  headerClasses: ["ge-table-text-align-right"], bodyClasses: ["ge-table-text-align-right"],
  sortable: TrueFn
});
```

#### Defined in

[src/lib/table/data/tablemodel/column/column-def.ts:128](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/data/tablemodel/column/column-def.ts#L128)

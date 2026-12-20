[GuiExpert Table API](../README.md) / [Exports](../modules.md) / AddColumnDivPara

# Interface: AddColumnDivPara

## Table of contents

### Properties

- [areaIdent](AddColumnDivPara.md#areaident)
- [checkboxAriaLabel](AddColumnDivPara.md#checkboxarialabel)
- [checkedType](AddColumnDivPara.md#checkedtype)
- [columnIndex](AddColumnDivPara.md#columnindex)
- [firstDataColumnIndex](AddColumnDivPara.md#firstdatacolumnindex)
- [geo](AddColumnDivPara.md#geo)
- [parent](AddColumnDivPara.md#parent)
- [rowIndex](AddColumnDivPara.md#rowindex)
- [sideIdent](AddColumnDivPara.md#sideident)
- [sortHint](AddColumnDivPara.md#sorthint)
- [sortState](AddColumnDivPara.md#sortstate)
- [tableOptions](AddColumnDivPara.md#tableoptions)
- [text](AddColumnDivPara.md#text)
- [treeArrow](AddColumnDivPara.md#treearrow)

## Properties

### areaIdent

• **areaIdent**: [`AreaIdent`](../modules.md#areaident)

#### Defined in

[src/lib/table/service/convenience-dom.service.ts:25](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/service/convenience-dom.service.ts#L25)

___

### checkboxAriaLabel

• `Optional` **checkboxAriaLabel**: `string`

Accessible name of the row checkbox (`showCheckboxWihoutExtraColumn`), e.g. "Select row 5".

**`Since`**

1.1.91

#### Defined in

[src/lib/table/service/convenience-dom.service.ts:38](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/service/convenience-dom.service.ts#L38)

___

### checkedType

• `Optional` **checkedType**: [`CheckedType`](../modules.md#checkedtype)

#### Defined in

[src/lib/table/service/convenience-dom.service.ts:30](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/service/convenience-dom.service.ts#L30)

___

### columnIndex

• **columnIndex**: `number`

#### Defined in

[src/lib/table/service/convenience-dom.service.ts:24](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/service/convenience-dom.service.ts#L24)

___

### firstDataColumnIndex

• `Optional` **firstDataColumnIndex**: `number`

Index of the first data column – the column of the checkbox of `showCheckboxWihoutExtraColumn` and of the tree
label. 0, behind a [RowNumberColumnDef](../classes/RowNumberColumnDef.md) 1. Default 0.

**`Since`**

1.1.93

#### Defined in

[src/lib/table/service/convenience-dom.service.ts:43](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/service/convenience-dom.service.ts#L43)

___

### geo

• **geo**: [`GeoData`](../classes/GeoData.md)

#### Defined in

[src/lib/table/service/convenience-dom.service.ts:22](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/service/convenience-dom.service.ts#L22)

___

### parent

• **parent**: `HTMLDivElement`

#### Defined in

[src/lib/table/service/convenience-dom.service.ts:21](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/service/convenience-dom.service.ts#L21)

___

### rowIndex

• **rowIndex**: `number`

#### Defined in

[src/lib/table/service/convenience-dom.service.ts:23](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/service/convenience-dom.service.ts#L23)

___

### sideIdent

• **sideIdent**: [`SideIdent`](../modules.md#sideident)

#### Defined in

[src/lib/table/service/convenience-dom.service.ts:26](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/service/convenience-dom.service.ts#L26)

___

### sortHint

• `Optional` **sortHint**: [`SortState`](../modules.md#sortstate)

The sort state the next click on this (unsorted, sortable) header cell leads to: a hint that is shown while the
mouse is over the cell ([ConvenienceDomService.addSortHint](../classes/ConvenienceDomService.md#addsorthint)).

**`Since`**

1.1.122

#### Defined in

[src/lib/table/service/convenience-dom.service.ts:36](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/service/convenience-dom.service.ts#L36)

___

### sortState

• `Optional` **sortState**: [`SortState`](../modules.md#sortstate)

#### Defined in

[src/lib/table/service/convenience-dom.service.ts:31](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/service/convenience-dom.service.ts#L31)

___

### tableOptions

• `Optional` **tableOptions**: [`TableOptionsIf`](TableOptionsIf.md)

#### Defined in

[src/lib/table/service/convenience-dom.service.ts:29](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/service/convenience-dom.service.ts#L29)

___

### text

• `Optional` **text**: `string`

#### Defined in

[src/lib/table/service/convenience-dom.service.ts:27](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/service/convenience-dom.service.ts#L27)

___

### treeArrow

• `Optional` **treeArrow**: [`TreeArrowType`](../modules.md#treearrowtype)

#### Defined in

[src/lib/table/service/convenience-dom.service.ts:28](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/service/convenience-dom.service.ts#L28)

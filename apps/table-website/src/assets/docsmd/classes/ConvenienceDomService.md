[GuiExpert Table API](../README.md) / [Exports](../modules.md) / ConvenienceDomService

# Class: ConvenienceDomService

## Table of contents

### Constructors

- [constructor](ConvenienceDomService.md#constructor)

### Properties

- [domService](ConvenienceDomService.md#domservice)
- [focusBorderWidthInPx](ConvenienceDomService.md#focusborderwidthinpx)

### Methods

- [addArrowDiv](ConvenienceDomService.md#addarrowdiv)
- [addCheckboxToDiv](ConvenienceDomService.md#addcheckboxtodiv)
- [addClass](ConvenienceDomService.md#addclass)
- [addClasses](ConvenienceDomService.md#addclasses)
- [addColumnBorderDivs](ConvenienceDomService.md#addcolumnborderdivs)
- [addColumnDiv](ConvenienceDomService.md#addcolumndiv)
- [addDiv](ConvenienceDomService.md#adddiv)
- [addFocusBorderDivs](ConvenienceDomService.md#addfocusborderdivs)
- [addHorizontalBorder](ConvenienceDomService.md#addhorizontalborder)
- [addLabelDiv](ConvenienceDomService.md#addlabeldiv)
- [addRowDiv](ConvenienceDomService.md#addrowdiv)
- [addSortHint](ConvenienceDomService.md#addsorthint)
- [addSortedIcon](ConvenienceDomService.md#addsortedicon)
- [addVerticalBorder](ConvenienceDomService.md#addverticalborder)
- [appendRelativeChildDiv](ConvenienceDomService.md#appendrelativechilddiv)
- [appendText](ConvenienceDomService.md#appendtext)
- [applyDisplayBlockStyle](ConvenienceDomService.md#applydisplayblockstyle)
- [applyDisplayNoneStyle](ConvenienceDomService.md#applydisplaynonestyle)
- [applyStyle](ConvenienceDomService.md#applystyle)
- [applyStyleFullSize](ConvenienceDomService.md#applystylefullsize)
- [applyStyleInPx](ConvenienceDomService.md#applystyleinpx)
- [applyStyleNoPadding](ConvenienceDomService.md#applystylenopadding)
- [applyStyleOverflowAuto](ConvenienceDomService.md#applystyleoverflowauto)
- [applyStylePosistionAbsolute](ConvenienceDomService.md#applystyleposistionabsolute)
- [applyStylePosistionRelative](ConvenienceDomService.md#applystyleposistionrelative)
- [applyStyleString](ConvenienceDomService.md#applystylestring)
- [createAreaDivWithClass](ConvenienceDomService.md#createareadivwithclass)
- [createDivWithClass](ConvenienceDomService.md#createdivwithclass)
- [getDirection](ConvenienceDomService.md#getdirection)
- [getInlineStart](ConvenienceDomService.md#getinlinestart)
- [insertAfter](ConvenienceDomService.md#insertafter)
- [insertBefore](ConvenienceDomService.md#insertbefore)
- [prepareRowDiv](ConvenienceDomService.md#preparerowdiv)
- [removeAttribute](ConvenienceDomService.md#removeattribute)
- [removeClass](ConvenienceDomService.md#removeclass)
- [setAriaHidden](ConvenienceDomService.md#setariahidden)
- [setAttribute](ConvenienceDomService.md#setattribute)
- [setDirection](ConvenienceDomService.md#setdirection)
- [setStyle](ConvenienceDomService.md#setstyle)
- [toPhysicalStyleKey](ConvenienceDomService.md#tophysicalstylekey)

## Constructors

### constructor

• **new ConvenienceDomService**(`domService`): [`ConvenienceDomService`](ConvenienceDomService.md)

#### Parameters

| Name | Type |
| :------ | :------ |
| `domService` | [`DomServiceIf`](../interfaces/DomServiceIf.md) |

#### Returns

[`ConvenienceDomService`](ConvenienceDomService.md)

#### Defined in

[src/lib/table/service/convenience-dom.service.ts:59](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/service/convenience-dom.service.ts#L59)

## Properties

### domService

• `Readonly` **domService**: [`DomServiceIf`](../interfaces/DomServiceIf.md)

#### Defined in

[src/lib/table/service/convenience-dom.service.ts:60](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/service/convenience-dom.service.ts#L60)

___

### focusBorderWidthInPx

▪ `Static` **focusBorderWidthInPx**: `number` = `2`

Width of the focus frame of a cell in px (WCAG 2.4.7: visible focus, not only a color).

**`Since`**

1.1.91

#### Defined in

[src/lib/table/service/convenience-dom.service.ts:50](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/service/convenience-dom.service.ts#L50)

## Methods

### addArrowDiv

▸ **addArrowDiv**(`parent`, `arrow?`, `treeOptions?`, `rowIndex?`, `columnIndex?`, `areaIdent?`): `HTMLDivElement`

#### Parameters

| Name | Type | Default value |
| :------ | :------ | :------ |
| `parent` | `HTMLDivElement` | `undefined` |
| `arrow` | [`TreeArrowType`](../modules.md#treearrowtype) | `"none"` |
| `treeOptions` | [`TreeOptionsIf`](../interfaces/TreeOptionsIf.md) | `undefined` |
| `rowIndex` | `number` | `-1` |
| `columnIndex` | `number` | `-1` |
| `areaIdent` | [`AreaIdent`](../modules.md#areaident) | `"body"` |

#### Returns

`HTMLDivElement`

#### Defined in

[src/lib/table/service/convenience-dom.service.ts:607](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/service/convenience-dom.service.ts#L607)

___

### addCheckboxToDiv

▸ **addCheckboxToDiv**(`parent`, `checkedType`, `areaIdent`, `rowIndex`, `ariaLabel?`): `HTMLDivElement`

#### Parameters

| Name | Type |
| :------ | :------ |
| `parent` | `HTMLDivElement` |
| `checkedType` | [`CheckedType`](../modules.md#checkedtype) |
| `areaIdent` | [`AreaIdent`](../modules.md#areaident) |
| `rowIndex` | `number` |
| `ariaLabel?` | `string` |

#### Returns

`HTMLDivElement`

#### Defined in

[src/lib/table/service/convenience-dom.service.ts:445](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/service/convenience-dom.service.ts#L445)

___

### addClass

▸ **addClass**(`clazz`, `div`): `HTMLDivElement`

#### Parameters

| Name | Type |
| :------ | :------ |
| `clazz` | `string` |
| `div` | `HTMLDivElement` |

#### Returns

`HTMLDivElement`

#### Defined in

[src/lib/table/service/convenience-dom.service.ts:209](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/service/convenience-dom.service.ts#L209)

___

### addClasses

▸ **addClasses**(`classes`, `div`): `HTMLDivElement`

#### Parameters

| Name | Type |
| :------ | :------ |
| `classes` | `undefined` \| `string`[] |
| `div` | `HTMLDivElement` |

#### Returns

`HTMLDivElement`

#### Defined in

[src/lib/table/service/convenience-dom.service.ts:227](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/service/convenience-dom.service.ts#L227)

___

### addColumnBorderDivs

▸ **addColumnBorderDivs**(`tableOptions`, `parent`, `geo`, `areaIdent`, `sideIdent`): `HTMLDivElement`

#### Parameters

| Name | Type |
| :------ | :------ |
| `tableOptions` | [`TableOptionsIf`](../interfaces/TableOptionsIf.md) |
| `parent` | `HTMLDivElement` |
| `geo` | [`GeoData`](GeoData.md) |
| `areaIdent` | [`AreaIdent`](../modules.md#areaident) |
| `sideIdent` | [`SideIdent`](../modules.md#sideident) |

#### Returns

`HTMLDivElement`

#### Defined in

[src/lib/table/service/convenience-dom.service.ts:654](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/service/convenience-dom.service.ts#L654)

___

### addColumnDiv

▸ **addColumnDiv**(`para`): `HTMLDivElement`

#### Parameters

| Name | Type |
| :------ | :------ |
| `para` | [`AddColumnDivPara`](../interfaces/AddColumnDivPara.md) |

#### Returns

`HTMLDivElement`

#### Defined in

[src/lib/table/service/convenience-dom.service.ts:386](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/service/convenience-dom.service.ts#L386)

___

### addDiv

▸ **addDiv**(`parent`, `geo`, `clazz?`): `HTMLDivElement`

#### Parameters

| Name | Type | Default value |
| :------ | :------ | :------ |
| `parent` | `HTMLDivElement` | `undefined` |
| `geo` | [`GeoData`](GeoData.md) | `undefined` |
| `clazz` | `string` | `""` |

#### Returns

`HTMLDivElement`

#### Defined in

[src/lib/table/service/convenience-dom.service.ts:744](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/service/convenience-dom.service.ts#L744)

___

### addFocusBorderDivs

▸ **addFocusBorderDivs**(`parent`, `geo`, `style`, `inside?`): `HTMLDivElement`

Draws the focus frame of a cell: four divs with the class `ge-table-focus-border` (2 px, color
`--ge-table-focus-outline-color` resp. `--ge-table-focus-border`). Hidden from screen readers – they get the
focus through `aria-activedescendant`.

#### Parameters

| Name | Type | Default value |
| :------ | :------ | :------ |
| `parent` | `HTMLDivElement` | `undefined` |
| `geo` | [`GeoData`](GeoData.md) | `undefined` |
| `style` | [`HtmlStyle`](../modules.md#htmlstyle) | `undefined` |
| `inside` | `boolean` | `false` |

#### Returns

`HTMLDivElement`

#### Defined in

[src/lib/table/service/convenience-dom.service.ts:697](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/service/convenience-dom.service.ts#L697)

___

### addHorizontalBorder

▸ **addHorizontalBorder**(`geo`, `parent`, `clazz?`): `HTMLDivElement`

#### Parameters

| Name | Type | Default value |
| :------ | :------ | :------ |
| `geo` | [`GeoData`](GeoData.md) | `undefined` |
| `parent` | `HTMLDivElement` | `undefined` |
| `clazz` | `string` | `"ge-table-body-center-horizontal-border"` |

#### Returns

`HTMLDivElement`

#### Defined in

[src/lib/table/service/convenience-dom.service.ts:674](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/service/convenience-dom.service.ts#L674)

___

### addLabelDiv

▸ **addLabelDiv**(`parent`, `text?`, `firstTreeColumn?`, `rowIndex?`, `columnIndex?`, `areaIdent?`): `HTMLDivElement`

#### Parameters

| Name | Type | Default value |
| :------ | :------ | :------ |
| `parent` | `HTMLDivElement` | `undefined` |
| `text` | `string` | `""` |
| `firstTreeColumn` | `boolean` | `false` |
| `rowIndex` | `number` | `-1` |
| `columnIndex` | `number` | `-1` |
| `areaIdent` | [`AreaIdent`](../modules.md#areaident) | `"body"` |

#### Returns

`HTMLDivElement`

#### Defined in

[src/lib/table/service/convenience-dom.service.ts:480](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/service/convenience-dom.service.ts#L480)

___

### addRowDiv

▸ **addRowDiv**(`divScope`, `geo`, `rowIndex?`, `areaIdent`, `sideIdent`, `text?`): `HTMLDivElement`

#### Parameters

| Name | Type | Default value |
| :------ | :------ | :------ |
| `divScope` | [`DivScope`](../modules.md#divscope) | `undefined` |
| `geo` | [`GeoData`](GeoData.md) | `undefined` |
| `rowIndex` | `number` | `-1` |
| `areaIdent` | [`AreaIdent`](../modules.md#areaident) | `undefined` |
| `sideIdent` | [`SideIdent`](../modules.md#sideident) | `undefined` |
| `text` | `string` | `""` |

#### Returns

`HTMLDivElement`

#### Defined in

[src/lib/table/service/convenience-dom.service.ts:285](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/service/convenience-dom.service.ts#L285)

___

### addSortHint

▸ **addSortHint**(`parent`, `next`, `sortedOptions?`): `HTMLDivElement`

Adds the hover hint of a sortable, unsorted header cell: the icon of the sort state the next click leads to
(`ge-table-sort-hint-div`, `aria-hidden`). It is invisible until the mouse is over the header cell (CSS), takes
no room (absolute, at the end of the cell like the sort icon) and lets clicks through to the cell.

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `parent` | `HTMLDivElement` | the header cell |
| `next` | [`SortState`](../modules.md#sortstate) | "asc" or "desc": the state after the next click |
| `sortedOptions?` | [`SortedOptionsIf`](../interfaces/SortedOptionsIf.md) | the icons ([TableOptionsIf.sortedOptions](../interfaces/TableOptionsIf.md#sortedoptions)) |

#### Returns

`HTMLDivElement`

the hint element

**`Since`**

1.1.122

#### Defined in

[src/lib/table/service/convenience-dom.service.ts:578](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/service/convenience-dom.service.ts#L578)

___

### addSortedIcon

▸ **addSortedIcon**(`parent`, `sorted?`, `sortedOptions?`, `columnIndex?`): `HTMLDivElement`

#### Parameters

| Name | Type | Default value |
| :------ | :------ | :------ |
| `parent` | `HTMLDivElement` | `undefined` |
| `sorted` | [`SortState`](../modules.md#sortstate) | `""` |
| `sortedOptions` | [`SortedOptionsIf`](../interfaces/SortedOptionsIf.md) | `undefined` |
| `columnIndex` | `number` | `-1` |

#### Returns

`HTMLDivElement`

#### Defined in

[src/lib/table/service/convenience-dom.service.ts:520](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/service/convenience-dom.service.ts#L520)

___

### addVerticalBorder

▸ **addVerticalBorder**(`geo`, `parent`, `clazz?`): `HTMLDivElement`

#### Parameters

| Name | Type | Default value |
| :------ | :------ | :------ |
| `geo` | [`GeoData`](GeoData.md) | `undefined` |
| `parent` | `HTMLDivElement` | `undefined` |
| `clazz` | `string` | `"ge-table-body-center-vertical-border"` |

#### Returns

`HTMLDivElement`

#### Defined in

[src/lib/table/service/convenience-dom.service.ts:725](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/service/convenience-dom.service.ts#L725)

___

### appendRelativeChildDiv

▸ **appendRelativeChildDiv**(`parent`): [`DivScope`](../modules.md#divscope)

#### Parameters

| Name | Type |
| :------ | :------ |
| `parent` | `HTMLDivElement` |

#### Returns

[`DivScope`](../modules.md#divscope)

#### Defined in

[src/lib/table/service/convenience-dom.service.ts:187](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/service/convenience-dom.service.ts#L187)

___

### appendText

▸ **appendText**(`parent`, `text`): `HTMLElement`

#### Parameters

| Name | Type |
| :------ | :------ |
| `parent` | `HTMLDivElement` |
| `text` | `string` |

#### Returns

`HTMLElement`

#### Defined in

[src/lib/table/service/convenience-dom.service.ts:202](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/service/convenience-dom.service.ts#L202)

___

### applyDisplayBlockStyle

▸ **applyDisplayBlockStyle**(`ele`): `HTMLDivElement`

#### Parameters

| Name | Type |
| :------ | :------ |
| `ele` | `HTMLDivElement` |

#### Returns

`HTMLDivElement`

#### Defined in

[src/lib/table/service/convenience-dom.service.ts:142](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/service/convenience-dom.service.ts#L142)

___

### applyDisplayNoneStyle

▸ **applyDisplayNoneStyle**(`ele`): `HTMLDivElement`

#### Parameters

| Name | Type |
| :------ | :------ |
| `ele` | `HTMLDivElement` |

#### Returns

`HTMLDivElement`

#### Defined in

[src/lib/table/service/convenience-dom.service.ts:137](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/service/convenience-dom.service.ts#L137)

___

### applyStyle

▸ **applyStyle**(`ele`, `style`): `HTMLDivElement`

#### Parameters

| Name | Type |
| :------ | :------ |
| `ele` | `HTMLDivElement` |
| `style` | [`HtmlStyle`](../modules.md#htmlstyle) |

#### Returns

`HTMLDivElement`

#### Defined in

[src/lib/table/service/convenience-dom.service.ts:130](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/service/convenience-dom.service.ts#L130)

___

### applyStyleFullSize

▸ **applyStyleFullSize**(`ele`): `HTMLDivElement`

#### Parameters

| Name | Type |
| :------ | :------ |
| `ele` | `HTMLDivElement` |

#### Returns

`HTMLDivElement`

#### Defined in

[src/lib/table/service/convenience-dom.service.ts:164](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/service/convenience-dom.service.ts#L164)

___

### applyStyleInPx

▸ **applyStyleInPx**(`ele`, `geoData`): `HTMLDivElement`

#### Parameters

| Name | Type |
| :------ | :------ |
| `ele` | `HTMLDivElement` |
| `geoData` | [`GeoData`](GeoData.md) |

#### Returns

`HTMLDivElement`

#### Defined in

[src/lib/table/service/convenience-dom.service.ts:147](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/service/convenience-dom.service.ts#L147)

___

### applyStyleNoPadding

▸ **applyStyleNoPadding**(`ele`): `HTMLDivElement`

#### Parameters

| Name | Type |
| :------ | :------ |
| `ele` | `HTMLDivElement` |

#### Returns

`HTMLDivElement`

#### Defined in

[src/lib/table/service/convenience-dom.service.ts:180](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/service/convenience-dom.service.ts#L180)

___

### applyStyleOverflowAuto

▸ **applyStyleOverflowAuto**(`overflowX?`, `overflowY?`, `ele`): `HTMLDivElement`

#### Parameters

| Name | Type | Default value |
| :------ | :------ | :------ |
| `overflowX` | ``"auto"`` \| ``"scroll"`` | `"auto"` |
| `overflowY` | ``"auto"`` \| ``"scroll"`` | `"auto"` |
| `ele` | `HTMLDivElement` | `undefined` |

#### Returns

`HTMLDivElement`

#### Defined in

[src/lib/table/service/convenience-dom.service.ts:170](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/service/convenience-dom.service.ts#L170)

___

### applyStylePosistionAbsolute

▸ **applyStylePosistionAbsolute**(`ele`): `HTMLDivElement`

#### Parameters

| Name | Type |
| :------ | :------ |
| `ele` | `HTMLDivElement` |

#### Returns

`HTMLDivElement`

#### Defined in

[src/lib/table/service/convenience-dom.service.ts:159](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/service/convenience-dom.service.ts#L159)

___

### applyStylePosistionRelative

▸ **applyStylePosistionRelative**(`ele`): `HTMLDivElement`

#### Parameters

| Name | Type |
| :------ | :------ |
| `ele` | `HTMLDivElement` |

#### Returns

`HTMLDivElement`

#### Defined in

[src/lib/table/service/convenience-dom.service.ts:153](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/service/convenience-dom.service.ts#L153)

___

### applyStyleString

▸ **applyStyleString**(`div`, `style`): `void`

#### Parameters

| Name | Type |
| :------ | :------ |
| `div` | `HTMLDivElement` |
| `style` | `string` |

#### Returns

`void`

#### Defined in

[src/lib/table/service/convenience-dom.service.ts:760](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/service/convenience-dom.service.ts#L760)

___

### createAreaDivWithClass

▸ **createAreaDivWithClass**(`clazz`, `parent`, `areaIdent`, `sideIdent`): `HTMLDivElement`

#### Parameters

| Name | Type |
| :------ | :------ |
| `clazz` | `string` |
| `parent` | `HTMLDivElement` |
| `areaIdent` | [`AreaIdent`](../modules.md#areaident) |
| `sideIdent` | [`SideIdent`](../modules.md#sideident) |

#### Returns

`HTMLDivElement`

#### Defined in

[src/lib/table/service/convenience-dom.service.ts:268](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/service/convenience-dom.service.ts#L268)

___

### createDivWithClass

▸ **createDivWithClass**(`clazz`, `parent`): `HTMLDivElement`

#### Parameters

| Name | Type |
| :------ | :------ |
| `clazz` | `string` |
| `parent` | `HTMLDivElement` |

#### Returns

`HTMLDivElement`

#### Defined in

[src/lib/table/service/convenience-dom.service.ts:277](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/service/convenience-dom.service.ts#L277)

___

### getDirection

▸ **getDirection**(): [`ResolvedTableDirection`](../modules.md#resolvedtabledirection)

The writing direction set with [setDirection](ConvenienceDomService.md#setdirection) (default `"ltr"`).

#### Returns

[`ResolvedTableDirection`](../modules.md#resolvedtabledirection)

`"ltr"` or `"rtl"`

**`Since`**

1.1.98

#### Defined in

[src/lib/table/service/convenience-dom.service.ts:92](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/service/convenience-dom.service.ts#L92)

___

### getInlineStart

▸ **getInlineStart**(`ele`): `number`

The position of an element from the inline start in px, as written by this service (`style.left`, right-to-left
`style.right`); 0 if it has none.

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `ele` | `HTMLElement` | an element positioned by this service |

#### Returns

`number`

px

**`Since`**

1.1.98

#### Defined in

[src/lib/table/service/convenience-dom.service.ts:119](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/service/convenience-dom.service.ts#L119)

___

### insertAfter

▸ **insertAfter**(`parent`, `child`, `previous?`): `void`

Puts a child directly behind another child of the parent (`previous` undefined: at the start). A child that is
already there is **not** moved: moving an element in the DOM drops the focus and the caret of an input in it and
restarts its CSS transitions.

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `parent` | `HTMLElement` | the parent element |
| `child` | `HTMLElement` | the element to place |
| `previous?` | `HTMLElement` | the child it follows |

#### Returns

`void`

**`Since`**

1.1.120

#### Defined in

[src/lib/table/service/convenience-dom.service.ts:360](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/service/convenience-dom.service.ts#L360)

___

### insertBefore

▸ **insertBefore**(`parent`, `child`, `before`): `void`

Puts a child before another child of the parent (`null`: at the end) – with [DomServiceIf.insertBefore](../interfaces/DomServiceIf.md#insertbefore) if
the DOM service has it, otherwise directly.

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `parent` | `HTMLElement` | the parent element |
| `child` | `HTMLElement` | the element to insert or to move |
| `before` | ``null`` \| `HTMLElement` | the child it is put in front of |

#### Returns

`void`

**`Since`**

1.1.120

#### Defined in

[src/lib/table/service/convenience-dom.service.ts:377](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/service/convenience-dom.service.ts#L377)

___

### prepareRowDiv

▸ **prepareRowDiv**(`divScope`, `geo`, `rowIndex?`, `areaIdent`, `sideIdent`, `text?`): `HTMLDivElement`

The row div of a row – a new one or the (emptied) one the row had before – with its classes, position and
attributes, but **not** put into the area: [addRowDiv](ConvenienceDomService.md#addrowdiv) appends it, [insertAfter](ConvenienceDomService.md#insertafter) puts it at its place
between rows that are kept (since 1.1.120).

#### Parameters

| Name | Type | Default value | Description |
| :------ | :------ | :------ | :------ |
| `divScope` | [`DivScope`](../modules.md#divscope) | `undefined` | the area (its `cache` holds the row divs by row index) |
| `geo` | [`GeoData`](GeoData.md) | `undefined` | position and size, `geo.index` = the row index |
| `rowIndex` | `number` | `-1` | the row index |
| `areaIdent` | [`AreaIdent`](../modules.md#areaident) | `undefined` | header, body or footer |
| `sideIdent` | [`SideIdent`](../modules.md#sideident) | `undefined` | west, center or east |
| `text?` | `string` | `""` | a text for debugging |

#### Returns

`HTMLDivElement`

the row div

**`Since`**

1.1.120

#### Defined in

[src/lib/table/service/convenience-dom.service.ts:313](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/service/convenience-dom.service.ts#L313)

___

### removeAttribute

▸ **removeAttribute**(`ele`, `key`): `HTMLElement`

Removes an attribute (via [DomServiceIf.removeAttribute](../interfaces/DomServiceIf.md#removeattribute) if the DOM service has it).

#### Parameters

| Name | Type |
| :------ | :------ |
| `ele` | `HTMLElement` |
| `key` | `string` |

#### Returns

`HTMLElement`

**`Since`**

1.1.91

#### Defined in

[src/lib/table/service/convenience-dom.service.ts:248](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/service/convenience-dom.service.ts#L248)

___

### removeClass

▸ **removeClass**(`clazz`, `div`): `HTMLDivElement`

#### Parameters

| Name | Type |
| :------ | :------ |
| `clazz` | `string` |
| `div` | `HTMLDivElement` |

#### Returns

`HTMLDivElement`

#### Defined in

[src/lib/table/service/convenience-dom.service.ts:218](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/service/convenience-dom.service.ts#L218)

___

### setAriaHidden

▸ **setAriaHidden**\<`T`\>(`ele`): `T`

Hides a purely decorative element (border, hover, icon …) from screen readers: `aria-hidden="true"`.

#### Type parameters

| Name | Type |
| :------ | :------ |
| `T` | extends `HTMLElement` |

#### Parameters

| Name | Type |
| :------ | :------ |
| `ele` | `T` |

#### Returns

`T`

**`Since`**

1.1.91

#### Defined in

[src/lib/table/service/convenience-dom.service.ts:262](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/service/convenience-dom.service.ts#L262)

___

### setAttribute

▸ **setAttribute**(`div`, `key`, `value`): `HTMLDivElement`

#### Parameters

| Name | Type |
| :------ | :------ |
| `div` | `HTMLDivElement` |
| `key` | `string` |
| `value` | `string` |

#### Returns

`HTMLDivElement`

#### Defined in

[src/lib/table/service/convenience-dom.service.ts:236](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/service/convenience-dom.service.ts#L236)

___

### setDirection

▸ **setDirection**(`direction`): `void`

Sets the writing direction of the table. All positions of the table are computed from the **start** of a row
(x = 0 is the first column); in right-to-left this service writes them as `right` instead of `left` – in
[setStyle](ConvenienceDomService.md#setstyle), [applyStyle](ConvenienceDomService.md#applystyle), [applyStyleInPx](ConvenienceDomService.md#applystyleinpx) and all `add…` methods – so that the whole table is
mirrored. Called once by the table before anything is positioned.

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `direction` | [`ResolvedTableDirection`](../modules.md#resolvedtabledirection) | `"ltr"` or `"rtl"` |

#### Returns

`void`

**`Example`**

```ts
const dom = new ConvenienceDomService(new SimpleDomService());
dom.setDirection("rtl");
const div = document.createElement("div");
dom.setStyle(div, "left", "20px"); // div.style.right = "20px"
```

**`Since`**

1.1.98

#### Defined in

[src/lib/table/service/convenience-dom.service.ts:80](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/service/convenience-dom.service.ts#L80)

___

### setStyle

▸ **setStyle**(`el`, `style`, `value`): `any`

#### Parameters

| Name | Type |
| :------ | :------ |
| `el` | `any` |
| `style` | `string` |
| `value` | `any` |

#### Returns

`any`

#### Defined in

[src/lib/table/service/convenience-dom.service.ts:124](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/service/convenience-dom.service.ts#L124)

___

### toPhysicalStyleKey

▸ **toPhysicalStyleKey**(`key`): `string`

The physical CSS property for a logical position key: in right-to-left `left` ↔ `right`, everything else as is.

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `key` | `string` | a CSS property |

#### Returns

`string`

the property to write

**`Since`**

1.1.98

#### Defined in

[src/lib/table/service/convenience-dom.service.ts:103](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/service/convenience-dom.service.ts#L103)

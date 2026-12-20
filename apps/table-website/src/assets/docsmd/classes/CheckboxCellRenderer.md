[GuiExpert Table API](../README.md) / [Exports](../modules.md) / CheckboxCellRenderer

# Class: CheckboxCellRenderer

## Implements

- [`CellRendererIf`](../interfaces/CellRendererIf.md)

## Table of contents

### Constructors

- [constructor](CheckboxCellRenderer.md#constructor)

### Properties

- [type](CheckboxCellRenderer.md#type)

### Methods

- [render](CheckboxCellRenderer.md#render)

## Constructors

### constructor

• **new CheckboxCellRenderer**(): [`CheckboxCellRenderer`](CheckboxCellRenderer.md)

#### Returns

[`CheckboxCellRenderer`](CheckboxCellRenderer.md)

## Properties

### type

• `Readonly` **type**: ``"CheckboxCellRenderer"``

Marker for [isCheckboxCellRenderer](../modules.md#ischeckboxcellrenderer) (works across copies of the core).

**`Since`**

1.1.91

#### Defined in

[src/lib/table/renderer/checkbox-cell-renderer.ts:12](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/renderer/checkbox-cell-renderer.ts#L12)

## Methods

### render

▸ **render**(`cellDiv`, `rowIndex`, `columnIndex`, `areaIdent`, `areaModel`, `_cellValue`, `domService`): `undefined` \| `Function`

Fills the (empty) cell element.

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `cellDiv` | `HTMLDivElement` | the cell element, already positioned and sized |
| `rowIndex` | `number` | row in the area (as displayed) |
| `columnIndex` | `number` | column index (west + center + east) |
| `areaIdent` | [`AreaIdent`](../modules.md#areaident) | `"header"`, `"body"` or `"footer"` |
| `areaModel` | [`AreaModelIf`](../interfaces/AreaModelIf.md) | the model of this area (e.g. for `getRowByIndex(rowIndex)`) |
| `_cellValue` | `any` | the value of the cell (`areaModel.getValueAt(rowIndex, columnIndex)`) |
| `domService` | [`DomServiceIf`](../interfaces/DomServiceIf.md) | create and change elements through it (works with Angular's Renderer2, too) |

#### Returns

`undefined` \| `Function`

optionally a cleanup function – called once when the cell goes away: its row leaves the view, the cell
  is built again (a repaint, `updateCells()`) or the table is destroyed

#### Implementation of

[CellRendererIf](../interfaces/CellRendererIf.md).[render](../interfaces/CellRendererIf.md#render)

#### Defined in

[src/lib/table/renderer/checkbox-cell-renderer.ts:14](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/renderer/checkbox-cell-renderer.ts#L14)

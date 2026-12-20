[GuiExpert Table API](../README.md) / [Exports](../modules.md) / CellRendererIf

# Interface: CellRendererIf

Decides how a cell **looks** – the value stays the same for sorting, filtering, copy and Excel export.
Assign it per column and area (`columnDef.rendererMap.body = …`, or `bodyRenderer` in [ColumnDef.create](../classes/ColumnDef.md#create))
or return it from [AreaModelIf.getCellRenderer](AreaModelIf.md#getcellrenderer).

**When it runs** (since 1.1.120): only for visible cells – **once when the row comes into view**, and again with
every repaint that may show other data (`repaint()`, `repaintHard()`, `updateCells()`, sorting, filter, new column
widths …). Scrolling, a click or an arrow key do **not** call it again for a row that stays visible: the row keeps
its cells, so an `<img>`, `<canvas>`, `<input>` or framework component you create here stays the same element (no
image is loaded again, focus and caret stay). The cleanup function you return runs once – when the row leaves the
view, when the cell is built again, or when the table is destroyed.

Consequences: read what the cell shows from `cellValue` / the model **in `render()`** and tell the table when data
changed ([TableApi.repaint](../classes/TableApi.md#repaint), [TableApi.updateCells](../classes/TableApi.md#updatecells)) – it no longer shows up by itself with the next
scroll step. A renderer whose look depends on the selection or the focus is not called when they change (the table
draws its own selection and focus on the kept cells); use `getCustomClassesAt()` for that – a changed class builds
the row again – or call `repaint()` in `onSelectionChanged`. [TableOptionsIf.keepCellsOnScroll](TableOptionsIf.md#keepcellsonscroll) `false`
brings back the behaviour before 1.1.120 (every render pass builds every visible cell).

**`Example`**

```ts
class StatusBadgeRenderer implements CellRendererIf {
  render(cellDiv: HTMLDivElement, rowIndex: number, columnIndex: number, areaIdent: AreaIdent,
         areaModel: AreaModelIf, cellValue: string, dom: DomServiceIf): RendererCleanupFnType | undefined {
    const badge = dom.createElement<HTMLSpanElement>("span");
    dom.addClass(badge, `status-${cellValue}`);
    badge.textContent = cellValue;
    dom.appendChild(cellDiv, badge);
    return undefined;                       // or a cleanup function (listeners, timers …)
  }
}
columnDefs[9].rendererMap.body = new StatusBadgeRenderer();
```

**`Example`**

```ts
// A picture per row: the <img> is created once while the row is visible – not for every scroll step
class PictureRenderer implements CellRendererIf {
  render(cellDiv: HTMLDivElement, _rowIndex: number, _columnIndex: number, _areaIdent: AreaIdent,
         _areaModel: AreaModelIf, url: unknown): RendererCleanupFnType | undefined {
    const img = document.createElement("img");
    img.src = String(url);
    img.alt = "";
    img.loading = "lazy";
    cellDiv.appendChild(img);
    return () => img.removeAttribute("src");   // once, when the row leaves the view: stops a running download
  }
}
```

**`See`**

Training: [Cell renderers](https://gui.expert/training/cell-renderers/),
  [Framework components as cells](https://gui.expert/training/framework-components/)

## Implemented by

- [`ActionsCellRenderer`](../classes/ActionsCellRenderer.md)
- [`AggregateCellRenderer`](../classes/AggregateCellRenderer.md)
- [`CellGroupExtCellRenderer`](../classes/CellGroupExtCellRenderer.md)
- [`CheckboxBooleanPropertyCellRenderer`](../classes/CheckboxBooleanPropertyCellRenderer.md)
- [`CheckboxCellRenderer`](../classes/CheckboxCellRenderer.md)
- [`DateToIntlDDMMYYYYCellRenderer`](../classes/DateToIntlDDMMYYYYCellRenderer.md)
- [`DateToIsoCellRenderer`](../classes/DateToIsoCellRenderer.md)
- [`DateToLocaleDateCellRenderer`](../classes/DateToLocaleDateCellRenderer.md)
- [`DateToTecCellRenderer`](../classes/DateToTecCellRenderer.md)
- [`InputCellRenderer`](../classes/InputCellRenderer.md)
- [`MaleFemaleToIconCellRenderer`](../classes/MaleFemaleToIconCellRenderer.md)
- [`NumberCellProgressBarCellRenderer`](../classes/NumberCellProgressBarCellRenderer.md)
- [`NumberCellRenderer`](../classes/NumberCellRenderer.md)
- [`PositiveAndNegativeNumberRenderer`](../classes/PositiveAndNegativeNumberRenderer.md)
- [`ProgressBarCellRenderer`](../classes/ProgressBarCellRenderer.md)
- [`RowNumberCellRenderer`](../classes/RowNumberCellRenderer.md)
- [`SelectCellRenderer`](../classes/SelectCellRenderer.md)
- [`SimpleArrayCellRenderer`](../classes/SimpleArrayCellRenderer.md)
- [`StarRatingCellRenderer`](../classes/StarRatingCellRenderer.md)
- [`TrueFalseCellRenderer`](../classes/TrueFalseCellRenderer.md)

## Table of contents

### Methods

- [render](CellRendererIf.md#render)

## Methods

### render

▸ **render**(`cellDiv`, `rowIndex`, `columnIndex`, `areaIdent`, `areaModel`, `cellValue`, `domService`): `undefined` \| `Function`

Fills the (empty) cell element.

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `cellDiv` | `HTMLDivElement` | the cell element, already positioned and sized |
| `rowIndex` | `number` | row in the area (as displayed) |
| `columnIndex` | `number` | column index (west + center + east) |
| `areaIdent` | [`AreaIdent`](../modules.md#areaident) | `"header"`, `"body"` or `"footer"` |
| `areaModel` | [`AreaModelIf`](AreaModelIf.md) | the model of this area (e.g. for `getRowByIndex(rowIndex)`) |
| `cellValue` | `any` | the value of the cell (`areaModel.getValueAt(rowIndex, columnIndex)`) |
| `domService` | [`DomServiceIf`](DomServiceIf.md) | create and change elements through it (works with Angular's Renderer2, too) |

#### Returns

`undefined` \| `Function`

optionally a cleanup function – called once when the cell goes away: its row leaves the view, the cell
  is built again (a repaint, `updateCells()`) or the table is destroyed

#### Defined in

[src/lib/table/renderer/cell-render.if.ts:72](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/renderer/cell-render.if.ts#L72)

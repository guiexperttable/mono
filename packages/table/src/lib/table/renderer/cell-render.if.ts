import { AreaModelIf } from "../data/tablemodel/areamodel/area-model.if";
import { DomServiceIf } from "../service/dom-service.if";
import { AreaIdent } from "../data/tablemodel/area-ident.type";
import { RendererCleanupFnType } from "./renderer-cleanup-fn.type";

/**
 * Decides how a cell **looks** – the value stays the same for sorting, filtering, copy and Excel export.
 * Assign it per column and area (`columnDef.rendererMap.body = …`, or `bodyRenderer` in {@link ColumnDef.create})
 * or return it from {@link AreaModelIf.getCellRenderer}.
 *
 * **When it runs** (since 1.1.120): only for visible cells – **once when the row comes into view**, and again with
 * every repaint that may show other data (`repaint()`, `repaintHard()`, `updateCells()`, sorting, filter, new column
 * widths …). Scrolling, a click or an arrow key do **not** call it again for a row that stays visible: the row keeps
 * its cells, so an `<img>`, `<canvas>`, `<input>` or framework component you create here stays the same element (no
 * image is loaded again, focus and caret stay). The cleanup function you return runs once – when the row leaves the
 * view, when the cell is built again, or when the table is destroyed.
 *
 * Consequences: read what the cell shows from `cellValue` / the model **in `render()`** and tell the table when data
 * changed ({@link TableApi.repaint}, {@link TableApi.updateCells}) – it no longer shows up by itself with the next
 * scroll step. A renderer whose look depends on the selection or the focus is not called when they change (the table
 * draws its own selection and focus on the kept cells); use `getCustomClassesAt()` for that – a changed class builds
 * the row again – or call `repaint()` in `onSelectionChanged`. {@link TableOptionsIf.keepCellsOnScroll} `false`
 * brings back the behaviour before 1.1.120 (every render pass builds every visible cell).
 *
 * @example
 * class StatusBadgeRenderer implements CellRendererIf {
 *   render(cellDiv: HTMLDivElement, rowIndex: number, columnIndex: number, areaIdent: AreaIdent,
 *          areaModel: AreaModelIf, cellValue: string, dom: DomServiceIf): RendererCleanupFnType | undefined {
 *     const badge = dom.createElement<HTMLSpanElement>("span");
 *     dom.addClass(badge, `status-${cellValue}`);
 *     badge.textContent = cellValue;
 *     dom.appendChild(cellDiv, badge);
 *     return undefined;                       // or a cleanup function (listeners, timers …)
 *   }
 * }
 * columnDefs[9].rendererMap.body = new StatusBadgeRenderer();
 *
 * @example
 * // A picture per row: the <img> is created once while the row is visible – not for every scroll step
 * class PictureRenderer implements CellRendererIf {
 *   render(cellDiv: HTMLDivElement, _rowIndex: number, _columnIndex: number, _areaIdent: AreaIdent,
 *          _areaModel: AreaModelIf, url: unknown): RendererCleanupFnType | undefined {
 *     const img = document.createElement("img");
 *     img.src = String(url);
 *     img.alt = "";
 *     img.loading = "lazy";
 *     cellDiv.appendChild(img);
 *     return () => img.removeAttribute("src");   // once, when the row leaves the view: stops a running download
 *   }
 * }
 *
 * @see Training: [Cell renderers](https://gui.expert/training/cell-renderers/),
 *   [Framework components as cells](https://gui.expert/training/framework-components/)
 *
 * @category Renderers & editing
 */
export interface CellRendererIf {

  /**
   * Fills the (empty) cell element.
   *
   * @param cellDiv - the cell element, already positioned and sized
   * @param rowIndex - row in the area (as displayed)
   * @param columnIndex - column index (west + center + east)
   * @param areaIdent - `"header"`, `"body"` or `"footer"`
   * @param areaModel - the model of this area (e.g. for `getRowByIndex(rowIndex)`)
   * @param cellValue - the value of the cell (`areaModel.getValueAt(rowIndex, columnIndex)`)
   * @param domService - create and change elements through it (works with Angular's Renderer2, too)
   * @returns optionally a cleanup function – called once when the cell goes away: its row leaves the view, the cell
   *   is built again (a repaint, `updateCells()`) or the table is destroyed
   */
  render(
    cellDiv: HTMLDivElement,
    rowIndex: number,
    columnIndex: number,
    areaIdent: AreaIdent,
    areaModel: AreaModelIf,
    cellValue: any,
    domService: DomServiceIf): RendererCleanupFnType | undefined;
}

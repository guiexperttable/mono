/**
 * A function a {@link CellRendererIf} may return from `render()`: the table calls it **once** when the cell goes away
 * – its row leaves the view (scrolling), the cell is built again (a repaint, `updateCells()`, sorting, filter …) or
 * the table is destroyed. Remove listeners and timers, unmount a framework component, stop a download.
 *
 * Since 1.1.120 it is **not** called for every scroll step: rows that stay visible keep their cells
 * ({@link TableOptionsIf.keepCellsOnScroll}).
 *
 * @example
 * const span = document.createElement("span");
 * const timer = setInterval(() => { span.textContent = new Date().toLocaleTimeString(); }, 1000);
 * const cleanup: RendererCleanupFnType = () => clearInterval(timer);
 *
 * @category Renderers & editing
 */
export type RendererCleanupFnType = Function;

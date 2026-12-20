import type { TableScope } from "../table-scope";

/**
 * The visible hint below a filter row input whose text is not a valid filter (prompt 030): one element per table,
 * `role="tooltip"`, referenced by `aria-describedby` of the input while it is shown.
 *
 * Like {@link FilterPopupShell} it is mounted outside the `role="grid"` host – in the fullscreen element, the shadow
 * root or `document.body` – as a `popover="manual"` (top layer; `position: fixed` as a fallback): a tooltip is no
 * legal child of a grid, and the filter row clips what leaves it. The text is set as text, never as HTML.
 *
 * @category Internals
 * @since 1.1.122
 */
export class FilterInputHint {

  private el?: HTMLDivElement;
  private anchor?: HTMLElement;
  private usingPopover = false;
  private abortController?: AbortController;

  constructor(private readonly scope: TableScope) {}

  /** The id of the hint element (for `aria-describedby`). */
  getId(): string {
    return this.scope.ariaIds.filterHint();
  }

  /** The input the hint is shown for, or undefined while it is hidden. */
  getAnchor(): HTMLElement | undefined {
    return this.anchor;
  }

  /** Shows the hint with `text` below `anchor` (or moves it there). */
  show(anchor: HTMLElement, text: string): void {
    const host = this.scope.hostElement;
    const doc = host.ownerDocument;
    const el = this.el ?? this.create();
    if (el.textContent !== text) {
      el.textContent = text;
    }
    // outside the grid: the fullscreen element, the shadow root or the body (see FilterPopupShell)
    const root = host.getRootNode?.();
    const fullscreenEl = doc.fullscreenElement;
    const mountParent: Node =
      fullscreenEl && (fullscreenEl === host || fullscreenEl.contains(host))
        ? fullscreenEl
        : (typeof ShadowRoot !== "undefined" && root instanceof ShadowRoot ? root : doc.body);
    if (el.parentNode !== mountParent) {
      mountParent.appendChild(el);
    }
    if (!this.anchor) {
      this.setShown(true);
      const ac = new AbortController();
      this.abortController = ac;
      const win = doc.defaultView ?? window;
      // the page scrolls or the window changes: the field moves, the hint has a fixed position
      win.addEventListener("scroll", () => this.reposition(), { capture: true, passive: true, signal: ac.signal });
      win.addEventListener("resize", () => this.reposition(), { passive: true, signal: ac.signal });
    }
    this.anchor = anchor;
    this.reposition();
  }

  /** Hides the hint – with `anchor` only if it is shown for that input. */
  hide(anchor?: HTMLElement): void {
    if (!this.anchor || (anchor && anchor !== this.anchor)) {
      return;
    }
    this.anchor = undefined;
    this.abortController?.abort();
    this.abortController = undefined;
    this.setShown(false);
  }

  /** Places the hint below its input (above it if there is no room), at the start of the input. */
  reposition(): void {
    const el = this.el;
    const anchor = this.anchor;
    if (!el || !anchor) {
      return;
    }
    const win = el.ownerDocument.defaultView ?? window;
    const vw = win.innerWidth || el.ownerDocument.documentElement.clientWidth || 1024;
    const vh = win.innerHeight || el.ownerDocument.documentElement.clientHeight || 768;
    const margin = 4;
    const gap = 2;
    // viewport coordinates on purpose (not the logical positions of the table's DOM service)
    el.style.position = "fixed";
    el.style.inset = "auto";
    el.style.margin = "0";
    const field = anchor.getBoundingClientRect();
    const box = el.getBoundingClientRect();
    let left = this.scope.direction === "rtl" ? field.right - box.width : field.left;
    left = Math.max(margin, Math.min(left, vw - box.width - margin));
    let top = field.bottom + gap;
    if (top + box.height > vh - margin && field.top - gap - box.height >= margin) {
      top = field.top - gap - box.height;
    }
    el.style.left = `${Math.round(left)}px`;
    el.style.top = `${Math.round(top)}px`;
  }

  /** Removes the hint element and its listeners. */
  destroy(): void {
    this.hide();
    this.el?.remove();
    this.el = undefined;
  }

  private create(): HTMLDivElement {
    const ds = this.scope.getDomService().domService;
    const el = ds.createElement<HTMLDivElement>("div");
    ds.addClass(el, "ge-table-filter-hint");
    ds.setAttribute(el, "role", "tooltip");
    ds.setAttribute(el, "id", this.getId());
    ds.setAttribute(el, "dir", this.scope.direction);
    this.usingPopover = Object.prototype.hasOwnProperty.call(HTMLElement.prototype, "popover")
      && typeof (el as HTMLDivElement & { showPopover?: () => void }).showPopover === "function";
    if (this.usingPopover) {
      ds.setAttribute(el, "popover", "manual");
    } else {
      this.useFallback(el);
    }
    this.el = el;
    return el;
  }

  private useFallback(el: HTMLDivElement): void {
    const ds = this.scope.getDomService().domService;
    this.usingPopover = false;
    this.scope.getDomService().removeAttribute(el, "popover");
    ds.addClass(el, "ge-table-filter-hint-fallback");
    el.style.display = "none";
  }

  private setShown(shown: boolean): void {
    const el = this.el;
    if (!el) {
      return;
    }
    if (this.usingPopover) {
      const popover = el as HTMLDivElement & { showPopover(): void; hidePopover(): void };
      try {
        const open = el.matches(":popover-open");
        if (shown && !open) {
          popover.showPopover();
        } else if (!shown && open) {
          popover.hidePopover();
        }
        return;
      } catch {
        this.useFallback(el); // not connected, or the call failed
      }
    }
    el.style.display = shown ? "" : "none";
  }
}

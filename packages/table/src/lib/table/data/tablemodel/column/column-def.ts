import { Size } from "../../common/size";
import { SizeIf } from "../../common/size.if";
import { CellValidator, ColumnDefIf, RowDragColumnOption, ValueRowSortComparator } from "./column-def.if";
import { CellRendererIf } from "../../../renderer/cell-render.if";
import { AreaObjectMapType } from "../../common/area-map.type";
import { AreaObjectMap } from "../../common/area-map";
import { BooleanFunction, TrueFn } from "../../common/boolean-function";
import { SortState } from "../../common/sort-state.type";
import { GetEditRenderer } from "../../../renderer/edit/edit-cell-renderer.type";
import { editInputPipe } from "../../../renderer/edit/edit-input-pipe.if";
import { DEFAULTED_EDITABLE } from "./default-editable";
import type { ColumnEditorOption } from "../../../sheet-editing/cell-editor.if";
import type { ValueGetter, ValueSetter } from "../../../calc/value-getter.type";
import type { ShowValuesAsConfig } from "../../../calc/show-values-as.type";
import type { FormulaOptionsIf } from "../../../formula/formula-options.if";
import { createFormulaValueGetter } from "../../../formula/compile-formula";
import type { ColumnFilterColumnOption } from "../../../column-filter/column-filter-options.if";



/**
 * The column definition – see {@link ColumnDefIf} for all fields.
 *
 * Two ways to create one:
 *
 * @example
 * // short: property, header label, width, CSS classes
 * new ColumnDef("customer", "Customer", px180, bodyLeft);
 * new ColumnDef("total", "Total", px120, allRight);          // numbers: right-aligned in header, body and footer
 *
 * @example
 * // named parameters for everything else
 * ColumnDef.create({
 *   property: "status",
 *   headerLabel: "Status",
 *   width: px110,
 *   bodyRenderer: new StatusBadgeRenderer(),
 *   sortable: TrueFn,
 *   sortComparator: (a: string, b: string) => STATUS_ORDER.indexOf(a) - STATUS_ORDER.indexOf(b)
 * });
 *
 * @see Training: [Columns with ColumnDef](https://gui.expert/training/column-definitions/),
 *   [Sorting](https://gui.expert/training/sorting/), [Cell renderers](https://gui.expert/training/cell-renderers/)
 *
 * @category Columns
 */
export class ColumnDef implements ColumnDefIf {


  public visible = true;

  /** A calculated column, see {@link ColumnDefIf.valueGetter}. */
  public valueGetter?: ValueGetter;
  /** Writes an edited calculated value back, see {@link ColumnDefIf.valueSetter}. */
  public valueSetter?: ValueSetter;
  /** „Show values as“, see {@link ColumnDefIf.showValuesAs}. */
  public showValuesAs?: ShowValuesAsConfig;
  /** The formula of a formula column, see {@link ColumnDefIf.formula}. */
  public formula?: string;
  public rowDrag?: RowDragColumnOption;
  /** Checks edited values, see {@link ColumnDefIf.validate} (since 1.1.96). */
  public validate?: CellValidator;
  /** The editor of Excel-style editing, see {@link ColumnDefIf.editor} (since 1.1.99). */
  public editor?: ColumnEditorOption;
  /** The value of a cleared cell, see {@link ColumnDefIf.emptyValue} (since 1.1.99). */
  public emptyValue?: unknown;
  /** `false`: no cell formulas in this column, see {@link ColumnDefIf.cellFormulas} (since 1.1.99). */
  public cellFormulas?: boolean;
  /** `false`: no resize handle, no auto width, see {@link ColumnDefIf.resizable} (since 1.1.110). */
  public resizable?: boolean;
  /** `false`: can't be moved by dragging, see {@link ColumnDefIf.movable} (since 1.1.110). */
  public movable?: boolean;
  /** Column filter configuration, see {@link ColumnDefIf.filter} (since 1.1.114). */
  public filter?: ColumnFilterColumnOption;
  /** `false`: can't be hidden in the column chooser, see {@link ColumnDefIf.hideable} (since 1.1.114). */
  public hideable?: boolean;
  /** Lower limit for % widths and for resizing with the mouse, see {@link ColumnDefIf.minWidth}. Default `0px`. */
  public minWidth: SizeIf;
  /** Upper limit for % widths and for resizing with the mouse, see {@link ColumnDefIf.maxWidth}. Default `100000px`. */
  public maxWidth: SizeIf;

  constructor(
    public property: string,
    public headerLabel: string,
    public width: SizeIf = new Size(100, "px"),
    public classes: AreaObjectMapType<string[]> = new AreaObjectMap<string[]>(),
    public rendererMap: AreaObjectMapType<CellRendererIf> = new AreaObjectMap<CellRendererIf>(),
    minWidth?: SizeIf,
    maxWidth?: SizeIf,
    public sortable?: BooleanFunction,
    public sortComparator?: ValueRowSortComparator,
    public sortState?: SortState,
    public sortStatesOrder?: SortState[],
    public sortIconVisible?: BooleanFunction,
    public editable?: BooleanFunction,
    public getEditRenderer?: GetEditRenderer,
    public editInputPipe?: editInputPipe,
    public isVisible: BooleanFunction = ()=>this.visible
  ) {
    // Without limits: 0 … 100000 px for every unit. (Until 1.1.102 a px column reported 100 px / 100 px – unused –
    // and the limits of a % column were overwritten, see TODO.md.)
    this.minWidth = minWidth ?? new Size(0, "px");
    this.maxWidth = maxWidth ?? new Size(100000, "px");
  }

  static bodyRenderer(bodyRenderer: CellRendererIf) {
    return new AreaObjectMap<CellRendererIf>(
      undefined,
      bodyRenderer,
      undefined
    );
  }

  /**
   * Creates a column definition from named parameters. Everything is optional; defaults: width 100 px,
   * visible, not editable, sortable only if `sortable` is given.
   *
   * `headerRenderer` / `bodyRenderer` / `footerRenderer` and `headerClasses` / `bodyClasses` / `footerClasses`
   * fill {@link ColumnDefIf.rendererMap} and {@link ColumnDefIf.classes}.
   *
   * @example
   * ColumnDef.create({
   *   property: "price", headerLabel: "Price", width: px100,
   *   headerClasses: ["ge-table-text-align-right"], bodyClasses: ["ge-table-text-align-right"],
   *   sortable: TrueFn
   * });
   */
  static create(param: {
    /** Property of the row object, see {@link ColumnDefIf.property}. */
    property?: string,
    /** Header label. */
    headerLabel?: string,
    /** Width, default 100 px. */
    width?: SizeIf,
    /** Lower limit for % widths and for resizing with the mouse (default `0px`). */
    minWidth?: SizeIf,
    /** Upper limit for % widths and for resizing with the mouse (default `100000px`). */
    maxWidth?: SizeIf,
    /** Renderer of the header cell. */
    headerRenderer?: CellRendererIf,
    /** Renderer of the body cells. */
    bodyRenderer?: CellRendererIf,
    /** Renderer of the footer cells. */
    footerRenderer?: CellRendererIf,
    /** CSS classes of the header cell, e.g. `["ge-table-text-align-right"]`. */
    headerClasses?: string[]
    /** CSS classes of the body cells. */
    bodyClasses?: string[]
    /** CSS classes of the footer cells. */
    footerClasses?: string[],
    /** Sortable by a click on the header, e.g. `TrueFn` (see `TableOptionsIf.columnSortTrigger`). */
    sortable?: BooleanFunction,
    /** Show the sort icon (default: follows `sortable`). */
    sortIconVisible?: BooleanFunction,
    /** Own comparison of two cell values. */
    sortComparator?: ValueRowSortComparator,
    /** Initial sort icon (`"asc"`, `"desc"`); sort the rows with `tableModel.doSort()` to match. */
    sortState?: SortState,
    /** Order of the sort states on repeated clicks on the header. */
    sortStatesOrder?: SortState[],
    /** Cells can be edited, e.g. `TrueFn`. */
    editable?: BooleanFunction,
    /** Column is shown (default `TrueFn`). */
    isVisible?: BooleanFunction,
    /** The editor of this column. */
    getEditRenderer?: GetEditRenderer,
    /** Converts the editor text before it is stored, e.g. `editInputPipeForNumber`. */
    editInputPipe?: editInputPipe,
    /** A calculated column: `(row, context) => value` (since 1.1.95). */
    valueGetter?: ValueGetter,
    /** Makes a calculated column editable (since 1.1.95). */
    valueSetter?: ValueSetter,
    /** „Show values as“: `"percentOfColumnTotal"`, `"rank"` … (since 1.1.95). */
    showValuesAs?: ShowValuesAsConfig,
    /**
     * A formula column, e.g. `"[price] * [quantity] * 1.19"` – compiled once into the `valueGetter` (since 1.1.95,
     * see {@link compileFormula}). Takes precedence over `valueGetter`.
     */
    formula?: string,
    /** Own functions of the formula (since 1.1.95). */
    formulaOptions?: FormulaOptionsIf,
    rowDrag?: RowDragColumnOption,
    /** Checks edited values: a message for an invalid value (since 1.1.96). */
    validate?: CellValidator,
    /** The editor of Excel-style editing: `"text"`, `"number"`, `"date"` or a factory (since 1.1.99). */
    editor?: ColumnEditorOption,
    /** The value of a cleared cell (Delete) – default `EditingOptionsIf.emptyValue` (since 1.1.99). */
    emptyValue?: unknown,
    /** `false`: `"=…"` stays text in this column of a table with cell formulas (since 1.1.99). */
    cellFormulas?: boolean,
    /** `false`: the user can't resize the column (since 1.1.110). */
    resizable?: boolean,
    /** `false`: the user can't move the column (since 1.1.110). */
    movable?: boolean,
    /** Built-in column filter config (`false` = not filterable, since 1.1.114). */
    filter?: ColumnFilterColumnOption,
    /** `false`: cannot be hidden in the column chooser (since 1.1.114). */
    hideable?: boolean,
  }): ColumnDefIf {

    const am = new AreaObjectMap<CellRendererIf>(
      param.headerRenderer,
      param.bodyRenderer,
      param.footerRenderer
    );

    const cm = new AreaObjectMap<string[]>(
      param.headerClasses,
      param.bodyClasses,
      param.footerClasses
    );

    // undefined = icon follows sortState (like the constructor); a later `columnDef.sortable = TrueFn` then shows it too
    const sortIconVisible = param.sortIconVisible ?? param.sortable;
    const editable = param.editable ?? DEFAULTED_EDITABLE;
    const isVisible = param.isVisible ?? param.isVisible ?? TrueFn;

    const def = new ColumnDef(
      param.property ?? "",
      param.headerLabel ?? "",
      param.width ?? new Size(100, "px"),
      cm,
      am,
      param.minWidth,
      param.maxWidth,
      param.sortable,
      param.sortComparator,
      param.sortState,
      param.sortStatesOrder,
      sortIconVisible,
      editable,
      param.getEditRenderer,
      param.editInputPipe,
      isVisible,
    );
    if (param.formula !== undefined && param.formula !== null) {
      def.formula = param.formula;
      def.valueGetter = createFormulaValueGetter(param.formula, param.formulaOptions);
    } else if (param.valueGetter) {
      def.valueGetter = param.valueGetter;
    }
    if (param.valueSetter) def.valueSetter = param.valueSetter;
    if (param.showValuesAs) def.showValuesAs = param.showValuesAs;
    if (param.rowDrag !== undefined) def.rowDrag = param.rowDrag;
    if (param.validate) def.validate = param.validate;
    if (param.editor) def.editor = param.editor;
    if (param.emptyValue !== undefined) def.emptyValue = param.emptyValue;
    if (param.cellFormulas !== undefined) def.cellFormulas = param.cellFormulas;
    if (param.resizable !== undefined) def.resizable = param.resizable;
    if (param.movable !== undefined) def.movable = param.movable;
    if (param.filter !== undefined) def.filter = param.filter;
    if (param.hideable !== undefined) def.hideable = param.hideable;
    return def;
  }

}

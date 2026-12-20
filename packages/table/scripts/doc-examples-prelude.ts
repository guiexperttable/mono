// Prelude for check-doc-examples.mjs: every export of the core + the names the examples use without declaring them.
import {
  AbstractAreaModel, GeOverlayKind, OverlayOptions, OverlayOptionsIf, TableOverlay, TableOverlayChange, calcOverlayKind, OverlayKindInput, AriaGridInfo, AriaIds, AriaTexts, AriaTextsIf, LiveAnnouncer, TreeAriaInfo, TreeAriaModel, TreeAriaRowInfo, ActionEvent, ActionEventIf, ActionEventListenerIf, ActionId, ActionsCellRenderer, AddColumnDivPara, AnyPropertyType, AreaIdent, AreaMapFactory, AreaModel, AreaModelArrayOfArrays, AreaModelCellGroups, AreaModelHidden, AreaModelIf, AreaModelObjectArray, AreaModelObjectArrayWithColumndefs, AreaModelTree, AreaObjectMap, AreaObjectMapType, ArgsAdjustColumnsToRowParentParams, ArgsRenderCellDiv, ArrayPropertyType, AutoRestoreOptions, AutoRestoreOptionsIf, AvoidDoubleExecution, BooleanFunction, BooleanPropertyType, CellGroup, CellGroupExt, CellGroupExtCellRenderer, CellGroupIf, CellRange, CellRendererIf, CellgroupFactory, CheckboxBooleanPropertyCellRenderer, CheckboxCellRenderer, CheckboxColumnDef, CheckboxModel, CheckboxModelIf, CheckedType, ChunkData, ChunkDataIf, ColAndRowspanModel, CollapsedExpandedData, ColorRgb, ColorRgbIf, ColumnDef, ColumnDefGenerator, ColumnDefIf, ColumnWidths, ColumnWidthsIf, ConvenienceDomService, CopyService, CopyServiceIf, CoverGridBodyModel, CoverGridFactory, CoverGridTableModel, CrudAction, CrudObjectEdit, CrudObjectView, CrudOptions, CrudOptionsIf, CrudTableModelFactory, CssVars, DateToIntlDDMMYYYYCellRenderer, DateToIsoCellRenderer, DateToLocaleDateCellRenderer, DateToTecCellRenderer, DefaultRowHeights, DefaultRowHeightsIf, DivScope, DomServiceIf, EleScope, EventAdapter, EventCheckboxChangedHandler, EventFocusChangedListenerIf, EventListenerIf, EventSelectionChangedListenerIf, ExcelService, ExtendedSelectionType, FalseFn, FilterFunction, FocusModel, FocusModelIf, FocusType, GeCellIndices, GeCssColorUtil, GeFilterService, GeKeyEvent, GeModelChangeEvent, GeMouseEvent, GeScrollEvent, GeoData, GetEditRenderer, GetRowIdFn, GetStorageKeyFn, GetT, HasDefaultRowHeightIf, HeaderGroupOptions, HeaderGroupOptionsIf, HtmlStyle, Icon, IconIf, IndexAndPx, InputCellRenderer, InputHandler, IsSameFn, JsonService, LicenseManager, MaleFemaleToIconCellRenderer, MouseHandler, MouseTargetData, MultiRowsSelectionModel, NullPropertyType, NumberCellProgressBarCellRenderer, NumberCellRenderer, NumberPropertyType, ObjectArrayHolderIf, ObjectPropertyType, OnActionTriggeredIf, OsxShortcutActionIdMapping, PROPERTY_TYPE_KEY_ANY, PROPERTY_TYPE_KEY_ARRAY, PROPERTY_TYPE_KEY_BOOLEAN, PROPERTY_TYPE_KEY_NULL, PROPERTY_TYPE_KEY_NUMBER, PROPERTY_TYPE_KEY_OBJECT, PROPERTY_TYPE_KEY_STRING, PROPERTY_TYPE_KEY_UNDEFINED, Padding, PositiveAndNegativeNumberRenderer, ProgressBarCellRenderer, PropertyItem, PropertyType, PropertyTypeService, RenderScope, Renderer, RendererCleanupFnType, RequestChunk, RequestChunkIf, ResizeHandler, SchemeGenerator, SelectCellRenderer, SelectionMode, SelectionModel, SelectionModelIf, SelectionService, SelectionType, ShortcutActionIdMapping, ShortcutService, SideIdent, SimpleArrayCellRenderer, SimpleDomService, Size, SizeIf, SizeUnitType, SortItem, SortState, SortedOptions, SortedOptionsIf, StarRatingCellRenderer, StoreStateCollapsedExpandService, StoreStateScrollPosService, StoreStateSortingService, StringPropertyType, TableApi, TableCellUpdateEvent, TableCellUpdateEventIf, TableFactory, TableModel, TableModelAndOptions, TableModelAndOptionsIf, TableModelIf, TableOptions, TableOptionsIf, TableScope, ThreeColorGradientArg, ThreeColorGradientArgIf, TreeArrowType, TreeCheckboxModel, TreeFactory, TreeFactoryOptions, TreeOptions, TreeOptionsIf, TreeRow, TreeRowExpandedFn, TreeRowIf, TreeRowService, TrueFalseCellRenderer, TrueFn, TwoColorGradientArg, TwoColorGradientArgIf, UNIMPORTANT_TYPES, UndefinedPropertyType, UrlInfo, UrlInfoIf, UrlsIf, ValueInfo, ValueLabel, ValueLabelIf, ValueRowSortComparator, WindowsShortcutActionIdMapping, actionIds, allCenter, allLeft, allRight, bodyCenter, bodyLeft, bodyRight, createHarmonizedShortcutByKeyboardEvent, debounce, editInputPipe, editInputPipeForNumber, entitySuffix, escapeHtml, firstLetterUppercase, getAreaIdentByString, getEntityName, harmonizeShortcut, isAreaModelTree, isCheckboxCellRenderer, isCheckboxColumnDef, isTreeRow, px0, px10, px100, px110, px120, px130, px140, px150, px160, px170, px180, px190, px20, px200, px210, px220, px230, px240, px250, px260, px270, px280, px290, px30, px300, px40, px400, px50, px500, px60, px70, px80, px90, throttle, trimArraySuffixes, CreateTableModelPara,
  TableStateIf, TableStatePart, TableStateRowId, TableColumnStateIf, TableSortStateIf, TableScrollStateIf, TableTreeStateIf,
  TableSelectionStateIf, TableStateRangeIf, TableHeaderGroupStateIf, StateStorageIf, ALL_TABLE_STATE_PARTS, TableStateService,
  GeStateChangeEvent, readLegacyState, removeLegacyState,
  RowNumberCellRenderer, RowNumberColumnDef, RowNumberMode, RowNumberOptions, RowNumberOptionsIf,
  getLeadingRowNumberColumnCount, isRowNumberColumnDef,
  AggregatorIf, AggregatorName, AggregatorRef, ValueAccessor, AggregateSpecIf, AggregateSpec, AggregateSpecMap, Aggregators,
  getAggregator, createValueGetter, aggregate, aggregateColumns, formatAggregateValue, SelectionAggregatesIf,
  SelectionAggregator, AggregateFooterRowIf, AggregateFooterOptionsIf, AggregateFooterConfig, AreaModelAggregateFooter,
  AggregateCellRenderer, isAreaModelAggregateFooter,
  DerivedValuesChangeIf, RowGroupOrder, RowGroupFieldIf, RowGroupField, RowGroupIf, RowGroup, GroupRowsOptionsIf, groupRows,
  aggregateRowGroups, RowGroupColumnOptionsIf, RowGroupColumnDef, RowGroupExpanded, RowGroupModelOptionsIf,
  AreaModelRowGroups, RowGroupTableModelParaIf, RowGroupFactory, isRowGroup, isGroupRow, isAreaModelRowGroups,
  isRowGroupColumnDef,
  PivotValueIf, PivotValue, PivotValueInfoIf, PivotConfigIf, PivotColumnInfoIf, PivotColumnDef, PivotResult, pivotRows,
  PivotTableModel, AreaModelPivot, AreaModelPivotFooter, PivotTableModelParaIf, PivotFactory, isPivotTableModel,
  isAreaModelPivot, isPivotColumnDef,
  ValueGetter, ValueSetter, ValueGetterContextIf, ShowValuesAs, ShowValuesAsIf, ShowValuesAsConfig, SHOW_VALUES_AS_MODES,
  resolveShowValuesAs, isPercentShowValuesAs, formatShowValuesAs, sumOfNumbers, calculateShowValuesAs, FormulaErrorCode,
  FormulaError, isFormulaError, FormulaNode, FormulaBinaryOperator, FormulaValue, FormulaFunction, FormulaOptionsIf,
  FORMULA_FUNCTION_NAMES, CompiledFormula, compileFormula, createFormulaValueGetter, ExcelFormattedValueIf,
  isExcelFormattedValue,
  isExcelFormulaCell,
  RowDropPosition, RowDropTargetIf, RowDragOptionsIf, RowDragOptions, normalizeRowIndices, getInsertBeforeIndex,
  calcMoveToIndex, moveArrayItems, getTopmostTreeRows, canMoveTreeRows, moveTreeRows, canMoveFlatRows, moveFlatRows,
  RowDragService, RowDragHandleState, GeRowDragEvent, GeRowDragEventType, GeRowDragSource, RowDragColumnOption, findRowIndexAtY,
  CellChangeIf, CellChangeSource, CellValueChangeIf, FillDirection, FillValueContextIf, FillHandleOptionsIf,
  FillHandleOptions, FillMode, computeFillValues, isFillSeries, FillRequestIf, computeFillChanges, getFillRange,
  FillHandleService, BatchEditOptionsIf, BatchEditOptions, PendingCellIf, PendingChangeResult, isSameCellValue,
  PendingCellChanges, BatchEditService, GeBatchEditEvent, GeBatchEditEventType, CellValidator,
  RowLayout, MasterDetailOptions, MasterDetailOptionsIf, DetailHeightType, DetailRendererIf, DetailRenderFnType,
  DetailRenderContextIf, DetailTableParamsIf, MasterDetailService, NestedTableScopeIf, NestedTableScopeFactory,
  GeDetailEvent, GeDetailEventSource,
  TableDirection, ResolvedTableDirection, resolveTableDirection, getLogicalScrollLeft, setLogicalScrollLeft,
  toPhysicalScrollLeft, canScrollHorizontally, toLogicalX, mirrorArrowKeys, ExcelExportOptionsIf,
  EditingOptionsIf, EditingOptions, CellEditMode, EditMove, CellEditorContextIf, CellEditorIf, CellEditorFactory,
  ColumnEditorOption, TextCellEditor, NumberCellEditor, DateCellEditor, SelectCellEditor, findDataEdge,
  editingShortcutLayer, CellEditorService, GeEditEvent, GeEditEventType, DEFAULT_GET_EDIT_RENDERER,
  ClipboardOptionsIf, ClipboardOptions, CopyContextIf, PasteContextIf, toTsv, parseTsv, HtmlTableCellIf, toHtmlTable,
  parseHtmlTable, PasteRequestIf, PastePlanIf, computePastePlan, getPasteSize, createNumberInputPipe, createDateInputPipe,
  booleanInputPipe, sheetInputPipe, clipboardShortcutLayer, ClipboardService,
  UndoOptionsIf, UndoOptions, UndoableIf, UndoResultIf, UndoStack, CellChangesUndoable, PendingChangesUndoable,
  PendingSnapshotIf, undoShortcutLayer, UndoService, GeUndoEvent,
  FormulaRefNode, SHEET_MAX_ROWS, SHEET_MAX_COLUMNS, columnLetter, columnIndexOfLetter, CellAddressIf, toCellAddress,
  parseCellAddress, RangeAddressIf, parseRangeAddress, SheetDate, isSheetDate, dateToSerial, serialToDate, FormulaRange,
  isFormulaRange, SheetValue, CellFormulaOptionsIf, CellFormulaOptions, formatFormula, SheetStructureEditIf,
  shiftFormula, offsetReferences, adjustFormula, SheetDataSourceIf, SheetRecalcResultIf, isFormulaText, SheetEngine,
  FormulaFunctionInfoIf, FORMULA_FUNCTION_INFO, TableSheet, FormulaAssist, ExcelFormulaCellIf,
  SpreadsheetFactory, SpreadsheetParamIf, SpreadsheetTableModel, AreaModelSheet, AreaModelSheetHeader,
  SpreadsheetOptionsIf, applySpreadsheetPreset, spreadsheetOption, FormulaBar, FormulaBarOptionsIf, StructureEditIf, applyStructureEdit,
  RowIndexShift, AppendFollowMode, AppendRowsOptionsIf, AppendRowsResultIf, RowsAppendedOptionsIf, AppendRowsContextIf,
  AppendRowsModelResultIf,
  GeColumnResizeEvent, GeColumnMoveEvent, GeColumnDragEventType, GeColumnResizeSource, ColumnAutoWidthOptionsIf,
  ColumnAutoWidthOptions, ColumnAutoWidthContextIf,
  ColumnFilterOperator, ColumnFilterType, ColumnFilterConditionIf, ColumnFilterIf, ColumnFiltersMap,
  ColumnFilterValueItemIf, ColumnFilterValuesContextIf, ColumnFilterColumnOptionsIf, ColumnFilterColumnOption,
  ColumnFilterOptionsIf, ColumnFilterTextsIf, ColumnFilterOptions, ColumnFilterTexts,
  FilterRowOptionsIf, FilterRowOptions, ColumnFilterMenuOptionsIf, ColumnFilterMenuOptions,
  columnFilterShortcutLayer, FilterRowService, FilterPopupShell, FilterPopupCloseReason,
  FilterPopupOpenOptionsIf, ColumnFilterMenuService, ColumnChooserService,
  isBlankFilterValue, filterValueKey, dateSetKey, toDateDayKey, CompileColumnFilterOptionsIf, compileSingleColumnFilter,
  ColumnFilterResolverIf, compileColumnFilterPredicate, inferColumnFilterType,
  parseFilterInput, formatFilterCondition, formatFilterNumber, getFilterPlaceholder, getInvalidFilterText, ColumnSortTrigger, CollectDistinctValuesOptionsIf, DistinctValuesResultIf,
  collectDistinctValues, normalizeColumnFilter, serializeColumnFilters, deserializeColumnFilters,
  areColumnFiltersEqual, ColumnFilterService, GeFilterEvent, GeFilterEventSource,
  GeCellActivateEvent, GeCellActivateSource, TileLayoutIf, TileNavigationAction, TileNavigationLayoutIf, navigateTiles,
  tileIndexToCell, cellToTileIndex, FocusFrameMode,
  CoverGridFillOptionsIf, CoverGridFillLayoutIf, computeCoverGridFill, isCoverGridBodyModel
} from "__CORE__";

interface Item { product: string; price: number; quantity: number }
declare const input: HTMLInputElement;
declare const hint: HTMLElement;
declare const select: HTMLSelectElement;
declare const slider: HTMLInputElement, stretch: HTMLInputElement;
declare const saveButton: HTMLButtonElement, discardButton: HTMLButtonElement, editButton: HTMLButtonElement;
declare const copyButton: HTMLButtonElement, cutButton: HTMLButtonElement;
declare const undoButton: HTMLButtonElement, redoButton: HTMLButtonElement;
declare const firstChanges: CellValueChangeIf[], secondChanges: CellValueChangeIf[];
declare const engine: SheetEngine;
declare const arg: unknown;
declare function save(rows: unknown): Promise<void>;

interface Order { id: number; date: string; customer: string; country: string; city: string; product: string;
  category: string; quantity: number; price: number; total: number; status: "open" | "paid" | "shipped" | "cancelled";
  items: Item[]; notes?: string; }
declare const newItem: Item;
interface OrderNode { id: string; label: string; orders: number; total: number; children?: OrderNode[] }
declare const tableApi: TableApi;
declare const tableModel: TableModelIf;
declare const tableScope: TableScope;
declare const tableOptions: TableOptionsIf;
declare const orders: Order[];
declare const newOrders: Order[];
declare const host: HTMLDivElement;
declare const hostDiv: HTMLDivElement;
declare const columnDefs: ColumnDefIf[];
declare const column: ColumnDefIf;
declare const nodes: any[];
declare const data: any[];
declare const matrix: any[][];
declare const row: number, price: number, up: boolean, volume: number;
declare const STATUS_ORDER: string[];
declare class EuroRenderer implements CellRendererIf { render(...a: any[]): undefined }
declare class OrderTotalsFooterModel extends AreaModel { constructor(getBody: () => AreaModelIf) }
declare function showMyMenu(x: number, y: number, row: number): void;
declare const newModel: TableModelIf;
type MyRowType = any;
declare const newData: any[];
declare const newDataSet: any[];
declare const searchText: string;
declare const myTableScope: TableScope;
declare const rowIndex: number;
declare const columnIndex: number;
declare const selectionModel: SelectionModel;
declare const searchInput: HTMLInputElement;
declare const bodyAreaModel: AreaModelObjectArray<any>;
declare const areaModel: AreaModelIf;
declare const rows: any[];
declare const domService: DomServiceIf;
declare const order: Order;
declare function save(order: Order): Promise<void>;
declare const resetFilterButton: HTMLButtonElement;
declare const columnsButton: HTMLButtonElement;
declare const filterInput: HTMLInputElement;
declare const cellDiv: HTMLDivElement;
interface Person { id: number; name: string; age: number; city?: string }
declare const newTableModel: TableModelIf;
declare const myHeaderModel: AreaModelIf, myBodyModel: AreaModelIf, myFooterModel: AreaModelIf;
declare const myDefaultHeights: DefaultRowHeightsIf;
declare const myColumnDefs: ColumnDefIf[];
declare class StatusBadgeRenderer implements CellRendererIf { render(...a: any[]): undefined }
declare const eventTarget: EventTarget;
declare const headerAreaModel: AreaModelIf;
declare function fetchDataFromServer(): any[];
declare const focusModel: FocusModelIf;
declare const savedLayout: TableStateIf;
declare class MyFocusChangeListener implements EventFocusChangedListenerIf { onFocusChanged(m: FocusModelIf): void }
declare const dom: DomServiceIf; declare const cellValue: any;
declare const lines: { time: string; level: string; text: string }[];
declare const newLines: string[];
declare const bodyModel: AreaModelIf;
// row grouping (since 1.1.94): the sales of the reference cases R1–R5
interface Sale { region: string; produkt: string; monat: string; umsatz: number }
declare const sales: Sale[];
declare const body: AreaModelRowGroups<Sale>;
declare const model: AreaModelRowGroups<Sale>;
declare const MONTHS: string[];
declare function loadSales(): Promise<Sale[]>;
// pivot tables (since 1.1.94): the reference cases of prompt 007
declare const pivotModel: PivotTableModel<Sale>;
declare const pivotBody: AreaModelPivot<Sale>;
declare const result: PivotResult<Sale>;
declare const nord: RowGroupIf<Sale>, jan: RowGroupIf<Sale>;

[GuiExpert Table API](../README.md) / [Exports](../modules.md) / TableScope

# Class: TableScope

Creates and runs one table in a host element – the core that every framework wrapper uses.

It connects the four building blocks: host element, [table model](../interfaces/TableModelIf.md), [options](../interfaces/TableOptionsIf.md)
and an [event listener](../interfaces/EventListenerIf.md), renders only the visible cells (virtual scrolling in both
directions) and handles mouse, keyboard, selection, sorting and editing. Talk to the table through
[getApi](TableScope.md#getapi) – the [TableApi](TableApi.md).

The host element needs a height: the table fills it.

**`Example`**

```ts
import "@guiexpert/table/css/main.css";
import { EventAdapter, SimpleDomService, TableFactory, TableOptions, TableScope } from "@guiexpert/table";

const host = document.querySelector<HTMLDivElement>(".table-div")!;   // CSS: .table-div { height: 500px }
const tableModel = TableFactory.createTableModel({ rows: orders });
const tableScope = new TableScope(host, tableModel, new SimpleDomService(), new TableOptions(), new EventAdapter());
tableScope.firstInit();
const tableApi = tableScope.getApi();

// later: remove the table (route change, new model)
tableScope.destroy();
```

**`See`**

Training: [Your first table in plain TypeScript](https://gui.expert/training/first-table/)

## Hierarchy

- [`RenderScope`](RenderScope.md)

  ↳ **`TableScope`**

## Implements

- [`OnActionTriggeredIf`](../interfaces/OnActionTriggeredIf.md)
- [`EventFocusChangedListenerIf`](../interfaces/EventFocusChangedListenerIf.md)
- [`EventSelectionChangedListenerIf`](../interfaces/EventSelectionChangedListenerIf.md)

## Table of contents

### Constructors

- [constructor](TableScope.md#constructor)

### Properties

- [adjustingRowNumberWidth](TableScope.md#adjustingrownumberwidth)
- [allExpanded](TableScope.md#allexpanded)
- [areaBodyCenter](TableScope.md#areabodycenter)
- [areaBodyCenterGeo](TableScope.md#areabodycentergeo)
- [areaBodyEast](TableScope.md#areabodyeast)
- [areaBodyEastGeo](TableScope.md#areabodyeastgeo)
- [areaBodyWest](TableScope.md#areabodywest)
- [areaBodyWestGeo](TableScope.md#areabodywestgeo)
- [areaFooterCenter](TableScope.md#areafootercenter)
- [areaFooterEast](TableScope.md#areafootereast)
- [areaFooterWest](TableScope.md#areafooterwest)
- [areaHeaderCenter](TableScope.md#areaheadercenter)
- [areaHeaderEast](TableScope.md#areaheadereast)
- [areaHeaderWest](TableScope.md#areaheaderwest)
- [areaHeightsOfRenderPass](TableScope.md#areaheightsofrenderpass)
- [ariaIds](TableScope.md#ariaids)
- [ariaTexts](TableScope.md#ariatexts)
- [batchEditService](TableScope.md#batcheditservice)
- [borderFixedEast](TableScope.md#borderfixedeast)
- [borderFixedWest](TableScope.md#borderfixedwest)
- [borderFooterTop](TableScope.md#borderfootertop)
- [borderHeaderBottom](TableScope.md#borderheaderbottom)
- [cellEditorService](TableScope.md#celleditorservice)
- [cleanupFunctions](TableScope.md#cleanupfunctions)
- [clipboardService](TableScope.md#clipboardservice)
- [colAndRowspanModels](TableScope.md#colandrowspanmodels)
- [columnChooserService](TableScope.md#columnchooserservice)
- [columnFilterMenuService](TableScope.md#columnfiltermenuservice)
- [columnFilterService](TableScope.md#columnfilterservice)
- [contentDiv](TableScope.md#contentdiv)
- [contentScrollTop](TableScope.md#contentscrolltop)
- [contentWrapperDiv](TableScope.md#contentwrapperdiv)
- [copyService](TableScope.md#copyservice)
- [debounceTimeout](TableScope.md#debouncetimeout)
- [direction](TableScope.md#direction)
- [displayedRowCount](TableScope.md#displayedrowcount)
- [dom](TableScope.md#dom)
- [dragging](TableScope.md#dragging)
- [draggingColumn](TableScope.md#draggingcolumn)
- [draggingTargetColumnIndex](TableScope.md#draggingtargetcolumnindex)
- [editing](TableScope.md#editing)
- [eventListener](TableScope.md#eventlistener)
- [excelService](TableScope.md#excelservice)
- [fillHandleService](TableScope.md#fillhandleservice)
- [filterRowService](TableScope.md#filterrowservice)
- [firstFullVisibleRowIndex](TableScope.md#firstfullvisiblerowindex)
- [firstVisibleRowIndex](TableScope.md#firstvisiblerowindex)
- [getFocusModel](TableScope.md#getfocusmodel)
- [getSelectionModel](TableScope.md#getselectionmodel)
- [headerFocus](TableScope.md#headerfocus)
- [horizontalScrollBarHeight](TableScope.md#horizontalscrollbarheight)
- [hostElement](TableScope.md#hostelement)
- [hoverColumn](TableScope.md#hovercolumn)
- [hoverRow](TableScope.md#hoverrow)
- [inputHandler](TableScope.md#inputhandler)
- [keyEvent](TableScope.md#keyevent)
- [keyboardModality](TableScope.md#keyboardmodality)
- [lastFullVisibleRowIndex](TableScope.md#lastfullvisiblerowindex)
- [lastVisibleRowIndex](TableScope.md#lastvisiblerowindex)
- [licenseManager](TableScope.md#licensemanager)
- [listenerAbortController](TableScope.md#listenerabortcontroller)
- [liveAnnouncer](TableScope.md#liveannouncer)
- [loggingActive](TableScope.md#loggingactive)
- [masterDetailService](TableScope.md#masterdetailservice)
- [mouseEvent](TableScope.md#mouseevent)
- [mouseHandler](TableScope.md#mousehandler)
- [pendingContentScroll](TableScope.md#pendingcontentscroll)
- [pixelLimitForFullVisible](TableScope.md#pixellimitforfullvisible)
- [relativeWidthsBase](TableScope.md#relativewidthsbase)
- [renderedBodyRows](TableScope.md#renderedbodyrows)
- [renderedScrollLeft](TableScope.md#renderedscrollleft)
- [renderedScrollTop](TableScope.md#renderedscrolltop)
- [resizeHandler](TableScope.md#resizehandler)
- [rowDragService](TableScope.md#rowdragservice)
- [scrollFactorX](TableScope.md#scrollfactorx)
- [scrollFactorY](TableScope.md#scrollfactory)
- [scrollLeft](TableScope.md#scrollleft)
- [scrollTop](TableScope.md#scrolltop)
- [scrollViewport](TableScope.md#scrollviewport)
- [scrollViewportLeft](TableScope.md#scrollviewportleft)
- [selectionOrFocusChanged](TableScope.md#selectionorfocuschanged)
- [selectionService](TableScope.md#selectionservice)
- [shortcutKeyEvent](TableScope.md#shortcutkeyevent)
- [shortcutService](TableScope.md#shortcutservice)
- [sortRequestCount](TableScope.md#sortrequestcount)
- [stateService](TableScope.md#stateservice)
- [storeScrollPosStateService](TableScope.md#storescrollposstateservice)
- [storeSortingService](TableScope.md#storesortingservice)
- [storeStateCollapsedExpandService](TableScope.md#storestatecollapsedexpandservice)
- [storedColumnWidths](TableScope.md#storedcolumnwidths)
- [tableModel](TableScope.md#tablemodel)
- [tableOptions](TableScope.md#tableoptions)
- [tableOverlay](TableScope.md#tableoverlay)
- [tableSheet](TableScope.md#tablesheet)
- [tree](TableScope.md#tree)
- [undoService](TableScope.md#undoservice)
- [verticalScrollBarWidth](TableScope.md#verticalscrollbarwidth)
- [actionsBlockedWhileLoading](TableScope.md#actionsblockedwhileloading)
- [filterAnnouncementDelayInMs](TableScope.md#filterannouncementdelayinms)
- [maxScrollHeightInPx](TableScope.md#maxscrollheightinpx)

### Methods

- [activateCell](TableScope.md#activatecell)
- [addAndRenderCellDiv](TableScope.md#addandrendercelldiv)
- [adjustAfterScrolling](TableScope.md#adjustafterscrolling)
- [adjustArea](TableScope.md#adjustarea)
- [adjustBody](TableScope.md#adjustbody)
- [adjustColumnsToRowParent](TableScope.md#adjustcolumnstorowparent)
- [adjustContainersAndRows](TableScope.md#adjustcontainersandrows)
- [adjustDetailLayerBounds](TableScope.md#adjustdetaillayerbounds)
- [adjustDraggingColumn](TableScope.md#adjustdraggingcolumn)
- [adjustHoverColumns](TableScope.md#adjusthovercolumns)
- [adjustHoverRows](TableScope.md#adjusthoverrows)
- [adjustRelativeColumnWidthsToScrollBar](TableScope.md#adjustrelativecolumnwidthstoscrollbar)
- [adjustRowNumberColumnWidth](TableScope.md#adjustrownumbercolumnwidth)
- [afterRenderPass](TableScope.md#afterrenderpass)
- [afterRowsMoved](TableScope.md#afterrowsmoved)
- [announce](TableScope.md#announce)
- [announceCopied](TableScope.md#announcecopied)
- [appendRows](TableScope.md#appendrows)
- [applyCellAria](TableScope.md#applycellaria)
- [applyCellChanges](TableScope.md#applycellchanges)
- [applyCssClasses](TableScope.md#applycssclasses)
- [applyFilterFunction](TableScope.md#applyfilterfunction)
- [applyRowAria](TableScope.md#applyrowaria)
- [applySortItems](TableScope.md#applysortitems)
- [autoResizeColumn](TableScope.md#autoresizecolumn)
- [autoResizeColumnByUser](TableScope.md#autoresizecolumnbyuser)
- [autoResizeColumns](TableScope.md#autoresizecolumns)
- [beforeRenderPass](TableScope.md#beforerenderpass)
- [calcAutoColumnWidths](TableScope.md#calcautocolumnwidths)
- [canFocusBodyCell](TableScope.md#canfocusbodycell)
- [canStartEditing](TableScope.md#canstartediting)
- [cancelColumnDrag](TableScope.md#cancelcolumndrag)
- [cancelEditing](TableScope.md#cancelediting)
- [cancelPendingRepaint](TableScope.md#cancelpendingrepaint)
- [checkForScrollPosSaving](TableScope.md#checkforscrollpossaving)
- [checkPastedValue](TableScope.md#checkpastedvalue)
- [clearCells](TableScope.md#clearcells)
- [clearColumnFilters](TableScope.md#clearcolumnfilters)
- [clearHeaderFocusForFilterRow](TableScope.md#clearheaderfocusforfilterrow)
- [clearSelection](TableScope.md#clearselection)
- [clientXToHostX](TableScope.md#clientxtohostx)
- [commitCellEditor](TableScope.md#commitcelleditor)
- [contextmenu](TableScope.md#contextmenu)
- [createGeMouseEvent](TableScope.md#creategemouseevent)
- [createGeMouseEventForCell](TableScope.md#creategemouseeventforcell)
- [debounce](TableScope.md#debounce)
- [debounceRepaint](TableScope.md#debouncerepaint)
- [destroy](TableScope.md#destroy)
- [disposeRendering](TableScope.md#disposerendering)
- [drawBigCell](TableScope.md#drawbigcell)
- [ensureColumnIsVisible](TableScope.md#ensurecolumnisvisible)
- [ensureRowIsVisible](TableScope.md#ensurerowisvisible)
- [externalFilterChanged](TableScope.md#externalfilterchanged)
- [fillRange](TableScope.md#fillrange)
- [findRowOfImportantRowspanCell](TableScope.md#findrowofimportantrowspancell)
- [firstInit](TableScope.md#firstinit)
- [focusBodyFromFilterRow](TableScope.md#focusbodyfromfilterrow)
- [focusDetailMaster](TableScope.md#focusdetailmaster)
- [focusHeaderFromFilterRow](TableScope.md#focusheaderfromfilterrow)
- [focusModel](TableScope.md#focusmodel)
- [getActiveBodyCell](TableScope.md#getactivebodycell)
- [getActiveSortComparator](TableScope.md#getactivesortcomparator)
- [getApi](TableScope.md#getapi)
- [getArea](TableScope.md#getarea)
- [getAreaAndSideIdentByAttr](TableScope.md#getareaandsideidentbyattr)
- [getAreaChild](TableScope.md#getareachild)
- [getAriaGridInfo](TableScope.md#getariagridinfo)
- [getAvailableColumnWidth](TableScope.md#getavailablecolumnwidth)
- [getBodyCellAtHostPoint](TableScope.md#getbodycellathostpoint)
- [getBodyCellRectInHost](TableScope.md#getbodycellrectinhost)
- [getBodyContentHeight](TableScope.md#getbodycontentheight)
- [getBodyRowIndexAtY](TableScope.md#getbodyrowindexaty)
- [getBodyRowLayout](TableScope.md#getbodyrowlayout)
- [getBodyRowTop](TableScope.md#getbodyrowtop)
- [getBodyViewport](TableScope.md#getbodyviewport)
- [getCellInput](TableScope.md#getcellinput)
- [getCheckboxAriaLabel](TableScope.md#getcheckboxarialabel)
- [getClipboardService](TableScope.md#getclipboardservice)
- [getColumnAriaLabel](TableScope.md#getcolumnarialabel)
- [getColumnFilter](TableScope.md#getcolumnfilter)
- [getColumnFilters](TableScope.md#getcolumnfilters)
- [getColumnLeftInHost](TableScope.md#getcolumnleftinhost)
- [getColumnSortTrigger](TableScope.md#getcolumnsorttrigger)
- [getColumnWidths](TableScope.md#getcolumnwidths)
- [getContentScrollLeft](TableScope.md#getcontentscrollleft)
- [getContentScrollRangeY](TableScope.md#getcontentscrollrangey)
- [getCopyValue](TableScope.md#getcopyvalue)
- [getCoverGridFill](TableScope.md#getcovergridfill)
- [getDisplayedRowCount](TableScope.md#getdisplayedrowcount)
- [getDomService](TableScope.md#getdomservice)
- [getEditTexts](TableScope.md#getedittexts)
- [getEditingOptions](TableScope.md#geteditingoptions)
- [getEffectiveFilterFunction](TableScope.md#geteffectivefilterfunction)
- [getEventListener](TableScope.md#geteventlistener)
- [getFillHandleOptions](TableScope.md#getfillhandleoptions)
- [getFillSourceRange](TableScope.md#getfillsourcerange)
- [getFilterRowCount](TableScope.md#getfilterrowcount)
- [getFirstDataColumnIndex](TableScope.md#getfirstdatacolumnindex)
- [getFirstFullVisibleRowIndex](TableScope.md#getfirstfullvisiblerowindex)
- [getFirstVisibleRowIndex](TableScope.md#getfirstvisiblerowindex)
- [getFixedBodyAreaElements](TableScope.md#getfixedbodyareaelements)
- [getFormulaErrorText](TableScope.md#getformulaerrortext)
- [getHeaderExtraHeight](TableScope.md#getheaderextraheight)
- [getHeaderFocus](TableScope.md#getheaderfocus)
- [getInCellEditorCell](TableScope.md#getincelleditorcell)
- [getLastFullVisibleRowIndex](TableScope.md#getlastfullvisiblerowindex)
- [getLastVisibleRowIndex](TableScope.md#getlastvisiblerowindex)
- [getLayoutHeight](TableScope.md#getlayoutheight)
- [getLayoutWidth](TableScope.md#getlayoutwidth)
- [getMouseEventTarget](TableScope.md#getmouseeventtarget)
- [getNextSortState](TableScope.md#getnextsortstate)
- [getNumberByAttr](TableScope.md#getnumberbyattr)
- [getOverlayState](TableScope.md#getoverlaystate)
- [getRowHeights](TableScope.md#getrowheights)
- [getScrollLeftForColumnIndex](TableScope.md#getscrollleftforcolumnindex)
- [getScrollerRangeY](TableScope.md#getscrollerrangey)
- [getScrollerToContentRatioY](TableScope.md#getscrollertocontentratioy)
- [getSelectedBodyCells](TableScope.md#getselectedbodycells)
- [getSheetTexts](TableScope.md#getsheettexts)
- [getShortcutLayers](TableScope.md#getshortcutlayers)
- [getShownCellValue](TableScope.md#getshowncellvalue)
- [getStringByAttr](TableScope.md#getstringbyattr)
- [getTileLayout](TableScope.md#gettilelayout)
- [getTreeArrowColumnIndex](TableScope.md#gettreearrowcolumnindex)
- [getTypedCellValue](TableScope.md#gettypedcellvalue)
- [getUndoOptions](TableScope.md#getundooptions)
- [getUndoTexts](TableScope.md#getundotexts)
- [getViewportScrollLeft](TableScope.md#getviewportscrollleft)
- [hasBodyRowExtras](TableScope.md#hasbodyrowextras)
- [hasFilterRow](TableScope.md#hasfilterrow)
- [hasRelativeColumnWidths](TableScope.md#hasrelativecolumnwidths)
- [hasShownColumnBeside](TableScope.md#hasshowncolumnbeside)
- [headerGroupsChanged](TableScope.md#headergroupschanged)
- [hideColumnChooser](TableScope.md#hidecolumnchooser)
- [hideColumnFilterMenu](TableScope.md#hidecolumnfiltermenu)
- [hideDraggingColumn](TableScope.md#hidedraggingcolumn)
- [hideHover](TableScope.md#hidehover)
- [hideHoverColumn](TableScope.md#hidehovercolumn)
- [hideHoverRow](TableScope.md#hidehoverrow)
- [hideOverlay](TableScope.md#hideoverlay)
- [holdSelectionEvents](TableScope.md#holdselectionevents)
- [initHostAria](TableScope.md#inithostaria)
- [initRenderEditor](TableScope.md#initrendereditor)
- [invalidateAggregates](TableScope.md#invalidateaggregates)
- [invalidateRenderedRows](TableScope.md#invalidaterenderedrows)
- [invalidateRowLayout](TableScope.md#invalidaterowlayout)
- [isBatchEditActive](TableScope.md#isbatcheditactive)
- [isColumnDragging](TableScope.md#iscolumndragging)
- [isColumnFiltered](TableScope.md#iscolumnfiltered)
- [isColumnMovable](TableScope.md#iscolumnmovable)
- [isColumnResizable](TableScope.md#iscolumnresizable)
- [isCoverGridFillActive](TableScope.md#iscovergridfillactive)
- [isDestroyed](TableScope.md#isdestroyed)
- [isEditing](TableScope.md#isediting)
- [isEventInDetail](TableScope.md#iseventindetail)
- [isEventInFilterUI](TableScope.md#iseventinfilterui)
- [isFilterRowVisible](TableScope.md#isfilterrowvisible)
- [isFocusFrameVisible](TableScope.md#isfocusframevisible)
- [isOverlayBlocking](TableScope.md#isoverlayblocking)
- [isRowGroupingOrTree](TableScope.md#isrowgroupingortree)
- [isRtl](TableScope.md#isrtl)
- [isScrollHeightCapped](TableScope.md#isscrollheightcapped)
- [isSortHeaderCell](TableScope.md#issortheadercell)
- [layoutContainers](TableScope.md#layoutcontainers)
- [measureHorizontalScrollBarHeight](TableScope.md#measurehorizontalscrollbarheight)
- [measureRowNumberText](TableScope.md#measurerownumbertext)
- [measureVerticalScrollBarWidth](TableScope.md#measureverticalscrollbarwidth)
- [mouseDraggingEndOnFrame](TableScope.md#mousedraggingendonframe)
- [mouseDraggingOnFrame](TableScope.md#mousedraggingonframe)
- [mouseMove](TableScope.md#mousemove)
- [mousePressLost](TableScope.md#mousepresslost)
- [moveActiveCell](TableScope.md#moveactivecell)
- [nextShownColumn](TableScope.md#nextshowncolumn)
- [notifyRowsAppended](TableScope.md#notifyrowsappended)
- [onActionTriggered](TableScope.md#onactiontriggered)
- [onColumnFiltersChanged](TableScope.md#oncolumnfilterschanged)
- [onDetailHeightChanged](TableScope.md#ondetailheightchanged)
- [onDetailToggled](TableScope.md#ondetailtoggled)
- [onFixedAreaWheel](TableScope.md#onfixedareawheel)
- [onFocusChanged](TableScope.md#onfocuschanged)
- [onHeaderDblClicked](TableScope.md#onheaderdblclicked)
- [onMouseClicked](TableScope.md#onmouseclicked)
- [onMouseDown](TableScope.md#onmousedown)
- [onOverlayChanged](TableScope.md#onoverlaychanged)
- [onSelectionChanged](TableScope.md#onselectionchanged)
- [onViewportScroll](TableScope.md#onviewportscroll)
- [onWheel](TableScope.md#onwheel)
- [publishGeMouseEvent](TableScope.md#publishgemouseevent)
- [reSort](TableScope.md#resort)
- [reapplyFilterAfterSetRows](TableScope.md#reapplyfilteraftersetrows)
- [reapplySorting](TableScope.md#reapplysorting)
- [recalcColumnWidths](TableScope.md#recalccolumnwidths)
- [recalcWrappers](TableScope.md#recalcwrappers)
- [refreshAfterStructureChange](TableScope.md#refreshafterstructurechange)
- [removeHostAria](TableScope.md#removehostaria)
- [renderContentOfDraggingColumn](TableScope.md#rendercontentofdraggingcolumn)
- [renderContentOfDraggingColumnForArea](TableScope.md#rendercontentofdraggingcolumnforarea)
- [renderKeepingRows](TableScope.md#renderkeepingrows)
- [repaint](TableScope.md#repaint)
- [repaintHard](TableScope.md#repainthard)
- [rerenderCalculatedCells](TableScope.md#rerendercalculatedcells)
- [rerenderCellContent](TableScope.md#rerendercellcontent)
- [rerenderDerivedFooterCells](TableScope.md#rerenderderivedfootercells)
- [rerenderGroupRowCells](TableScope.md#rerendergrouprowcells)
- [resetEditorRenderer](TableScope.md#reseteditorrenderer)
- [resetSizeOfWrapperDiv](TableScope.md#resetsizeofwrapperdiv)
- [resolvePastedValue](TableScope.md#resolvepastedvalue)
- [restoreFilterRowVisible](TableScope.md#restorefilterrowvisible)
- [restoreHostAriaAttribute](TableScope.md#restorehostariaattribute)
- [resumeCancelledRepaint](TableScope.md#resumecancelledrepaint)
- [rowsAppended](TableScope.md#rowsappended)
- [scrollToIndex](TableScope.md#scrolltoindex)
- [scrollToPixel](TableScope.md#scrolltopixel)
- [selectBodyRange](TableScope.md#selectbodyrange)
- [selectionModel](TableScope.md#selectionmodel)
- [setBodyRowExtra](TableScope.md#setbodyrowextra)
- [setColumnFilter](TableScope.md#setcolumnfilter)
- [setColumnFilters](TableScope.md#setcolumnfilters)
- [setColumnVisible](TableScope.md#setcolumnvisible)
- [setColumnWidth](TableScope.md#setcolumnwidth)
- [setContentScrollPosition](TableScope.md#setcontentscrollposition)
- [setCoverGridFill](TableScope.md#setcovergridfill)
- [setDetailExpanded](TableScope.md#setdetailexpanded)
- [setDragging](TableScope.md#setdragging)
- [setEditorDraft](TableScope.md#seteditordraft)
- [setFilterRowVisible](TableScope.md#setfilterrowvisible)
- [setFooterVisible](TableScope.md#setfootervisible)
- [setHeaderGroupCollapsed](TableScope.md#setheadergroupcollapsed)
- [setHeaderVisible](TableScope.md#setheadervisible)
- [setHostAriaAttribute](TableScope.md#sethostariaattribute)
- [setHostKeyShortcuts](TableScope.md#sethostkeyshortcuts)
- [setParentWidth](TableScope.md#setparentwidth)
- [setPivotConfig](TableScope.md#setpivotconfig)
- [setRawValue](TableScope.md#setrawvalue)
- [setRowGroupBy](TableScope.md#setrowgroupby)
- [setSelectionModel](TableScope.md#setselectionmodel)
- [setTreeRowExpanded](TableScope.md#settreerowexpanded)
- [setViewportScrollLeft](TableScope.md#setviewportscrollleft)
- [shiftEditorRow](TableScope.md#shifteditorrow)
- [showColumnChooser](TableScope.md#showcolumnchooser)
- [showColumnFilterMenu](TableScope.md#showcolumnfiltermenu)
- [showLoadingOverlay](TableScope.md#showloadingoverlay)
- [showNoRowsOverlay](TableScope.md#shownorowsoverlay)
- [snapToDevicePixel](TableScope.md#snaptodevicepixel)
- [sort](TableScope.md#sort)
- [sortByColumn](TableScope.md#sortbycolumn)
- [startEditing](TableScope.md#startediting)
- [stateChanged](TableScope.md#statechanged)
- [storeColumnWidths](TableScope.md#storecolumnwidths)
- [subscribe](TableScope.md#subscribe)
- [takeFocusFromDetail](TableScope.md#takefocusfromdetail)
- [toggleBooleanCell](TableScope.md#togglebooleancell)
- [toggleColumnFilterMenu](TableScope.md#togglecolumnfiltermenu)
- [toggleDetail](TableScope.md#toggledetail)
- [toggleExpandCollapseAll](TableScope.md#toggleexpandcollapseall)
- [toggleHeaderGroup](TableScope.md#toggleheadergroup)
- [toggleRowCheckbox](TableScope.md#togglerowcheckbox)
- [updateCells](TableScope.md#updatecells)
- [updateModelValueAfterEdit](TableScope.md#updatemodelvalueafteredit)
- [updateOverlay](TableScope.md#updateoverlay)
- [updateRowCountWithoutRender](TableScope.md#updaterowcountwithoutrender)
- [writeCells](TableScope.md#writecells)
- [writePastedCells](TableScope.md#writepastedcells)
- [writeUndoCells](TableScope.md#writeundocells)
- [create](TableScope.md#create)

## Constructors

### constructor

• **new TableScope**(`hostElement`, `tableModel`, `domService`, `tableOptions`, `eventListener`, `copyService?`, `excelService?`): [`TableScope`](TableScope.md)

#### Parameters

| Name | Type |
| :------ | :------ |
| `hostElement` | `HTMLDivElement` |
| `tableModel` | [`TableModelIf`](../interfaces/TableModelIf.md) |
| `domService` | [`DomServiceIf`](../interfaces/DomServiceIf.md) |
| `tableOptions` | [`TableOptionsIf`](../interfaces/TableOptionsIf.md) |
| `eventListener` | [`EventListenerIf`](../interfaces/EventListenerIf.md) |
| `copyService` | [`CopyServiceIf`](../interfaces/CopyServiceIf.md) |
| `excelService` | [`ExcelServiceIf`](../interfaces/ExcelServiceIf.md) |

#### Returns

[`TableScope`](TableScope.md)

#### Overrides

[RenderScope](RenderScope.md).[constructor](RenderScope.md#constructor)

#### Defined in

[src/lib/table/table-scope.ts:253](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/table-scope.ts#L253)

## Properties

### adjustingRowNumberWidth

• `Protected` **adjustingRowNumberWidth**: `boolean` = `false`

true while the containers are adjusted to a new row number width (no second change in that nested pass).

#### Inherited from

[RenderScope](RenderScope.md).[adjustingRowNumberWidth](RenderScope.md#adjustingrownumberwidth)

#### Defined in

[src/lib/table/render-scope.ts:3061](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/render-scope.ts#L3061)

___

### allExpanded

• **allExpanded**: `boolean` = `true`

The last "expand / collapse all" state – the header icon toggles it.

#### Defined in

[src/lib/table/table-scope.ts:3081](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/table-scope.ts#L3081)

___

### areaBodyCenter

• `Protected` **areaBodyCenter**: [`DivScope`](../modules.md#divscope)

#### Inherited from

[RenderScope](RenderScope.md).[areaBodyCenter](RenderScope.md#areabodycenter)

#### Defined in

[src/lib/table/ele-scope.ts:40](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/ele-scope.ts#L40)

___

### areaBodyCenterGeo

• `Protected` **areaBodyCenterGeo**: [`GeoData`](GeoData.md)

#### Inherited from

[RenderScope](RenderScope.md).[areaBodyCenterGeo](RenderScope.md#areabodycentergeo)

#### Defined in

[src/lib/table/ele-scope.ts:74](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/ele-scope.ts#L74)

___

### areaBodyEast

• `Protected` **areaBodyEast**: [`DivScope`](../modules.md#divscope)

#### Inherited from

[RenderScope](RenderScope.md).[areaBodyEast](RenderScope.md#areabodyeast)

#### Defined in

[src/lib/table/ele-scope.ts:42](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/ele-scope.ts#L42)

___

### areaBodyEastGeo

• `Protected` **areaBodyEastGeo**: [`GeoData`](GeoData.md)

#### Inherited from

[RenderScope](RenderScope.md).[areaBodyEastGeo](RenderScope.md#areabodyeastgeo)

#### Defined in

[src/lib/table/ele-scope.ts:75](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/ele-scope.ts#L75)

___

### areaBodyWest

• `Protected` **areaBodyWest**: [`DivScope`](../modules.md#divscope)

#### Inherited from

[RenderScope](RenderScope.md).[areaBodyWest](RenderScope.md#areabodywest)

#### Defined in

[src/lib/table/ele-scope.ts:41](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/ele-scope.ts#L41)

___

### areaBodyWestGeo

• `Protected` **areaBodyWestGeo**: [`GeoData`](GeoData.md)

#### Inherited from

[RenderScope](RenderScope.md).[areaBodyWestGeo](RenderScope.md#areabodywestgeo)

#### Defined in

[src/lib/table/ele-scope.ts:73](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/ele-scope.ts#L73)

___

### areaFooterCenter

• `Protected` **areaFooterCenter**: [`DivScope`](../modules.md#divscope)

#### Inherited from

[RenderScope](RenderScope.md).[areaFooterCenter](RenderScope.md#areafootercenter)

#### Defined in

[src/lib/table/ele-scope.ts:45](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/ele-scope.ts#L45)

___

### areaFooterEast

• `Protected` **areaFooterEast**: [`DivScope`](../modules.md#divscope)

#### Inherited from

[RenderScope](RenderScope.md).[areaFooterEast](RenderScope.md#areafootereast)

#### Defined in

[src/lib/table/ele-scope.ts:47](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/ele-scope.ts#L47)

___

### areaFooterWest

• `Protected` **areaFooterWest**: [`DivScope`](../modules.md#divscope)

#### Inherited from

[RenderScope](RenderScope.md).[areaFooterWest](RenderScope.md#areafooterwest)

#### Defined in

[src/lib/table/ele-scope.ts:46](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/ele-scope.ts#L46)

___

### areaHeaderCenter

• `Protected` **areaHeaderCenter**: [`DivScope`](../modules.md#divscope)

#### Inherited from

[RenderScope](RenderScope.md).[areaHeaderCenter](RenderScope.md#areaheadercenter)

#### Defined in

[src/lib/table/ele-scope.ts:36](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/ele-scope.ts#L36)

___

### areaHeaderEast

• `Protected` **areaHeaderEast**: [`DivScope`](../modules.md#divscope)

#### Inherited from

[RenderScope](RenderScope.md).[areaHeaderEast](RenderScope.md#areaheadereast)

#### Defined in

[src/lib/table/ele-scope.ts:38](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/ele-scope.ts#L38)

___

### areaHeaderWest

• `Protected` **areaHeaderWest**: [`DivScope`](../modules.md#divscope)

#### Inherited from

[RenderScope](RenderScope.md).[areaHeaderWest](RenderScope.md#areaheaderwest)

#### Defined in

[src/lib/table/ele-scope.ts:37](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/ele-scope.ts#L37)

___

### areaHeightsOfRenderPass

• `Protected` `Optional` **areaHeightsOfRenderPass**: `Object`

Area heights read once at the start of adjustAfterScrolling() (before the DOM is modified).

#### Type declaration

| Name | Type |
| :------ | :------ |
| `body` | `undefined` \| `number` |
| `footer` | `undefined` \| `number` |
| `header` | `undefined` \| `number` |

#### Inherited from

[RenderScope](RenderScope.md).[areaHeightsOfRenderPass](RenderScope.md#areaheightsofrenderpass)

#### Defined in

[src/lib/table/render-scope.ts:202](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/render-scope.ts#L202)

___

### ariaIds

• `Readonly` **ariaIds**: [`AriaIds`](AriaIds.md)

The IDs this table uses for ARIA references (prefix from the host id).

**`Since`**

1.1.91

#### Inherited from

[RenderScope](RenderScope.md).[ariaIds](RenderScope.md#ariaids)

#### Defined in

[src/lib/table/ele-scope.ts:78](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/ele-scope.ts#L78)

___

### ariaTexts

• `Readonly` **ariaTexts**: [`AriaTextsIf`](../interfaces/AriaTextsIf.md)

Texts for screen readers (English defaults + `tableOptions.ariaTexts`).

**`Since`**

1.1.91

#### Inherited from

[RenderScope](RenderScope.md).[ariaTexts](RenderScope.md#ariatexts)

#### Defined in

[src/lib/table/render-scope.ts:211](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/render-scope.ts#L211)

___

### batchEditService

• `Optional` **batchEditService**: [`BatchEditService`](BatchEditService.md)

Batch edit of this table (pending values, shown in the cells) – created by [TableScope](TableScope.md).

**`Since`**

1.1.96

#### Inherited from

[RenderScope](RenderScope.md).[batchEditService](RenderScope.md#batcheditservice)

#### Defined in

[src/lib/table/render-scope.ts:237](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/render-scope.ts#L237)

___

### borderFixedEast

• `Protected` `Optional` **borderFixedEast**: `HTMLDivElement`

#### Inherited from

[RenderScope](RenderScope.md).[borderFixedEast](RenderScope.md#borderfixedeast)

#### Defined in

[src/lib/table/ele-scope.ts:53](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/ele-scope.ts#L53)

___

### borderFixedWest

• `Protected` `Optional` **borderFixedWest**: `HTMLDivElement`

#### Inherited from

[RenderScope](RenderScope.md).[borderFixedWest](RenderScope.md#borderfixedwest)

#### Defined in

[src/lib/table/ele-scope.ts:52](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/ele-scope.ts#L52)

___

### borderFooterTop

• `Protected` `Optional` **borderFooterTop**: `HTMLDivElement`

#### Inherited from

[RenderScope](RenderScope.md).[borderFooterTop](RenderScope.md#borderfootertop)

#### Defined in

[src/lib/table/ele-scope.ts:51](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/ele-scope.ts#L51)

___

### borderHeaderBottom

• `Protected` `Optional` **borderHeaderBottom**: `HTMLDivElement`

#### Inherited from

[RenderScope](RenderScope.md).[borderHeaderBottom](RenderScope.md#borderheaderbottom)

#### Defined in

[src/lib/table/ele-scope.ts:50](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/ele-scope.ts#L50)

___

### cellEditorService

• `Optional` **cellEditorService**: [`CellEditorService`](CellEditorService.md)

Excel-style editing of this table (the editor above the cell) – created by [TableScope](TableScope.md) with
`tableOptions.editing`.

**`Since`**

1.1.99

#### Inherited from

[RenderScope](RenderScope.md).[cellEditorService](RenderScope.md#celleditorservice)

#### Defined in

[src/lib/table/render-scope.ts:256](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/render-scope.ts#L256)

___

### cleanupFunctions

• `Protected` `Readonly` **cleanupFunctions**: `Object`

#### Type declaration

| Name | Type |
| :------ | :------ |
| `body` | `Function`[] |
| `footer` | `Function`[] |
| `header` | `Function`[] |

#### Inherited from

[RenderScope](RenderScope.md).[cleanupFunctions](RenderScope.md#cleanupfunctions)

#### Defined in

[src/lib/table/render-scope.ts:173](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/render-scope.ts#L173)

___

### clipboardService

• `Optional` **clipboardService**: [`ClipboardService`](ClipboardService.md)

Copy, cut and paste: with the option keys and events, otherwise created for the API.

**`Since`**

1.1.99

#### Defined in

[src/lib/table/table-scope.ts:245](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/table-scope.ts#L245)

___

### colAndRowspanModels

• `Protected` **colAndRowspanModels**: [`AreaObjectMapType`](../modules.md#areaobjectmaptype)\<[`ColAndRowspanModel`](ColAndRowspanModel.md)\>

#### Inherited from

[RenderScope](RenderScope.md).[colAndRowspanModels](RenderScope.md#colandrowspanmodels)

#### Defined in

[src/lib/table/render-scope.ts:183](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/render-scope.ts#L183)

___

### columnChooserService

• `Optional` **columnChooserService**: [`ColumnChooserService`](ColumnChooserService.md)

Column visibility chooser popup ([TableApi.showColumnChooser](TableApi.md#showcolumnchooser), since 1.1.114).

#### Defined in

[src/lib/table/table-scope.ts:199](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/table-scope.ts#L199)

___

### columnFilterMenuService

• `Optional` **columnFilterMenuService**: [`ColumnFilterMenuService`](ColumnFilterMenuService.md)

Per-column filter menu ([TableOptionsIf.columnFilterMenu](../interfaces/TableOptionsIf.md#columnfiltermenu)) – created by [TableScope](TableScope.md).

**`Since`**

1.1.114

#### Inherited from

[RenderScope](RenderScope.md).[columnFilterMenuService](RenderScope.md#columnfiltermenuservice)

#### Defined in

[src/lib/table/render-scope.ts:243](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/render-scope.ts#L243)

___

### columnFilterService

• `Readonly` **columnFilterService**: [`ColumnFilterService`](ColumnFilterService.md)

Built-in column filters ([TableApi.setColumnFilter](TableApi.md#setcolumnfilter), since 1.1.114).

#### Defined in

[src/lib/table/table-scope.ts:195](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/table-scope.ts#L195)

___

### contentDiv

• `Protected` **contentDiv**: `HTMLDivElement`

#### Inherited from

[RenderScope](RenderScope.md).[contentDiv](RenderScope.md#contentdiv)

#### Defined in

[src/lib/table/ele-scope.ts:34](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/ele-scope.ts#L34)

___

### contentScrollTop

• `Protected` **contentScrollTop**: `number` = `0`

Content pixels scrolled out at the top, i.e. the offset that is actually rendered (see adjustBody).

#### Inherited from

[RenderScope](RenderScope.md).[contentScrollTop](RenderScope.md#contentscrolltop)

#### Defined in

[src/lib/table/render-scope.ts:187](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/render-scope.ts#L187)

___

### contentWrapperDiv

• `Protected` **contentWrapperDiv**: `HTMLDivElement`

#### Inherited from

[RenderScope](RenderScope.md).[contentWrapperDiv](RenderScope.md#contentwrapperdiv)

#### Defined in

[src/lib/table/ele-scope.ts:33](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/ele-scope.ts#L33)

___

### copyService

• `Readonly` **copyService**: [`CopyServiceIf`](../interfaces/CopyServiceIf.md)

#### Defined in

[src/lib/table/table-scope.ts:259](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/table-scope.ts#L259)

___

### debounceTimeout

• `Protected` `Optional` **debounceTimeout**: ``null`` \| `Timeout`

#### Inherited from

[RenderScope](RenderScope.md).[debounceTimeout](RenderScope.md#debouncetimeout)

#### Defined in

[src/lib/table/render-scope.ts:204](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/render-scope.ts#L204)

___

### direction

• `Readonly` **direction**: [`ResolvedTableDirection`](../modules.md#resolvedtabledirection)

The resolved writing direction of the table ([TableOptionsIf.direction](../interfaces/TableOptionsIf.md#direction); `"auto"` is decided when the table
is built).

**`Since`**

1.1.98

#### Inherited from

[RenderScope](RenderScope.md).[direction](RenderScope.md#direction)

#### Defined in

[src/lib/table/ele-scope.ts:87](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/ele-scope.ts#L87)

___

### displayedRowCount

• **displayedRowCount**: `number` = `0`

#### Inherited from

[RenderScope](RenderScope.md).[displayedRowCount](RenderScope.md#displayedrowcount)

#### Defined in

[src/lib/table/render-scope.ts:157](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/render-scope.ts#L157)

___

### dom

• `Protected` `Readonly` **dom**: [`ConvenienceDomService`](ConvenienceDomService.md)

#### Inherited from

[RenderScope](RenderScope.md).[dom](RenderScope.md#dom)

#### Defined in

[src/lib/table/ele-scope.ts:93](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/ele-scope.ts#L93)

___

### dragging

• `Protected` **dragging**: `boolean` = `false`

#### Inherited from

[RenderScope](RenderScope.md).[dragging](RenderScope.md#dragging)

#### Defined in

[src/lib/table/render-scope.ts:162](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/render-scope.ts#L162)

___

### draggingColumn

• `Protected` **draggingColumn**: `HTMLDivElement`

#### Inherited from

[RenderScope](RenderScope.md).[draggingColumn](RenderScope.md#draggingcolumn)

#### Defined in

[src/lib/table/ele-scope.ts:57](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/ele-scope.ts#L57)

___

### draggingTargetColumnIndex

• `Protected` **draggingTargetColumnIndex**: `number` = `-1`

#### Inherited from

[RenderScope](RenderScope.md).[draggingTargetColumnIndex](RenderScope.md#draggingtargetcolumnindex)

#### Defined in

[src/lib/table/render-scope.ts:184](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/render-scope.ts#L184)

___

### editing

• `Protected` **editing**: `boolean` = `false`

#### Inherited from

[RenderScope](RenderScope.md).[editing](RenderScope.md#editing)

#### Defined in

[src/lib/table/render-scope.ts:163](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/render-scope.ts#L163)

___

### eventListener

• `Protected` `Readonly` **eventListener**: [`EventListenerIf`](../interfaces/EventListenerIf.md)

#### Defined in

[src/lib/table/table-scope.ts:258](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/table-scope.ts#L258)

___

### excelService

• `Readonly` **excelService**: [`ExcelServiceIf`](../interfaces/ExcelServiceIf.md)

#### Defined in

[src/lib/table/table-scope.ts:260](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/table-scope.ts#L260)

___

### fillHandleService

• `Optional` **fillHandleService**: [`FillHandleService`](FillHandleService.md)

Fill handle of this table – created by [TableScope](TableScope.md).

**`Since`**

1.1.96

#### Inherited from

[RenderScope](RenderScope.md).[fillHandleService](RenderScope.md#fillhandleservice)

#### Defined in

[src/lib/table/render-scope.ts:249](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/render-scope.ts#L249)

___

### filterRowService

• `Optional` **filterRowService**: [`FilterRowService`](FilterRowService.md)

Persistent filter row below the column titles ([TableOptionsIf.filterRow](../interfaces/TableOptionsIf.md#filterrow), since 1.1.114).

#### Defined in

[src/lib/table/table-scope.ts:197](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/table-scope.ts#L197)

___

### firstFullVisibleRowIndex

• **firstFullVisibleRowIndex**: `number` = `-1`

#### Inherited from

[RenderScope](RenderScope.md).[firstFullVisibleRowIndex](RenderScope.md#firstfullvisiblerowindex)

#### Defined in

[src/lib/table/render-scope.ts:155](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/render-scope.ts#L155)

___

### firstVisibleRowIndex

• **firstVisibleRowIndex**: `number` = `-1`

#### Inherited from

[RenderScope](RenderScope.md).[firstVisibleRowIndex](RenderScope.md#firstvisiblerowindex)

#### Defined in

[src/lib/table/render-scope.ts:153](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/render-scope.ts#L153)

___

### getFocusModel

• `Protected` `Optional` **getFocusModel**: [`GetT`](../modules.md#gett)\<[`FocusModelIf`](../interfaces/FocusModelIf.md)\>

#### Inherited from

[RenderScope](RenderScope.md).[getFocusModel](RenderScope.md#getfocusmodel)

#### Defined in

[src/lib/table/render-scope.ts:168](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/render-scope.ts#L168)

___

### getSelectionModel

• `Protected` `Optional` **getSelectionModel**: [`GetT`](../modules.md#gett)\<[`SelectionModelIf`](../interfaces/SelectionModelIf.md)\>

#### Inherited from

[RenderScope](RenderScope.md).[getSelectionModel](RenderScope.md#getselectionmodel)

#### Defined in

[src/lib/table/render-scope.ts:167](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/render-scope.ts#L167)

___

### headerFocus

• `Protected` `Optional` **headerFocus**: [`number`, `number`]

The header cell with the keyboard focus (row, column of the cell's origin) – set by the arrow-up key in the
first body row, see `TableScope`. `undefined`: the focus is in the body ([FocusModelIf](../interfaces/FocusModelIf.md)).

#### Inherited from

[RenderScope](RenderScope.md).[headerFocus](RenderScope.md#headerfocus)

#### Defined in

[src/lib/table/render-scope.ts:225](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/render-scope.ts#L225)

___

### horizontalScrollBarHeight

• `Protected` **horizontalScrollBarHeight**: `number` = `0`

Height of the horizontal scroll bar of [scrollViewport](TableScope.md#scrollviewport) in px, measured in [adjustContainersAndRows](TableScope.md#adjustcontainersandrows).
0 without a horizontal scroll bar and with overlay scroll bars (macOS default, mobile) – they take no space.

#### Inherited from

[RenderScope](RenderScope.md).[horizontalScrollBarHeight](RenderScope.md#horizontalscrollbarheight)

#### Defined in

[src/lib/table/ele-scope.ts:65](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/ele-scope.ts#L65)

___

### hostElement

• `Readonly` **hostElement**: `HTMLDivElement`

#### Inherited from

[RenderScope](RenderScope.md).[hostElement](RenderScope.md#hostelement)

#### Defined in

[src/lib/table/ele-scope.ts:91](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/ele-scope.ts#L91)

___

### hoverColumn

• `Protected` **hoverColumn**: `HTMLDivElement`

#### Inherited from

[RenderScope](RenderScope.md).[hoverColumn](RenderScope.md#hovercolumn)

#### Defined in

[src/lib/table/ele-scope.ts:56](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/ele-scope.ts#L56)

___

### hoverRow

• `Protected` **hoverRow**: `HTMLDivElement`

#### Inherited from

[RenderScope](RenderScope.md).[hoverRow](RenderScope.md#hoverrow)

#### Defined in

[src/lib/table/ele-scope.ts:55](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/ele-scope.ts#L55)

___

### inputHandler

• **inputHandler**: [`InputHandler`](InputHandler.md)

#### Defined in

[src/lib/table/table-scope.ts:180](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/table-scope.ts#L180)

___

### keyEvent

• `Protected` `Optional` **keyEvent**: [`GeKeyEvent`](GeKeyEvent.md)

#### Defined in

[src/lib/table/table-scope.ts:202](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/table-scope.ts#L202)

___

### keyboardModality

• `Protected` **keyboardModality**: `boolean` = `false`

The last input in the table was a key – with `focusFrame: "keyboard"` the focus frame is drawn.

**`Since`**

1.1.115

#### Inherited from

[RenderScope](RenderScope.md).[keyboardModality](RenderScope.md#keyboardmodality)

#### Defined in

[src/lib/table/render-scope.ts:3064](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/render-scope.ts#L3064)

___

### lastFullVisibleRowIndex

• **lastFullVisibleRowIndex**: `number` = `-1`

#### Inherited from

[RenderScope](RenderScope.md).[lastFullVisibleRowIndex](RenderScope.md#lastfullvisiblerowindex)

#### Defined in

[src/lib/table/render-scope.ts:156](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/render-scope.ts#L156)

___

### lastVisibleRowIndex

• **lastVisibleRowIndex**: `number` = `-1`

#### Inherited from

[RenderScope](RenderScope.md).[lastVisibleRowIndex](RenderScope.md#lastvisiblerowindex)

#### Defined in

[src/lib/table/render-scope.ts:154](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/render-scope.ts#L154)

___

### licenseManager

• **licenseManager**: [`LicenseManager`](LicenseManager.md)

#### Defined in

[src/lib/table/table-scope.ts:172](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/table-scope.ts#L172)

___

### listenerAbortController

• `Readonly` **listenerAbortController**: `AbortController`

Signal for all DOM listeners of this table (host element, scroll viewport, window).
[destroy](TableScope.md#destroy) aborts it, which removes every listener at once.

#### Defined in

[src/lib/table/table-scope.ts:177](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/table-scope.ts#L177)

___

### liveAnnouncer

• `Readonly` **liveAnnouncer**: [`LiveAnnouncer`](LiveAnnouncer.md)

The live region of this table: screen readers speak its messages (sorting, filter, copy …).
Use [TableApi.announce](TableApi.md#announce) for own messages.

**`Since`**

1.1.91

#### Defined in

[src/lib/table/table-scope.ts:210](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/table-scope.ts#L210)

___

### loggingActive

• **loggingActive**: `boolean` = `false`

#### Inherited from

[RenderScope](RenderScope.md).[loggingActive](RenderScope.md#loggingactive)

#### Defined in

[src/lib/table/render-scope.ts:160](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/render-scope.ts#L160)

___

### masterDetailService

• `Optional` **masterDetailService**: [`MasterDetailService`](MasterDetailService.md)

Master/detail of this table (detail rows below master rows) – created by [TableScope](TableScope.md) with
`tableOptions.masterDetail`.

**`Since`**

1.1.97

#### Inherited from

[RenderScope](RenderScope.md).[masterDetailService](RenderScope.md#masterdetailservice)

#### Defined in

[src/lib/table/render-scope.ts:269](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/render-scope.ts#L269)

___

### mouseEvent

• `Protected` `Optional` **mouseEvent**: [`GeMouseEvent`](GeMouseEvent.md)

#### Inherited from

[RenderScope](RenderScope.md).[mouseEvent](RenderScope.md#mouseevent)

#### Defined in

[src/lib/table/render-scope.ts:185](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/render-scope.ts#L185)

___

### mouseHandler

• **mouseHandler**: [`MouseHandler`](MouseHandler.md)

#### Defined in

[src/lib/table/table-scope.ts:179](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/table-scope.ts#L179)

___

### pendingContentScroll

• `Protected` `Optional` **pendingContentScroll**: `Object`

Exact content position requested by scrollToPixel() for a capped scroll height (see TableScope).

#### Type declaration

| Name | Type |
| :------ | :------ |
| `contentTop` | `number` |
| `scrollTop` | `number` |

#### Inherited from

[RenderScope](RenderScope.md).[pendingContentScroll](RenderScope.md#pendingcontentscroll)

#### Defined in

[src/lib/table/render-scope.ts:189](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/render-scope.ts#L189)

___

### pixelLimitForFullVisible

• **pixelLimitForFullVisible**: `number` = `5`

#### Inherited from

[RenderScope](RenderScope.md).[pixelLimitForFullVisible](RenderScope.md#pixellimitforfullvisible)

#### Defined in

[src/lib/table/render-scope.ts:159](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/render-scope.ts#L159)

___

### relativeWidthsBase

• `Protected` **relativeWidthsBase**: `number` = `-1`

The width % and weight columns were last computed for (`TableModelIf.setParentWidth`), -1 = unknown.

#### Inherited from

[RenderScope](RenderScope.md).[relativeWidthsBase](RenderScope.md#relativewidthsbase)

#### Defined in

[src/lib/table/render-scope.ts:3079](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/render-scope.ts#L3079)

___

### renderedBodyRows

• `Protected` **renderedBodyRows**: `Object`

The body rows of the last render pass (live data, since 1.1.108): row count, first visible row and the content
offset into it, last (partly) visible row, and whether the view was at the end.

#### Type declaration

| Name | Type |
| :------ | :------ |
| `atEnd` | `boolean` |
| `count` | `number` |
| `first` | `number` |
| `last` | `number` |
| `offset` | `number` |

#### Inherited from

[RenderScope](RenderScope.md).[renderedBodyRows](RenderScope.md#renderedbodyrows)

#### Defined in

[src/lib/table/render-scope.ts:199](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/render-scope.ts#L199)

___

### renderedScrollLeft

• `Protected` **renderedScrollLeft**: `number` = `Number.NaN`

#### Inherited from

[RenderScope](RenderScope.md).[renderedScrollLeft](RenderScope.md#renderedscrollleft)

#### Defined in

[src/lib/table/render-scope.ts:200](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/render-scope.ts#L200)

___

### renderedScrollTop

• `Protected` **renderedScrollTop**: `number` = `Number.NaN`

The scroll position (`scrollTop`, logical `scrollLeft`) of the last render pass – the `scroll` event of a position
that is already rendered (`repaintHard({ py })`, `scrollToPixel()` render it at once) renders nothing.

#### Inherited from

[RenderScope](RenderScope.md).[renderedScrollTop](RenderScope.md#renderedscrolltop)

#### Defined in

[src/lib/table/render-scope.ts:194](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/render-scope.ts#L194)

___

### resizeHandler

• **resizeHandler**: [`ResizeHandler`](ResizeHandler.md)

#### Defined in

[src/lib/table/table-scope.ts:181](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/table-scope.ts#L181)

___

### rowDragService

• `Optional` **rowDragService**: [`RowDragService`](RowDragService.md)

Row drag of this table (drag handles, pointer and keyboard drag) – created by [TableScope](TableScope.md).

**`Since`**

1.1.95

#### Inherited from

[RenderScope](RenderScope.md).[rowDragService](RenderScope.md#rowdragservice)

#### Defined in

[src/lib/table/render-scope.ts:231](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/render-scope.ts#L231)

___

### scrollFactorX

• `Protected` **scrollFactorX**: `number` = `0`

#### Inherited from

[RenderScope](RenderScope.md).[scrollFactorX](RenderScope.md#scrollfactorx)

#### Defined in

[src/lib/table/render-scope.ts:172](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/render-scope.ts#L172)

___

### scrollFactorY

• `Protected` **scrollFactorY**: `number` = `0`

#### Inherited from

[RenderScope](RenderScope.md).[scrollFactorY](RenderScope.md#scrollfactory)

#### Defined in

[src/lib/table/render-scope.ts:171](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/render-scope.ts#L171)

___

### scrollLeft

• `Protected` **scrollLeft**: `number` = `0`

#### Inherited from

[RenderScope](RenderScope.md).[scrollLeft](RenderScope.md#scrollleft)

#### Defined in

[src/lib/table/render-scope.ts:169](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/render-scope.ts#L169)

___

### scrollTop

• `Protected` **scrollTop**: `number` = `0`

#### Inherited from

[RenderScope](RenderScope.md).[scrollTop](RenderScope.md#scrolltop)

#### Defined in

[src/lib/table/ele-scope.ts:59](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/ele-scope.ts#L59)

___

### scrollViewport

• **scrollViewport**: `HTMLDivElement`

#### Inherited from

[RenderScope](RenderScope.md).[scrollViewport](RenderScope.md#scrollviewport)

#### Defined in

[src/lib/table/ele-scope.ts:31](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/ele-scope.ts#L31)

___

### scrollViewportLeft

• `Protected` **scrollViewportLeft**: `number` = `0`

#### Inherited from

[RenderScope](RenderScope.md).[scrollViewportLeft](RenderScope.md#scrollviewportleft)

#### Defined in

[src/lib/table/render-scope.ts:170](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/render-scope.ts#L170)

___

### selectionOrFocusChanged

• `Protected` **selectionOrFocusChanged**: `boolean` = `true`

Selection or focus changed since the last render pass ([TableScope](TableScope.md) sets it in `onSelectionChanged` and
`onFocusChanged`) – see BodyPass.checkCustom.

#### Inherited from

[RenderScope](RenderScope.md).[selectionOrFocusChanged](RenderScope.md#selectionorfocuschanged)

#### Defined in

[src/lib/table/render-scope.ts:305](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/render-scope.ts#L305)

___

### selectionService

• `Protected` **selectionService**: [`SelectionService`](SelectionService.md)

#### Defined in

[src/lib/table/table-scope.ts:201](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/table-scope.ts#L201)

___

### shortcutKeyEvent

• `Optional` **shortcutKeyEvent**: `KeyboardEvent`

The key event the [ShortcutService](ShortcutService.md) is handling right now (`undefined` for `triggerAction`).

**`Since`**

1.1.99

#### Defined in

[src/lib/table/table-scope.ts:251](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/table-scope.ts#L251)

___

### shortcutService

• **shortcutService**: [`ShortcutService`](ShortcutService.md)

#### Defined in

[src/lib/table/table-scope.ts:182](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/table-scope.ts#L182)

___

### sortRequestCount

• **sortRequestCount**: `number` = `0`

Counts the calls of [sortByColumn](TableScope.md#sortbycolumn). The mouse handler compares it around the report of a header click:
an app that sorts in its own `onMouseClicked` handler is not sorted a second time (since 1.1.122).

#### Defined in

[src/lib/table/table-scope.ts:3605](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/table-scope.ts#L3605)

___

### stateService

• `Readonly` **stateService**: [`TableStateService`](TableStateService.md)

Collects, applies, stores and reports the state of this table (column layout, sorting, scroll, tree, checked
and selected rows …). Use [TableApi.getState](TableApi.md#getstate) / [TableApi.applyState](TableApi.md#applystate).

**`Since`**

1.1.92

#### Defined in

[src/lib/table/table-scope.ts:193](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/table-scope.ts#L193)

___

### storeScrollPosStateService

• `Protected` `Optional` **storeScrollPosStateService**: [`StoreStateScrollPosService`](StoreStateScrollPosService.md)

**`Deprecated`**

since 1.1.92 – no longer used, see [TableStateService](TableStateService.md).

#### Inherited from

[RenderScope](RenderScope.md).[storeScrollPosStateService](RenderScope.md#storescrollposstateservice)

#### Defined in

[src/lib/table/render-scope.ts:166](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/render-scope.ts#L166)

___

### storeSortingService

• `Optional` **storeSortingService**: [`StoreStateSortingService`](StoreStateSortingService.md)

**`Deprecated`**

since 1.1.92 – always `undefined`; the state is kept by [stateService](TableScope.md#stateservice).

#### Defined in

[src/lib/table/table-scope.ts:187](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/table-scope.ts#L187)

___

### storeStateCollapsedExpandService

• `Optional` **storeStateCollapsedExpandService**: [`StoreStateCollapsedExpandService`](StoreStateCollapsedExpandService.md)

**`Deprecated`**

since 1.1.92 – always `undefined`; the state is kept by [stateService](TableScope.md#stateservice).

#### Defined in

[src/lib/table/table-scope.ts:185](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/table-scope.ts#L185)

___

### storedColumnWidths

• `Protected` **storedColumnWidths**: `number`[] = `[]`

#### Inherited from

[RenderScope](RenderScope.md).[storedColumnWidths](RenderScope.md#storedcolumnwidths)

#### Defined in

[src/lib/table/render-scope.ts:164](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/render-scope.ts#L164)

___

### tableModel

• `Readonly` **tableModel**: [`TableModelIf`](../interfaces/TableModelIf.md)

#### Inherited from

[RenderScope](RenderScope.md).[tableModel](RenderScope.md#tablemodel)

#### Defined in

[src/lib/table/ele-scope.ts:92](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/ele-scope.ts#L92)

___

### tableOptions

• `Readonly` **tableOptions**: [`TableOptionsIf`](../interfaces/TableOptionsIf.md)

#### Inherited from

[RenderScope](RenderScope.md).[tableOptions](RenderScope.md#tableoptions)

#### Defined in

[src/lib/table/ele-scope.ts:94](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/ele-scope.ts#L94)

___

### tableOverlay

• `Readonly` **tableOverlay**: [`TableOverlay`](TableOverlay.md)

The overlay layer over the body ("Loading…", "No rows to show").

**`Since`**

1.1.92

#### Inherited from

[RenderScope](RenderScope.md).[tableOverlay](RenderScope.md#tableoverlay)

#### Defined in

[src/lib/table/ele-scope.ts:81](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/ele-scope.ts#L81)

___

### tableSheet

• `Optional` **tableSheet**: [`TableSheet`](TableSheet.md)

Cell formulas of this table – created by [TableScope](TableScope.md) with `tableOptions.cellFormulas` (flat bodies).

**`Since`**

1.1.99

#### Inherited from

[RenderScope](RenderScope.md).[tableSheet](RenderScope.md#tablesheet)

#### Defined in

[src/lib/table/render-scope.ts:275](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/render-scope.ts#L275)

___

### tree

• `Protected` **tree**: `boolean` = `false`

#### Inherited from

[RenderScope](RenderScope.md).[tree](RenderScope.md#tree)

#### Defined in

[src/lib/table/render-scope.ts:182](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/render-scope.ts#L182)

___

### undoService

• `Optional` **undoService**: [`UndoService`](UndoService.md)

Undo and redo: records the changes of the write path (only with the option).

**`Since`**

1.1.99

#### Defined in

[src/lib/table/table-scope.ts:249](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/table-scope.ts#L249)

___

### verticalScrollBarWidth

• `Protected` **verticalScrollBarWidth**: `number` = `0`

Width of the vertical scroll bar of [scrollViewport](TableScope.md#scrollviewport) in px (at the end of the rows: right, in right-to-left
on the left), measured in [adjustContainersAndRows](TableScope.md#adjustcontainersandrows). 0 without one and with overlay scroll bars.

#### Inherited from

[RenderScope](RenderScope.md).[verticalScrollBarWidth](RenderScope.md#verticalscrollbarwidth)

#### Defined in

[src/lib/table/ele-scope.ts:71](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/ele-scope.ts#L71)

___

### actionsBlockedWhileLoading

▪ `Static` **actionsBlockedWhileLoading**: (``"COPY_2_CLIPBOARD"`` \| ``"START_EDITING"`` \| ``"TOGGLE_SELECTION"`` \| ``"SELECT_ALL"`` \| ``"DESELECT_ALL"`` \| ``"NAVIGATE_LEFT"`` \| ``"NAVIGATE_RIGHT"`` \| ``"NAVIGATE_UP"`` \| ``"NAVIGATE_DOWN"`` \| ``"NAVIGATE_ROW_START"`` \| ``"NAVIGATE_ROW_END"`` \| ``"NAVIGATE_FIRST_CELL"`` \| ``"NAVIGATE_LAST_CELL"`` \| ``"NAVIGATE_PAGE_UP"`` \| ``"NAVIGATE_PAGE_DOWN"`` \| ``"ACTIVATE_CELL"`` \| ``"MOVE_ROW_UP"`` \| ``"MOVE_ROW_DOWN"`` \| ``"FILL_DOWN"`` \| ``"FILL_RIGHT"`` \| ``"NAVIGATE_NEXT_CELL"`` \| ``"NAVIGATE_PREVIOUS_CELL"`` \| ``"EXTEND_SELECTION_UP"`` \| ``"EXTEND_SELECTION_DOWN"`` \| ``"EXTEND_SELECTION_LEFT"`` \| ``"EXTEND_SELECTION_RIGHT"`` \| ``"EXTEND_SELECTION_ROW_START"`` \| ``"EXTEND_SELECTION_ROW_END"`` \| ``"EXTEND_SELECTION_PAGE_UP"`` \| ``"EXTEND_SELECTION_PAGE_DOWN"`` \| ``"NAVIGATE_DATA_EDGE_UP"`` \| ``"NAVIGATE_DATA_EDGE_DOWN"`` \| ``"NAVIGATE_DATA_EDGE_LEFT"`` \| ``"NAVIGATE_DATA_EDGE_RIGHT"`` \| ``"EXTEND_TO_DATA_EDGE_UP"`` \| ``"EXTEND_TO_DATA_EDGE_DOWN"`` \| ``"EXTEND_TO_DATA_EDGE_LEFT"`` \| ``"EXTEND_TO_DATA_EDGE_RIGHT"`` \| ``"SELECT_ROW"`` \| ``"SELECT_COLUMN"`` \| ``"CLEAR_CELLS"`` \| ``"CLEAR_AND_EDIT"`` \| ``"CUT_2_CLIPBOARD"`` \| ``"PASTE_FROM_CLIPBOARD"`` \| ``"UNDO"`` \| ``"REDO"`` \| ``"FOCUS_COLUMN_FILTER"`` \| ``"OPEN_COLUMN_FILTER_MENU"``)[]

Keyboard actions ignored while a blocking loading overlay is shown ([OverlayOptionsIf.blockInteractionWhileLoading](../interfaces/OverlayOptionsIf.md#blockinteractionwhileloading)).

#### Defined in

[src/lib/table/table-scope.ts:212](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/table-scope.ts#L212)

___

### filterAnnouncementDelayInMs

▪ `Static` **filterAnnouncementDelayInMs**: `number` = `400`

Delay of the "42 rows" announcement after a filter change (typing in a filter field: one announcement).

#### Defined in

[src/lib/table/table-scope.ts:214](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/table-scope.ts#L214)

___

### maxScrollHeightInPx

▪ `Static` **maxScrollHeightInPx**: `number` = `8_000_000`

Maximum height (px) of the scrollable content wrapper. Taller tables are scrolled proportionally
(rendering is based on the scroll factor anyway): browsers clamp element heights (Chrome ~33.5 million px)
and GPU rasterization loses precision long before (1px borders disappear and text jitters beyond
~16.7 million px). 8 million px keep sub-pixel precision.

#### Inherited from

[RenderScope](RenderScope.md).[maxScrollHeightInPx](RenderScope.md#maxscrollheightinpx)

#### Defined in

[src/lib/table/ele-scope.ts:29](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/ele-scope.ts#L29)

## Methods

### activateCell

▸ **activateCell**(`rowIndex`, `columnIndex`, `source`, `originalEvent?`): `boolean`

Reports [EventListenerIf.onCellActivated](../interfaces/EventListenerIf.md#oncellactivated) for a body cell ("open": Enter or double click). Nothing for a
cell outside the body and for an empty tile of a cover grid.

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `rowIndex` | `number` | display row index |
| `columnIndex` | `number` | model column index |
| `source` | [`GeCellActivateSource`](../modules.md#gecellactivatesource) | keyboard, mouse or api |
| `originalEvent?` | `MouseEvent` \| `KeyboardEvent` | the key or mouse event |

#### Returns

`boolean`

true if it was reported

**`Since`**

1.1.115

#### Defined in

[src/lib/table/table-scope.ts:1311](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/table-scope.ts#L1311)

___

### addAndRenderCellDiv

▸ **addAndRenderCellDiv**(`«destructured»`): [`HTMLDivElement`, `undefined` \| `Function`]

#### Parameters

| Name | Type |
| :------ | :------ |
| `«destructured»` | [`ArgsRenderCellDiv`](../interfaces/ArgsRenderCellDiv.md) |

#### Returns

[`HTMLDivElement`, `undefined` \| `Function`]

#### Inherited from

[RenderScope](RenderScope.md).[addAndRenderCellDiv](RenderScope.md#addandrendercelldiv)

#### Defined in

[src/lib/table/render-scope.ts:3147](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/render-scope.ts#L3147)

___

### adjustAfterScrolling

▸ **adjustAfterScrolling**(): `void`

Adjusts the table after scrolling. This method performs various adjustments
to the table's appearance and behavior after a scroll event occurs.

#### Returns

`void`

#### Overrides

[RenderScope](RenderScope.md).[adjustAfterScrolling](RenderScope.md#adjustafterscrolling)

#### Defined in

[src/lib/table/table-scope.ts:3731](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/table-scope.ts#L3731)

___

### adjustArea

▸ **adjustArea**(`areaIdent`, `yStart?`): `void`

Adjusts the layout and positioning of the specified area in the table.
This method is used internally and should not be called directly.

#### Parameters

| Name | Type | Default value | Description |
| :------ | :------ | :------ | :------ |
| `areaIdent` | [`AreaIdent`](../modules.md#areaident) | `undefined` | The identifier of the area to adjust (e.g. header, body, footer). |
| `yStart?` | `number` | `0` | The starting y-position for the layout adjustments. |

#### Returns

`void`

#### Inherited from

[RenderScope](RenderScope.md).[adjustArea](RenderScope.md#adjustarea)

#### Defined in

[src/lib/table/render-scope.ts:1694](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/render-scope.ts#L1694)

___

### adjustBody

▸ **adjustBody**(): `void`

#### Returns

`void`

#### Inherited from

[RenderScope](RenderScope.md).[adjustBody](RenderScope.md#adjustbody)

#### Defined in

[src/lib/table/render-scope.ts:1643](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/render-scope.ts#L1643)

___

### adjustColumnsToRowParent

▸ **adjustColumnsToRowParent**(`params`): `void`

Adjusts the columns to fit the width of the row's parent element.

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `params` | [`ArgsAdjustColumnsToRowParentParams`](../interfaces/ArgsAdjustColumnsToRowParentParams.md) | The parameters for adjusting the columns. |

#### Returns

`void`

#### Inherited from

[RenderScope](RenderScope.md).[adjustColumnsToRowParent](RenderScope.md#adjustcolumnstorowparent)

#### Defined in

[src/lib/table/render-scope.ts:2888](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/render-scope.ts#L2888)

___

### adjustContainersAndRows

▸ **adjustContainersAndRows**(): `void`

Adjusts the containers and rows of the table based on the current state: lays out the areas
([layoutContainers](EleScope.md#layoutcontainers)) and renders the visible rows ([adjustAfterScrolling](EleScope.md#adjustafterscrolling)).

#### Returns

`void`

#### Inherited from

[RenderScope](RenderScope.md).[adjustContainersAndRows](RenderScope.md#adjustcontainersandrows)

#### Defined in

[src/lib/table/ele-scope.ts:372](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/ele-scope.ts#L372)

___

### adjustDetailLayerBounds

▸ **adjustDetailLayerBounds**(`left`, `top`, `width`, `height`): `void`

The detail layer (master/detail) covers the visible body.

#### Parameters

| Name | Type |
| :------ | :------ |
| `left` | `number` |
| `top` | `number` |
| `width` | `number` |
| `height` | `number` |

#### Returns

`void`

**`Since`**

1.1.97

#### Inherited from

[RenderScope](RenderScope.md).[adjustDetailLayerBounds](RenderScope.md#adjustdetaillayerbounds)

#### Defined in

[src/lib/table/render-scope.ts:1561](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/render-scope.ts#L1561)

___

### adjustDraggingColumn

▸ **adjustDraggingColumn**(`mouseMoveEvent`, `sourceColumnIndex`, `firstDraggingRendering`): `void`

Adjusts the dragging column during a mouse move event.

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `mouseMoveEvent` | [`GeMouseEvent`](GeMouseEvent.md) | The mouse move event. |
| `sourceColumnIndex` | `number` | The index of the source column. |
| `firstDraggingRendering` | `boolean` | Indicates if it's the first rendering of the dragging column. |

#### Returns

`void`

#### Inherited from

[RenderScope](RenderScope.md).[adjustDraggingColumn](RenderScope.md#adjustdraggingcolumn)

#### Defined in

[src/lib/table/render-scope.ts:3588](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/render-scope.ts#L3588)

___

### adjustHoverColumns

▸ **adjustHoverColumns**(`mouseMoveEvent`): `void`

Adjusts the position and size of the hover column based on the mouse move event.

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `mouseMoveEvent` | [`GeMouseEvent`](GeMouseEvent.md) | The mouse move event object. |

#### Returns

`void`

#### Inherited from

[RenderScope](RenderScope.md).[adjustHoverColumns](RenderScope.md#adjusthovercolumns)

#### Defined in

[src/lib/table/render-scope.ts:3475](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/render-scope.ts#L3475)

___

### adjustHoverRows

▸ **adjustHoverRows**(`mouseMoveEvent`): `void`

Adjusts the position and size of the hover row based on the mouse move event.

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `mouseMoveEvent` | [`GeMouseEvent`](GeMouseEvent.md) | The mouse move event. |

#### Returns

`void`

#### Inherited from

[RenderScope](RenderScope.md).[adjustHoverRows](RenderScope.md#adjusthoverrows)

#### Defined in

[src/lib/table/render-scope.ts:3423](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/render-scope.ts#L3423)

___

### adjustRelativeColumnWidthsToScrollBar

▸ **adjustRelativeColumnWidthsToScrollBar**(): `void`

% and weight columns share the width next to the vertical scroll bar. The bar appears (or disappears) only after
the rows are laid out – the first layout, rows added or removed, a filter: then the columns were computed for the
wrong width – too wide by the width of the bar, so a horizontal scroll bar appeared and covered the last row. Here
they are computed again (once – the flag stops a second pass) with the width that is available now.

#### Returns

`void`

#### Inherited from

[RenderScope](RenderScope.md).[adjustRelativeColumnWidthsToScrollBar](RenderScope.md#adjustrelativecolumnwidthstoscrollbar)

#### Defined in

[src/lib/table/render-scope.ts:989](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/render-scope.ts#L989)

___

### adjustRowNumberColumnWidth

▸ **adjustRowNumberColumnWidth**(): `boolean`

Fits the width of a leading row number column ([RowNumberColumnDef](RowNumberColumnDef.md)) to its largest number. Cheap on every
render pass: only the text of the largest number is compared; it is measured (canvas) only when it changed.

#### Returns

`boolean`

true if the width changed (the containers must be adjusted)

**`Since`**

1.1.93

#### Inherited from

[RenderScope](RenderScope.md).[adjustRowNumberColumnWidth](RenderScope.md#adjustrownumbercolumnwidth)

#### Defined in

[src/lib/table/render-scope.ts:3090](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/render-scope.ts#L3090)

___

### afterRenderPass

▸ **afterRenderPass**(): `void`

Called at the end of every render pass (scroll, repaint). [TableScope](TableScope.md) marks the scroll position of the
table state as changed here (stored and reported debounced, see [TableStateService](TableStateService.md)).

#### Returns

`void`

**`Since`**

1.1.92

#### Overrides

[RenderScope](RenderScope.md).[afterRenderPass](RenderScope.md#afterrenderpass)

#### Defined in

[src/lib/table/table-scope.ts:3324](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/table-scope.ts#L3324)

___

### afterRowsMoved

▸ **afterRowsMoved**(): `void`

Called after rows were moved in the body model (row drag, [TableApi.moveRows](TableApi.md#moverows)): drops derived values
(totals, „Show values as“) and forgets a sort function of `tableApi.sort(fn)` – the moved order wins.
The caller repaints.

#### Returns

`void`

**`Since`**

1.1.95

#### Defined in

[src/lib/table/table-scope.ts:1075](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/table-scope.ts#L1075)

___

### announce

▸ **announce**(`text`, `delayInMs?`): `void`

Speaks a message to screen reader users (polite live region, see [LiveAnnouncer](LiveAnnouncer.md)).

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `text` | `string` | plain text, e.g. "Orders loaded" |
| `delayInMs?` | `number` | wait before the text is written (default [LiveAnnouncer.defaultDelayInMs](LiveAnnouncer.md#defaultdelayinms)) |

#### Returns

`void`

**`Since`**

1.1.91

#### Defined in

[src/lib/table/table-scope.ts:1087](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/table-scope.ts#L1087)

___

### announceCopied

▸ **announceCopied**(`_text?`): `void`

"12 cells copied" – the selected cells of the shown columns (without a selection: the focused cell).

#### Parameters

| Name | Type |
| :------ | :------ |
| `_text?` | `string` |

#### Returns

`void`

#### Defined in

[src/lib/table/table-scope.ts:1159](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/table-scope.ts#L1159)

___

### appendRows

▸ **appendRows**\<`T`\>(`rows`, `options?`): ``false`` \| [`AppendRowsResultIf`](../interfaces/AppendRowsResultIf.md)

Live data (since 1.1.108): appends rows to an [AreaModelObjectArray](AreaModelObjectArray.md) body in place – filter and sort order
only for the new rows, optional ring buffer – moves selection, focus and anchor along, keeps the first visible row
or follows the end, and renders once (not at all if only rows behind the visible ones came in).
See [TableApi.appendRows](TableApi.md#appendrows).

#### Type parameters

| Name |
| :------ |
| `T` |

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `rows` | `T`[] | the new rows |
| `options?` | [`AppendRowsOptionsIf`](../interfaces/AppendRowsOptionsIf.md) | follow mode, ring buffer |

#### Returns

``false`` \| [`AppendRowsResultIf`](../interfaces/AppendRowsResultIf.md)

what changed; false (with a warning) for other bodies (tree, row groups,
  pivot, spreadsheet, cell formulas)

#### Defined in

[src/lib/table/table-scope.ts:4233](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/table-scope.ts#L4233)

___

### applyCellAria

▸ **applyCellAria**(`cell`, `areaIdent`, `areaModel`, `rowIndex`, `columnIndex`): [`number`, `number`]

`role`, `aria-colindex`, spans and `aria-sort` of a cell.

#### Parameters

| Name | Type |
| :------ | :------ |
| `cell` | `HTMLDivElement` |
| `areaIdent` | [`AreaIdent`](../modules.md#areaident) |
| `areaModel` | [`AreaModelIf`](../interfaces/AreaModelIf.md) |
| `rowIndex` | `number` |
| `columnIndex` | `number` |

#### Returns

[`number`, `number`]

rowspan and colspan of the cell (≥ 1)

#### Inherited from

[RenderScope](RenderScope.md).[applyCellAria](RenderScope.md#applycellaria)

#### Defined in

[src/lib/table/render-scope.ts:2552](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/render-scope.ts#L2552)

___

### applyCellChanges

▸ **applyCellChanges**(`changes`, `source?`, `opts?`): [`CellChangeIf`](../interfaces/CellChangeIf.md)\<`any`\>[]

The one place that changes body cells (editor, fill handle, batch commit, [TableApi.applyCellChanges](TableApi.md#applycellchanges)):
skips cells that are not editable (`editable`, calculated columns without `valueSetter`, group/pivot rows),
applies `editInputPipe` and [ColumnDefIf.validate](../interfaces/ColumnDefIf.md#validate), then writes – or, in a batch edit, marks the values as
pending. Writing reports **one** `onModelChanged` with all cells; derived values (totals, calculated columns) are
recomputed and the table repaints.

#### Parameters

| Name | Type | Default value | Description |
| :------ | :------ | :------ | :------ |
| `changes` | [`CellValueChangeIf`](../interfaces/CellValueChangeIf.md)[] | `undefined` | cells and values (column as index or property) |
| `source?` | [`CellChangeSource`](../modules.md#cellchangesource) | `'api'` | reported in the event |
| `opts` | `Object` | `{}` | - |
| `opts.undoable?` | `boolean` | `undefined` | - |

#### Returns

[`CellChangeIf`](../interfaces/CellChangeIf.md)\<`any`\>[]

the written (or, in a batch edit, newly pending) cells

**`Since`**

1.1.96

#### Defined in

[src/lib/table/table-scope.ts:1796](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/table-scope.ts#L1796)

___

### applyCssClasses

▸ **applyCssClasses**(`ele`, `cssClasses?`): `void`

Applies CSS classes to an HTML element.

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `ele` | `HTMLDivElement` | The HTML element to which CSS classes will be applied. |
| `cssClasses` | `Object` | An object containing CSS class names as keys and boolean values indicating whether to apply or remove the class. |

#### Returns

`void`

#### Inherited from

[RenderScope](RenderScope.md).[applyCssClasses](RenderScope.md#applycssclasses)

#### Defined in

[src/lib/table/render-scope.ts:3371](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/render-scope.ts#L3371)

___

### applyFilterFunction

▸ **applyFilterFunction**(`predictFn`, `clearSelection?`, `repaintNow?`, `keepHorizontalScroll?`): `void`

Runs one filter pass with `predictFn`, re-applies sorting, invalidates aggregates, updates height/scroll wrapper
and optionally repaints and announces the row count. Used by [externalFilterChanged](TableScope.md#externalfilterchanged) and
[ColumnFilterService](ColumnFilterService.md). `keepHorizontalScroll` (column filters) scrolls to the first row only.

#### Parameters

| Name | Type | Default value |
| :------ | :------ | :------ |
| `predictFn` | [`FilterFunction`](../modules.md#filterfunction)\<`any`\> | `undefined` |
| `clearSelection` | `boolean` | `true` |
| `repaintNow` | `boolean` | `true` |
| `keepHorizontalScroll` | `boolean` | `false` |

#### Returns

`void`

**`Since`**

1.1.114

#### Defined in

[src/lib/table/table-scope.ts:3385](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/table-scope.ts#L3385)

___

### applyRowAria

▸ **applyRowAria**(`rowDiv`, `areaIdent`, `areaModel`, `rowIndex`, `rowState?`): `void`

`role="row"` and `aria-rowindex`; body rows of a tree: level, position, expanded; row selection: selected.

#### Parameters

| Name | Type | Default value |
| :------ | :------ | :------ |
| `rowDiv` | `HTMLDivElement` | `undefined` |
| `areaIdent` | [`AreaIdent`](../modules.md#areaident) | `undefined` |
| `areaModel` | [`AreaModelIf`](../interfaces/AreaModelIf.md) | `undefined` |
| `rowIndex` | `number` | `undefined` |
| `rowState` | `boolean` | `true` |

#### Returns

`void`

#### Inherited from

[RenderScope](RenderScope.md).[applyRowAria](RenderScope.md#applyrowaria)

#### Defined in

[src/lib/table/render-scope.ts:2461](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/render-scope.ts#L2461)

___

### applySortItems

▸ **applySortItems**(`sortItems`): `void`

Sorts the body by the given items (first = primary key) and sets the header icons – used to apply a stored
state. Does not repaint.

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `sortItems` | [`SortItem`](SortItem.md)[] | column index and sort state per sorted column; `[]` only clears the icons |

#### Returns

`void`

**`Since`**

1.1.92

#### Defined in

[src/lib/table/table-scope.ts:4384](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/table-scope.ts#L4384)

___

### autoResizeColumn

▸ **autoResizeColumn**(`column`): `undefined` \| `number`

Fits the width of one column to its content ([TableApi.autoResizeColumn](TableApi.md#autoresizecolumn)). No event.

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `column` | `string` \| `number` \| [`ColumnDefIf`](../interfaces/ColumnDefIf.md) | index, property or column definition |

#### Returns

`undefined` \| `number`

the width set, `undefined` for an unknown column, a row number column or
         `resizable: false`

**`Since`**

1.1.110

#### Defined in

[src/lib/table/table-scope.ts:4077](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/table-scope.ts#L4077)

___

### autoResizeColumnByUser

▸ **autoResizeColumnByUser**(`columnIndex`, `originalEvent?`): `boolean`

A double click on the resize handle: fits the width (if allowed) and reports start and end with source
`"dblclick"`. Called by the [MouseHandler](MouseHandler.md).

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `columnIndex` | `number` | the column of the handle |
| `originalEvent?` | `Event` | the double click |

#### Returns

`boolean`

true if the width was fitted

**`Since`**

1.1.110

#### Defined in

[src/lib/table/table-scope.ts:4098](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/table-scope.ts#L4098)

___

### autoResizeColumns

▸ **autoResizeColumns**(`recalcWrappers?`): `void`

#### Parameters

| Name | Type | Default value |
| :------ | :------ | :------ |
| `recalcWrappers` | `boolean` | `true` |

#### Returns

`void`

#### Defined in

[src/lib/table/table-scope.ts:4197](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/table-scope.ts#L4197)

___

### beforeRenderPass

▸ **beforeRenderPass**(): `void`

A grid of tiles: the focus follows the **item**. Before a render pass draws the focus, the focused cell is
compared with the remembered item (O(1)); only if another item sits there now (sorted, filtered, another number
of tiles per row, new items) the item is searched once. An item that is gone hands the focus to the tile at its
old index (the last item if there is none; no items: no focus).

#### Returns

`void`

#### Overrides

[RenderScope](RenderScope.md).[beforeRenderPass](RenderScope.md#beforerenderpass)

#### Defined in

[src/lib/table/table-scope.ts:1434](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/table-scope.ts#L1434)

___

### calcAutoColumnWidths

▸ **calcAutoColumnWidths**(): `number`[]

Calculates a width per column that fits the widest text of header, body and footer.

The text is measured with the font and padding of a rendered cell label (canvas `measureText`),
so dates, numbers and long names are no longer cut off. The body is scanned once by character length and only the
longest candidates per column are measured. Body rows: all up to [ColumnAutoWidthOptionsIf.maxRows](../interfaces/ColumnAutoWidthOptionsIf.md#maxrows)
(10 000), above only the rows drawn now (since 1.1.110 – before, millions of rows froze the page).
Without a canvas (e.g. in tests) it falls back to 8 px per character.

#### Returns

`number`[]

one width in px per column (at least 50 px)

#### Defined in

[src/lib/table/table-scope.ts:4005](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/table-scope.ts#L4005)

___

### canFocusBodyCell

▸ **canFocusBodyCell**(`rowIndex`, `columnIndex`): `boolean`

False for a body cell that must not get the focus: an empty tile behind the last item of a grid of tiles.

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `rowIndex` | `number` | display row index |
| `columnIndex` | `number` | model column index |

#### Returns

`boolean`

true for every cell of a normal table

**`Since`**

1.1.115

#### Defined in

[src/lib/table/table-scope.ts:1343](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/table-scope.ts#L1343)

___

### canStartEditing

▸ **canStartEditing**(): `boolean`

True if a new editor may open now: no header focus, no blocking overlay, no running drag or fill.

#### Returns

`boolean`

**`Since`**

1.1.99

#### Defined in

[src/lib/table/table-scope.ts:629](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/table-scope.ts#L629)

___

### cancelColumnDrag

▸ **cancelColumnDrag**(`originalEvent?`): `void`

Cancels a running column drag like Escape ([TableApi.cancelColumnDrag](TableApi.md#cancelcolumndrag)): the old width resp. order is back,
the end is reported with type `"cancel"`. Without a running drag nothing happens.

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `originalEvent?` | `Event` | the key event (Escape) |

#### Returns

`void`

**`Since`**

1.1.110

#### Defined in

[src/lib/table/table-scope.ts:2839](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/table-scope.ts#L2839)

___

### cancelEditing

▸ **cancelEditing**(`editor?`): `void`

Closes the cell editor without changing the model (Escape in the editor).

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `editor?` | `HTMLInputElement` \| `HTMLSelectElement` \| `HTMLTextAreaElement` | the editor element: its value is reset first, so the blur caused by closing does not commit the typed text ("change" event) |

#### Returns

`void`

#### Defined in

[src/lib/table/table-scope.ts:1732](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/table-scope.ts#L1732)

___

### cancelPendingRepaint

▸ **cancelPendingRepaint**(): `boolean`

Cancels a repaint scheduled by [debounceRepaint](TableScope.md#debouncerepaint).

#### Returns

`boolean`

true if a repaint was pending

#### Defined in

[src/lib/table/table-scope.ts:3286](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/table-scope.ts#L3286)

___

### checkForScrollPosSaving

▸ **checkForScrollPosSaving**(): `void`

Marks the scroll position as changed (it is stored with the table state, see [TableStateService](TableStateService.md)).

#### Returns

`void`

**`Deprecated`**

since 1.1.92 – the table does this after every render pass.

#### Inherited from

[RenderScope](RenderScope.md).[checkForScrollPosSaving](RenderScope.md#checkforscrollpossaving)

#### Defined in

[src/lib/table/render-scope.ts:1237](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/render-scope.ts#L1237)

___

### checkPastedValue

▸ **checkPastedValue**(`rowIndex`, `columnIndex`, `value`, `raw`): `undefined` \| `string`

The message of the column's `validate` for a value that would be pasted, `undefined` if it is valid.

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `rowIndex` | `number` | display row |
| `columnIndex` | `number` | model column |
| `value` | `unknown` | the value |
| `raw` | `boolean` | true: without `editInputPipe` |

#### Returns

`undefined` \| `string`

the message

**`Since`**

1.1.99

#### Defined in

[src/lib/table/table-scope.ts:1966](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/table-scope.ts#L1966)

___

### clearCells

▸ **clearCells**(`ranges?`): `number`

Clears body cells (Delete in Excel-style editing): editable cells get `ColumnDef.emptyValue` (default
`EditingOptionsIf.emptyValue`, `""`), cells that are already empty are left alone; **one** `onModelChanged` with
the source `"clear"`. Without `ranges`: the selected cells, or the focused cell.

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `ranges?` | [`CellRange`](CellRange.md)[] | body ranges (display indices) |

#### Returns

`number`

the number of cleared cells; `-1` if more than `maxClearCells`

**`Since`**

1.1.99

#### Defined in

[src/lib/table/table-scope.ts:806](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/table-scope.ts#L806)

___

### clearColumnFilters

▸ **clearColumnFilters**(): `void`

See [TableApi.clearColumnFilters](TableApi.md#clearcolumnfilters).

#### Returns

`void`

**`Since`**

1.1.114

#### Defined in

[src/lib/table/table-scope.ts:3455](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/table-scope.ts#L3455)

___

### clearHeaderFocusForFilterRow

▸ **clearHeaderFocusForFilterRow**(): `void`

Clears a lingering header focus ring when the user focuses a filter row input.

#### Returns

`void`

**`Since`**

1.1.114

#### Defined in

[src/lib/table/table-scope.ts:3556](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/table-scope.ts#L3556)

___

### clearSelection

▸ **clearSelection**(`rerender?`): `void`

Clears the selection in the component.

#### Parameters

| Name | Type | Default value | Description |
| :------ | :------ | :------ | :------ |
| `rerender` | `boolean` | `false` | Indicates whether to rerender the component after clearing the selection. Default value is false. |

#### Returns

`void`

#### Inherited from

[RenderScope](RenderScope.md).[clearSelection](RenderScope.md#clearselection)

#### Defined in

[src/lib/table/render-scope.ts:656](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/render-scope.ts#L656)

___

### clientXToHostX

▸ **clientXToHostX**(`clientX`): `number`

A client x coordinate (e.g. `PointerEvent.clientX`) as x in the host from the start of its padding box – the
coordinates in which the table positions everything (right-to-left: from the right edge).

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `clientX` | `number` | x in client (viewport) coordinates |

#### Returns

`number`

px from the start

**`Since`**

1.1.98

#### Inherited from

[RenderScope](RenderScope.md).[clientXToHostX](RenderScope.md#clientxtohostx)

#### Defined in

[src/lib/table/ele-scope.ts:263](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/ele-scope.ts#L263)

___

### commitCellEditor

▸ **commitCellEditor**(`cells`, `value`, `deferRepaint`): `Object`

Writes the value of the editor above the cell (Excel-style editing): into one cell, or – Ctrl/⌘+Enter – into
several; batch edit: marks it. Used by [CellEditorService](CellEditorService.md).

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `cells` | [`number`, `number`][] | display row and model column per cell |
| `value` | `unknown` | the editor value (it runs through `editInputPipe` and `validate`) |
| `deferRepaint` | `boolean` | repaint after the current mouse click |

#### Returns

`Object`

what happened

| Name | Type |
| :------ | :------ |
| `invalid` | `number` |
| `message?` | `string` |
| `written` | `number` |

**`Since`**

1.1.99

#### Defined in

[src/lib/table/table-scope.ts:842](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/table-scope.ts#L842)

___

### contextmenu

▸ **contextmenu**(`mouseMoveEvent`): `void`

Triggers the context menu event based on the mouse move event.

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `mouseMoveEvent` | [`GeMouseEvent`](GeMouseEvent.md) | The mouse move event object. |

#### Returns

`void`

#### Defined in

[src/lib/table/table-scope.ts:3048](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/table-scope.ts#L3048)

___

### createGeMouseEvent

▸ **createGeMouseEvent**(`mouseEvent`): [`GeMouseEvent`](GeMouseEvent.md)

Creates a GeMouseEvent object based on a MouseEvent.

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `mouseEvent` | `MouseEvent` | The MouseEvent object to create the GeMouseEvent from. |

#### Returns

[`GeMouseEvent`](GeMouseEvent.md)

- The created GeMouseEvent object.

#### Defined in

[src/lib/table/table-scope.ts:2651](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/table-scope.ts#L2651)

___

### createGeMouseEventForCell

▸ **createGeMouseEventForCell**(`mouseEvent`, `cell`): [`GeMouseEvent`](GeMouseEvent.md)

Creates a GeMouseEvent for a given cell – used when the cell element of a mouse event is gone (a render replaced
it between mousedown and mouseup, see [MouseHandler](MouseHandler.md)) and the cell is known from the mousedown.

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `mouseEvent` | `MouseEvent` | the original browser event |
| `cell` | `Object` | area, side, row and column of the cell, and the action of the pressed element |
| `cell.action` | ``null`` \| `string` | - |
| `cell.areaIdent?` | [`AreaIdent`](../modules.md#areaident) | - |
| `cell.columnIndex` | `number` | - |
| `cell.rowIndex` | `number` | - |
| `cell.sideIdent?` | [`SideIdent`](../modules.md#sideident) | - |

#### Returns

[`GeMouseEvent`](GeMouseEvent.md)

the event with row/column positions of the cell

**`Since`**

1.1.108

#### Defined in

[src/lib/table/table-scope.ts:2675](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/table-scope.ts#L2675)

___

### debounce

▸ **debounce**(`fn`, `delay?`): `void`

#### Parameters

| Name | Type | Default value |
| :------ | :------ | :------ |
| `fn` | () => `void` | `undefined` |
| `delay` | `number` | `1000` |

#### Returns

`void`

#### Inherited from

[RenderScope](RenderScope.md).[debounce](RenderScope.md#debounce)

#### Defined in

[src/lib/table/render-scope.ts:3570](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/render-scope.ts#L3570)

___

### debounceRepaint

▸ **debounceRepaint**(`keepRows?`): `void`

Repaints a moment later (1 ms): after the events of the current mouse click (a repaint replaces cells – the
browser would send `click`/`dblclick` to a removed element).

#### Parameters

| Name | Type | Default value | Description |
| :------ | :------ | :------ | :------ |
| `keepRows?` | `boolean` | `false` | true: only selection, focus or the focus frame changed – rows whose selection and focus are the same keep their cells ([renderKeepingRows](TableScope.md#renderkeepingrows), since 1.1.120). false: data may have changed, every cell is built; until then also a scroll step builds every cell. |

#### Returns

`void`

#### Defined in

[src/lib/table/table-scope.ts:3266](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/table-scope.ts#L3266)

___

### destroy

▸ **destroy**(): `void`

Releases the table: removes all DOM listeners (host element, scroll viewport, window resize),
stops the resize observer, unregisters from the selection and focus model, calls the cleanup
functions of all cell renderers and clears the host element.

Call it before you create a new `TableScope` for the same host element (e.g. when a framework
wrapper receives a new table model) or when the table is removed from the page.
Calling it twice is harmless.

#### Returns

`void`

**`Example`**

```ts
const scope = new TableScope(hostDiv, tableModel, new SimpleDomService(), new TableOptions(), new EventAdapter());
scope.firstInit();
// later, e.g. when a new model arrives:
scope.destroy();
new TableScope(hostDiv, newTableModel, new SimpleDomService(), new TableOptions(), new EventAdapter()).firstInit();
```

#### Defined in

[src/lib/table/table-scope.ts:2477](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/table-scope.ts#L2477)

___

### disposeRendering

▸ **disposeRendering**(): `void`

Cancels a pending debounced rendering and calls all renderer cleanup functions
(e.g. unmounts framework components rendered into cells). Used by [TableScope.destroy](TableScope.md#destroy).

#### Returns

`void`

#### Inherited from

[RenderScope](RenderScope.md).[disposeRendering](RenderScope.md#disposerendering)

#### Defined in

[src/lib/table/render-scope.ts:3552](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/render-scope.ts#L3552)

___

### drawBigCell

▸ **drawBigCell**(`range`, `xStart`, `yStart`, `areaModel`, `parentDiv`, `sideIdent`): `void`

Draws big cells (rowspan and or colspan) in body/center

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `range` | [`CellRange`](CellRange.md) | CellRange |
| `xStart` | `number` | X position in pixel for top left corner |
| `yStart` | `number` | Y position in pixel for top left corner |
| `areaModel` | [`AreaModelIf`](../interfaces/AreaModelIf.md) | AreaModelIf |
| `parentDiv` | `HTMLDivElement` | Parent div as HTMLDivElement |
| `sideIdent` | [`SideIdent`](../modules.md#sideident) | SideIdent (west,center,east) |

#### Returns

`void`

#### Inherited from

[RenderScope](RenderScope.md).[drawBigCell](RenderScope.md#drawbigcell)

#### Defined in

[src/lib/table/render-scope.ts:2762](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/render-scope.ts#L2762)

___

### ensureColumnIsVisible

▸ **ensureColumnIsVisible**(`columnIndex`): `boolean`

Ensures that a column of the scrollable center area is fully visible by scrolling horizontally if necessary –
the counterpart of [ensureRowIsVisible](TableScope.md#ensurerowisvisible). A column left of the viewport becomes the first visible column,
a column right of it the last one (a column wider than the viewport: the first). The vertical position is kept.

Fixed west/east columns are always visible: nothing to do.

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `columnIndex` | `number` | model column index (west + center + east) |

#### Returns

`boolean`

true if the table was scrolled, false if the column was already visible (or is fixed / hidden / out of range)

**`Example`**

```ts
tableScope.ensureColumnIsVisible(12);
```

#### Defined in

[src/lib/table/table-scope.ts:4487](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/table-scope.ts#L4487)

___

### ensureRowIsVisible

▸ **ensureRowIsVisible**(`rowIndex`): `boolean`

Ensures that a specific row is visible in the viewport by scrolling if necessary.
This method checks if the target row is within the currently visible range and
adjusts the scroll position if it's not visible.

The method performs the following:
1. Checks if the row is above the current viewport (before first visible row)
2. Checks if the row is below the current viewport (after last visible row)
3. Scrolls to make the row visible if needed – vertically only, the horizontal position is kept

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `rowIndex` | `number` | The index of the row to make visible |

#### Returns

`boolean`

Returns true if scrolling was needed and performed, false if the row was already visible

**`Example`**

```ts
// Ensure row 5 is visible in the viewport
tableScope.ensureRowIsVisible(5);
```

**`Throws`**

Implicitly may throw if rowIndex is not a number or if required properties are undefined

**`See`**

 - [scrollToIndex](TableScope.md#scrolltoindex) - The underlying method used for scrolling
 - [getDisplayedRowCount](TableScope.md#getdisplayedrowcount) - Related method for getting visible row count

#### Defined in

[src/lib/table/table-scope.ts:4441](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/table-scope.ts#L4441)

___

### externalFilterChanged

▸ **externalFilterChanged**(`clearSelection?`): `void`

Updates the table (repaint) when an external filter is changed.

#### Parameters

| Name | Type | Default value | Description |
| :------ | :------ | :------ | :------ |
| `clearSelection` | `boolean` | `true` | Indicates whether to clear the selection model or not. Default value is true. |

#### Returns

`void`

#### Defined in

[src/lib/table/table-scope.ts:3427](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/table-scope.ts#L3427)

___

### fillRange

▸ **fillRange**(`source`, `direction`, `count`, `mode?`, `selectAfter?`): `number`

Fills cells next to a range (fill handle, Ctrl/⌘+D, [TableApi.fillRange](TableApi.md#fillrange)): computes the values
([computeFillChanges](../modules.md#computefillchanges), shown values – a batch edit's pending values count), writes them with
[applyCellChanges](TableScope.md#applycellchanges) and selects source and filled cells.

#### Parameters

| Name | Type | Default value | Description |
| :------ | :------ | :------ | :------ |
| `source` | [`CellRange`](CellRange.md) | `undefined` | the source range (body display indices) |
| `direction` | [`FillDirection`](../modules.md#filldirection) | `undefined` | down, up, right or left |
| `count` | `number` | `undefined` | rows or columns to fill (clamped to the table) |
| `mode?` | [`FillMode`](../modules.md#fillmode) | `'auto'` | series or copy |
| `selectAfter?` | [`CellRange`](CellRange.md) | `undefined` | the selection afterwards (default: source and filled cells) |

#### Returns

`number`

the number of filled (or, in a batch edit, marked) cells; `-1` if refused (too many cells)

**`Since`**

1.1.96

#### Defined in

[src/lib/table/table-scope.ts:2258](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/table-scope.ts#L2258)

___

### findRowOfImportantRowspanCell

▸ **findRowOfImportantRowspanCell**(`areaModel`, `rowIndex`, `colIndex`): `number`

Finds the row index of an important rowspan cell in a given area model.

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `areaModel` | [`AreaModelIf`](../interfaces/AreaModelIf.md) | The area model to search in. |
| `rowIndex` | `number` | The current row index. |
| `colIndex` | `number` | The current column index. |

#### Returns

`number`

- The row index of the important rowspan cell, or -1 if not found.

#### Inherited from

[RenderScope](RenderScope.md).[findRowOfImportantRowspanCell](RenderScope.md#findrowofimportantrowspancell)

#### Defined in

[src/lib/table/render-scope.ts:2867](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/render-scope.ts#L2867)

___

### firstInit

▸ **firstInit**(): [`TableScope`](TableScope.md)

Initializes the table. Called by the table component.

#### Returns

[`TableScope`](TableScope.md)

This instance of the table scope.

**`Function`**

firstInit

**`Memberof`**

TableScope

#### Defined in

[src/lib/table/table-scope.ts:2435](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/table-scope.ts#L2435)

___

### focusBodyFromFilterRow

▸ **focusBodyFromFilterRow**(`columnIndex`): `void`

Moves keyboard focus from a filter row input down to the first visible body row in that column.

#### Parameters

| Name | Type |
| :------ | :------ |
| `columnIndex` | `number` |

#### Returns

`void`

**`Since`**

1.1.114

#### Defined in

[src/lib/table/table-scope.ts:3573](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/table-scope.ts#L3573)

___

### focusDetailMaster

▸ **focusDetailMaster**(`rowIndex`): `void`

#### Parameters

| Name | Type |
| :------ | :------ |
| `rowIndex` | `number` |

#### Returns

`void`

#### Defined in

[src/lib/table/table-scope.ts:2629](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/table-scope.ts#L2629)

___

### focusHeaderFromFilterRow

▸ **focusHeaderFromFilterRow**(`columnIndex`): `void`

Moves keyboard focus from a filter row input up to the column's lowest header cell.

#### Parameters

| Name | Type |
| :------ | :------ |
| `columnIndex` | `number` |

#### Returns

`void`

**`Since`**

1.1.114

#### Defined in

[src/lib/table/table-scope.ts:3564](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/table-scope.ts#L3564)

___

### focusModel

▸ **focusModel**(): `undefined` \| [`FocusModelIf`](../interfaces/FocusModelIf.md)

Retrieves the focus model.

#### Returns

`undefined` \| [`FocusModelIf`](../interfaces/FocusModelIf.md)

The focus model if it exists, or undefined otherwise.

#### Defined in

[src/lib/table/table-scope.ts:3855](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/table-scope.ts#L3855)

___

### getActiveBodyCell

▸ **getActiveBodyCell**(): `undefined` \| [`number`, `number`]

The body cell with the keyboard focus, `undefined` if there is none (or the header has the focus).

#### Returns

`undefined` \| [`number`, `number`]

**`Since`**

1.1.99

#### Defined in

[src/lib/table/table-scope.ts:650](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/table-scope.ts#L650)

___

### getActiveSortComparator

▸ **getActiveSortComparator**(): `undefined` \| (`a`: `unknown`, `b`: `unknown`) => `number`

The order new rows are sorted in: the last `sort(fn)`, otherwise the columns with a sort state.

#### Returns

`undefined` \| (`a`: `unknown`, `b`: `unknown`) => `number`

#### Defined in

[src/lib/table/table-scope.ts:4275](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/table-scope.ts#L4275)

___

### getApi

▸ **getApi**(): [`TableApi`](TableApi.md)

Retrieves the TableApi object.

#### Returns

[`TableApi`](TableApi.md)

The TableApi object.

#### Defined in

[src/lib/table/table-scope.ts:2422](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/table-scope.ts#L2422)

___

### getArea

▸ **getArea**(`areaIdent`, `sideIdent`): [`DivScope`](../modules.md#divscope)

Retrieves the specified area from the grid layout.

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `areaIdent` | [`AreaIdent`](../modules.md#areaident) | The identifier for the area ('header', 'body', or 'footer'). |
| `sideIdent` | [`SideIdent`](../modules.md#sideident) | The identifier for the side of the area ('west', 'center', or 'east'). |

#### Returns

[`DivScope`](../modules.md#divscope)

- The requested area element.

**`Throws`**

- If the area identifier or side identifier is incorrect.

#### Inherited from

[RenderScope](RenderScope.md).[getArea](RenderScope.md#getarea)

#### Defined in

[src/lib/table/render-scope.ts:1516](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/render-scope.ts#L1516)

___

### getAreaAndSideIdentByAttr

▸ **getAreaAndSideIdentByAttr**(`srcElement`): [`undefined` \| [`AreaIdent`](../modules.md#areaident), `undefined` \| [`SideIdent`](../modules.md#sideident)]

#### Parameters

| Name | Type |
| :------ | :------ |
| `srcElement` | `HTMLElement` |

#### Returns

[`undefined` \| [`AreaIdent`](../modules.md#areaident), `undefined` \| [`SideIdent`](../modules.md#sideident)]

#### Inherited from

[RenderScope](RenderScope.md).[getAreaAndSideIdentByAttr](RenderScope.md#getareaandsideidentbyattr)

#### Defined in

[src/lib/table/render-scope.ts:1496](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/render-scope.ts#L1496)

___

### getAreaChild

▸ **getAreaChild**(`area`, `side`): `HTMLDivElement`

The element that holds the rows of an area (`DivScope.child`).

#### Parameters

| Name | Type |
| :------ | :------ |
| `area` | [`AreaIdent`](../modules.md#areaident) |
| `side` | [`SideIdent`](../modules.md#sideident) |

#### Returns

`HTMLDivElement`

#### Inherited from

[RenderScope](RenderScope.md).[getAreaChild](RenderScope.md#getareachild)

#### Defined in

[src/lib/table/ele-scope.ts:356](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/ele-scope.ts#L356)

___

### getAriaGridInfo

▸ **getAriaGridInfo**(): [`AriaGridInfo`](AriaGridInfo.md)

Row and column numbers for screen readers of the current render pass (computed at its start).

#### Returns

[`AriaGridInfo`](AriaGridInfo.md)

the counts

**`Since`**

1.1.91

#### Inherited from

[RenderScope](RenderScope.md).[getAriaGridInfo](RenderScope.md#getariagridinfo)

#### Defined in

[src/lib/table/render-scope.ts:2453](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/render-scope.ts#L2453)

___

### getAvailableColumnWidth

▸ **getAvailableColumnWidth**(`hostWidth?`): `number`

The width that % and weight columns share: host width minus the fixed west columns and a vertical scroll bar.

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `hostWidth?` | `number` | the width of the host element (default: its current client width) |

#### Returns

`number`

the width in px (0 if the host has no width yet, e.g. while it is hidden)

#### Inherited from

[RenderScope](RenderScope.md).[getAvailableColumnWidth](RenderScope.md#getavailablecolumnwidth)

#### Defined in

[src/lib/table/render-scope.ts:1029](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/render-scope.ts#L1029)

___

### getBodyCellAtHostPoint

▸ **getBodyCellAtHostPoint**(`x`, `y`): [`number`, `number`]

The body cell at a point in host coordinates, clamped to the body (a point above the body = row 0, right of the
columns = the last column …) – computed, not read from the DOM.

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `x` | `number` | x relative to the host's padding box |
| `y` | `number` | y relative to the host's padding box |

#### Returns

[`number`, `number`]

row and column index, `[-1, -1]` without rows or columns

**`Since`**

1.1.96

#### Inherited from

[RenderScope](RenderScope.md).[getBodyCellAtHostPoint](RenderScope.md#getbodycellathostpoint)

#### Defined in

[src/lib/table/render-scope.ts:435](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/render-scope.ts#L435)

___

### getBodyCellRectInHost

▸ **getBodyCellRectInHost**(`rowIndex`, `columnIndex`): `Object`

The rectangle of a body cell in host coordinates (relative to the padding box of the host) – computed from the
row and column positions, also for cells that are not rendered – and the visible part of its area (`clip…`: the
body between header and footer, horizontally the fixed west/east area or the scrollable center).

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `rowIndex` | `number` | display index |
| `columnIndex` | `number` | model index |

#### Returns

`Object`

the geometry

| Name | Type |
| :------ | :------ |
| `clipBottom` | `number` |
| `clipLeft` | `number` |
| `clipRight` | `number` |
| `clipTop` | `number` |
| `height` | `number` |
| `left` | `number` |
| `top` | `number` |
| `width` | `number` |

**`Since`**

1.1.96

#### Inherited from

[RenderScope](RenderScope.md).[getBodyCellRectInHost](RenderScope.md#getbodycellrectinhost)

#### Defined in

[src/lib/table/render-scope.ts:393](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/render-scope.ts#L393)

___

### getBodyContentHeight

▸ **getBodyContentHeight**(): `number`

The model's content height plus the heights of open detail rows (master/detail).

#### Returns

`number`

px

**`Since`**

1.1.97

#### Inherited from

[RenderScope](RenderScope.md).[getBodyContentHeight](RenderScope.md#getbodycontentheight)

#### Defined in

[src/lib/table/render-scope.ts:1571](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/render-scope.ts#L1571)

___

### getBodyRowIndexAtY

▸ **getBodyRowIndexAtY**(`contentY`): `number`

The body row at a content position (a position in an open detail row belongs to its master row). Above the rows:
0, below: the last row, without rows: -1.

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `contentY` | `number` | px from the top of the first body row |

#### Returns

`number`

display index

**`Since`**

1.1.97

#### Inherited from

[RenderScope](RenderScope.md).[getBodyRowIndexAtY](RenderScope.md#getbodyrowindexaty)

#### Defined in

[src/lib/table/render-scope.ts:554](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/render-scope.ts#L554)

___

### getBodyRowLayout

▸ **getBodyRowLayout**(): [`RowLayout`](RowLayout.md)

The positions of the body rows: prefix sums of the row heights (O(log n) lookups also for variable heights) plus
the heights of open detail rows. Built lazily – again after [invalidateRowLayout](TableScope.md#invalidaterowlayout), a new body model or
another row count.

#### Returns

[`RowLayout`](RowLayout.md)

the layout of the body rows

**`Since`**

1.1.97

#### Inherited from

[RenderScope](RenderScope.md).[getBodyRowLayout](RenderScope.md#getbodyrowlayout)

#### Defined in

[src/lib/table/render-scope.ts:482](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/render-scope.ts#L482)

___

### getBodyRowTop

▸ **getBodyRowTop**(`rowIndex`): `number`

The top of a body row in content pixels – from the row layout of the table ([getBodyRowLayout](TableScope.md#getbodyrowlayout): the heights
the rows are drawn with, plus the open detail rows above it). Since 1.1.107 always from the layout (before: without
detail rows from [AreaModelIf.getYPosByRowIndex](../interfaces/AreaModelIf.md#getyposbyrowindex), which an area model with its own `getRowHeight()` could
get wrong – `scrollToIndex()` landed beside the row). O(1) for constant heights, otherwise after one O(n) build.

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `rowIndex` | `number` | display index |

#### Returns

`number`

px from the top of the first body row

**`Since`**

1.1.97

#### Inherited from

[RenderScope](RenderScope.md).[getBodyRowTop](RenderScope.md#getbodyrowtop)

#### Defined in

[src/lib/table/render-scope.ts:541](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/render-scope.ts#L541)

___

### getBodyViewport

▸ **getBodyViewport**(): `Object`

The visible body in client (viewport) coordinates – including fixed west/east columns, without the scroll bar –
and the content pixels scrolled out at its top. Row drag computes the row under the pointer with it.

#### Returns

`Object`

the geometry

| Name | Type |
| :------ | :------ |
| `contentScrollTop` | `number` |
| `height` | `number` |
| `left` | `number` |
| `top` | `number` |
| `width` | `number` |

**`Since`**

1.1.95

#### Inherited from

[RenderScope](RenderScope.md).[getBodyViewport](RenderScope.md#getbodyviewport)

#### Defined in

[src/lib/table/render-scope.ts:371](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/render-scope.ts#L371)

___

### getCellInput

▸ **getCellInput**(`rowIndex`, `columnIndex`): `unknown`

The input of a body cell – what was typed: the formula text of a cell formula (`"=B2*C2"`), otherwise the value
([AreaModelIf.getInputValueAt](../interfaces/AreaModelIf.md#getinputvalueat)). Editor, undo and the batch edit use it.

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `rowIndex` | `number` | display row |
| `columnIndex` | `number` | model column |

#### Returns

`unknown`

the input

**`Since`**

1.1.99

#### Defined in

[src/lib/table/table-scope.ts:1982](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/table-scope.ts#L1982)

___

### getCheckboxAriaLabel

▸ **getCheckboxAriaLabel**(`areaIdent`, `rowIndex`): `string`

Name of a row checkbox: "Select row 5" (body) resp. "Select all rows" (header).

#### Parameters

| Name | Type |
| :------ | :------ |
| `areaIdent` | [`AreaIdent`](../modules.md#areaident) |
| `rowIndex` | `number` |

#### Returns

`string`

#### Inherited from

[RenderScope](RenderScope.md).[getCheckboxAriaLabel](RenderScope.md#getcheckboxarialabel)

#### Defined in

[src/lib/table/render-scope.ts:2691](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/render-scope.ts#L2691)

___

### getClipboardService

▸ **getClipboardService**(): [`ClipboardService`](ClipboardService.md)

The clipboard service for the API ([TableApi.pasteText](TableApi.md#pastetext), [TableApi.getSelectionAsText](TableApi.md#getselectionastext)): the one of
the option, otherwise one with the defaults that does not listen to keys or events.

#### Returns

[`ClipboardService`](ClipboardService.md)

the service

**`Since`**

1.1.99

#### Defined in

[src/lib/table/table-scope.ts:2142](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/table-scope.ts#L2142)

___

### getColumnAriaLabel

▸ **getColumnAriaLabel**(`columnIndex`): `string`

The label of a column for screen readers: the header label of its column definition, otherwise the text of the
lowest header row, otherwise the property.

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `columnIndex` | `number` | model column index |

#### Returns

`string`

e.g. "Total"

**`Since`**

1.1.91

#### Inherited from

[RenderScope](RenderScope.md).[getColumnAriaLabel](RenderScope.md#getcolumnarialabel)

#### Defined in

[src/lib/table/render-scope.ts:2673](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/render-scope.ts#L2673)

___

### getColumnFilter

▸ **getColumnFilter**(`column`): `undefined` \| [`ColumnFilterIf`](../interfaces/ColumnFilterIf.md)

See [TableApi.getColumnFilter](TableApi.md#getcolumnfilter).

#### Parameters

| Name | Type |
| :------ | :------ |
| `column` | `string` \| `number` \| [`ColumnDefIf`](../interfaces/ColumnDefIf.md) |

#### Returns

`undefined` \| [`ColumnFilterIf`](../interfaces/ColumnFilterIf.md)

**`Since`**

1.1.114

#### Defined in

[src/lib/table/table-scope.ts:3440](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/table-scope.ts#L3440)

___

### getColumnFilters

▸ **getColumnFilters**(): [`ColumnFiltersMap`](../modules.md#columnfiltersmap)

See [TableApi.getColumnFilters](TableApi.md#getcolumnfilters).

#### Returns

[`ColumnFiltersMap`](../modules.md#columnfiltersmap)

**`Since`**

1.1.114

#### Defined in

[src/lib/table/table-scope.ts:3445](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/table-scope.ts#L3445)

___

### getColumnLeftInHost

▸ **getColumnLeftInHost**(`columnIndex`, `columnLeft`): `number`

The x position of a column relative to the host element: fixed west and east columns do not scroll.

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `columnIndex` | `number` | model index of the column |
| `columnLeft` | `number` | x position of the column over all columns (`getXPosByColumnIndex`) |

#### Returns

`number`

the left position in px

#### Inherited from

[RenderScope](RenderScope.md).[getColumnLeftInHost](RenderScope.md#getcolumnleftinhost)

#### Defined in

[src/lib/table/render-scope.ts:3500](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/render-scope.ts#L3500)

___

### getColumnSortTrigger

▸ **getColumnSortTrigger**(): [`ColumnSortTrigger`](../modules.md#columnsorttrigger)

What sorts a column with the mouse ([TableOptionsIf.columnSortTrigger](../interfaces/TableOptionsIf.md#columnsorttrigger)); options without the member
(an own object) sort on a click.

#### Returns

[`ColumnSortTrigger`](../modules.md#columnsorttrigger)

"click", "doubleClick" or "none"

**`Since`**

1.1.122

#### Inherited from

[RenderScope](RenderScope.md).[getColumnSortTrigger](RenderScope.md#getcolumnsorttrigger)

#### Defined in

[src/lib/table/render-scope.ts:2504](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/render-scope.ts#L2504)

___

### getColumnWidths

▸ **getColumnWidths**(`startIndex`, `endIndex`): `number`[]

Retrieves the column widths of a table within a specified range.

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `startIndex` | `number` | The index of the first column to retrieve the width of. |
| `endIndex` | `number` | The index of the last column to retrieve the width of. |

#### Returns

`number`[]

An array containing the widths of the columns within the specified range.

#### Inherited from

[RenderScope](RenderScope.md).[getColumnWidths](RenderScope.md#getcolumnwidths)

#### Defined in

[src/lib/table/render-scope.ts:3392](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/render-scope.ts#L3392)

___

### getContentScrollLeft

▸ **getContentScrollLeft**(): `number`

Content pixels of the center columns scrolled out on the left – the offset that is actually rendered
(see adjustColumnsToRowParent), the horizontal counterpart of `contentScrollTop`.

#### Returns

`number`

#### Inherited from

[RenderScope](RenderScope.md).[getContentScrollLeft](RenderScope.md#getcontentscrollleft)

#### Defined in

[src/lib/table/render-scope.ts:3520](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/render-scope.ts#L3520)

___

### getContentScrollRangeY

▸ **getContentScrollRangeY**(): `number`

Scrollable range of the content in content pixels (content height minus visible body height).

#### Returns

`number`

#### Inherited from

[RenderScope](RenderScope.md).[getContentScrollRangeY](RenderScope.md#getcontentscrollrangey)

#### Defined in

[src/lib/table/render-scope.ts:1577](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/render-scope.ts#L1577)

___

### getCopyValue

▸ **getCopyValue**(`rowIndex`, `columnIndex`): `unknown`

The value of a cell for a copy inside the table: a formula cell gives a CopiedFormula.

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `rowIndex` | `number` | display row |
| `columnIndex` | `number` | model column |

#### Returns

`unknown`

the value

**`Since`**

1.1.99

#### Defined in

[src/lib/table/table-scope.ts:2052](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/table-scope.ts#L2052)

___

### getCoverGridFill

▸ **getCoverGridFill**(): `undefined` \| [`CoverGridFillOptionsIf`](../interfaces/CoverGridFillOptionsIf.md)

The settings of a cover grid that fills the width – a copy, `undefined` if it is off or the body is no cover grid.

#### Returns

`undefined` \| [`CoverGridFillOptionsIf`](../interfaces/CoverGridFillOptionsIf.md)

the settings

**`Since`**

1.1.117

#### Defined in

[src/lib/table/table-scope.ts:3165](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/table-scope.ts#L3165)

___

### getDisplayedRowCount

▸ **getDisplayedRowCount**(): `number`

#### Returns

`number`

#### Inherited from

[RenderScope](RenderScope.md).[getDisplayedRowCount](RenderScope.md#getdisplayedrowcount)

#### Defined in

[src/lib/table/render-scope.ts:1478](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/render-scope.ts#L1478)

___

### getDomService

▸ **getDomService**(): [`ConvenienceDomService`](ConvenienceDomService.md)

The DOM service of this table (all DOM access of the table goes through it).

#### Returns

[`ConvenienceDomService`](ConvenienceDomService.md)

the service

**`Since`**

1.1.95

#### Inherited from

[RenderScope](RenderScope.md).[getDomService](RenderScope.md#getdomservice)

#### Defined in

[src/lib/table/render-scope.ts:360](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/render-scope.ts#L360)

___

### getEditTexts

▸ **getEditTexts**(): `Required`\<`Pick`\<[`AriaTextsIf`](../interfaces/AriaTextsIf.md), ``"cellsFilled"`` \| ``"fillTooLarge"`` \| ``"pendingChanges"`` \| ``"changesCommitted"`` \| ``"changesDiscarded"`` \| ``"commitBlocked"`` \| ``"invalidValue"``\>\>

The texts of fill and batch edit with defaults (an own [AriaTextsIf](../interfaces/AriaTextsIf.md) implementation may lack them).

#### Returns

`Required`\<`Pick`\<[`AriaTextsIf`](../interfaces/AriaTextsIf.md), ``"cellsFilled"`` \| ``"fillTooLarge"`` \| ``"pendingChanges"`` \| ``"changesCommitted"`` \| ``"changesDiscarded"`` \| ``"commitBlocked"`` \| ``"invalidValue"``\>\>

the texts

**`Since`**

1.1.96

#### Defined in

[src/lib/table/table-scope.ts:2402](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/table-scope.ts#L2402)

___

### getEditingOptions

▸ **getEditingOptions**(): `undefined` \| [`EditingOptionsIf`](../interfaces/EditingOptionsIf.md)

The options of Excel-style editing ([TableOptionsIf.editing](../interfaces/TableOptionsIf.md#editing)), `undefined` if it is off.

#### Returns

`undefined` \| [`EditingOptionsIf`](../interfaces/EditingOptionsIf.md)

complete options

**`Since`**

1.1.99

#### Defined in

[src/lib/table/table-scope.ts:549](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/table-scope.ts#L549)

___

### getEffectiveFilterFunction

▸ **getEffectiveFilterFunction**(): `undefined` \| [`FilterFunction`](../modules.md#filterfunction)\<`any`\>

Returns the effective filter predicate combining `tableOptions.externalFilterFunction` and active column filters
via AND (returns `externalFilterFunction` unchanged when no column filters are active).

#### Returns

`undefined` \| [`FilterFunction`](../modules.md#filterfunction)\<`any`\>

**`Since`**

1.1.114

#### Defined in

[src/lib/table/table-scope.ts:3374](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/table-scope.ts#L3374)

___

### getEventListener

▸ **getEventListener**(): [`EventListenerIf`](../interfaces/EventListenerIf.md)

The event listener of this table (the one given to the constructor, or an empty [EventAdapter](EventAdapter.md)).

#### Returns

[`EventListenerIf`](../interfaces/EventListenerIf.md)

the listener

**`Since`**

1.1.95

#### Defined in

[src/lib/table/table-scope.ts:1064](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/table-scope.ts#L1064)

___

### getFillHandleOptions

▸ **getFillHandleOptions**(): `undefined` \| [`FillHandleOptionsIf`](../interfaces/FillHandleOptionsIf.md)

The options of the fill handle, `undefined` if it is off ([TableOptionsIf.fillHandle](../interfaces/TableOptionsIf.md#fillhandle)).

#### Returns

`undefined` \| [`FillHandleOptionsIf`](../interfaces/FillHandleOptionsIf.md)

complete options

**`Since`**

1.1.96

#### Defined in

[src/lib/table/table-scope.ts:2241](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/table-scope.ts#L2241)

___

### getFillSourceRange

▸ **getFillSourceRange**(): `undefined` \| [`CellRange`](CellRange.md)

The last selected range, clamped to the body (`undefined` without one).

#### Returns

`undefined` \| [`CellRange`](CellRange.md)

#### Defined in

[src/lib/table/table-scope.ts:2330](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/table-scope.ts#L2330)

___

### getFilterRowCount

▸ **getFilterRowCount**(): `number`

Number of visible persistent filter rows (0 without filter row; overridden in [TableScope](TableScope.md)).

#### Returns

`number`

**`Since`**

1.1.114

#### Overrides

[RenderScope](RenderScope.md).[getFilterRowCount](RenderScope.md#getfilterrowcount)

#### Defined in

[src/lib/table/table-scope.ts:3469](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/table-scope.ts#L3469)

___

### getFirstDataColumnIndex

▸ **getFirstDataColumnIndex**(): `number`

Index of the first column that is not a row number column: 1 behind a [RowNumberColumnDef](RowNumberColumnDef.md), otherwise 0.
The checkbox of `showCheckboxWihoutExtraColumn` and the tree arrow are bound to it.

#### Returns

`number`

0 or 1

**`Since`**

1.1.93

#### Inherited from

[RenderScope](RenderScope.md).[getFirstDataColumnIndex](RenderScope.md#getfirstdatacolumnindex)

#### Defined in

[src/lib/table/render-scope.ts:3034](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/render-scope.ts#L3034)

___

### getFirstFullVisibleRowIndex

▸ **getFirstFullVisibleRowIndex**(): `number`

#### Returns

`number`

#### Inherited from

[RenderScope](RenderScope.md).[getFirstFullVisibleRowIndex](RenderScope.md#getfirstfullvisiblerowindex)

#### Defined in

[src/lib/table/render-scope.ts:1470](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/render-scope.ts#L1470)

___

### getFirstVisibleRowIndex

▸ **getFirstVisibleRowIndex**(): `number`

#### Returns

`number`

#### Inherited from

[RenderScope](RenderScope.md).[getFirstVisibleRowIndex](RenderScope.md#getfirstvisiblerowindex)

#### Defined in

[src/lib/table/render-scope.ts:1462](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/render-scope.ts#L1462)

___

### getFixedBodyAreaElements

▸ **getFixedBodyAreaElements**(): `HTMLDivElement`[]

The parent divs of the fixed body areas (west, east) – they lie above the scroll viewport, not inside it.

#### Returns

`HTMLDivElement`[]

west and east body area

**`Since`**

1.1.118

#### Inherited from

[RenderScope](RenderScope.md).[getFixedBodyAreaElements](RenderScope.md#getfixedbodyareaelements)

#### Defined in

[src/lib/table/ele-scope.ts:630](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/ele-scope.ts#L630)

___

### getFormulaErrorText

▸ **getFormulaErrorText**(`message`): `string`

The announcement of a stored formula with a syntax error (`AriaTextsIf.formulaError`).

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `message` | `string` | the parser's message |

#### Returns

`string`

the text

**`Since`**

1.1.99

#### Defined in

[src/lib/table/table-scope.ts:2011](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/table-scope.ts#L2011)

___

### getHeaderExtraHeight

▸ **getHeaderExtraHeight**(): `number`

Extra height reserved below the header rows (e.g. persistent filter row) for [TableModel.recalcPadding](TableModel.md#recalcpadding).

#### Returns

`number`

**`Since`**

1.1.114

#### Defined in

[src/lib/table/table-scope.ts:3465](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/table-scope.ts#L3465)

___

### getHeaderFocus

▸ **getHeaderFocus**(): `undefined` \| [`number`, `number`]

The header cell with the keyboard focus (arrow up in the first body row moves the focus into the header).

#### Returns

`undefined` \| [`number`, `number`]

header row and column index of the cell, `undefined` if the focus is in the body

**`Since`**

1.1.91

#### Defined in

[src/lib/table/table-scope.ts:1203](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/table-scope.ts#L1203)

___

### getInCellEditorCell

▸ **getInCellEditorCell**(): `undefined` \| [`number`, `number`]

The cell of the open editor inside a cell (`getEditRenderer`, the way before Excel-style editing).

#### Returns

`undefined` \| [`number`, `number`]

display row and model column, `undefined` without such an editor

**`Since`**

1.1.99

#### Inherited from

[RenderScope](RenderScope.md).[getInCellEditorCell](RenderScope.md#getincelleditorcell)

#### Defined in

[src/lib/table/render-scope.ts:583](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/render-scope.ts#L583)

___

### getLastFullVisibleRowIndex

▸ **getLastFullVisibleRowIndex**(): `number`

#### Returns

`number`

#### Inherited from

[RenderScope](RenderScope.md).[getLastFullVisibleRowIndex](RenderScope.md#getlastfullvisiblerowindex)

#### Defined in

[src/lib/table/render-scope.ts:1474](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/render-scope.ts#L1474)

___

### getLastVisibleRowIndex

▸ **getLastVisibleRowIndex**(): `number`

#### Returns

`number`

#### Inherited from

[RenderScope](RenderScope.md).[getLastVisibleRowIndex](RenderScope.md#getlastvisiblerowindex)

#### Defined in

[src/lib/table/render-scope.ts:1466](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/render-scope.ts#L1466)

___

### getLayoutHeight

▸ **getLayoutHeight**(): `number`

The height the table lays out header, body and footer in: the host height minus a horizontal scroll bar that
takes space (see [horizontalScrollBarHeight](TableScope.md#horizontalscrollbarheight)).

#### Returns

`number`

px

**`Since`**

1.1.104

#### Inherited from

[RenderScope](RenderScope.md).[getLayoutHeight](RenderScope.md#getlayoutheight)

#### Defined in

[src/lib/table/ele-scope.ts:546](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/ele-scope.ts#L546)

___

### getLayoutWidth

▸ **getLayoutWidth**(): `number`

The width the table lays out header, body and footer in: the host width minus a vertical scroll bar that takes
space (see [verticalScrollBarWidth](TableScope.md#verticalscrollbarwidth)). A logical width – in right-to-left the bar is on the left.

#### Returns

`number`

px

**`Since`**

1.1.104

#### Inherited from

[RenderScope](RenderScope.md).[getLayoutWidth](RenderScope.md#getlayoutwidth)

#### Defined in

[src/lib/table/ele-scope.ts:557](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/ele-scope.ts#L557)

___

### getMouseEventTarget

▸ **getMouseEventTarget**(`evt`): ``null`` \| `EventTarget`

The element a mouse event belongs to – usually `evt.target`. The scroll viewport lies above the footer areas (its
horizontal scroll bar must stay usable), so a mouse event on a footer cell arrives at the viewport: then the footer
element below the mouse pointer is returned (not on the scroll bar itself).

A target that a render replaced meanwhile (an event handled in a later animation frame – a drag frame, the end of a
drag – while live data renders) is resolved again at the pointer position: its `data-row-index` would be the index
of an earlier render (since 1.1.112).

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `evt` | `MouseEvent` | a mouse event on the host element |

#### Returns

``null`` \| `EventTarget`

the target element

#### Defined in

[src/lib/table/table-scope.ts:2707](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/table-scope.ts#L2707)

___

### getNextSortState

▸ **getNextSortState**(`columnDef`): [`SortState`](../modules.md#sortstate)

The sort state the next click on the header of a column leads to (also Enter and
[TableApi.sortByColumn](TableApi.md#sortbycolumn) without a state): the state behind the current one in
[ColumnDefIf.sortStatesOrder](../interfaces/ColumnDefIf.md#sortstatesorder) resp. [TableOptionsIf.sortOrder](../interfaces/TableOptionsIf.md#sortorder).

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `columnDef` | [`ColumnDefIf`](../interfaces/ColumnDefIf.md) | the column |

#### Returns

[`SortState`](../modules.md#sortstate)

"asc", "desc" or "" (unsorted)

**`Since`**

1.1.122

#### Inherited from

[RenderScope](RenderScope.md).[getNextSortState](RenderScope.md#getnextsortstate)

#### Defined in

[src/lib/table/render-scope.ts:2517](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/render-scope.ts#L2517)

___

### getNumberByAttr

▸ **getNumberByAttr**(`srcElement`, `key`): `number`

Returns a number value extracted from the specified attribute of the source element.

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `srcElement` | `HTMLElement` | The source element from which to extract the attribute value. |
| `key` | `string` | The attribute key to extract the value from. |

#### Returns

`number`

- The extracted number value, or -1 if the attribute was not found or not a valid number.

#### Inherited from

[RenderScope](RenderScope.md).[getNumberByAttr](RenderScope.md#getnumberbyattr)

#### Defined in

[src/lib/table/render-scope.ts:1660](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/render-scope.ts#L1660)

___

### getOverlayState

▸ **getOverlayState**(): [`GeOverlayKind`](../modules.md#geoverlaykind)

The overlay shown now (see [TableApi.getOverlayState](TableApi.md#getoverlaystate)).

#### Returns

[`GeOverlayKind`](../modules.md#geoverlaykind)

**`Since`**

1.1.92

#### Defined in

[src/lib/table/table-scope.ts:1127](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/table-scope.ts#L1127)

___

### getRowHeights

▸ **getRowHeights**(`startIndex`, `endIndex`, `areaModel`): `number`[]

Retrieves the heights of rows within a specified range.

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `startIndex` | `number` | The index of the first row in the range. |
| `endIndex` | `number` | The index of the last row in the range. |
| `areaModel` | [`AreaModelIf`](../interfaces/AreaModelIf.md) | The area model. |

#### Returns

`number`[]

- An array containing the heights of the rows within the specified range.

#### Inherited from

[RenderScope](RenderScope.md).[getRowHeights](RenderScope.md#getrowheights)

#### Defined in

[src/lib/table/render-scope.ts:3408](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/render-scope.ts#L3408)

___

### getScrollLeftForColumnIndex

▸ **getScrollLeftForColumnIndex**(`columnIndex`): `number`

The horizontal scroll position (`scrollLeft` of the scroll viewport) that shows a column as the first column of
the scrollable center area, clamped to the scroll range.
A fixed west column returns 0 (start); fixed east columns and indices outside the columns return the current position.

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `columnIndex` | `number` | model column index (west + center + east) |

#### Returns

`number`

scrollLeft in scroll bar pixels

#### Defined in

[src/lib/table/table-scope.ts:3706](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/table-scope.ts#L3706)

___

### getScrollerRangeY

▸ **getScrollerRangeY**(): `number`

Scrollable range of the scroll viewport in scroll bar pixels.

#### Returns

`number`

#### Inherited from

[RenderScope](RenderScope.md).[getScrollerRangeY](RenderScope.md#getscrollerrangey)

#### Defined in

[src/lib/table/render-scope.ts:1582](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/render-scope.ts#L1582)

___

### getScrollerToContentRatioY

▸ **getScrollerToContentRatioY**(): `number`

Scroll bar pixels per content pixel: 1, below 1 for a capped scroll height ([isScrollHeightCapped](TableScope.md#isscrollheightcapped)).

#### Returns

`number`

the factor for `scrollTop` changes

**`Since`**

1.1.95

#### Inherited from

[RenderScope](RenderScope.md).[getScrollerToContentRatioY](RenderScope.md#getscrollertocontentratioy)

#### Defined in

[src/lib/table/render-scope.ts:564](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/render-scope.ts#L564)

___

### getSelectedBodyCells

▸ **getSelectedBodyCells**(`maxCells`): `undefined` \| [`number`, `number`][]

The selected body cells (shown columns, inside the table) – `undefined` if there are more than `maxCells`.

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `maxCells` | `number` | upper limit |

#### Returns

`undefined` \| [`number`, `number`][]

row and column per cell; none without selection

**`Since`**

1.1.99

#### Defined in

[src/lib/table/table-scope.ts:753](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/table-scope.ts#L753)

___

### getSheetTexts

▸ **getSheetTexts**(): `Required`\<`Pick`\<[`AriaTextsIf`](../interfaces/AriaTextsIf.md), ``"editingStarted"`` \| ``"readOnlyCell"`` \| ``"cellsCleared"`` \| ``"clearTooLarge"`` \| ``"rangeSelected"`` \| ``"rowSelected"`` \| ``"columnSelected"`` \| ``"gridEditingHint"`` \| ``"cellsPasted"`` \| ``"pasteTooLarge"`` \| ``"copyTooLarge"`` \| ``"cutMarked"`` \| ``"copiedLastRangeOnly"``\>\>

The texts of Excel-style editing (own functions of `tableOptions.ariaTexts`, otherwise English).

#### Returns

`Required`\<`Pick`\<[`AriaTextsIf`](../interfaces/AriaTextsIf.md), ``"editingStarted"`` \| ``"readOnlyCell"`` \| ``"cellsCleared"`` \| ``"clearTooLarge"`` \| ``"rangeSelected"`` \| ``"rowSelected"`` \| ``"columnSelected"`` \| ``"gridEditingHint"`` \| ``"cellsPasted"`` \| ``"pasteTooLarge"`` \| ``"copyTooLarge"`` \| ``"cutMarked"`` \| ``"copiedLastRangeOnly"``\>\>

**`Since`**

1.1.99

#### Defined in

[src/lib/table/table-scope.ts:873](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/table-scope.ts#L873)

___

### getShortcutLayers

▸ **getShortcutLayers**(`mac`): [`ShortcutActionIdMapping`](../modules.md#shortcutactionidmapping)[]

Shortcut layers of switched-on features, applied over the system mapping (see [ShortcutService](ShortcutService.md)).

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `mac` | `boolean` | macOS keys |

#### Returns

[`ShortcutActionIdMapping`](../modules.md#shortcutactionidmapping)[]

the layers (none without Excel-style editing)

**`Since`**

1.1.99

#### Defined in

[src/lib/table/table-scope.ts:560](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/table-scope.ts#L560)

___

### getShownCellValue

▸ **getShownCellValue**(`rowIndex`, `columnIndex`): `unknown`

The value a body cell shows: a pending value of a batch edit, otherwise the model value – with cell formulas the
input ([getCellInput](TableScope.md#getcellinput): the formula text for the editor).

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `rowIndex` | `number` | display row index |
| `columnIndex` | `number` | model column index |

#### Returns

`unknown`

the value

**`Since`**

1.1.99

#### Defined in

[src/lib/table/table-scope.ts:643](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/table-scope.ts#L643)

___

### getStringByAttr

▸ **getStringByAttr**(`srcElement`, `key`): `string`

Retrieves the value of the specified attribute from the nearest ancestor element that has the attribute.

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `srcElement` | `HTMLElement` | The source element from which to start searching for the nearest ancestor element. |
| `key` | `string` | The name of the attribute to retrieve. |

#### Returns

`string`

The value of the specified attribute, or an empty string if the attribute is not found.

#### Inherited from

[RenderScope](RenderScope.md).[getStringByAttr](RenderScope.md#getstringbyattr)

#### Defined in

[src/lib/table/render-scope.ts:1677](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/render-scope.ts#L1677)

___

### getTileLayout

▸ **getTileLayout**(): `undefined` \| [`TileLayoutIf`](../interfaces/TileLayoutIf.md)

The tiles of the body if its cells are one sequence of items ([AreaModelIf.getTileLayout](../interfaces/AreaModelIf.md#gettilelayout), e.g. a cover
grid) – `undefined` for a normal table.

#### Returns

`undefined` \| [`TileLayoutIf`](../interfaces/TileLayoutIf.md)

the layout

**`Since`**

1.1.115

#### Defined in

[src/lib/table/table-scope.ts:1331](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/table-scope.ts#L1331)

___

### getTreeArrowColumnIndex

▸ **getTreeArrowColumnIndex**(): `number`

Retrieves the column index of the tree arrow column in the table.

#### Returns

`number`

The column index of the tree arrow column: the first data column (0, behind a row number
               column 1), one more with a visible row checkbox column.

#### Inherited from

[RenderScope](RenderScope.md).[getTreeArrowColumnIndex](RenderScope.md#gettreearrowcolumnindex)

#### Defined in

[src/lib/table/render-scope.ts:3015](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/render-scope.ts#L3015)

___

### getTypedCellValue

▸ **getTypedCellValue**(`rowIndex`, `columnIndex`): `unknown`

The value of a body cell to choose an editor or convert pasted text by: the result of a formula cell (a number
stays a number when overwritten), otherwise [getShownCellValue](TableScope.md#getshowncellvalue).

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `rowIndex` | `number` | display row |
| `columnIndex` | `number` | model column |

#### Returns

`unknown`

the value

**`Since`**

1.1.99

#### Defined in

[src/lib/table/table-scope.ts:1998](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/table-scope.ts#L1998)

___

### getUndoOptions

▸ **getUndoOptions**(): `undefined` \| [`UndoOptionsIf`](../interfaces/UndoOptionsIf.md)

The options of undo and redo ([TableOptionsIf.undo](../interfaces/TableOptionsIf.md#undo)), `undefined` if it is off.

#### Returns

`undefined` \| [`UndoOptionsIf`](../interfaces/UndoOptionsIf.md)

**`Since`**

1.1.99

#### Defined in

[src/lib/table/table-scope.ts:2067](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/table-scope.ts#L2067)

___

### getUndoTexts

▸ **getUndoTexts**(): `Required`\<`Pick`\<[`AriaTextsIf`](../interfaces/AriaTextsIf.md), ``"undone"`` \| ``"redone"`` \| ``"nothingToUndo"`` \| ``"nothingToRedo"`` \| ``"undoSkipped"`` \| ``"undoHistoryCleared"``\>\>

The texts of undo and redo (own functions of `tableOptions.ariaTexts`, otherwise English).

#### Returns

`Required`\<`Pick`\<[`AriaTextsIf`](../interfaces/AriaTextsIf.md), ``"undone"`` \| ``"redone"`` \| ``"nothingToUndo"`` \| ``"nothingToRedo"`` \| ``"undoSkipped"`` \| ``"undoHistoryCleared"``\>\>

**`Since`**

1.1.99

#### Defined in

[src/lib/table/table-scope.ts:2105](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/table-scope.ts#L2105)

___

### getViewportScrollLeft

▸ **getViewportScrollLeft**(): `number`

The horizontal scroll position of the body as distance from the **start** (≥ 0) – `scrollLeft`, in
right-to-left `-scrollLeft`.

#### Returns

`number`

px

**`Since`**

1.1.98

#### Inherited from

[RenderScope](RenderScope.md).[getViewportScrollLeft](RenderScope.md#getviewportscrollleft)

#### Defined in

[src/lib/table/ele-scope.ts:241](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/ele-scope.ts#L241)

___

### hasBodyRowExtras

▸ **hasBodyRowExtras**(): `boolean`

True if open detail rows take space between the body rows.

#### Returns

`boolean`

#### Inherited from

[RenderScope](RenderScope.md).[hasBodyRowExtras](RenderScope.md#hasbodyrowextras)

#### Defined in

[src/lib/table/render-scope.ts:527](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/render-scope.ts#L527)

___

### hasFilterRow

▸ **hasFilterRow**(): `boolean`

True if a filter row service is configured on this table.

#### Returns

`boolean`

**`Since`**

1.1.114

#### Defined in

[src/lib/table/table-scope.ts:3516](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/table-scope.ts#L3516)

___

### hasRelativeColumnWidths

▸ **hasRelativeColumnWidths**(): `boolean`

True if a column has a % or weight width (it depends on the width of the host) – or the body is a cover grid
(since 1.1.117: its number of tiles per row and with `coverGridFill` their width follow the width; a vertical
scroll bar that appears after the first layout takes room – before, the first render had one tile too many and a
horizontal scroll bar until the debounced resize).

#### Returns

`boolean`

#### Inherited from

[RenderScope](RenderScope.md).[hasRelativeColumnWidths](RenderScope.md#hasrelativecolumnwidths)

#### Defined in

[src/lib/table/render-scope.ts:962](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/render-scope.ts#L962)

___

### hasShownColumnBeside

▸ **hasShownColumnBeside**(`columnIndex`, `direction`): `boolean`

True if there is a shown column (no row number column) next to `columnIndex` in that direction – Tab uses it:
in the last column it leaves the table.

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `columnIndex` | `number` | model column index |
| `direction` | `number` | 1 or -1 |

#### Returns

`boolean`

true if Tab can move

**`Since`**

1.1.99

#### Defined in

[src/lib/table/table-scope.ts:719](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/table-scope.ts#L719)

___

### headerGroupsChanged

▸ **headerGroupsChanged**(): `void`

Rebuilds the layout after a header group was collapsed or expanded (other columns are shown) and marks the
state as changed.

#### Returns

`void`

**`Since`**

1.1.92

#### Defined in

[src/lib/table/table-scope.ts:3805](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/table-scope.ts#L3805)

___

### hideColumnChooser

▸ **hideColumnChooser**(): `void`

See [TableApi.hideColumnChooser](TableApi.md#hidecolumnchooser).

#### Returns

`void`

**`Since`**

1.1.114

#### Defined in

[src/lib/table/table-scope.ts:3511](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/table-scope.ts#L3511)

___

### hideColumnFilterMenu

▸ **hideColumnFilterMenu**(): `void`

See [TableApi.hideColumnFilterMenu](TableApi.md#hidecolumnfiltermenu).

#### Returns

`void`

**`Since`**

1.1.114

#### Defined in

[src/lib/table/table-scope.ts:3498](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/table-scope.ts#L3498)

___

### hideDraggingColumn

▸ **hideDraggingColumn**(): `void`

Hides the dragging column by applying a 'display: none' style to it.
This method is protected and can only be accessed within the class.

#### Returns

`void`

#### Inherited from

[RenderScope](RenderScope.md).[hideDraggingColumn](RenderScope.md#hidedraggingcolumn)

#### Defined in

[src/lib/table/render-scope.ts:3718](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/render-scope.ts#L3718)

___

### hideHover

▸ **hideHover**(): `void`

Hides the hover row and column – e.g. while the pointer is over a detail row (master/detail).

#### Returns

`void`

**`Since`**

1.1.97

#### Inherited from

[RenderScope](RenderScope.md).[hideHover](RenderScope.md#hidehover)

#### Defined in

[src/lib/table/render-scope.ts:3459](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/render-scope.ts#L3459)

___

### hideHoverColumn

▸ **hideHoverColumn**(): `void`

Hide hover column.

This method hides the hover column by applying a style of 'display: none'
to the element representing the hover column.

#### Returns

`void`

**`Memberof`**

ClassName

#### Inherited from

[RenderScope](RenderScope.md).[hideHoverColumn](RenderScope.md#hidehovercolumn)

#### Defined in

[src/lib/table/render-scope.ts:3534](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/render-scope.ts#L3534)

___

### hideHoverRow

▸ **hideHoverRow**(): `void`

#### Returns

`void`

#### Inherited from

[RenderScope](RenderScope.md).[hideHoverRow](RenderScope.md#hidehoverrow)

#### Defined in

[src/lib/table/render-scope.ts:3464](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/render-scope.ts#L3464)

___

### hideOverlay

▸ **hideOverlay**(): `void`

Ends an overlay shown by the API (see [TableApi.hideOverlay](TableApi.md#hideoverlay)).

#### Returns

`void`

**`Since`**

1.1.92

#### Defined in

[src/lib/table/table-scope.ts:1118](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/table-scope.ts#L1118)

___

### holdSelectionEvents

▸ **holdSelectionEvents**(`fn`): `void`

Runs `fn` and reports all selection changes made in it as ONE `onSelectionChanged` event (a click used to fire
up to three: `clear()`, adding the new range and the selection service itself).

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `fn` | () => `void` | code that changes the selection model |

#### Returns

`void`

#### Defined in

[src/lib/table/table-scope.ts:3352](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/table-scope.ts#L3352)

___

### initHostAria

▸ **initHostAria**(): `void`

Sets the static ARIA attributes of the host element: `role="grid"` (a tree body: `"treegrid"`) and its name
and description from the table options. Counts and the active cell follow with every render pass.

#### Returns

`void`

**`Since`**

1.1.91

#### Inherited from

[RenderScope](RenderScope.md).[initHostAria](RenderScope.md#inithostaria)

#### Defined in

[src/lib/table/ele-scope.ts:341](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/ele-scope.ts#L341)

___

### initRenderEditor

▸ **initRenderEditor**(`rowIdx`, `colIdx`): `void`

Initializes and renders the editor for a specified row and column index.

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `rowIdx` | `number` | The index of the row. |
| `colIdx` | `number` | The index of the column. |

#### Returns

`void`

#### Inherited from

[RenderScope](RenderScope.md).[initRenderEditor](RenderScope.md#initrendereditor)

#### Defined in

[src/lib/table/render-scope.ts:672](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/render-scope.ts#L672)

___

### invalidateAggregates

▸ **invalidateAggregates**(`change?`): `void`

Drops cached, derived values of the area models ([AreaModelIf.invalidateDerivedValues](../interfaces/AreaModelIf.md#invalidatederivedvalues), e.g. the totals of an
[AreaModelAggregateFooter](AreaModelAggregateFooter.md)) – called where data may have changed (filter, sorting, editing, `updateCells`,
the public `tableApi.repaint()` / `repaintHard()`), not on scrolling.

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `change?` | [`DerivedValuesChangeIf`](../interfaces/DerivedValuesChangeIf.md) | the changed rows of an edit or `updateCells()` (models may recompute less) |

#### Returns

`void`

**`Since`**

1.1.94

#### Inherited from

[RenderScope](RenderScope.md).[invalidateAggregates](RenderScope.md#invalidateaggregates)

#### Defined in

[src/lib/table/render-scope.ts:716](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/render-scope.ts#L716)

___

### invalidateRenderedRows

▸ **invalidateRenderedRows**(): `void`

Marks the drawn rows as outdated: the next render pass builds every cell, also a pass that would keep rows (a
scroll step). Called where a repaint is asked for but runs later (the debounced repaint after a mouse click).

#### Returns

`void`

**`Since`**

1.1.120

#### Inherited from

[RenderScope](RenderScope.md).[invalidateRenderedRows](RenderScope.md#invalidaterenderedrows)

#### Defined in

[src/lib/table/render-scope.ts:882](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/render-scope.ts#L882)

___

### invalidateRowLayout

▸ **invalidateRowLayout**(): `void`

Marks the positions of the body rows as outdated (rows filtered, sorted, edited, added or removed, a detail row
opened or closed) – they are computed again on the next access.

#### Returns

`void`

**`Since`**

1.1.97

#### Inherited from

[RenderScope](RenderScope.md).[invalidateRowLayout](RenderScope.md#invalidaterowlayout)

#### Defined in

[src/lib/table/render-scope.ts:503](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/render-scope.ts#L503)

___

### isBatchEditActive

▸ **isBatchEditActive**(): `boolean`

True while a batch edit collects changes.

#### Returns

`boolean`

**`Since`**

1.1.99

#### Defined in

[src/lib/table/table-scope.ts:2062](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/table-scope.ts#L2062)

___

### isColumnDragging

▸ **isColumnDragging**(): `boolean`

true between the start and the end of a column resize or move by the user ([TableApi.isColumnDragging](TableApi.md#iscolumndragging)).

#### Returns

`boolean`

true while the user drags a column (or its resize handle)

**`Since`**

1.1.110

#### Defined in

[src/lib/table/table-scope.ts:2828](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/table-scope.ts#L2828)

___

### isColumnFiltered

▸ **isColumnFiltered**(`column`): `boolean`

See [TableApi.isColumnFiltered](TableApi.md#iscolumnfiltered).

#### Parameters

| Name | Type |
| :------ | :------ |
| `column` | `string` \| `number` \| [`ColumnDefIf`](../interfaces/ColumnDefIf.md) |

#### Returns

`boolean`

**`Since`**

1.1.114

#### Defined in

[src/lib/table/table-scope.ts:3460](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/table-scope.ts#L3460)

___

### isColumnMovable

▸ **isColumnMovable**(`columnIndex`): `boolean`

false for `ColumnDef.movable: false` (e.g. a row number column): the header can't be dragged, and no other column
is dropped onto its place (since 1.1.110).

#### Parameters

| Name | Type |
| :------ | :------ |
| `columnIndex` | `number` |

#### Returns

`boolean`

#### Inherited from

[RenderScope](RenderScope.md).[isColumnMovable](RenderScope.md#iscolumnmovable)

#### Defined in

[src/lib/table/render-scope.ts:3050](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/render-scope.ts#L3050)

___

### isColumnResizable

▸ **isColumnResizable**(`columnIndex`): `boolean`

false for `ColumnDef.resizable: false` (e.g. a row number column – its width follows the numbers): no resize handle,
no double click, no auto width (since 1.1.110 a flag, before a special case of the row numbers).

#### Parameters

| Name | Type |
| :------ | :------ |
| `columnIndex` | `number` |

#### Returns

`boolean`

#### Inherited from

[RenderScope](RenderScope.md).[isColumnResizable](RenderScope.md#iscolumnresizable)

#### Defined in

[src/lib/table/render-scope.ts:3042](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/render-scope.ts#L3042)

___

### isCoverGridFillActive

▸ **isCoverGridFillActive**(): `boolean`

True if the body is a cover grid whose tiles fill the width ([TableOptionsIf.coverGridFill](../interfaces/TableOptionsIf.md#covergridfill)).

#### Returns

`boolean`

true with an active fill

**`Since`**

1.1.117

#### Inherited from

[RenderScope](RenderScope.md).[isCoverGridFillActive](RenderScope.md#iscovergridfillactive)

#### Defined in

[src/lib/table/render-scope.ts:973](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/render-scope.ts#L973)

___

### isDestroyed

▸ **isDestroyed**(): `boolean`

Returns `true` once [destroy](TableScope.md#destroy) has been called.

#### Returns

`boolean`

#### Defined in

[src/lib/table/table-scope.ts:2641](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/table-scope.ts#L2641)

___

### isEditing

▸ **isEditing**(): `boolean`

#### Returns

`boolean`

#### Inherited from

[RenderScope](RenderScope.md).[isEditing](RenderScope.md#isediting)

#### Defined in

[src/lib/table/render-scope.ts:573](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/render-scope.ts#L573)

___

### isEventInDetail

▸ **isEventInDetail**(`evt`): `boolean`

True if a DOM event comes from a detail row (master/detail) – e.g. from a nested table. The mouse, keyboard and
pointer handlers of this table ignore such events.

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `evt` | `Event` | an event while it is dispatched |

#### Returns

`boolean`

whether it comes from the detail layer

**`Since`**

1.1.97

#### Defined in

[src/lib/table/table-scope.ts:2531](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/table-scope.ts#L2531)

___

### isEventInFilterUI

▸ **isEventInFilterUI**(`evt`): `boolean`

True if a DOM event originates inside the built-in filter UI (filter row or popup).

#### Parameters

| Name | Type |
| :------ | :------ |
| `evt` | `Event` |

#### Returns

`boolean`

**`Since`**

1.1.114

#### Defined in

[src/lib/table/table-scope.ts:3474](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/table-scope.ts#L3474)

___

### isFilterRowVisible

▸ **isFilterRowVisible**(): `boolean`

See [TableApi.isFilterRowVisible](TableApi.md#isfilterrowvisible).

#### Returns

`boolean`

**`Since`**

1.1.114

#### Defined in

[src/lib/table/table-scope.ts:3521](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/table-scope.ts#L3521)

___

### isFocusFrameVisible

▸ **isFocusFrameVisible**(): `boolean`

Is the frame of the focused cell drawn now ([TableOptionsIf.focusFrame](../interfaces/TableOptionsIf.md#focusframe))?

#### Returns

`boolean`

**`Since`**

1.1.115

#### Inherited from

[RenderScope](RenderScope.md).[isFocusFrameVisible](RenderScope.md#isfocusframevisible)

#### Defined in

[src/lib/table/render-scope.ts:3067](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/render-scope.ts#L3067)

___

### isOverlayBlocking

▸ **isOverlayBlocking**(): `boolean`

True while an overlay blocks the table ("Loading…").

#### Returns

`boolean`

**`Since`**

1.1.99

#### Defined in

[src/lib/table/table-scope.ts:2120](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/table-scope.ts#L2120)

___

### isRowGroupingOrTree

▸ **isRowGroupingOrTree**(): `boolean`

True for a tree, a row grouping or a pivot table in the body (rows cannot simply be appended).

#### Returns

`boolean`

**`Since`**

1.1.99

#### Defined in

[src/lib/table/table-scope.ts:2130](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/table-scope.ts#L2130)

___

### isRtl

▸ **isRtl**(): `boolean`

Whether the table runs from right to left ([TableOptionsIf.direction](../interfaces/TableOptionsIf.md#direction)).

#### Returns

`boolean`

true for `"rtl"` (also a resolved `"auto"`)

**`Since`**

1.1.98

#### Inherited from

[RenderScope](RenderScope.md).[isRtl](RenderScope.md#isrtl)

#### Defined in

[src/lib/table/ele-scope.ts:230](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/ele-scope.ts#L230)

___

### isScrollHeightCapped

▸ **isScrollHeightCapped**(): `boolean`

True if the table content is taller than [EleScope.maxScrollHeightInPx](TableScope.md#maxscrollheightinpx); then the scroll bar is
scaled and scrollTop is no longer a content pixel position.

#### Returns

`boolean`

#### Inherited from

[RenderScope](RenderScope.md).[isScrollHeightCapped](RenderScope.md#isscrollheightcapped)

#### Defined in

[src/lib/table/render-scope.ts:1556](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/render-scope.ts#L1556)

___

### isSortHeaderCell

▸ **isSortHeaderCell**(`rowIndex`, `columnIndex`): `boolean`

True if a header cell is the one that sorts its column: the lowest header cell of a sortable column
([ColumnDefIf.sortable](../interfaces/ColumnDefIf.md#sortable)) – not a group cell over several columns and not a column letter of a spreadsheet.
The same cell carries `aria-sort`, takes Enter, shows the hover hint and (with `columnSortTrigger: "click"`)
sorts on a click.

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `rowIndex` | `number` | row index in the header |
| `columnIndex` | `number` | model column index |

#### Returns

`boolean`

true if the cell sorts the column

**`Since`**

1.1.122

#### Inherited from

[RenderScope](RenderScope.md).[isSortHeaderCell](RenderScope.md#issortheadercell)

#### Defined in

[src/lib/table/render-scope.ts:2534](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/render-scope.ts#L2534)

___

### layoutContainers

▸ **layoutContainers**(): `void`

Lays out the scroll viewport, the nine areas, the separator borders, the overlay and the detail layer for the
current size of the host and the current padding – without rendering the rows (that is
[adjustAfterScrolling](EleScope.md#adjustafterscrolling)). `repaintHard()` uses it to set a new scroll position before its one render pass.

#### Returns

`void`

**`Since`**

1.1.107

#### Inherited from

[RenderScope](RenderScope.md).[layoutContainers](RenderScope.md#layoutcontainers)

#### Defined in

[src/lib/table/render-scope.ts:978](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/render-scope.ts#L978)

___

### measureHorizontalScrollBarHeight

▸ **measureHorizontalScrollBarHeight**(): `number`

Height of the horizontal scroll bar of the scroll viewport: offsetHeight − clientHeight (the viewport has no
border, see the constructor).

#### Returns

`number`

#### Inherited from

[RenderScope](RenderScope.md).[measureHorizontalScrollBarHeight](RenderScope.md#measurehorizontalscrollbarheight)

#### Defined in

[src/lib/table/ele-scope.ts:565](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/ele-scope.ts#L565)

___

### measureRowNumberText

▸ **measureRowNumberText**(`text`): [`number`, `boolean`]

Width in px of a row number text: with the font and padding of a rendered number cell label; before the first
number cell exists with the font of the host and 6 px padding on each side (then `approximate` is true).
Digits are measured as "0" (tabular figures: all digits are as wide as the widest).

#### Parameters

| Name | Type |
| :------ | :------ |
| `text` | `string` |

#### Returns

[`number`, `boolean`]

the width and whether it is approximate

#### Inherited from

[RenderScope](RenderScope.md).[measureRowNumberText](RenderScope.md#measurerownumbertext)

#### Defined in

[src/lib/table/render-scope.ts:3125](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/render-scope.ts#L3125)

___

### measureVerticalScrollBarWidth

▸ **measureVerticalScrollBarWidth**(): `number`

Width of the vertical scroll bar of the scroll viewport: offsetWidth − clientWidth.

#### Returns

`number`

#### Inherited from

[RenderScope](RenderScope.md).[measureVerticalScrollBarWidth](RenderScope.md#measureverticalscrollbarwidth)

#### Defined in

[src/lib/table/ele-scope.ts:571](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/ele-scope.ts#L571)

___

### mouseDraggingEndOnFrame

▸ **mouseDraggingEndOnFrame**(`mouseEvent`): `void`

Handles the end of mouse dragging event on a frame.

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `mouseEvent` | [`GeMouseEvent`](GeMouseEvent.md) | The mouse event object. |

#### Returns

`void`

#### Defined in

[src/lib/table/table-scope.ts:2995](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/table-scope.ts#L2995)

___

### mouseDraggingOnFrame

▸ **mouseDraggingOnFrame**(`mouseEvent`, `startMouseEvent`): `void`

Handles mouse dragging on the frame.

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `mouseEvent` | [`GeMouseEvent`](GeMouseEvent.md) | The mouse event object. |
| `startMouseEvent` | `undefined` \| [`GeMouseEvent`](GeMouseEvent.md) |  |

#### Returns

`void`

#### Defined in

[src/lib/table/table-scope.ts:2925](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/table-scope.ts#L2925)

___

### mouseMove

▸ **mouseMove**(`mouseMoveEvent`): `void`

Handles the mouse move event.

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `mouseMoveEvent` | [`GeMouseEvent`](GeMouseEvent.md) | The mouse move event object. |

#### Returns

`void`

#### Defined in

[src/lib/table/table-scope.ts:3035](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/table-scope.ts#L3035)

___

### mousePressLost

▸ **mousePressLost**(`draggingEndEvent?`, `originalEvent?`): `void`

The press ended without a mouseup ([MouseHandler.releaseMouse](MouseHandler.md#releasemouse), [TableApi.releaseMouse](TableApi.md#releasemouse)): nothing is
dropped. A running column resize or move is cancelled like with Escape (`onColumnResizeEnd` / `onColumnMoveEnd`
with type `"cancel"`), the column action of the press is forgotten, then `onMouseDraggingEnd` is reported if a
drag was.

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `draggingEndEvent?` | [`GeMouseEvent`](GeMouseEvent.md) | the last position of the drag (only if `onMouseDragging` was reported) |
| `originalEvent?` | `Event` | the event that told that the button is not held any more |

#### Returns

`void`

**`Since`**

1.1.119

#### Defined in

[src/lib/table/table-scope.ts:2878](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/table-scope.ts#L2878)

___

### moveActiveCell

▸ **moveActiveCell**(`rowIndex`, `columnIndex`, `dRow`, `dColumn`): `boolean`

Moves the keyboard focus from a cell by rows/columns (Excel-style editing: Enter, Tab and arrow keys after
committing); the selection follows with `collapseSelectionOnNavigate`.

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `rowIndex` | `number` | start row |
| `columnIndex` | `number` | start column |
| `dRow` | `number` | rows |
| `dColumn` | `number` | columns (hidden columns are skipped) |

#### Returns

`boolean`

true if a focus model exists

**`Since`**

1.1.99

#### Defined in

[src/lib/table/table-scope.ts:735](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/table-scope.ts#L735)

___

### nextShownColumn

▸ **nextShownColumn**(`columnIndex`, `direction`): `number`

The next shown column in a direction (hidden columns skipped; the same column at the edge).

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `columnIndex` | `number` | model column index |
| `direction` | `number` | 1 or -1 |

#### Returns

`number`

the column

**`Since`**

1.1.99

#### Defined in

[src/lib/table/table-scope.ts:706](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/table-scope.ts#L706)

___

### notifyRowsAppended

▸ **notifyRowsAppended**(`count`, `options?`): [`AppendRowsResultIf`](../interfaces/AppendRowsResultIf.md)

Live data (since 1.1.108): an own area model appended `count` rows at the end (and maybe removed some at the
start) – moves selection, focus and anchor along, keeps the first visible row or follows the end, renders once.
See [TableApi.rowsAppended](TableApi.md#rowsappended).

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `count` | `number` | rows the model appended at the end (display order) |
| `options?` | [`RowsAppendedOptionsIf`](../interfaces/RowsAppendedOptionsIf.md) | follow mode, rows removed at the start |

#### Returns

[`AppendRowsResultIf`](../interfaces/AppendRowsResultIf.md)

what changed

#### Defined in

[src/lib/table/table-scope.ts:4261](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/table-scope.ts#L4261)

___

### onActionTriggered

▸ **onActionTriggered**(`actionId`): `boolean`

Triggers an action based on the provided actionId.

This function can be invoked manually via the table API or by keyboard shortcuts.

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `actionId` | ``"COPY_2_CLIPBOARD"`` \| ``"START_EDITING"`` \| ``"TOGGLE_SELECTION"`` \| ``"SELECT_ALL"`` \| ``"DESELECT_ALL"`` \| ``"NAVIGATE_LEFT"`` \| ``"NAVIGATE_RIGHT"`` \| ``"NAVIGATE_UP"`` \| ``"NAVIGATE_DOWN"`` \| ``"NAVIGATE_ROW_START"`` \| ``"NAVIGATE_ROW_END"`` \| ``"NAVIGATE_FIRST_CELL"`` \| ``"NAVIGATE_LAST_CELL"`` \| ``"NAVIGATE_PAGE_UP"`` \| ``"NAVIGATE_PAGE_DOWN"`` \| ``"ACTIVATE_CELL"`` \| ``"MOVE_ROW_UP"`` \| ``"MOVE_ROW_DOWN"`` \| ``"FILL_DOWN"`` \| ``"FILL_RIGHT"`` \| ``"NAVIGATE_NEXT_CELL"`` \| ``"NAVIGATE_PREVIOUS_CELL"`` \| ``"EXTEND_SELECTION_UP"`` \| ``"EXTEND_SELECTION_DOWN"`` \| ``"EXTEND_SELECTION_LEFT"`` \| ``"EXTEND_SELECTION_RIGHT"`` \| ``"EXTEND_SELECTION_ROW_START"`` \| ``"EXTEND_SELECTION_ROW_END"`` \| ``"EXTEND_SELECTION_PAGE_UP"`` \| ``"EXTEND_SELECTION_PAGE_DOWN"`` \| ``"NAVIGATE_DATA_EDGE_UP"`` \| ``"NAVIGATE_DATA_EDGE_DOWN"`` \| ``"NAVIGATE_DATA_EDGE_LEFT"`` \| ``"NAVIGATE_DATA_EDGE_RIGHT"`` \| ``"EXTEND_TO_DATA_EDGE_UP"`` \| ``"EXTEND_TO_DATA_EDGE_DOWN"`` \| ``"EXTEND_TO_DATA_EDGE_LEFT"`` \| ``"EXTEND_TO_DATA_EDGE_RIGHT"`` \| ``"SELECT_ROW"`` \| ``"SELECT_COLUMN"`` \| ``"CLEAR_CELLS"`` \| ``"CLEAR_AND_EDIT"`` \| ``"CUT_2_CLIPBOARD"`` \| ``"PASTE_FROM_CLIPBOARD"`` \| ``"UNDO"`` \| ``"REDO"`` \| ``"FOCUS_COLUMN_FILTER"`` \| ``"OPEN_COLUMN_FILTER_MENU"`` | The identifier of the action to be triggered. |

#### Returns

`boolean`

- Returns true if the action was triggered successfully, false otherwise.

#### Implementation of

[OnActionTriggeredIf](../interfaces/OnActionTriggeredIf.md).[onActionTriggered](../interfaces/OnActionTriggeredIf.md#onactiontriggered)

#### Defined in

[src/lib/table/table-scope.ts:433](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/table-scope.ts#L433)

___

### onColumnFiltersChanged

▸ **onColumnFiltersChanged**(`source`): `void`

Called by [ColumnFilterService](ColumnFilterService.md) after filters changed so the filter UI stays in sync.

#### Parameters

| Name | Type |
| :------ | :------ |
| `source` | [`GeFilterEventSource`](../modules.md#gefiltereventsource) |

#### Returns

`void`

**`Since`**

1.1.114

#### Defined in

[src/lib/table/table-scope.ts:3551](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/table-scope.ts#L3551)

___

### onDetailHeightChanged

▸ **onDetailHeightChanged**(): `void`

Called by [MasterDetailService](MasterDetailService.md) after a detail row with `detailHeight: "auto"` got a new height: new scroll
height and repaint (the rows below move).

#### Returns

`void`

**`Since`**

1.1.97

#### Defined in

[src/lib/table/table-scope.ts:2598](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/table-scope.ts#L2598)

___

### onDetailToggled

▸ **onDetailToggled**(`row`, `rowIndex`, `expanded`, `source`, `emit?`, `layoutUpdated?`): `void`

Called by [MasterDetailService](MasterDetailService.md) after detail rows were expanded or collapsed: new row positions and scroll
height, repaint, event, announcement, table state.

#### Parameters

| Name | Type | Default value | Description |
| :------ | :------ | :------ | :------ |
| `row` | `unknown` | `undefined` | the master row (`undefined` for several rows) |
| `rowIndex` | `number` | `undefined` | its display index (-1 for several rows or a row that is not shown) |
| `expanded` | `boolean` | `undefined` | the new state |
| `source` | [`GeDetailEventSource`](../modules.md#gedetaileventsource) | `undefined` | what changed it |
| `emit?` | `boolean` | `true` | false: no event (several rows at once) |
| `layoutUpdated?` | `boolean` | `false` | true: the row layout was already updated for this one row |

#### Returns

`void`

**`Since`**

1.1.97

#### Defined in

[src/lib/table/table-scope.ts:2573](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/table-scope.ts#L2573)

___

### onFixedAreaWheel

▸ **onFixedAreaWheel**(`evt`): `void`

Mouse wheel over the FIXED body areas (west/east): they lie next to the scroll viewport, so the browser does not
scroll anything there – pass the movement on to the viewport, like a wheel over the middle columns.
Not consumed when the table cannot move further (the page scrolls), with Ctrl (zoom) or over a form field.

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `evt` | `WheelEvent` | the wheel event of a fixed body area |

#### Returns

`void`

**`Since`**

1.1.118

#### Inherited from

[RenderScope](RenderScope.md).[onFixedAreaWheel](RenderScope.md#onfixedareawheel)

#### Defined in

[src/lib/table/render-scope.ts:1620](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/render-scope.ts#L1620)

___

### onFocusChanged

▸ **onFocusChanged**(`sm`): `void`

#### Parameters

| Name | Type |
| :------ | :------ |
| `sm` | [`FocusModelIf`](../interfaces/FocusModelIf.md) |

#### Returns

`void`

#### Implementation of

[EventFocusChangedListenerIf](../interfaces/EventFocusChangedListenerIf.md).[onFocusChanged](../interfaces/EventFocusChangedListenerIf.md#onfocuschanged)

#### Defined in

[src/lib/table/table-scope.ts:3310](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/table-scope.ts#L3310)

___

### onHeaderDblClicked

▸ **onHeaderDblClicked**(`event`, `_rowIdx`, `colIdx`): `void`

Handle the double click event on the table header: sorts the column. Called by the mouse handler only with
`columnSortTrigger: "doubleClick"` – the default since 1.1.122 is a single click
([TableOptionsIf.columnSortTrigger](../interfaces/TableOptionsIf.md#columnsorttrigger)), which sorts through [sortByColumn](TableScope.md#sortbycolumn).

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `event` | `MouseEvent` | The mouse event that triggered the double click. |
| `_rowIdx` | `number` | The row index of the header. |
| `colIdx` | `number` | The column index of the header. |

#### Returns

`void`

#### Defined in

[src/lib/table/table-scope.ts:3618](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/table-scope.ts#L3618)

___

### onMouseClicked

▸ **onMouseClicked**(`evt`, `previousEvt`): `boolean`

Handle mouse click events.

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `evt` | [`GeMouseEvent`](GeMouseEvent.md) | The mouse click event. |
| `previousEvt` | `undefined` \| [`GeMouseEvent`](GeMouseEvent.md) | The previous mouse click event, if any. |

#### Returns

`boolean`

#### Defined in

[src/lib/table/table-scope.ts:3231](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/table-scope.ts#L3231)

___

### onMouseDown

▸ **onMouseDown**(`mouseEvent`): `void`

Handles the mouse down event.

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `mouseEvent` | [`GeMouseEvent`](GeMouseEvent.md) | The mouse event object. |

#### Returns

`void`

#### Defined in

[src/lib/table/table-scope.ts:2745](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/table-scope.ts#L2745)

___

### onOverlayChanged

▸ **onOverlayChanged**(`change`): `void`

Screen readers: `aria-busy` while loading, the loading text is spoken; "no rows" is spoken when it appears
after the start (not for the initially empty table). "No matching rows" is not spoken: the filter
announcement ([AriaTextsIf.filtered](../interfaces/AriaTextsIf.md#filtered)) already says it.

#### Parameters

| Name | Type |
| :------ | :------ |
| `change` | [`TableOverlayChange`](../interfaces/TableOverlayChange.md) |

#### Returns

`void`

#### Overrides

[RenderScope](RenderScope.md).[onOverlayChanged](RenderScope.md#onoverlaychanged)

#### Defined in

[src/lib/table/table-scope.ts:1136](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/table-scope.ts#L1136)

___

### onSelectionChanged

▸ **onSelectionChanged**(`sm`): `void`

#### Parameters

| Name | Type |
| :------ | :------ |
| `sm` | [`SelectionModelIf`](../interfaces/SelectionModelIf.md) |

#### Returns

`void`

#### Implementation of

[EventSelectionChangedListenerIf](../interfaces/EventSelectionChangedListenerIf.md).[onSelectionChanged](../interfaces/EventSelectionChangedListenerIf.md#onselectionchanged)

#### Defined in

[src/lib/table/table-scope.ts:3333](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/table-scope.ts#L3333)

___

### onViewportScroll

▸ **onViewportScroll**(): `void`

The `scroll` listener of the scroll viewport: renders the new position – nothing if the position is already
rendered (the event of a `repaintHard({ py })`, `scrollToPixel()` or `ensureColumnIsVisible()` arrives after
their own render pass).

#### Returns

`void`

**`Since`**

1.1.107

#### Inherited from

[RenderScope](RenderScope.md).[onViewportScroll](RenderScope.md#onviewportscroll)

#### Defined in

[src/lib/table/render-scope.ts:852](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/render-scope.ts#L852)

___

### onWheel

▸ **onWheel**(`evt`): `void`

Mouse wheel on a capped scroll height: scale the wheel delta, so one wheel step still moves the content
by the usual amount of pixels (otherwise it would jump many rows). No-op for normal tables.

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `evt` | `WheelEvent` | the wheel event of the scroll viewport |

#### Returns

`void`

#### Inherited from

[RenderScope](RenderScope.md).[onWheel](RenderScope.md#onwheel)

#### Defined in

[src/lib/table/render-scope.ts:1592](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/render-scope.ts#L1592)

___

### publishGeMouseEvent

▸ **publishGeMouseEvent**(`evt`): `void`

#### Parameters

| Name | Type |
| :------ | :------ |
| `evt` | [`GeMouseEvent`](GeMouseEvent.md) |

#### Returns

`void`

#### Defined in

[src/lib/table/table-scope.ts:3306](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/table-scope.ts#L3306)

___

### reSort

▸ **reSort**(): `void`

#### Returns

`void`

#### Defined in

[src/lib/table/table-scope.ts:4360](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/table-scope.ts#L4360)

___

### reapplyFilterAfterSetRows

▸ **reapplyFilterAfterSetRows**(`predictFn`): `void`

Re-applies active column filters after `TableApi.setRows()` without repainting.

#### Parameters

| Name | Type |
| :------ | :------ |
| `predictFn` | [`FilterFunction`](../modules.md#filterfunction)\<`any`\> |

#### Returns

`void`

**`Since`**

1.1.114

#### Defined in

[src/lib/table/table-scope.ts:3415](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/table-scope.ts#L3415)

___

### reapplySorting

▸ **reapplySorting**(): `void`

Sorts the (freshly filtered) body rows again, so a filter keeps the current order:
the last `sort(compareFn)` call, otherwise the columns with a `sortState` (header icons).

#### Returns

`void`

#### Defined in

[src/lib/table/table-scope.ts:4402](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/table-scope.ts#L4402)

___

### recalcColumnWidths

▸ **recalcColumnWidths**(`clientWidth?`): `void`

Recalculates the column widths of the table (% and weight columns depend on the available width) and repaints.

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `clientWidth?` | `number` | The (new) width of the host element, e.g. from a ResizeObserver. Default: its current width. |

#### Returns

`void`

#### Inherited from

[RenderScope](RenderScope.md).[recalcColumnWidths](RenderScope.md#recalccolumnwidths)

#### Defined in

[src/lib/table/render-scope.ts:939](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/render-scope.ts#L939)

___

### recalcWrappers

▸ **recalcWrappers**(): `void`

#### Returns

`void`

#### Defined in

[src/lib/table/table-scope.ts:4216](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/table-scope.ts#L4216)

___

### refreshAfterStructureChange

▸ **refreshAfterStructureChange**(`columns`): `void`

Builds the view again after rows or columns were inserted or deleted (filter and sorting applied again, new
columns measured).

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `columns` | `boolean` | true: the columns changed |

#### Returns

`void`

**`Since`**

1.1.99

#### Defined in

[src/lib/table/table-scope.ts:667](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/table-scope.ts#L667)

___

### removeHostAria

▸ **removeHostAria**(): `void`

Removes the ARIA attributes the table has set on the host element (see [initHostAria](TableScope.md#inithostaria)).

#### Returns

`void`

**`Since`**

1.1.91

#### Inherited from

[RenderScope](RenderScope.md).[removeHostAria](RenderScope.md#removehostaria)

#### Defined in

[src/lib/table/ele-scope.ts:324](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/ele-scope.ts#L324)

___

### renderContentOfDraggingColumn

▸ **renderContentOfDraggingColumn**(`columnGeo`): `void`

Renders the content of a dragging column.

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `columnGeo` | [`GeoData`](GeoData.md) | The geographic data of the column. |

#### Returns

`void`

The y-coordinate of the rendered content.

#### Inherited from

[RenderScope](RenderScope.md).[renderContentOfDraggingColumn](RenderScope.md#rendercontentofdraggingcolumn)

#### Defined in

[src/lib/table/render-scope.ts:3628](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/render-scope.ts#L3628)

___

### renderContentOfDraggingColumnForArea

▸ **renderContentOfDraggingColumnForArea**(`columnGeo`, `areaIdent`, `y?`, `firstRowIndex?`, `maxY?`): `number`

Renders the content of the dragging column for a specific area.

#### Parameters

| Name | Type | Default value | Description |
| :------ | :------ | :------ | :------ |
| `columnGeo` | [`GeoData`](GeoData.md) | `undefined` | The geometry data of the dragging column. |
| `areaIdent` | [`AreaIdent`](../modules.md#areaident) | `undefined` | The identifier of the area. |
| `y?` | `number` | `0` | The starting y-position. |
| `firstRowIndex` | `number` | `0` | - |
| `maxY` | `number` | `Number.POSITIVE_INFINITY` | - |

#### Returns

`number`

The final y-position after rendering all the content.

#### Inherited from

[RenderScope](RenderScope.md).[renderContentOfDraggingColumnForArea](RenderScope.md#rendercontentofdraggingcolumnforarea)

#### Defined in

[src/lib/table/render-scope.ts:3647](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/render-scope.ts#L3647)

___

### renderKeepingRows

▸ **renderKeepingRows**(): `void`

A render pass for a change that touches **only** the scroll position, the selection, the focus or the focus frame:
rows that stay visible and whose selection and focus are the same keep their cells (their renderers do not run,
images are not loaded again, an input keeps focus and caret), header and footer are not built again. Everything
else – data, columns, sizes, sorting, filter … – must call [repaint](TableScope.md#repaint) or [repaintHard](TableScope.md#repainthard).

With `keepCellsOnScroll: false`, a body with col-/rowspans or a repaint that is still due
([invalidateRenderedRows](TableScope.md#invalidaterenderedrows)) it builds every cell like [repaint](TableScope.md#repaint).

#### Returns

`void`

**`Since`**

1.1.120

#### Inherited from

[RenderScope](RenderScope.md).[renderKeepingRows](RenderScope.md#renderkeepingrows)

#### Defined in

[src/lib/table/render-scope.ts:871](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/render-scope.ts#L871)

___

### repaint

▸ **repaint**(): `void`

Adjusts the content after scrolling and initiates a repaint of the component.

#### Returns

`void`

#### Inherited from

[RenderScope](RenderScope.md).[repaint](RenderScope.md#repaint)

#### Defined in

[src/lib/table/render-scope.ts:704](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/render-scope.ts#L704)

___

### repaintHard

▸ **repaintHard**(`scrollTo?`): `void`

Repaints the UI after the row count or the row heights changed: new heights and padding, new size of the scroll
content, new layout of the areas – then **one** render pass (since 1.1.107; before: two).

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `scrollTo?` | [`ScrollPositionIf`](../interfaces/ScrollPositionIf.md) | a content position to show in that render pass (like [scrollToPixel](TableScope.md#scrolltopixel), exact also with a capped scroll height); a missing axis keeps its position |

#### Returns

`void`

This method does not return any value.

#### Inherited from

[RenderScope](RenderScope.md).[repaintHard](RenderScope.md#repainthard)

#### Defined in

[src/lib/table/render-scope.ts:736](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/render-scope.ts#L736)

___

### rerenderCalculatedCells

▸ **rerenderCalculatedCells**(): `void`

After `updateCells()` without a repaint: draws the rendered cells of calculated and „Show values as“ columns of
the body again (they depend on the changed cells, e.g. `total = price * quantity` or a share of the total).

#### Returns

`void`

#### Inherited from

[RenderScope](RenderScope.md).[rerenderCalculatedCells](RenderScope.md#rerendercalculatedcells)

#### Defined in

[src/lib/table/render-scope.ts:1326](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/render-scope.ts#L1326)

___

### rerenderCellContent

▸ **rerenderCellContent**(`«destructured»`): `void`

Rerenders the content of a table cell based on the given parameters.

#### Parameters

| Name | Type |
| :------ | :------ |
| `«destructured»` | [`TableCellUpdateEventIf`](../interfaces/TableCellUpdateEventIf.md) |

#### Returns

`void`

#### Inherited from

[RenderScope](RenderScope.md).[rerenderCellContent](RenderScope.md#rerendercellcontent)

#### Defined in

[src/lib/table/render-scope.ts:1396](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/render-scope.ts#L1396)

___

### rerenderDerivedFooterCells

▸ **rerenderDerivedFooterCells**(`events`): `void`

After `updateCells()` without a repaint: draws the rendered cells of a footer with cached totals again (only if the
footer implements [AreaModelIf.invalidateDerivedValues](../interfaces/AreaModelIf.md#invalidatederivedvalues), and not if the events changed the footer itself).

#### Parameters

| Name | Type |
| :------ | :------ |
| `events` | [`TableCellUpdateEventIf`](../interfaces/TableCellUpdateEventIf.md)[] |

#### Returns

`void`

#### Inherited from

[RenderScope](RenderScope.md).[rerenderDerivedFooterCells](RenderScope.md#rerenderderivedfootercells)

#### Defined in

[src/lib/table/render-scope.ts:1372](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/render-scope.ts#L1372)

___

### rerenderGroupRowCells

▸ **rerenderGroupRowCells**(): `void`

After `updateCells()` without a repaint: draws the rendered aggregate cells of the group rows of a row grouping
again (they follow the changed rows; labels and counts don't change – a moved row repaints the whole table).

#### Returns

`void`

#### Inherited from

[RenderScope](RenderScope.md).[rerenderGroupRowCells](RenderScope.md#rerendergrouprowcells)

#### Defined in

[src/lib/table/render-scope.ts:1351](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/render-scope.ts#L1351)

___

### resetEditorRenderer

▸ **resetEditorRenderer**(): `void`

#### Returns

`void`

#### Inherited from

[RenderScope](RenderScope.md).[resetEditorRenderer](RenderScope.md#reseteditorrenderer)

#### Defined in

[src/lib/table/render-scope.ts:641](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/render-scope.ts#L641)

___

### resetSizeOfWrapperDiv

▸ **resetSizeOfWrapperDiv**(): `void`

Resets the size of the wrapper div based on the content dimensions.

#### Returns

`void`

Returns nothing.

#### Inherited from

[RenderScope](RenderScope.md).[resetSizeOfWrapperDiv](RenderScope.md#resetsizeofwrapperdiv)

#### Defined in

[src/lib/table/ele-scope.ts:613](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/ele-scope.ts#L613)

___

### resolvePastedValue

▸ **resolvePastedValue**(`value`, `rowIndex`, `columnIndex`, `cut`): `unknown`

Resolves a formula copied inside the table for a target cell: its relative references move (Excel); a target
without formulas gets the copied value. A cut formula moves unchanged.

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `value` | `unknown` | a pasted value (maybe a CopiedFormula) |
| `rowIndex` | `number` | display row of the target |
| `columnIndex` | `number` | model column of the target |
| `cut` | `boolean` | true: the formula moves (cut and paste) |

#### Returns

`unknown`

the value to write

**`Since`**

1.1.99

#### Defined in

[src/lib/table/table-scope.ts:2033](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/table-scope.ts#L2033)

___

### restoreFilterRowVisible

▸ **restoreFilterRowVisible**(`visible`): `boolean`

Restores filter row visibility from [TableStateService](TableStateService.md) without triggering an extra repaint.

#### Parameters

| Name | Type |
| :------ | :------ |
| `visible` | `boolean` |

#### Returns

`boolean`

**`Since`**

1.1.114

#### Defined in

[src/lib/table/table-scope.ts:3539](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/table-scope.ts#L3539)

___

### restoreHostAriaAttribute

▸ **restoreHostAriaAttribute**(`key`): `void`

Gives an ARIA attribute of the host back the value it had before the table changed it (e.g. `aria-busy` after
loading), or removes it if the host had none.

#### Parameters

| Name | Type |
| :------ | :------ |
| `key` | `string` |

#### Returns

`void`

**`Since`**

1.1.92

#### Inherited from

[RenderScope](RenderScope.md).[restoreHostAriaAttribute](RenderScope.md#restorehostariaattribute)

#### Defined in

[src/lib/table/ele-scope.ts:308](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/ele-scope.ts#L308)

___

### resumeCancelledRepaint

▸ **resumeCancelledRepaint**(): `void`

Schedules the repaint again that [cancelPendingRepaint](TableScope.md#cancelpendingrepaint) took out (the mouse handler after `mouseup`) – a
repaint that keeps rows stays one.

#### Returns

`void`

**`Since`**

1.1.120

#### Defined in

[src/lib/table/table-scope.ts:3302](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/table-scope.ts#L3302)

___

### rowsAppended

▸ **rowsAppended**(): `void`

Rows were added at the end of the body (pasting with `pasteAddsRows`): derived values are recomputed.

#### Returns

`void`

**`Since`**

1.1.99

#### Defined in

[src/lib/table/table-scope.ts:2125](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/table-scope.ts#L2125)

___

### scrollToIndex

▸ **scrollToIndex**(`indexX`, `indexY`): `void`

Scrolls to a column and a row: the row becomes the first row of the viewport, the column the first column of the
scrollable center area (as far as the scroll range allows).

A fixed west column scrolls back to the start (x = 0, like before columns were supported). A fixed east column,
`-1` or any other index outside the column range keeps the current horizontal position.

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `indexX` | `number` | The column index (model index over west + center + east), `-1` = keep the horizontal position. |
| `indexY` | `number` | The row index of the body. |

#### Returns

`void`

#### Defined in

[src/lib/table/table-scope.ts:3693](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/table-scope.ts#L3693)

___

### scrollToPixel

▸ **scrollToPixel**(`px`, `py`): `void`

Scrolls the viewport to the specified pixel coordinates.

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `px` | `number` | The horizontal pixel coordinate to scroll to. |
| `py` | `number` | The vertical pixel coordinate to scroll to. |

#### Returns

`void`

#### Defined in

[src/lib/table/table-scope.ts:3674](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/table-scope.ts#L3674)

___

### selectBodyRange

▸ **selectBodyRange**(`range`): `void`

Selects a body range (after pasting): its first cell becomes the active cell and the anchor.

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `range` | [`CellRange`](CellRange.md) | display rows, model columns |

#### Returns

`void`

**`Since`**

1.1.99

#### Defined in

[src/lib/table/table-scope.ts:1943](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/table-scope.ts#L1943)

___

### selectionModel

▸ **selectionModel**(): `undefined` \| [`SelectionModelIf`](../interfaces/SelectionModelIf.md)

Retrieves the selection model.

#### Returns

`undefined` \| [`SelectionModelIf`](../interfaces/SelectionModelIf.md)

The selection model if available, otherwise undefined.

#### Defined in

[src/lib/table/table-scope.ts:3843](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/table-scope.ts#L3843)

___

### setBodyRowExtra

▸ **setBodyRowExtra**(`rowIndex`, `height`): `boolean`

Sets the height of the detail row behind one body row in the current row layout without building it again
(a detail row was expanded or collapsed). Does nothing if the layout is outdated anyway.

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `rowIndex` | `number` | display index of the master row |
| `height` | `number` | the detail height, 0 = none |

#### Returns

`boolean`

true if the layout was updated, false if it is outdated (it is built again on the next access)

**`Since`**

1.1.97

#### Inherited from

[RenderScope](RenderScope.md).[setBodyRowExtra](RenderScope.md#setbodyrowextra)

#### Defined in

[src/lib/table/render-scope.ts:516](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/render-scope.ts#L516)

___

### setColumnFilter

▸ **setColumnFilter**(`column`, `filter`): `void`

See [TableApi.setColumnFilter](TableApi.md#setcolumnfilter).

#### Parameters

| Name | Type |
| :------ | :------ |
| `column` | `string` \| `number` \| [`ColumnDefIf`](../interfaces/ColumnDefIf.md) |
| `filter` | `undefined` \| [`ColumnFilterIf`](../interfaces/ColumnFilterIf.md) |

#### Returns

`void`

**`Since`**

1.1.114

#### Defined in

[src/lib/table/table-scope.ts:3435](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/table-scope.ts#L3435)

___

### setColumnFilters

▸ **setColumnFilters**(`filters`): `void`

See [TableApi.setColumnFilters](TableApi.md#setcolumnfilters).

#### Parameters

| Name | Type |
| :------ | :------ |
| `filters` | [`ColumnFiltersMap`](../modules.md#columnfiltersmap) |

#### Returns

`void`

**`Since`**

1.1.114

#### Defined in

[src/lib/table/table-scope.ts:3450](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/table-scope.ts#L3450)

___

### setColumnVisible

▸ **setColumnVisible**(`column`, `visible`): `boolean`

Shows or hides a column and repaints (see [TableApi.setColumnVisible](TableApi.md#setcolumnvisible)).

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `column` | `string` \| `number` \| [`ColumnDefIf`](../interfaces/ColumnDefIf.md) | column index, property or column definition |
| `visible` | `boolean` | false hides the column |

#### Returns

`boolean`

false if the column has no column definition (or the table model can't hide columns)

#### Defined in

[src/lib/table/table-scope.ts:4156](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/table-scope.ts#L4156)

___

### setColumnWidth

▸ **setColumnWidth**(`columnIndex`, `width`): `void`

#### Parameters

| Name | Type |
| :------ | :------ |
| `columnIndex` | `number` |
| `width` | `number` |

#### Returns

`void`

#### Defined in

[src/lib/table/table-scope.ts:4144](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/table-scope.ts#L4144)

___

### setContentScrollPosition

▸ **setContentScrollPosition**(`px`, `py`): `boolean`

Sets the scroll position of the viewport to a content position **without rendering** (shared by
`scrollToPixel()` and `repaintHard({ px, py })`). `py` is a content position: the scroll bar range differs from the
content range – always with a capped scroll height, but also slightly without (the scroll content is 1 px higher
than the rows, the scroll viewport includes the footer and the horizontal scroll bar). `scrollTop = py` would leave
the target row a few pixels off, so the exact content position is remembered (`pendingContentScroll`) and used by
the next render passes as long as the scroll bar is not moved.

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `px` | `undefined` \| `number` | from the start of the rows (logical, right-to-left from the right edge); `undefined` keeps the horizontal position |
| `py` | `undefined` \| `number` | content px from the top of the first body row; `undefined` keeps the vertical position |

#### Returns

`boolean`

true if the exact content position was set (then render now – a scroll event may not fire);
  false if the browser renders it with its scroll event (nothing to scroll vertically, or only `px`)

**`Since`**

1.1.107

#### Inherited from

[RenderScope](RenderScope.md).[setContentScrollPosition](RenderScope.md#setcontentscrollposition)

#### Defined in

[src/lib/table/render-scope.ts:819](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/render-scope.ts#L819)

___

### setCoverGridFill

▸ **setCoverGridFill**(`fill`): `boolean`

A cover grid fills the width (see [TableApi.setCoverGridFill](TableApi.md#setcovergridfill)): new settings, then one render; the top item
and the focused item stay.

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `fill` | `boolean` \| `Partial`\<[`CoverGridFillOptionsIf`](../interfaces/CoverGridFillOptionsIf.md)\> | changed parts, `true` or `false` (off) |

#### Returns

`boolean`

false if the body is no cover grid

**`Since`**

1.1.117

#### Defined in

[src/lib/table/table-scope.ts:3148](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/table-scope.ts#L3148)

___

### setDetailExpanded

▸ **setDetailExpanded**(`rowOrIndex`, `expanded`, `source?`): `boolean`

Expands or collapses the detail row of a master row (see [TableApi.setDetailExpanded](TableApi.md#setdetailexpanded)).

#### Parameters

| Name | Type | Default value | Description |
| :------ | :------ | :------ | :------ |
| `rowOrIndex` | `unknown` | `undefined` | display index or row object |
| `expanded` | `boolean` | `undefined` | the new state |
| `source?` | [`GeDetailEventSource`](../modules.md#gedetaileventsource) | `'api'` | what changed it |

#### Returns

`boolean`

false if nothing changed

**`Since`**

1.1.97

#### Defined in

[src/lib/table/table-scope.ts:2544](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/table-scope.ts#L2544)

___

### setDragging

▸ **setDragging**(`dragging`): `void`

#### Parameters

| Name | Type |
| :------ | :------ |
| `dragging` | `boolean` |

#### Returns

`void`

#### Defined in

[src/lib/table/table-scope.ts:3862](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/table-scope.ts#L3862)

___

### setEditorDraft

▸ **setEditorDraft**(`rowIndex`, `columnIndex`, `input`): `void`

Remembers the text of the open in-cell editor (called on every input, see [InputHandler](InputHandler.md)) so that a
repaint keeps it.

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `rowIndex` | `number` | display row index of the edited cell |
| `columnIndex` | `number` | model column index |
| `input` | `HTMLInputElement` \| `HTMLTextAreaElement` | the editor element |

#### Returns

`void`

**`Since`**

1.1.99

#### Inherited from

[RenderScope](RenderScope.md).[setEditorDraft](RenderScope.md#seteditordraft)

#### Defined in

[src/lib/table/render-scope.ts:597](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/render-scope.ts#L597)

___

### setFilterRowVisible

▸ **setFilterRowVisible**(`visible`): `void`

See [TableApi.setFilterRowVisible](TableApi.md#setfilterrowvisible).

#### Parameters

| Name | Type |
| :------ | :------ |
| `visible` | `boolean` |

#### Returns

`void`

**`Since`**

1.1.114

#### Defined in

[src/lib/table/table-scope.ts:3526](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/table-scope.ts#L3526)

___

### setFooterVisible

▸ **setFooterVisible**(`visible`): `void`

Shows or hides the footer and repaints (see [TableApi.setFooterVisible](TableApi.md#setfootervisible)).

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `visible` | `boolean` | false hides the footer |

#### Returns

`void`

#### Defined in

[src/lib/table/table-scope.ts:4179](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/table-scope.ts#L4179)

___

### setHeaderGroupCollapsed

▸ **setHeaderGroupCollapsed**(`id`, `collapsed`): `boolean`

Collapses or expands a header group by its id ([TableApi.setHeaderGroupCollapsed](TableApi.md#setheadergroupcollapsed)).

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `id` | `string` | [CellGroupIf.id](../interfaces/CellGroupIf.md#id) or the path of the labels, e.g. `"Customer"` |
| `collapsed` | `boolean` | true = collapse |

#### Returns

`boolean`

false if the header has no such group

**`Since`**

1.1.92

#### Defined in

[src/lib/table/table-scope.ts:3787](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/table-scope.ts#L3787)

___

### setHeaderVisible

▸ **setHeaderVisible**(`visible`): `void`

Shows or hides the header and repaints (see [TableApi.setHeaderVisible](TableApi.md#setheadervisible)).

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `visible` | `boolean` | false hides the header |

#### Returns

`void`

#### Defined in

[src/lib/table/table-scope.ts:4170](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/table-scope.ts#L4170)

___

### setHostAriaAttribute

▸ **setHostAriaAttribute**(`key`, `value`): `void`

Sets (or with `undefined` removes) an ARIA attribute of the host and remembers the app's own value the first
time, so that [removeHostAria](TableScope.md#removehostaria) can restore it (e.g. an `aria-label` the app set on an Angular host).

#### Parameters

| Name | Type |
| :------ | :------ |
| `key` | `string` |
| `value` | `undefined` \| `string` |

#### Returns

`void`

**`Since`**

1.1.91

#### Inherited from

[RenderScope](RenderScope.md).[setHostAriaAttribute](RenderScope.md#sethostariaattribute)

#### Defined in

[src/lib/table/ele-scope.ts:288](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/ele-scope.ts#L288)

___

### setHostKeyShortcuts

▸ **setHostKeyShortcuts**(`value`): `void`

Sets `aria-keyshortcuts` of the host (the fill handle's keyboard alternative); removed again by [destroy](TableScope.md#destroy).

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `value` | `undefined` \| `string` | e.g. `"Control+D Control+R"`; `undefined` restores the value before |

#### Returns

`void`

**`Since`**

1.1.96

#### Defined in

[src/lib/table/table-scope.ts:2388](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/table-scope.ts#L2388)

___

### setParentWidth

▸ **setParentWidth**(`widthInPixel`): `void`

`TableModelIf.setParentWidth` – remembers the width for [adjustRelativeColumnWidthsToScrollBar](TableScope.md#adjustrelativecolumnwidthstoscrollbar).

#### Parameters

| Name | Type |
| :------ | :------ |
| `widthInPixel` | `number` |

#### Returns

`void`

#### Inherited from

[RenderScope](RenderScope.md).[setParentWidth](RenderScope.md#setparentwidth)

#### Defined in

[src/lib/table/render-scope.ts:951](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/render-scope.ts#L951)

___

### setPivotConfig

▸ **setPivotConfig**(`changes`, `rows?`): `boolean`

Pivots a pivot table again (see [TableApi.setPivotConfig](TableApi.md#setpivotconfig)): new columns, header and totals in the same model,
then the layout of the table is built again. Sorting and selection are reset (the columns are different).

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `changes` | `Partial`\<[`PivotConfigIf`](../interfaces/PivotConfigIf.md)\<`any`\>\> | the changed parts of the configuration |
| `rows?` | `unknown`[] | new source rows |

#### Returns

`boolean`

false if the table model is no pivot table

**`Since`**

1.1.94

#### Defined in

[src/lib/table/table-scope.ts:3179](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/table-scope.ts#L3179)

___

### setRawValue

▸ **setRawValue**(`rowIndex`, `columnIndex`, `value`): `boolean`

Writes a value without the column's `editInputPipe` (values copied inside the table are already converted – a pipe
that expects text could break them). All area models apply the pipe in `setValue`, so it is left out for the call.

#### Parameters

| Name | Type |
| :------ | :------ |
| `rowIndex` | `number` |
| `columnIndex` | `number` |
| `value` | `unknown` |

#### Returns

`boolean`

#### Inherited from

[RenderScope](RenderScope.md).[setRawValue](RenderScope.md#setrawvalue)

#### Defined in

[src/lib/table/render-scope.ts:1307](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/render-scope.ts#L1307)

___

### setRowGroupBy

▸ **setRowGroupBy**(`groupBy`): `boolean`

Groups the rows of a row grouping by other levels (see [TableApi.setRowGroupBy](TableApi.md#setrowgroupby)).

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `groupBy` | [`RowGroupField`](../modules.md#rowgroupfield)[] | the new levels, top first |

#### Returns

`boolean`

false if the body is no row grouping

#### Defined in

[src/lib/table/table-scope.ts:3108](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/table-scope.ts#L3108)

___

### setSelectionModel

▸ **setSelectionModel**(`sm`, `rerender?`): `void`

Sets the selection model for the table.

#### Parameters

| Name | Type | Default value | Description |
| :------ | :------ | :------ | :------ |
| `sm` | [`SelectionModel`](SelectionModel.md) | `undefined` | The selection model to be set. |
| `rerender` | `boolean` | `false` | Optional parameter indicating whether to rerender the table after setting the selection model. Default value is false. |

#### Returns

`void`

- This method does not return any value.

#### Defined in

[src/lib/table/table-scope.ts:3757](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/table-scope.ts#L3757)

___

### setTreeRowExpanded

▸ **setTreeRowExpanded**(`row`, `expanded`): `boolean`

Expands or collapses one row of a tree table, repaints, and remembers the state (`autoRestoreOptions`).

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `row` | [`TreeRowIf`](../interfaces/TreeRowIf.md)\<`any`\> | a tree row of the body model |
| `expanded` | `boolean` | the new state |

#### Returns

`boolean`

false if the body is no tree or the state was already set

#### Defined in

[src/lib/table/table-scope.ts:3090](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/table-scope.ts#L3090)

___

### setViewportScrollLeft

▸ **setViewportScrollLeft**(`x`): `void`

Sets the horizontal scroll position of the body as distance from the **start** (see [getViewportScrollLeft](TableScope.md#getviewportscrollleft)).

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `x` | `number` | px from the start |

#### Returns

`void`

**`Since`**

1.1.98

#### Inherited from

[RenderScope](RenderScope.md).[setViewportScrollLeft](RenderScope.md#setviewportscrollleft)

#### Defined in

[src/lib/table/ele-scope.ts:251](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/ele-scope.ts#L251)

___

### shiftEditorRow

▸ **shiftEditorRow**(`shift`): `void`

Live data (since 1.1.108): the in-cell editor (`getEditRenderer`) and its draft follow their row when rows were
removed at the start or inserted; a removed row closes the editor.

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `shift` | [`RowIndexShift`](RowIndexShift.md) | how the display indices move |

#### Returns

`void`

#### Inherited from

[RenderScope](RenderScope.md).[shiftEditorRow](RenderScope.md#shifteditorrow)

#### Defined in

[src/lib/table/render-scope.ts:626](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/render-scope.ts#L626)

___

### showColumnChooser

▸ **showColumnChooser**(`anchor?`): `void`

See [TableApi.showColumnChooser](TableApi.md#showcolumnchooser).

#### Parameters

| Name | Type |
| :------ | :------ |
| `anchor?` | `HTMLElement` |

#### Returns

`void`

**`Since`**

1.1.114

#### Defined in

[src/lib/table/table-scope.ts:3503](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/table-scope.ts#L3503)

___

### showColumnFilterMenu

▸ **showColumnFilterMenu**(`column`): `boolean`

See [TableApi.showColumnFilterMenu](TableApi.md#showcolumnfiltermenu).

#### Parameters

| Name | Type |
| :------ | :------ |
| `column` | `string` \| `number` \| [`ColumnDefIf`](../interfaces/ColumnDefIf.md) |

#### Returns

`boolean`

**`Since`**

1.1.114

#### Defined in

[src/lib/table/table-scope.ts:3481](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/table-scope.ts#L3481)

___

### showLoadingOverlay

▸ **showLoadingOverlay**(`text?`): `void`

Shows the loading overlay over the body (see [TableApi.showLoadingOverlay](TableApi.md#showloadingoverlay)).

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `text?` | `string` | text for this overlay, default [OverlayOptionsIf.loadingText](../interfaces/OverlayOptionsIf.md#loadingtext) |

#### Returns

`void`

**`Since`**

1.1.92

#### Defined in

[src/lib/table/table-scope.ts:1099](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/table-scope.ts#L1099)

___

### showNoRowsOverlay

▸ **showNoRowsOverlay**(`text?`): `void`

Shows the "no rows" overlay (see [TableApi.showNoRowsOverlay](TableApi.md#shownorowsoverlay)).

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `text?` | `string` | text for this overlay, default [OverlayOptionsIf.noRowsText](../interfaces/OverlayOptionsIf.md#norowstext) |

#### Returns

`void`

**`Since`**

1.1.92

#### Defined in

[src/lib/table/table-scope.ts:1109](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/table-scope.ts#L1109)

___

### snapToDevicePixel

▸ **snapToDevicePixel**(`px`): `number`

Rounds a pixel offset to whole device pixels. The scroll offsets are derived from a scroll factor and are
fractional; rows and cells placed at fractional positions render blurry text and 1px borders.

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `px` | `number` | offset in CSS pixels |

#### Returns

`number`

offset snapped to the device pixel grid

#### Inherited from

[RenderScope](RenderScope.md).[snapToDevicePixel](RenderScope.md#snaptodevicepixel)

#### Defined in

[src/lib/table/render-scope.ts:1547](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/render-scope.ts#L1547)

___

### sort

▸ **sort**(`compareFn`): `void`

#### Parameters

| Name | Type |
| :------ | :------ |
| `compareFn` | (`a`: `any`, `b`: `any`) => `number` |

#### Returns

`void`

#### Defined in

[src/lib/table/table-scope.ts:4368](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/table-scope.ts#L4368)

___

### sortByColumn

▸ **sortByColumn**(`column`, `sortState?`): `boolean`

Sorts the body by one column – the same as a click on its header (header icon, filter and
auto-restore included). Without `sortState` the next state of the column's sort order is used
(asc → desc → asc …).

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `column` | `string` \| `number` | column index or property, e.g. 10 or "total" |
| `sortState?` | [`SortState`](../modules.md#sortstate) | "asc", "desc" or "" (unsorted icon, rows keep their current order) |

#### Returns

`boolean`

false if the column does not exist

#### Defined in

[src/lib/table/table-scope.ts:3636](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/table-scope.ts#L3636)

___

### startEditing

▸ **startEditing**(`rowIndex`, `columnIndex`, `mode?`, `textSelection?`): `boolean`

Opens the cell editor of a body cell: the editor above the cell (Excel-style editing) or – for columns with an
own `getEditRenderer`, and without `tableOptions.editing` – the editor inside the cell.

#### Parameters

| Name | Type | Default value | Description |
| :------ | :------ | :------ | :------ |
| `rowIndex` | `number` | `undefined` | display row index |
| `columnIndex` | `number` | `undefined` | model column index |
| `mode?` | [`CellEditMode`](../modules.md#celleditmode) | `'edit'` | "edit" (F2, Enter, double click) or "enter" (typing) |
| `textSelection?` | ``"all"`` \| ``"end"`` | `undefined` | select the text or put the caret at the end (default: the option) |

#### Returns

`boolean`

true if an editor is open

**`Since`**

1.1.99

#### Defined in

[src/lib/table/table-scope.ts:612](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/table-scope.ts#L612)

___

### stateChanged

▸ **stateChanged**(`evt`): `void`

Reports a changed state to the event listener (called by [TableStateService](TableStateService.md)).

#### Parameters

| Name | Type |
| :------ | :------ |
| `evt` | [`GeStateChangeEvent`](GeStateChangeEvent.md) |

#### Returns

`void`

**`Since`**

1.1.92

#### Defined in

[src/lib/table/table-scope.ts:3320](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/table-scope.ts#L3320)

___

### storeColumnWidths

▸ **storeColumnWidths**(): `void`

Stores the widths of all columns in the table.

#### Returns

`void`

**`Function`**

storeColumnWidths

#### Inherited from

[RenderScope](RenderScope.md).[storeColumnWidths](RenderScope.md#storecolumnwidths)

#### Defined in

[src/lib/table/render-scope.ts:1489](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/render-scope.ts#L1489)

___

### subscribe

▸ **subscribe**(`listener`): () => `void`

Adds a listener next to the one given to the constructor (see [TableApi.subscribe](TableApi.md#subscribe)).

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `listener` | `Partial`\<[`EventListenerIf`](../interfaces/EventListenerIf.md)\> | the events of interest |

#### Returns

`fn`

removes the listener again

▸ (): `void`

Adds a listener next to the one given to the constructor (see [TableApi.subscribe](TableApi.md#subscribe)).

##### Returns

`void`

removes the listener again

**`Since`**

1.1.99

**`Since`**

1.1.99

#### Defined in

[src/lib/table/table-scope.ts:594](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/table-scope.ts#L594)

___

### takeFocusFromDetail

▸ **takeFocusFromDetail**(`rowIndex`): `void`

A detail row that holds the keyboard focus goes away (collapsed, destroyed, scrolled out of view): the host takes
the focus and the master row becomes the focused row – without a repaint (the caller repaints).

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `rowIndex` | `number` | display index of the master row (-1: only the host) |

#### Returns

`void`

**`Since`**

1.1.97

#### Defined in

[src/lib/table/table-scope.ts:2619](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/table-scope.ts#L2619)

___

### toggleBooleanCell

▸ **toggleBooleanCell**(`rowIndex`, `columnIndex`): `void`

Space on a cell with a `true`/`false` value (Excel-style editing): writes the opposite value.

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `rowIndex` | `number` | display row index |
| `columnIndex` | `number` | model column index |

#### Returns

`void`

**`Since`**

1.1.99

#### Defined in

[src/lib/table/table-scope.ts:868](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/table-scope.ts#L868)

___

### toggleColumnFilterMenu

▸ **toggleColumnFilterMenu**(`columnIndex`): `boolean`

Toggles the filter menu for `columnIndex` (used by the header funnel button).

#### Parameters

| Name | Type |
| :------ | :------ |
| `columnIndex` | `number` |

#### Returns

`boolean`

**`Since`**

1.1.114

#### Defined in

[src/lib/table/table-scope.ts:3490](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/table-scope.ts#L3490)

___

### toggleDetail

▸ **toggleDetail**(`rowOrIndex`, `source?`): `boolean`

Toggles the detail row of a master row (see [TableApi.toggleDetail](TableApi.md#toggledetail)).

#### Parameters

| Name | Type | Default value | Description |
| :------ | :------ | :------ | :------ |
| `rowOrIndex` | `unknown` | `undefined` | display index or row object |
| `source?` | [`GeDetailEventSource`](../modules.md#gedetaileventsource) | `'api'` | what changed it |

#### Returns

`boolean`

false if it is no master row

**`Since`**

1.1.97

#### Defined in

[src/lib/table/table-scope.ts:2556](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/table-scope.ts#L2556)

___

### toggleExpandCollapseAll

▸ **toggleExpandCollapseAll**(`expand?`): `void`

Toggles the expand or collapse state of all items in the body area model.

#### Parameters

| Name | Type | Default value | Description |
| :------ | :------ | :------ | :------ |
| `expand?` | `boolean` | `true` | Whether to expand or collapse all items. Default is true. |

#### Returns

`void`

#### Defined in

[src/lib/table/table-scope.ts:3069](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/table-scope.ts#L3069)

___

### toggleHeaderGroup

▸ **toggleHeaderGroup**(`mouseTargetData`): `void`

#### Parameters

| Name | Type |
| :------ | :------ |
| `mouseTargetData` | [`MouseTargetData`](MouseTargetData.md) |

#### Returns

`void`

#### Defined in

[src/lib/table/table-scope.ts:3770](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/table-scope.ts#L3770)

___

### toggleRowCheckbox

▸ **toggleRowCheckbox**(`rowIdx`, `_colIdx`, `areaIdent`): `void`

Toggles the checkbox state of a specific row in a table.

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `rowIdx` | `number` | The index of the row to toggle the checkbox state. |
| `_colIdx` | `number` | The index of the column. This parameter is unused. |
| `areaIdent` | [`AreaIdent`](../modules.md#areaident) | The identifier of the table area. |

#### Returns

`void`

- This method does not return anything.

#### Defined in

[src/lib/table/table-scope.ts:3212](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/table-scope.ts#L3212)

___

### updateCells

▸ **updateCells**(`events`, `repaintAll?`): `void`

Updates the cells in the table with the provided values and optionally repaints all cells.

#### Parameters

| Name | Type | Default value | Description |
| :------ | :------ | :------ | :------ |
| `events` | [`TableCellUpdateEventIf`](../interfaces/TableCellUpdateEventIf.md)[] | `undefined` | The array of events containing information about the cells to update. |
| `repaintAll` | `boolean` | `false` | Optional. If true, repaints all cells after updating. Defaults to false. |

#### Returns

`void`

#### Inherited from

[RenderScope](RenderScope.md).[updateCells](RenderScope.md#updatecells)

#### Defined in

[src/lib/table/render-scope.ts:1249](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/render-scope.ts#L1249)

___

### updateModelValueAfterEdit

▸ **updateModelValueAfterEdit**(`areaIdent`, `rowIndex`, `columnIndex`, `value`): `void`

Writes the text of a cell editor (called by the input handler on "change"). Batch edit: the value is marked as
pending instead. Uses [applyCellChanges](TableScope.md#applycellchanges) – one `onModelChanged` per edit, as before.

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `areaIdent` | [`AreaIdent`](../modules.md#areaident) | only `"body"` is edited |
| `rowIndex` | `number` | display index |
| `columnIndex` | `number` | model index |
| `value` | `string` | the text of the editor |

#### Returns

`void`

#### Defined in

[src/lib/table/table-scope.ts:1757](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/table-scope.ts#L1757)

___

### updateOverlay

▸ **updateOverlay**(): `void`

Shows the overlay that fits the body now (see [TableOverlay.update](TableOverlay.md#update)) and reports a change to
[onOverlayChanged](RenderScope.md#onoverlaychanged).

#### Returns

`void`

**`Since`**

1.1.92

#### Inherited from

[RenderScope](RenderScope.md).[updateOverlay](RenderScope.md#updateoverlay)

#### Defined in

[src/lib/table/render-scope.ts:1205](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/render-scope.ts#L1205)

___

### updateRowCountWithoutRender

▸ **updateRowCountWithoutRender**(`py`): `boolean`

Live data (since 1.1.108, prompt 018 part B): the body got more rows, but the drawn rows stay the same (rows
appended or sorted in behind the visible ones, the view does not follow). Updates heights, scroll content, scroll
bar and `aria-rowcount` – **without** rebuilding the cells. Returns false (and does nothing more) if that is not
enough: the vertical scroll bar appeared or disappeared (the widths change) or col-/rowspans exist.

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `py` | `number` | the content position to keep (the same rows as drawn) |

#### Returns

`boolean`

true if done, false if the caller must render

#### Inherited from

[RenderScope](RenderScope.md).[updateRowCountWithoutRender](RenderScope.md#updaterowcountwithoutrender)

#### Defined in

[src/lib/table/render-scope.ts:778](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/render-scope.ts#L778)

___

### writeCells

▸ **writeCells**(`cells`, `source`, `opts?`): [`CellChangeIf`](../interfaces/CellChangeIf.md)\<`any`\>[]

Writes cell values directly (no batch edit) – used by [applyCellChanges](TableScope.md#applycellchanges) and the batch commit.

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `cells` | \{ `columnIndex`: `number` ; `rowIndex`: `number` ; `value`: `unknown`  }[] | resolved cells (display/model indices) |
| `source` | [`CellChangeSource`](../modules.md#cellchangesource) | reported in the event |
| `opts?` | `Object` | changes written elsewhere (reported in the same event), no validation (commit: already checked) |
| `opts.extraChanges?` | [`CellChangeIf`](../interfaces/CellChangeIf.md)\<`any`\>[] | - |
| `opts.skipValidation?` | `boolean` | - |

#### Returns

[`CellChangeIf`](../interfaces/CellChangeIf.md)\<`any`\>[]

the written cells (including `extraChanges`)

**`Since`**

1.1.96

#### Defined in

[src/lib/table/table-scope.ts:1820](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/table-scope.ts#L1820)

___

### writePastedCells

▸ **writePastedCells**(`changes`, `source`, `raw`): [`CellChangeIf`](../interfaces/CellChangeIf.md)\<`any`\>[]

Writes pasted cells (copy, cut and paste): like [applyCellChanges](TableScope.md#applycellchanges) – not editable cells skipped, `validate`,
batch edit marks – with **one** `onModelChanged`; `raw` = values copied inside the table (no `editInputPipe`).

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `changes` | [`CellValueChangeIf`](../interfaces/CellValueChangeIf.md)[] | target cells (and emptied cut cells) |
| `source` | [`CellChangeSource`](../modules.md#cellchangesource) | `"paste"` or `"cut"` |
| `raw` | `boolean` | true: without `editInputPipe` |

#### Returns

[`CellChangeIf`](../interfaces/CellChangeIf.md)\<`any`\>[]

the written (batch edit: newly pending) cells

**`Since`**

1.1.99

#### Defined in

[src/lib/table/table-scope.ts:1924](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/table-scope.ts#L1924)

___

### writeUndoCells

▸ **writeUndoCells**(`cells`, `hidden`, `source`): [`CellChangeIf`](../interfaces/CellChangeIf.md)\<`any`\>[]

Writes the values of an undo or redo: without `editInputPipe` (the values were piped already) and validation, only
editable cells; cells of hidden rows (`hidden`, written into their objects already) in the same event; no new
step.

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `cells` | \{ `columnIndex`: `number` ; `rowIndex`: `number` ; `value`: `unknown`  }[] | shown cells |
| `hidden` | [`CellChangeIf`](../interfaces/CellChangeIf.md)\<`any`\>[] | cells of rows a filter hides |
| `source` | ``"undo"`` \| ``"redo"`` | reported in the event |

#### Returns

[`CellChangeIf`](../interfaces/CellChangeIf.md)\<`any`\>[]

the written cells (including `hidden`)

**`Since`**

1.1.99

#### Defined in

[src/lib/table/table-scope.ts:2082](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/table-scope.ts#L2082)

___

### create

▸ **create**(`hostElement`, `tableModel`, `tableOptions?`, `eventListener?`, `domService?`, `copyService?`): [`TableScope`](TableScope.md)

Creates a TableScope instance.

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `hostElement` | `HTMLDivElement` | The HTML div element that will contain the table. |
| `tableModel` | [`TableModelIf`](../interfaces/TableModelIf.md) | The table model object. |
| `tableOptions?` | [`TableOptionsIf`](../interfaces/TableOptionsIf.md) | The optional table options object. |
| `eventListener?` | [`EventListenerIf`](../interfaces/EventListenerIf.md) | The optional event listener object. |
| `domService?` | [`DomServiceIf`](../interfaces/DomServiceIf.md) | The optional DOM service object. |
| `copyService?` | [`CopyServiceIf`](../interfaces/CopyServiceIf.md) | The optional copy service object. |

#### Returns

[`TableScope`](TableScope.md)

- The newly created TableScope instance.

#### Defined in

[src/lib/table/table-scope.ts:421](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/table-scope.ts#L421)

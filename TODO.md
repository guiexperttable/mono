# TODO – GuiExpert Table Mono-Repo

> Offene Aufgaben. Herkunft: Code-Analyse und Aufsetzen des Mono-Repos (Oktober 2026).

- [x] wenn in den TableOptions headerSeparatorBorderVisible: false ist, dann sollte das Border-div (höhe=1) nicht gerendert werden. siehe ele-scope zeile 162 ff.
      → **Behoben in 1.1.103** (Branch `fix/bugfix-1.1.103`): Die sichtbare Linie kam gar nicht aus `ele-scope.ts` (das Div
      stand schon auf `display: none`), sondern aus `RenderScope.adjustAfterScrolling`: dort wurde bei jedem Render-Durchgang
      eine eigene 1-px-Linie unter den Header gezeichnet – ohne Blick auf die Option. Ebenso die senkrechte Linie hinter den
      fixierten West-Spalten (`fixedWestSeparatorBorderVisible`). Beide Linien fallen jetzt bei `false` weg; die vier
      Separator-Divs in `EleScope` werden bei `false` gar nicht mehr angelegt. Tests in `theming.browser.spec.ts`.
      Offen: ein Options-Objekt **ohne** diese Felder (Plain-Object statt `new TableOptions()`) behandelt `EleScope` als
      „aus“ (kein Div), `RenderScope` als „an“ (`!== false`, Linie wie bisher) – wie in 1.1.102; einheitlich machen? ·
      `api.setColumnWidth()` und wiederhergestellte Breiten (Zustand) werden bewusst nicht auf `minWidth`/`maxWidth`
      begrenzt (nur Ziehen und `autoResizeColumns`). · Offen (nur Kosmetik): bei `true` liegen Header- und West-Linie doppelt übereinander (Div aus `EleScope` + Linie aus
      `RenderScope`, Klasse `ge-table-body-west-vertical-border`, s. `// NOTE:` in `theming.browser.spec.ts`).

## Wrapper-Korrekturen

- [x] **Angular `TableComponent`: `(contextmenu)` feuert doppelt** (gefunden bei 015): Angular bindet einen Output,
      der wie ein DOM-Event heißt, **auch** an das native Event des Host-Elements; der Core lauscht am selben Element
      ohne `stopPropagation` → der Handler bekommt zuerst das `MouseEvent`, dann das `GeMouseEvent`. Umbenennen =
      Breaking Change. → **Behoben in 1.1.101 (additiv)**: neuer Output `contextMenu` in `TableComponent` (genau ein
      `GeMouseEvent`, wie `TableSignalComponent`), `contextmenu` bleibt und ist `@deprecated` (feuert weiter doppelt).
      Tests in `angular-builds/ng22/test/table.component.browser.spec.ts` (S9: `contextMenu` einmal; Charakterisierung
      für `contextmenu`, `it.fails` entfernt). Doku: Angular-Guide Abschnitte 2/10/14, `instructions.md`, Training
      `angular`. Erledigt (28.10.2026): `apps/angular-table-demo` (`mouseevent`) nutzt `(contextMenu)` (Pakete 1.1.102 von
      npm, im Browser geprüft: genau ein Aufruf mit `GeMouseEvent`).
- [x] **Solid-Wrapper** (`packages/solid-table/src/GuiexpertTable.tsx`): ruft keine Callback-Props auf
      (`mouseClicked`, `tableReady`, … sind in `GuiexpertTableProps` deklariert), sondern feuert DOM-`CustomEvent`s
      auf dem Container-Div. → Callback-Props wie bei React/Preact aufrufen (CustomEvents ggf. zusätzlich behalten).
- [x] **Vue-Wrapper** (`packages/vue3-table/src/lib/GuiexpertTable.vue`): Prop `debounceMouseClickDelay` ist
      deklariert, wird aber nicht verwendet. → Mouse-Click wie im Angular-Wrapper entprellen (oder Prop entfernen).
- [x] **Svelte-Wrapper** importiert den Core relativ (`'../../table/src'`) statt `@guiexpert/table` → Core wird ins
      Svelte-Paket gebündelt (doppelter Core, `instanceof`-Probleme). Auf Paket-Import umstellen.
- [x] **React-Wrapper**: `initialized` als lokale Variable statt `useRef`, kein Cleanup im `useEffect`,
      Änderungen an `tableModel`/`tableOptions` werden ignoriert. `onScroll` wird nicht weitergereicht.
      → `useEffect([tableModel, tableOptions])` mit `TableApi.destroy()` als Cleanup, Callbacks über `useRef`
      (dürfen sich frei ändern), `scroll`-Prop wird aufgerufen; StrictMode-Doppel-Init behoben. Zell-Komponenten
      werden verzögert ausgehängt (keine React-Warnung beim Modellwechsel). Demo: Umschalter „Only female“.
- [x] **Angular-Wrapper** (`packages/angular-table/src`): reagiert nicht auf `ngOnChanges` (neues `tableModel` wird
      ignoriert). → `ngOnChanges` baut die Tabelle bei neuem `tableModel`/`tableOptions` neu auf, `ngOnDestroy`
      ruft `destroy()`. Geprüft mit ng22-Build (JIT-Testseite, Signal-Input, Modellwechsel, Klick-Zählung).
- [x] **Preact-, Vue-, Solid-, Web-Component-Wrapper** übernehmen ein neues `tableModel`/`tableOptions` (Branch
      `fix/wrapper-model-change`): alte Tabelle mit `destroy()` freigeben, neu erzeugen, `tableReady` erneut; Unmount =
      `destroy()`. Dabei behoben: Preact rief `mouseMoved` nie auf und fror Callbacks beim Mounten ein; Vue teilte ein
      `new TableOptions()` als Prop-Default zwischen allen Instanzen (Selektionsmodell „wanderte“); Web Component:
      Daten vor dem Einhängen zeigten nur 1 Zeile, `data` ohne `tableOptions` warf, `contextmenu`-Event wurde vom Core
      verschluckt, Entfernen/Wieder-Einfügen (auch mit neuen Daten in derselben Task). Smoke-Tests für alle Wrapper
      (`pnpm test:wrappers`, CI-Job `test-wrappers`, Publish wartet darauf).
- [x] Wrapper – gefunden beim Testen, behoben (Branch `fix/visibility-wrappers`): Solid: `contextmenu`-CustomEvent kam
      nie an (auf dem Host-Div dispatcht, vom Core als zweiter Rechtsklick < 50 ms geschluckt) – Core-Fix:
      `MouseHandler.onContextmenu` ignoriert Nicht-`MouseEvent`s · Solid und Web Component dispatchen `scroll` nicht
      mehr bubbelnd (erreichte globale `scroll`-Listener) · Solid exportierte `GuiexpertTableProps` als Namespace →
      `export *` der Typen · Vue: `inheritAttrs: false` entfernt (`class`/`style`/Attribute landen am Element) ·
      vue3-table: totes `cypress/` gelöscht, `tsconfig.lib.json` nur noch `src/**` (Build ohne TS-Fehler) · Jest-Reste
      (`jest.config.ts`, `tsconfig.spec.json`) in react/preact/vue/solid gelöscht (Tests laufen mit Vitest). Offen:
      devDependency `solid-jest` (bleibt, um die Lockdatei nicht anzufassen).

- [x] **Alle Wrapper + demo-table-models bündelten eine komplette Kopie des Cores** (~210 KB je Paket, obwohl
      `@guiexpert/table` Abhängigkeit ist) → Core + Framework im Vite-Build extern (React 215 KB → 2 KB).
      Solid bündelte zusätzlich die Solid-Laufzeit, Svelte die Svelte-Laufzeit (veröffentlichtes svelte-table
      bricht deshalb selbst unter Svelte 4 mit „Function called outside component initialization“ ab).
- [x] React/Preact `ComponentRendererWrapper` riefen die Komponente als Funktion auf (Hooks kaputt); Preact nutzte
      `react-dom/client` (über compat mitgebündelt); Solid räumte Zell-Roots nie auf (Speicherleck).
- [x] **Svelte 5**: veröffentlichtes svelte-table lief nicht unter Svelte 5 (`lifecycle_outside_component` bzw.
      `svelte/internal`). → Paket liefert jetzt **Svelte-Quellcode** (`GuiexpertTable.svelte`, plain JS + `.d.ts`),
      kompiliert vom Svelte des Anwenders: läuft unter Svelte 4 **und** 5 (beides per Vite-Build + Browser getestet).
      Callback-Props `onTableReady`, `onMouseClicked` … für den Runes-Modus, `on:…`-Events bleiben.
      `ComponentRendererWrapper` nutzt unter Svelte 5 `mount()/unmount()`. Peer `^4.0.0 || ^5.0.0`, kein CJS-Build mehr.
      Demo auf Svelte 5 (Runes) umgestellt. Paketversion ab jetzt **5.x** (`scripts/version.mjs`), nächstes Release 5.1.86.
- [x] `vue3-table`: unnötige Laufzeit-Abhängigkeiten `vue-i18n`/`vue-router` entfernt – beim Release erwähnen. (In die
      Release-Notes 1.1.103 aufgenommen.)

## Core

- [x] **Header-Gruppen auf-/zuklappen** setzte alle Spaltenbreiten auf 100 px zurück und verschob die Gruppenzelle
      (`AreaModelCellGroups.toggleHeaderGroup` baute neue `ColumnDef`s). Jetzt bleiben die bestehenden Defs erhalten
      (Breite, Klassen, Renderer, Sortierung), nur `isVisible` kommt aus den neu aufgebauten Gruppen. Debug-Ausgabe
      `'####### !!!!!! *******'` in `TableScope.toggleHeaderGroup` entfernt.

- [x] **Core-CSS überschrieb die Höhe des Anwenders (bis 1.1.86):** `.ge-table { height: 100% }` liegt auf dem Host-Element.
      Je nach Bundle-Reihenfolge gewann es gegen `.table-div { height: 500px }` → Container 0 px, Body unsichtbar, Footer
      oben über dem Header (gefunden in der Demo, Vite mit mehreren Seiten). Fix: `:where(.ge-table)` (Spezifität 0).

- [x] **Typdateien der Wrapper kaputt (bis 1.1.86):** die `.d.ts` von react-, preact-, solid-, vue3-, webcomponent-table
      (und demo-table-models) importierten `'../../../table/src'` statt `'@guiexpert/table'` (vite-plugin-dts löste den
      Vite-Alias auf) → bei Anwendern TS2307 bzw. untypisierte Props. Fix: `aliasesExclude` im dts-Plugin. Zusätzlich
      `HeaderGroupOptions`/`HeaderGroupOptionsIf` im Core exportiert (waren nicht öffentlich). Callback-Typen in
      React/Preact/Solid (`GeMouseEventFn` …) von `=> {}` auf `=> void` – sonst wäre `tableReady={api => console.log(api)}`
      ein Typfehler. Geprüft mit gepackten
      Paketen + `tsc --strict` ohne `skipLibCheck`. **Release 1.1.87 nötig.**

- [x] **Release 1.1.88** (1.1.87 wurde nur getaggt – `v1.1.87` zeigt auf einen Commit mit Version 1.1.86, der
      Workflow hat deshalb nichts veröffentlicht). Enthält zusätzlich:
  - `autoResizeColumns()` schätzte 10 px pro Zeichen nur aus dem Body → Datum und Footer-Summen abgeschnitten.
    Jetzt Header + Body + Footer, gemessen mit `canvas.measureText` in Schrift und Padding eines echten Labels
    (je Spalte max. 30 Kandidaten, ein Durchlauf → 100.000 Zeilen in < 0,5 s).
  - Filter verlor die Sortierung: `externalFilterChanged()` baute `filteredRows` aus den unsortierten Zeilen, das
    Sortier-Symbol blieb stehen. Jetzt wird die letzte Sortierung erneut angewendet; `sort(fn)` löscht die
    Header-Symbole (sie stimmen dann nicht mehr).
  - `copyToClipboard()` kopierte versteckte Spalten mit und hing ohne Inhalt für immer (Promise nie erfüllt).
    `downloadExcel()` exportierte versteckte Spalten ebenfalls – jetzt nur sichtbare (= aktuelle Sicht).
  - Bereichsauswahl per Maus-Ziehen (Typ `"range"`) – vorher nur Shift-Klick.
  - `ColumnDef.create()` ohne `sortable` setzte `sortIconVisible = FalseFn` → späteres `sortable = TrueFn` sortierte
    ohne Symbol. Sortier-Symbol überdeckte rechtsbündige Header-Texte (Label bekommt jetzt Platz).
- [x] **Release 1.1.89** (gefunden beim Drehen der Folgen 030/031):
  - Zellen ohne Wert (`undefined`/`null`) zeigten den Text „undefined“ (z. B. Elternzeilen im Baum).
  - Zwei schnelle Klicks auf **verschiedene** Zellen (< 500 ms, z. B. zwei Baum-Pfeile) galten als Doppelklick –
    der zweite Klick ging verloren. Doppelklick jetzt nur auf derselben Zelle.
  - Inline-Editing war praktisch unbenutzbar: Doppelklick auf eine Zelle mit Renderer (Balken, Badge, Komponente)
    öffnete keinen Editor (Attribute nur am Event-Target gesucht); der Editor erschien zusätzlich in Header-Zeile 0
    und bekam keinen Fokus; Tastenkürzel (z. B. ⌘/Strg+A) liefen auch im Editor und bauten die Zelle neu → Eingabe weg.
    Jetzt: `closest()` für die Zell-Attribute, Editor nur im Body, Fokus nach jedem Neuzeichnen, Kürzel ignorieren
    Eingabefelder.
  - `updateCells()` und der Editor-Fokus suchten Zellen per `document.querySelector` → bei mehreren Tabellen auf
    einer Seite traf es die falsche. Jetzt nur im eigenen Host-Element.
  - Zustand merken (`autoRestoreOptions`, Folge 033): Sortier-Symbol zeigte nach dem Laden die Spalten-Defaults statt
    der wiederhergestellten Sortierung; die Scroll-Position wurde oft nie gespeichert (gemeinsamer Debounce-Timer mit
    `debounceRepaint` brach das Speichern ab); Baum: ohne gespeicherten Zustand wurde alles aufgeklappt, verschachtelte
    Knoten wurden nie wiederhergestellt (nur sichtbare Zeilen durchlaufen), eine zugeklappt startende Tabelle merkte
    sich das Aufklappen nicht (Modus jetzt aus dem ersten Klick); `localStorage` ohne try/catch (Private Mode → Fehler
    beim Start); `autoConvertMapToObject` vertauschte Schlüssel und Wert.
- [x] **Release 1.1.90**:
  - `TableOptions`: Standard-`SelectionModel`/`FocusModel` waren modulweite Singletons → mehrere Tabellen ohne
    eigenes `getSelectionModel` teilten Auswahl und Fokus. Jetzt erzeugt jeder `TableScope` eigene Modelle
    (Reihenfolge: Tabellenmodell → Options → eigenes Modell); Defaults in `TableOptions` sind `undefined`.
  - `TreeFactory.buildTreeRows(data, { childrenProperty, expanded, deepMaxLimit })` – `expanded: false` oder
    `(row, deep) => boolean`; `deepMaxLimit` wird jetzt an die Rekursion weitergegeben.
  - Excel: ZIP-Einträge mit DEFLATE (`CompressionStream('deflate-raw')`, Fallback unkomprimiert) – 40 MB → 3,9 MB;
    `downloadExcel()` liefert `Promise<void>`, neu `ExcelService.createExcelBlob()`; Object-URL wird freigegeben.
  - `tableApi.sortByColumn(column, sortState?)` – Sortieren per eigenem Button wie per Doppelklick.
  - tsc-Fehler TS2802 (Set-Iteration bei ES5-Target) in `calcAutoColumnWidths` behoben.
- [x] `TableScope.destroy()` / `TableApi.destroy()`: entfernt alle DOM-Listener (u. a. `window` resize – vorher ein
      Leck bei jedem Neuaufbau), trennt den ResizeObserver, meldet sich bei Selection-/Focus-Model ab, ruft die
      Renderer-Cleanups. Grundlage für den Modellwechsel in allen Wrappern.
- [x] `api.sort(fn)` / `api.reSort()` zeichneten nicht neu (neue Reihenfolge erst nach dem nächsten Scrollen).
- [x] Excel-Export: ZIP ohne CRC-32 (immer 0 → strenge Leser wie Python `zipfile` lehnen ab), Zeilennummern als
      Literal `${r + 1}`, Blattgröße fest `A1:B3`. Behoben und mit openpyxl geprüft.
- [x] Footer-Summen über gefilterte Zeilen: fertige Klasse `AreaModelAggregateFooter` + Fabrik-Option `footerAggregates`
      (Prompt 005 `prompts/005-aggregation-gesamtzeile.md`, ab 1.1.94; instructions.md 5.4).

- [x] `TableApi.setColumnVisible()`, `isColumnVisible()`, `setHeaderVisible()`, `isHeaderVisible()`,
      `setFooterVisible()`, `isFooterVisible()` implementiert (Branch `fix/core-api`): Spalte über `ColumnDef.isVisible`
      (Breite 0, Copy/Excel überspringen sie, Wieder-Einblenden stellt die alte Breite her; Index, Property oder
      ColumnDef), Header/Footer über ein Flag im `TableModel` (Höhe 0, Daten bleiben). `TableModelIf` bekommt die
      Methoden als optionale Member.
- [x] Sichtbarkeit (Branch `fix/visibility-wrappers`): Gewichts-Breiten („weight“) verteilen den Platz nur noch auf
      angezeigte Spalten (vorher zählten ausgeblendete in `usedWidth` → Lücke) · API und Header-Gruppen entscheiden
      gemeinsam (`column/column-visibility.ts`): eine per `setColumnVisible` ausgeblendete Spalte bleibt nach dem
      Aufklappen ihrer Gruppe aus und umgekehrt (vorher überschrieb `toggleHeaderGroup` `isVisible`) ·
      `AreaModelCellGroups` gibt nichts mehr per `console.table` aus · Pfeiltasten überspringen ausgeblendete Spalten
      und scrollen horizontal: neu `api.ensureColumnIsVisible(col)` (Gegenstück zu `ensureRowIsVisible`).
- [x] Performance: `RenderScope.adjustArea` iterierte ab Zeile 0 bis zur ersten sichtbaren Zeile (O(n) pro
      Scroll-Frame). Branch `perf/constant-row-height`: `getConstantRowHeight()` → Startindex direkt berechnet
      (2 Mio. Zeilen, Tabellenende: 28,7 → 14,6 ms; Ausgabe an 265 Positionen identisch, Messung s. Commit).
- [x] **Hover-Zeile/-Spalte versetzt bei großen Tabellen** (gefunden in `apps/table-demo`, 1000 × 100 mit 2 Header- und
      2 Footer-Zeilen, 2 + 2 fixierten Spalten): `adjustHoverRows`/`getColumnLeftInHost` rechneten mit
      `scrollTop`/`scrollLeft` des Scroll-Viewports. Dessen Bereich ist aber nicht der gerenderte Inhaltsbereich
      (Viewport reicht über den Footer, Wrapper + 1 px, East-Spalten und vertikale Scrollleiste) – der Versatz wuchs mit
      der Scrollposition (Mitte ~34 px, Ende ~67 px). Jetzt mit dem gerenderten Versatz (`contentScrollTop`,
      neu `getContentScrollLeft()`); Browser-Test für oben links / Mitte / Ende.
- [x] Performance, Teil 2: variable Zeilenhöhen weiterhin O(n) → Prefix-Summen + Binärsuche (Invalidierung bei
      Filter/Sortierung/Baum-Toggle beachten). Erledigt mit Prompt 011: `RowLayout` (`row-layout/`), `RenderScope.getBodyRowLayout()`;
      2 Mio. Zeilen mit variablen Höhen 28,2 → 19,5 ms je Frame (konstant: 20–22 ms, Container; `scripts/measure-render.mjs
      --variable 1`). `drawBigCell` (Body) rechnet `y1` ebenfalls aus dem Layout statt O(r1) je Span und Frame.
- [x] Performance, Teil 3a: `adjustColumnsToRowParent` las pro Zeile `scrollViewport.scrollLeft` (Wert wurde nie
      benutzt) → erzwungenes Layout je Zeile. Entfernt (Baum 30 → 19,5 ms, Objekt-Array 10,4 → 7 ms, gesamt mit
      Teil 1: 2 Mio. Zeilen Ø 16,5 → 6,0 ms, max 28,7 → 9,6 ms).
- [ ] Performance, Teil 3b: weitere Hotspots laut CPU-Profil (Baum): `setStyle` (~11 %), DOM-Neuaufbau je Scroll
      (Zeilen-/Zell-Divs recyceln statt neu erzeugen wäre der große Hebel).
- [x] `AreaModel.getYPosByRowIndex()` lieferte in der Basisklasse 0 (Branch `perf/constant-row-height`, im Browser geprüft) → `scrollToIndex()`/`ensureRowIsVisible()` sind für
      eigene Modelle ohne Override falsch. Default aus `getRowHeight()` berechnen (bzw. `getConstantRowHeight()`).
- [x] `getLastVisibleRowIndex()`/`getLastFullVisibleRowIndex()` lieferten am Tabellenende bzw. bei wenigen Zeilen −1
      (Folgefehler in `ensureRowIsVisible`). Behoben im selben Branch.
- [x] Sehr große Inhalte: Branch `fix/huge-scroll-height` – Scrollhöhe auf `EleScope.maxScrollHeightInPx` (8 Mio. px)
      gedeckelt. Vorher bei 2 Mio. Zeilen: fehlende Zeilenlinien/verrutschter Text am Tabellenende (GPU-Präzision),
      `scrollToIndex()` landete immer am Ende, Hover-Zeile unsichtbar (y = 33,5 Mio. px), Mausrad doppelt so schnell.
- [ ] Gedeckelte Höhe in Firefox und Safari testen (dort andere Höhen-Limits); evtl. `maxScrollHeightInPx` je Browser.
- [ ] `AsyncBodyAreaModelObjectArray` – unfertige Source-Leiche (nicht exportiert, fehlerhafte Indizes).
      Entscheiden: fertigstellen (Server-Side-Row-Model) oder löschen. *(später)*

## Feature-Prompts (`prompts/`, Okt. 2026)

Lücken gegenüber ag-Grid 36.2, je ein Arbeitsauftrag für eine neue Sitzung (API-Entwurf → Vitest → Code → Doku →
Demos → Website → Training → Demo-Repo → Video). Index, Reihenfolge und Abhängigkeiten: **`prompts/README.md`**,
gemeinsame Regeln: `prompts/000-arbeitsweise.md`.

- [x] **001 Screenreader-Unterstützung (ARIA)** – Branch `feat/aria`, Design `prompts/001-aria-screenreader.design.md`:
      `role="grid"`/`"treegrid"`, Zeilen/Zellen mit Index und Zählung über alle Zeilen (Virtual Scrolling),
      `aria-activedescendant`, Header-Fokus, Pos1/Ende/Bild/Enter, Live-Region, `ariaTexts`, axe-core in den Browser-Specs.
      Offen: manuelle Tests mit NVDA/JAWS/VoiceOver (Protokoll im Design-Dokument § 8) – **vor dem Release**.
- [ ] ARIA-Folgepunkte: Tooltip bei Tastaturfokus sichtbar machen (`title` erreicht nur Screenreader) · Spaltenbreite
      und -reihenfolge per Tastatur · „alle auf-/zuklappen“-Icon im Baum-Header per Tastatur (heute `aria-hidden`,
      Enter je Knoten) · Demo-Repo-Folge `ep-035` (nach dem Release).
- [x] **002 Overlays „Lädt…“ / „Keine Daten“** – Branch `feat/overlays`, Design
      `prompts/002-overlays-laden-keine-daten.design.md`: `showLoadingOverlay`/`showNoRowsOverlay`/`hideOverlay`/
      `getOverlayState`, `tableOptions.overlayOptions`, automatisch „No rows to show“ / „No matching rows“
      (`AreaModelIf.getUnfilteredRowCount?`), CSS-Spinner, `loading`-Prop in allen Wrappern, CRUD zeigt beim Laden das
      Overlay. Offen: Angular-Smoke-Test (es gibt noch kein Angular-Test-Setup), Demo-Repo (nach dem Release).
- [x] **003 Zustand speichern vervollständigen + State-API** – Branch `feat/table-state`, Design
      `prompts/003-zustand-speichern.design.md`: `TableStateIf` (JSON, Spalten nach Property, Zeilen nach `getRowId`),
      `api.getState/applyState/resetState/setCustomState/setHeaderGroupCollapsed`, `tableOptions.initialState`,
      `onStateChanged` (`GeStateChangeEvent`, entprellt, `stateChanged` in allen Wrappern), Speicher-Adapter
      (`autoRestoreOptions.storage`), neue Flags `autoRestoreColumnLayout/HeaderGroupState/CustomState`,
      `autoRestoreCheckedState`/`autoRestoreSelectedState` wirken, ein Schlüssel `<key>tableState` (Migration der drei
      alten Schlüssel), Warnung ohne `getStorageKeyFn`. Fehler S5 (Sortierung nach Index) behoben.
      Offen: Demo-Repo (Kap. 33 hat schon einen Tag – kein neuer), Angular-Demo `columndef` erst nach dem Release.
- [ ] Folgepunkte 003: alte Schlüssel (`<key>sortingState`, `scrollState`, `collapsedExpandedState`) bis 1.2 lesen, dann
      `readLegacyState` und die `@deprecated` `StoreState*Service`-Klassen entfernen · Fokuszelle im Zustand (ag-Grid
      hat sie) · Mehrspalten-Sortierung per Shift-Klick im Header (Speicher und `applyState` können sie schon) ·
      Programmatische Änderungen an Haken über das Modell werden erst mit der nächsten Änderung oder `destroy()`
      gespeichert · ~~Verschieben über die Grenze fixierter Spalten (Drag und Restore) prüfen~~ (1.1.110, Prompt 022:
      Ziehen bleibt im eigenen Bereich; `applyState` stellt die gespeicherte Reihenfolge weiter auch über die Grenze her –
      gespeichert wird nur, was der Nutzer bzw. die App erzeugt hat).
- [x] **004 Zeilennummern** – Branch `feat/row-numbers`, Design `prompts/004-zeilennummern.design.md`:
      `RowNumberColumnDef` (+ `isRowNumberColumnDef`, `RowNumberCellRenderer`, `RowNumberOptions`), Flag
      `rowNumbersVisible` in `TableFactory.createTableModel` (Spalte vorne, fixiert), Zählweise `display`/`original`,
      `format`, Breite folgt der größten Nummer, `role="rowheader"`, Klick wählt die Zeile (`range`), „#“ wählt alles,
      kein Export ohne `exported: true`, nicht zieh-/sortier-/resizebar, Checkbox/Baumpfeil rücken hinter die Nummer;
      neu `api.getColumnIndex(property)`. Selbständig umgesetzt (Entscheidungen im Design ohne Freigabe-Runde).
      Offen: Demo-Repo entfällt (kein neues Kapitel), Angular-Demo erst nach dem Release.
- [ ] Folgepunkte 004: Gruppenzeilen (006) nicht nummerieren (`isGroupRow?` am Body-Modell, s. Design § 2.7) · ~~Row Drag
      (009) kann die Nummernspalte als Griff nutzen~~ (erledigt: `rowNumberColumnDef.rowDrag = true`) · `MouseHandler.getArrowColumnIndex` ignoriert
      `showCheckboxWihoutExtraColumn` (anders als `RenderScope.getTreeArrowColumnIndex`, schon vor 004) · Speicher der
      Positions-`Map` im Modus `original` (evtl. Index am Modell statt Map).
- [x] **005 Aggregation und Gesamtzeile** – Branch `feat/aggregation`, Design `prompts/005-aggregation-gesamtzeile.design.md`:
      `AggregatorIf` (`init`/`add`/`merge`/`result`, Zustand statt Zahl → Mittelwert über Gruppen korrekt), `Aggregators`
      (sum, count, avg, min, max, countDistinct, first, last; Summen mit Neumaier-Kompensation), `aggregate()`,
      `aggregateColumns()`, `createValueGetter()`, `formatAggregateValue()`; `AreaModelAggregateFooter` + Fabrik-Option
      `footerAggregates` (eine oder mehrere Gesamtzeilen, Spalten nach Property, Beschriftung `rowheader`, Cache);
      optional `AreaModelIf.invalidateDerivedValues?()` – die Tabelle ruft es bei Filter, Sortierung, Editieren, `updateCells()` und
      `api.repaint()`/`repaintHard()`; `AreaModelTree.getLeafRows()`; `api.getSelectionAggregates()` /
      `SelectionAggregator` (Statusleiste). Grundlage für 006–008. Selbständig umgesetzt.
      Offen: Demo-Repo entfällt (kein neues Kapitel), Angular-Demo erst nach dem Release.
- [ ] Folgepunkte 005: Excel-Formeln für die Gesamtzeile (`=SUBTOTAL(109, …)`; der XLSX-Writer kennt keine `<f>`-Zellen) ·
      Gesamtzeile oben (ag-Grid `grandTotalRow: "top"`) · Beschriftung über leere Nachbarspalten (Colspan) · Live-Daten mit
      Millionen Zeilen: je `updateCells()` ein voller Durchlauf (inkrementelle Summen nur ohne Filter möglich) · ~~008:
      `ColumnDef.valueGetter` im Footer zuerst auflösen~~ (erledigt mit 008) · Review-Nits (Design § 5): Auswahl-Aggregate im Baum
      zählen sichtbare Zeilen, der Footer Blätter · `footerAggregates` + `bodyData` ohne `columnDefs` warnt nicht · eigener
      Aggregator mit Feld `aggregator` wird als Spec gelesen.
- [x] **006 Row Grouping** – Branch `feat/row-grouping`, Design `prompts/006-row-grouping.design.md`: DOM-freie Engine
      `groupRows()` / `aggregateRowGroups()` (`rowgroup/`, Grundlage für 007), `RowGroup`, `AreaModelRowGroups` (Unterklasse
      von `AreaModelTree`), `RowGroupFactory.createTableModel()`, `RowGroupColumnDef`, `api.setRowGroupBy()` /
      `getRowGroupBy()`, `AreaModelIf.invalidateDerivedValues?(change?)` mit `DerivedValuesChangeIf`, `isRowGroup`,
      `isGroupRow`, `isAreaModelRowGroups`, `isRowGroupColumnDef`; CSS `ge-table-row-group*`. Showcase `rowgrouping`,
      Training-Kapitel 36, `videos/07-row-grouping/`. Selbständig umgesetzt.
      Offen: Demo-Repo `ep-036` (nach dem Release, Freigabe), ~~Angular-Demo-Route `rowgroup`~~ (erledigt 28.10.2026:
      `demo/rowgroup`, Umgruppieren, Filter, alle auf/zu), Bench auf dem Mac nachmessen.
- [ ] Folgepunkte 006: Gruppenleiste per Drag & Drop (baut auf `api.setRowGroupBy`) · Excel-Gliederung (Outline-Level)
      für Gruppenzeilen · Zeilennummern zählen Gruppenzeilen mit (004-Folgepunkt: evtl. nur Detailzeilen nummerieren) ·
      eine selbst ausgeblendete gruppierte Spalte erscheint nach dem Umgruppieren wieder (`row-group-layout.ts` merkt nur
      eigene Ausblendungen) · `setValue` mit geändertem Gruppierfeld außerhalb von `batch()` baut je Aufruf neu auf ·
      Gesamtzeile oben/Zwischensummen unten (ag-Grid `groupTotalRow`) · `AreaModelRowGroups` mit 1 Mio. Zeilen ~1,2 s im
      Container (eine `TreeRow` je Zeile; Engine 0,64 s) · Website-Showcases laden eine eigene CSS-Kopie
      (`src/styles/ge-table.css`) statt `@guiexpert/table/css/main.css` – neue Klassen dort jedes Mal nachtragen.
- [x] **007 Pivot-Tabellen** – Branch `feat/pivot`, Design `prompts/007-pivot.design.md`: DOM-freie Engine `pivotRows()` →
      `PivotResult` (`pivot/`, nutzt `groupRowsResolved` aus 006), `PivotFactory.createTableModel()` → `PivotTableModel`
      (Unterklasse von `TableModel`), `AreaModelPivot` (Unterklasse von `AreaModelTree`), `AreaModelPivotFooter`,
      `PivotColumnDef`, `api.setPivotConfig()` / `getPivotConfig()`, `AreaModelCellGroups.setGroups()`,
      `AreaModelIf.isRowHeaderCell?()`, `isPivotTableModel`, `isAreaModelPivot`, `isPivotColumnDef`; CSS `ge-table-pivot-*`.
      Showcase `pivot`, Training-Kapitel 37, `videos/08-pivot-ohne-enterprise/`. Selbständig umgesetzt.
      Offen: Demo-Repo `ep-037` (nach dem Release, Freigabe), ~~Angular-Demo-Route `pivot`~~ (erledigt 28.10.2026:
      `demo/pivot`, Neu-Pivotieren, Filter, Drill-down per Klick), Bench auf dem Mac nachmessen.
- [ ] Folgepunkte 007: Feldliste per Drag & Drop (baut auf `api.setPivotConfig`) · Zwischensummen-Zeilen unterhalb der
      Gruppen (ag-Grid `groupTotalRow: "bottom"`) · Filter auf fertige Pivot-Zeilen („nur Regionen > 200“) · ein
      Doppelklick auf eine Spaltengruppen-Zelle im Header („2026“) sortiert nach der ersten Spalte der Gruppe (Header-Gruppen
      allgemein: die Gruppenzelle trägt den Spaltenindex ihrer ersten Spalte) · eine zugeklappte Header-Gruppe zeigt ihren
      Pfeil in der unteren Header-Zeile (allgemeines Verhalten von `AreaModelCellGroups`: die zugeklappte Gruppe reicht über
      zwei Zeilen) · Header-Gruppenzellen werden doppelt gezeichnet (Span-Zeile, s. unten) – Playwright klickt den Pfeil nur
      mit `force` · `pivotRows` mit 1 Mio. Zeilen, 2 × 2 Ebenen, 2 Werten ~0,95 s im Container (Engine: zweimal
      `groupRows`, dann ein Durchlauf) · Spaltenschlüssel folgen dem Filter nicht (bewusst stabil; `setPivotConfig({})`
      baut sie aus allen Zeilen) · mit Filter kündigt `setPivotConfig` die Zeilenzahl erneut an und filtert zweimal (`firstInit()`).
- [x] **008 Berechnete Spalten, „Show values as“, Formeln** – Branch `feat/calculated`, Design
      `prompts/008-formeln-berechnete-spalten-show-values-as.design.md`: `ColumnDef.valueGetter` / `valueSetter` /
      `showValuesAs` / `formula` / `formulaOptions`, eine Auswertungsstelle (`calc/column-values.ts`, intern; Zyklen →
      `#CIRC!`, Aggregate gecacht), `ValueGetterContextIf`, `ShowValuesAs` (7 Modi, flach/Baum/Row Groups/Pivot),
      `calculateShowValuesAs`, `formatShowValuesAs`; Formel-Sprache `formula/` (Tokenizer, Pratt-Parser, AST → Closures,
      kein `eval`), `compileFormula`, `createFormulaValueGetter`, `FormulaError` (`#ERROR! #NAME? #VALUE! #DIV/0! #NUM!
      #CIRC!`), CSS `ge-table-cell-error`; `api.getRowValue`, `setShowValuesAs`, `getShowValuesAs`, `setColumnFormula`;
      `AreaModelPivot.getShownValue`, `PivotValueIf.showValuesAs`; Excel: `ExcelFormattedValueIf` + `numFmt` (Prozent).
      Showcase `formulas`, `why.astro`. Selbständig umgesetzt.
      Training erledigt (Okt. 2026): Kapitel 39 `formulas` (Demo `formulas.ts`, Screenshots) + Verweis in `column-definitions`.
      Offen: Demo-Repo `ep-039`, Videos 29/30,
      Demo-Modell + `apps/table-demo`, Angular-Demo nach dem Release, Bench auf dem Mac nachmessen.
- [ ] Folgepunkte 008: Footer einer „Show values as“-Spalte zeigt Rohsummen (z. B. 100 % wäre schöner) · Pivot: laufende
      Summe/Rang/Differenz über Spalten (ag-Grid „Running total in“) · `valueGetter` für `AreaModelArrayOfArrays` (Spalten
      werden dort physisch verschoben) · Zellwerte berechneter Spalten werden nicht gecacht (Sortierung 1 Mio. Zeilen ~1,6 s
      im Container, Auswertung ~0,5 µs/Zeile) · Fehlerklasse `ge-table-cell-error` bleibt nach `updateCells` an einer
      wiederverwendeten Zelle, bis neu gezeichnet wird (`rerenderCellContent` entfernt keine Klassen) · Excel-Formeln
      (`<f>`) bewusst nicht · eigene Formel-Funktionen mit Lazy-Argumenten (heute nur `IF`/`IFERROR`/`AND`/`OR`).
- [x] **009 Zeilen ziehen (Row Drag)** – Branch `feat/row-drag`, Design `prompts/009-row-drag.design.md`: Griff über
      `ColumnDef.rowDrag` bzw. `rowDrag: true` in der Fabrik, `RowDragService` (Pointer Events nur am Griff, Geisterbild,
      Einfügemarke, Auto-Scroll, Escape, Touch), managed über optionale `AreaModelIf.canMoveRows?/moveRows?`
      (`AreaModelObjectArray`, `AreaModelArrayOfArrays`, `AreaModelTree`; Row Grouping/Pivot gesperrt) oder unmanaged
      (`rowDragOptions.managed: false`), `GeRowDragEvent` + `onRowDragStart/Move/End` (alle Wrapper), Tastatur
      `MOVE_ROW_UP/DOWN` (Strg+Alt+↑/↓), `api.moveRows/isRowDragging/cancelRowDrag`, `api.triggerAction` liefert `boolean`;
      CSS `table-row-drag.css`. Showcase `rowdrag`, Training-Abschnitt in Kapitel 23, `videos/09-zeilen-ziehen/`,
      `apps/table-demo/row-drag.html`. Selbständig umgesetzt.
      Offen: Angular-Demo nach dem Release (die App nutzt npm-Pakete); Demo-Repo entfällt (kein neues Kapitel).
- [ ] Folgepunkte 009: Ziehen in eine andere GuiExpert-Tabelle (heute nur `outside: true` im Event) · Gruppenwechsel per
      Ziehen bei Row Grouping (heute nur unmanaged) · eingebauter Klick-Aufnehmen/Ablegen-Modus (WCAG 2.5.7 heute über
      `api.moveRows`/eigene Knöpfe) · Animation der verschobenen Zeilen · `aria-keyshortcuts` der Griff-Zellen nennt immer
      Strg+Alt+↑/↓, auch wenn `shortcutActionIdMapping` andere Tasten belegt · Baum: an der ersten/letzten Geschwister-
      Position sagt die Tastatur nichts an · Auto-Scroll-Zone bei
      sehr niedrigen Tabellen (< 200 px) relativ statt 40 px · variable Zeilenhöhen (`defaultRowHeight: -1`): `yPositions`
      werden nach dem Verschieben nicht neu berechnet (wie schon beim Sortieren).
- [x] **010 Fill-Handle und Batch-Edit** – Branch `feat/fill-batch`, Design `prompts/010-fill-handle-batch-edit.design.md`:
      `tableOptions.fillHandle` (`FillHandleService`, Pointer Events nur am Handle, Vorschau, Auto-Scroll senkrecht und
      waagerecht, Escape), Reihen-Erkennung DOM-frei (`fill/fill-series.ts`: Zahlen linear/Regression, Datum Tag/Monat inkl.
      Monatsende, Text mit Endzahl, Kopie; ⌥/Alt schaltet um), `computeFillChanges`, Tastatur `FILL_DOWN`/`FILL_RIGHT`
      (Strg/⌘+D, Strg/⌘+R – nur verbraucht mit Fill-Handle + Bereich), Batch-Edit (`tableOptions.batchEdit`,
      `api.startBatchEdit/commitBatchEdit/cancelBatchEdit/getPendingChanges/hasPendingChanges/isBatchEditing`,
      `PendingCellChanges` je Zeilenobjekt + Property, Anzeige-Overlay in `RenderScope`), `ColumnDef.validate`, **eine**
      Schreibstelle `TableScope.applyCellChanges` / `api.applyCellChanges` (auch der Editor), `GeModelChangeEvent.changes/
      source` (ein Event je Vorgang), `onBatchEditChanged` + Wrapper-Event `batchEditChanged` (alle 7). CSS
      `table-fill-batch.css`. Showcase `batchedit`, Training-Abschnitt in Kapitel 31 `inline-editing`,
      `videos/10-fill-handle-batch-edit/`, `apps/table-demo/fill-batch.html`. Selbständig umgesetzt.
      Offen: Angular-Demo nach dem Release (die App nutzt npm-Pakete); Demo-Repo entfällt (kein neues Kapitel).
- [ ] Folgepunkte 010: ~~Einfügen aus der Zwischenablage~~ – **erledigt in 1.1.99** (013 Etappe 2,
      `tableOptions.clipboard`, `api.pasteText`) · ~~Undo/Redo~~ – **erledigt in 1.1.99** (013 Etappe 3, `tableOptions.undo`) (Stapel aus `GeModelChangeEvent.changes`, Undo = `applyCellChanges` mit `oldValue`,
      Strg/⌘+Z/Y; Batch: vorgemerkte Änderungen rückgängig) · Doppelklick auf das Handle = bis zum Ende der Nachbarspalte
      füllen (ag-Grid/Excel) · Ziehen in den Bereich hinein = leeren (Excel) · Copy/Excel zeigen im Batch-Modus die
      geschriebenen, nicht die vorgemerkten Werte (bewusst wie ag-Grid; ggf. Option) · vorgemerkte Werte werden bei
      `api.setRows` bzw. beim Lesen über die API verworfen, wenn ihre Zeile nicht mehr im Modell ist – nur für Objekt-Arrays,
      Bäume und Row Groupings (eigene Modelle behalten sie) · Screenreader hören den Zustand „vorgemerkt“ nicht je Zelle
      (nur die Anzahl; ungültig = `aria-invalid`) · Geisterbild beim Spalten-Ziehen zeigt Modellwerte · eine Füllung, die
      Ungültiges überspringt, sagt nur „n cells filled“ an (die „Invalid value“-Ansage wird überschrieben) · `editInputPipe`
      läuft je Schreiben zweimal (Prüfung + `setValue`; Ergebnis einmal gespeichert) · Reihen: `2026-11` (Jahr-Monat) und
      ISO-Datum mit Uhrzeit zählen als Text mit Endzahl · `aria-keyshortcuts` des Grids nennt Strg+D/R auch dann, wenn `shortcutActionIdMapping` andere Tasten belegt ·
      Auto-Scroll waagerecht ohne Zeitskalierung bei gekappter Breite (nur senkrecht kappt die Tabelle).
- [x] **011 Master/Detail** – Branch `feat/master-detail`, Design `prompts/011-master-detail.design.md`:
      Prefix-Summen (`RowLayout`, Performance Teil 2), `tableOptions.masterDetail` (`MasterDetailService`, eine Detail-Ebene
      im Host über die volle Breite, Inhalte lazy + geparkt mit `content-visibility`, LRU `maxRenderedDetails`, `"auto"`-Höhe
      per `ResizeObserver`, `ctx.createTable()` für verschachtelte Tabellen), Ereignis-Isolation (`isEventInDetail`), Mausrad-
      Weiterleitung, ARIA (`treegrid`, `aria-expanded`, Rowgroup), Enter/Tab, Zustandsteil `details`, API `setDetailExpanded`
      … `getDetailElement`, `onDetailExpandedChanged` + Wrapper-Event `detailExpandedChanged` (alle 7) und
      `DetailComponentRendererWrapper` (React, Preact, Vue, Svelte, Solid; Angular `DetailRenderWrapperFactory`). CSS
      `table-master-detail.css`. Showcase `masterdetail`, Training-Kapitel 38 `master-detail`, `videos/11-master-detail/`,
      `apps/table-demo/master-detail.html`, Demo-Modell `createMasterDetailModelAndOptions`. Selbständig umgesetzt.
      Offen: Angular-Demo nach dem Release (npm-Pakete); Demo-Repo-Tag `ep-038` (Freigabe, nach dem Release); kein
      Angular-Smoke-Test (wie bei allen Features, s. „Angular“).
- [ ] Folgepunkte 011: Detailzeilen unter **Baumknoten/Gruppenzeilen** (heute nur flache Bodies) · **Touch-Wischen** über
      einer Detailzeile scrollt die äußere Tabelle nicht (nur Mausrad wird weitergeleitet; Pointer-Events-Weiterleitung) ·
      **Scroll-Anker**: wächst ein `"auto"`-Detail oberhalb des Sichtbereichs, verrutschen die sichtbaren Zeilen · Rowspan-Zelle
      über eine Masterzeile mit offenem Detail wird hinter das Detail gezeichnet · Detailzeilen haben kein `aria-rowindex`
      (zählen nicht in `aria-rowcount`) – Screenreader-Test (NVDA/VoiceOver) offen · Fokus in einem Detail, das aus dem
      Sichtbereich gescrollt wird, geht verloren (`visibility: hidden`) · Copy/Excel optional mit Details · Animation beim
      Auf-/Zuklappen · `expandAllDetails` bei Millionen Zeilen: eine Liste mit Millionen Einträgen (Speicher), besser
      „alle offen“-Flag · Tab von einer Zeile **ohne** offenes Detail landet im ersten sichtbaren Detail (DOM-Reihenfolge),
      jede innere Tabelle ist ein eigener Tab-Stopp · Screenreader lesen die Details nach allen Body-Zeilen (eigene Rowgroup
      in `aria-owns`), nicht direkt nach dem Master · `ctx.rowIndex` bleibt der Index beim Erzeugen (nach Sortieren veraltet)
      · Ändert sich `getRowHeight()` eines eigenen Modells durch ein Edit, braucht es `api.repaint()` (Werte-Änderungen
      bauen die Prefix-Summen nicht neu).
- [x] **012 Rechts-nach-links-Sprachen (RTL)** – Branch `feat/rtl`, Design `prompts/012-rtl.design.md`:
      `tableOptions.direction` (`"ltr"` | `"rtl"` | `"auto"`), `dir` am Host, logische Koordinaten – `ConvenienceDomService`
      schreibt in RTL `right` statt `left` (ganzer DOM-Baum gespiegelt), `rtl/rtl-util.ts` (logisches `scrollLeft`,
      `toLogicalX`, `canScrollHorizontally`, `mirrorArrowKeys`), Pfeiltasten in Leserichtung, Resize-Griff links,
      Fill-Handle/Row Drag/Master-Detail/Overlay/Spalten-Geisterbild gespiegelt, CSS auf logische Eigenschaften (LTR
      pixelgleich), Klassen `ge-table-text-align-start/-end`, `ge-table-text-plaintext`, Excel `rightToLeft`
      (`ExcelExportOptionsIf`), `api.getDirection()`. Specs `rtl/rtl.browser.spec.ts` (R1–R15) + vier Browser-Specs in beiden
      Richtungen, Wrapper-Smoke React + Web Component. Showcase `rtl`, Abschnitt im Training-Kapitel 28
      `theming-dark-mode`, `videos/12-rechts-nach-links/`, `apps/table-demo/rtl.html`, Demo-Modell
      `createRtlCitiesModelAndOptions`. Selbständig umgesetzt. Offen: **manuell in Firefox und Safari prüfen** (Lage der
      senkrechten Scrollbar, `scrollLeft`, Resize-Griff) und das Ergebnis in die Browser-Matrix des Design-Dokuments
      eintragen; Angular-Demo nach dem Release (npm-Pakete); Demo-Repo entfällt (kein neues Kapitel).
- [ ] Folgepunkte 012: Umschalten der Richtung **zur Laufzeit** ohne Neuaufbau (heute: neues Options-Objekt) ·
      Spalten-Geisterbild in **LTR** um den Abstand des Hosts vom Fensterrand versetzt (`RenderScope.adjustDraggingColumn`
      nimmt `clientX` als Host-x; in RTL schon richtig, LTR wegen „pixelgleich“ unverändert) · Eingabe/Editor: die
      Zahlen-Editoren übernehmen die Richtung (`dir` erbt) – Zahlen in RTL-Eingabefeldern prüfen · Copy (`copyToClipboard`)
      bleibt in Spaltenreihenfolge (A zuerst) – wie Excel RTL, nur dokumentieren, falls gewünscht · Firefox/Safari in der
      CI (Tests Phase 4) · eigene Renderer mit `left`-Positionen werden nicht gespiegelt (dokumentiert) · **Safari:** liegt die
      senkrechte Scrollbar eines RTL-Containers rechts (macOS „Scrollbalken immer einblenden“), wäre die Mitte des Bodys um
      die Scrollbar-Breite gegenüber Header/Footer verschoben – prüfen; Abhilfe s. `prompts/012-rtl.design.md` § 2.4.
- [ ] **013 Tabellenkalkulation** (angelegt 16.10.2026, `prompts/013-tabellenkalkulation.md`, ein Design, 9 Etappen):
      Excel-ähnliches Grid für Anwender ohne Konfiguration. Teil 1 Excel-Bedienung (Lostippen, Enter/Tab übernehmen und
      weiter, Shift/Strg+Pfeile, Entf, Strg+Enter; dauerhafter Editor im Host) · Teil 2 Zwischenablage (TSV mit Quoting
      + HTML, Einfügen aus Excel/Sheets, Ausschneiden, Kacheln) · Teil 3 Undo/Redo (Änderungssätze aus 010) · Teil 4
      Zellformeln mit A1-Bezügen (Engine DOM-frei, Abhängigkeitsgraph, relative/absolute Bezüge, Zeigemodus, Vorschläge)
      · Teil 5 Spreadsheet-Modus (`SpreadsheetFactory`, Spaltenbuchstaben, Formelleiste, Zeilen/Spalten einfügen;
      Showcase, Kapitel 40, Video 13). Befunde aus der Planung (in Etappe 1 mit rotem Test prüfen): Editor wird bei jedem
      Repaint neu gebaut (getippter Text geht beim Scrollen vermutlich verloren) · `InputCellRenderer` nutzt ein
      Inline-`onfocus` (bricht unter strikter CSP) · `ctrl+x` ist auf `DESELECT_ALL` gemappt (Konflikt mit
      Ausschneiden) · `CopyService` quotet Tabs/Zeilenumbrüche/Anführungszeichen nicht. · Gefunden beim Design-Review: `AreaModelArrayOfArrays.changeColumnOrder` verschiebt
      nur `filteredArr` – ausgefilterte Zeilen bleiben unverschoben (BUG, roter Test in Etappe 1 oder separat).
      **Etappe 1 umgesetzt** (16.10.2026, Branch `feat/spreadsheet-1-editing`): Excel-Bedienung mit `tableOptions.editing`,
      Textverlust beim Repaint behoben, CSP-Umbau der Zell-Editoren. Offen aus Etappe 1: manuelle Prüfung IME (macOS
      Japanisch, Windows MS-IME) und tote Tasten in Chrome/Firefox/Safari, Screenreader (NVDA/VoiceOver) mit offenem Editor
      und Tab-Verhalten · Editor wächst nicht über die Zellbreite hinaus (Excel: nach rechts) · Touch: nur der Doppeltipp des
      Browsers (`dblclick`), kein eigener Pointer-Doppeltipp · Lostippen nur für Spalten ohne eigenen `getEditRenderer` ·
      verschwindet die Zeile während des Editierens (Filter, `setRows`), wird verworfen statt übernommen · Shift+Tab und
      Strg+Pfeil springen nicht in die Zeilennummern-Spalte, normale Pfeile weiterhin schon (wie vorher) · ersetzt die App
      die Zeile während des Editierens durch ein neues Objekt (immutable Updates), wird verworfen (keine Zeilen-ID) ·
      Strg+Pfeil sucht ohne Obergrenze (O(n) je Taste, bei 2 Mio. Zeilen und `valueGetter` spürbar) ·
      Strg+Enter über `maxClearCells` hinaus wird abgelehnt (Editor bleibt offen) statt gefüllt.
      Review (unabhängiger Agent) eingearbeitet: `clearCells(ranges)` begrenzt, Datum behält Uhrzeit, Fokus auf den
      Seitenhintergrund übernimmt, ungültiger Wert blockiert auch den Klick, Tab in offene Detailzeile, Spalten-/
      Zeilenobjekt-Folgen, Safari-IME (`keyCode` 229), Backspace auf 3+ Zellen, `editable` nachträglich, Alt+Taste,
      Header-Fokus, Website-CSS.
      **Etappe 2 umgesetzt** (16.10.2026, Branch `feat/spreadsheet-2-clipboard`): Kopieren/Ausschneiden/Einfügen mit
      `tableOptions.clipboard`. Offen aus Etappe 2: manuelle Rundreise Excel ↔ Tabelle ↔ Google Sheets in Chrome, Firefox
      und Safari (Seite `apps/table-demo/clipboard.html`; in Chromium automatisiert: echtes Strg+C über das versteckte
      Feld) · Bildschirmleser-Ansage beim kurzen Fokuswechsel ins versteckte Feld prüfen · mehrere Bereiche: nur der
      letzte wird kopiert (wie Sheets) · Einfügen mit `pasteAddsRows` nur für Objekt-/Array-Modelle ohne Baum/Gruppierung
      · intern eingefügte Werte laufen ohne `editInputPipe`, aber mit `validate` (Design: ohne beides), auch über
      Spaltengrenzen; im Batch-Modus werden die Texte vorgemerkt · ohne Pipe wird wie im Editor umgewandelt (Zahl in
      Zahlzelle, TRUE/FALSE, ISO-Datum) – Design sah „Text bleibt Text“ vor · „42“ in eine leere Zahlenspalte ohne Pipe
      bleibt Text · ausgeschnittene Zeilen, die zwischendurch weggefiltert wurden, werden eingefügt, aber nicht geleert.
      Review (unabhängiger Agent, 22 Befunde) eingearbeitet: Ausschneiden verschiebt nur Angekommenes und kachelt nicht,
      große Ausschnitte ohne Stack-Überlauf und ohne O(n²), Modelle ohne Zeilenobjekte, Batch + interne Kopie,
      Shadow DOM, `triggerAction` (async API), Lade-Overlay blockiert, API-Ausschnitt wird bei Änderung aufgehoben,
      `pasteAddsRows` nicht im Batch-Modus, Kopfzeile nicht beim Ausschneiden, Locale-Pipes ohne Fehltreffer
      („SKU 123“, „+49 123“, „1.2.3“), leere letzte Zeile im TSV, abgewählte Zellen, Datum/`null` als Text, Unterklassen
      von `CopyService`, gefrorene Spaltendefinitionen, iOS-Zoom.
      **Etappe 3 umgesetzt** (16.10.2026, Branch `feat/spreadsheet-3-undo`): Undo/Redo mit `tableOptions.undo`. Offen
      aus Etappe 3: Row Drag (009) wird nicht aufgezeichnet (Design: bleibt außerhalb; Zellen-Undo danach funktioniert,
      weil über Zeilenobjekte) · ausgefilterte Zeilen werden direkt ins Objekt zurückgesetzt – bei Arrays über den
      Spaltenindex (verschobene Spalten bei Array-Modellen: siehe `changeColumnOrder`-Befund) · eigene `AreaModel` ohne
      `getAllRows` können ausgefilterte Zeilen nicht zurücksetzen (übersprungen) · `updateCells`/Live-Daten werden nicht
      aufgezeichnet, ein inzwischen geänderter Wert wird übersprungen (`onConflict`) · `api.addRows`/`removeRows`
      leeren den Verlauf (neues Array), Einfügen mit `pasteAddsRows` nicht – Undo davon setzt Werte zurück, die neuen
      Zeilen bleiben · Auswahl nach Undo = umschließendes Rechteck · nach `setRows` meldet erst der nächste Zugriff den
      leeren Verlauf (kein Event beim Ersetzen) · Undo im laufenden Batch merkt alte Werte roh vor (Commit schickt sie
      durch die `editInputPipe`). Review (unabhängiger Agent, 11 Befunde) eingearbeitet: Handler-Schreiben im
      `onModelChanged` gehört zum Schritt und löscht beim Undo kein Redo, Undo im gestarteten Batch merkt vor,
      ausgeblendete Zeilen in Gruppierung/Baum, Editierbarkeit ausgeblendeter Zeilen, `batchUndoable` bei Ausnahme bzw.
      `clear()`, alter Wert ausgeblendeter Zeilen, eine Ansage statt zwei.
      **Etappe 4 umgesetzt** (16.10.2026, Branch `feat/spreadsheet-4-engine`): DOM-freie Formel-Engine `SheetEngine`.
      Offen aus Etappe 4: Bench-Ziele teils verfehlt (Laden 20 000 Formeln ≈ 245 ms statt < 150 ms; `SUM(A:A)` über
      1 Mio. Zeilen ≈ 61 ms statt < 50 ms; laufende Summe 10 000 Zeilen ≈ 2,3 s je Änderung) → Präfix-Summen für
      Bereiche mit festem Anfang, schnelleres Laden (Parse-Cache für gleiche Formeltexte) · Speicher je Formelzelle im
      Bench ohne `--expose-gc` nicht verlässlich messbar (≈ 6 KB gemessen inkl. Daten) · XLOOKUP nicht gegen
      LibreOffice geprüft (erst ab 24.8) · Abweichungen LibreOffice ↔ Excel (Engine folgt Excel) in
      `sheet-reference.spec.ts` · keine Matrix-/Spill-Formeln, keine Blattbezüge, keine benannten Bereiche ·
      `MIN`/`MAX` über Daten liefern eine Zahl (Design: Datum) · `""` in den **Daten** ist leer (geleerte Zelle), `""`
      als Formelergebnis zählt bei `COUNTA` (wie Excel). Review (unabhängiger Agent, 19 Befunde) eingearbeitet:
      Wildcards ohne Regex (kein katastrophales Backtracking), `FormulaRange.get` begrenzt, SUMIF/AVERAGEIF-Summenbereich
      beim Kompilieren auf die Kriteriengröße (Graph kennt die Zellen), XLOOKUP-Größenprüfung, unbekannte Namen behalten
      ihren Text, `^` linksassoziativ (Zellformeln), Bereichslisten je Spalte nach Endzeile sortiert + Abhängige je
      Neuberechnung einmal gesucht, Lookups ohne Kopie + Typrang, `maxRangeCells` zur Auswertungszeit, leeres Argument,
      Exponent ab 16 Stellen, `TEXT` von Text, Einfügen am Blattende, `adjustForStructureChange` nur bei echter
      Änderung (Schreibweise bleibt), `DATE(1900,2,29)` = 60, `WEEKDAY` 11–17, `DATEDIF` ym/md/yd, `isSheetDate`.
      **Etappe 5 umgesetzt** (17.10.2026, Branch `feat/spreadsheet-5-sheet`): `tableOptions.cellFormulas` – Formeln in
      den Daten, `TableSheet` verbindet Body-Modell (Haken `sheetCells` in `getValueByT`/`getValueAt`) und Engine,
      Schreibweg meldet Zellen vor dem Repaint, Eingabe ≠ Wert (`getInputValueAt`), Füllen/Kopieren verschieben Bezüge,
      Excel-Export mit `<f>`, Demo `apps/table-demo/cell-formulas.html`. Offen aus Etappe 5: Ausschneiden + Einfügen
      passt Bezüge **auf** die verschobenen Zellen nicht an (`moveCells`, Excel tut es) · `addRows`/`removeRows`/`moveRows`
      passen Bezüge nicht an (Etappe 7: `insertRows`/`deleteRows`) · Datumsergebnisse zeigt der Standard-Renderer als
      `Date`-Text (Formatierung: Etappe 7) · `getPrecedents` liefert Adressen, keine Anzeige-Bereiche.
      Review (unabhängiger Agent, 13 Befunde) eingearbeitet: berechnete Spalten (008) lesen Ergebnisse (`readPath`,
      Kontext `isCalculated`), Formeln auf berechnete Spalten rechnen beim Schreiben der Zeile neu, `'=`-Text bleibt beim
      Kopieren Text, Zahl über Formel bleibt Zahl (`getTypedCellValue`), Excel: Feldbezüge/Syntaxfehler als Wert, ganze
      Spalten/Zeilen auf die Datenzeilen begrenzt, Excel-Grenzen, Datumsformat; Batch-Kopieren behält Formeln,
      `updateCells` schreibt Formeln roh, `getDependents` linear, JSDoc-Beispiele.
      **Etappe 6 umgesetzt** (17.10.2026, Branch `feat/spreadsheet-6-formula-input`): Formel-Eingabe im Editor –
      Zeigemodus (Pfeile, Shift, Klick, Ziehen), F4, farbige Bezüge + Rahmen, Funktionsvorschläge (Combobox/Listbox),
      Argument-Hinweis (Tooltip), Ansage bei Syntaxfehlern. Offen aus Etappe 6: Prüfung mit echtem Screenreader
      (NVDA/VoiceOver) steht aus (axe grün, Rollen nach APG) · Zeigen in den Spaltenkopf (ganze Spalte) und
      Strg+Pfeil im Zeigemodus fehlen · Liste und Hinweis hängen am Editor-Container und werden mit ihm abgeschnitten,
      wenn die Zelle halb herausgescrollt ist (eigene Ebene im Host, nach oben klappen) · Zeigen ersetzt
      `input.value` (das Strg+Z des Eingabefelds kennt den eingefügten Bezug nicht). Review (unabhängiger Agent, 12
      Befunde) eingearbeitet: Spiegel links-nach-rechts und linksbündig (auch Zahlenspalten, RTL), F2 beendet das
      Zeigen, Bereiche nur aus zusammenhängenden Blattzeilen (sortiert/gefiltert), Rahmen gecacht je Text/Reihenfolge,
      `%` keine Einfügestelle, Felder `[…]` als Literal, Options-Ids nach Namen, Combobox-Rolle die ganze Sitzung,
      Ansage einmal nach dem Ziehen, `::selection`, nur die primäre Maustaste, verschachtelte Klammern im Hinweis,
      `A0`/`XFE1` keine Bezüge.
      **Etappe 7 umgesetzt** (17.10.2026, Branch `feat/spreadsheet-7-mode`): `SpreadsheetFactory`, `AreaModelSheet`
      (dünn), Preset `tableOptions.spreadsheet`, `columnLetters`, Spaltenauswahl per Buchstabe, `FormulaBar`,
      Zeilen/Spalten einfügen/löschen mit Bezugsanpassung und Undo, `getSheetData`, Demo `spreadsheet.html`. Offen aus
      Etappe 7: Ziehen über Buchstaben (mehrere Spalten) fehlt (Shift-Klick geht) · ~~Doppelklick auf den Spaltengriff
      passt die Breite nicht an~~ (1.1.110, Prompt 022) · kein automatisches Wachsen am Blattende (Knopf „+100 rows“) · `addRows`/`removeRows`
      passen Bezüge weiter nicht an (`insertRows`/`deleteRows` nutzen) · Ausschneiden passt Bezüge auf die verschobenen
      Zellen nicht an · Vorschlag Prompt 014 Kontextmenü (`prompts/README.md`).
      Review Etappe 7 (separater Agent, 15 Funde behoben): Preset ändert die Options nicht mehr (`spreadsheetOption`),
      Undo als Delta (Zeilen-Arrays bleiben, alte Formeltexte an der Position vor der Änderung), getippte Zahlen sind Zahlen
      (`sheetInputPipe`), Formelleiste = Undo-Schritt, keine Strukturänderung im Batch-Edit, Fokus nach Löschen geklemmt,
      Excel-Export bis zum Inhaltsende, `cellFormulas` nur mit `functions` explizit. Offen: Tasten für Einfügen/Löschen
      (Strg++ / Strg+-) fehlen.
      **Etappe 8 umgesetzt** (17.10.2026, Branch `feat/spreadsheet-8-website`): Showcase `spreadsheet`, Training-Kapitel 40
      + Abschnitte 31/22, What's new (13 Features), Vergleichsseiten, Video 13, Doku. Vor dem Release manuell: Screenreader
      über die Vorschlagsliste (NVDA/VoiceOver), Einfügen aus Excel in Firefox und Safari. Nach dem Release: Tag `ep-040`
      im Demo-Repo, Website-Deploy (nur mit Freigabe). Angular-Demo: Route `demo/spreadsheet` erledigt (17.10.2026, Pakete 1.1.99
      von npm). Routen `rowgroup` und `pivot` erledigt (28.10.2026, Pakete 1.1.102 von npm).

- [x] **015 Angular-Signal-Komponente** (angelegt 21.10.2026, `prompts/015-angular-signal-table.md`, **umgesetzt**
      21.10.2026, Branch `feat/angular-signal-table`, Design `prompts/015-angular-signal-table.design.md`):
      `TableSignalComponent` / `<guiexpert-table-signal>` ab Angular 22 (und Folgeversionen) mit `input()`, `output()`,
      `model<TableApi | undefined>()` (`[(tableApi)]`), `effect()` statt `ngOnChanges`, zoneless; Versions-Schalter in
      `scripts/sync-angular-src.mjs`; erstes Angular-Test-Setup (erledigt auch den offenen Angular-Smoke-Test).
      Zu prüfen: `(contextmenu)`/`(scroll)` binden an einer Komponente auch das native DOM-Event (doppelter Aufruf?).
      → Ergebnis: `(contextmenu)` feuert doppelt (Eintrag unter „Wrapper-Korrekturen“), `(scroll)` nicht.
      Umgesetzt: Marke `// @since-angular N` in `scripts/sync-angular-src.mjs` (ng14–21 byte-gleich), `TableSignalComponent`
      ohne `tableReady` (nur `[(tableApi)]` / `(tableApiChange)`), 34 Tests in `angular-builds/ng22/test` (in
      `pnpm test:wrappers` + CI), Demo `apps/angular-signal-demo` (Vite + JIT), Doku, What's new (14. Eintrag, ohne
      Showcase), Training Kapitel 9 `#signals`, Video 14. Offen: Aufnahme Video 14 nach dem Release; manuell in einer
      echten Angular-CLI-App (AOT) und mit SSR ausprobieren (die Tests laufen JIT bzw. mit `PLATFORM_ID` "server").
      Vorschläge: lesbare Komfort-Signale (`selection`, `state`, `canUndo`, `isEditing`, `overlayState`) über
      `api.subscribe`; Demo-App bei Bedarf auf Angular CLI (AOT) umstellen.

## Mono-Repo / Build

- [ ] `pnpm --filter @guiexpert/preact-table build` meldet beim Typ-Build des Core-Quelltexts (lib < ES2019) Fehler in
      `selection/selection-model.ts:387` (`flatMap`, implizites `any`), inzwischen auch `area-model-aggregate-footer.ts:358`
      (`flatMap`) und `rowgroup/row-group-internals.ts:121` (`Symbol.description`) – nicht fatal (Build-Exit 0), aber
      Rauschen; `lib` der Preact-tsconfig anheben oder die Stelle ohne `flatMap` schreiben (gefunden bei 002).

- [x] **Browser-Specs gegen den ersten Resize-Render abgesichert (20.12.2026)**: der Publish-Lauf für v1.1.122 war im
      ersten Versuch rot – `cell-activated.browser.spec.ts` („a click into an input of a cell renderer after keys“)
      verlor auf dem langsamen macOS-Runner sein Eingabefeld: der erste `ResizeObserver`-Aufruf rendert einmal alles
      neu, mit der Vorgabe `resizeEventDebounceDelay` 500 ms also 500 ms nach dem Aufbau, mitten im Test (dieselbe
      Ursache wie bei v1.1.120, Commit `df1fd9a`); der Neustart des Jobs war grün, 1.1.122 ist veröffentlicht.
      52 von 69 Browser-Specs setzten die 10 ms nicht. Jetzt zentral: `mountTable` setzt 10 ms, das erste
      `nextFrame()` wartet den ersten Resize-Render ab (`CLAUDE.md` §6). Angepasst: `renderer.browser.spec.ts`
      (zeichnet Renderer-Aufrufe ab dem ersten Render auf → `resizeEventDebounceDelay: 60_000`),
      `cover-grid-fill.browser.spec.ts` (ein Test über die 500 ms nennt sie jetzt ausdrücklich).
- [ ] **Wrapper-Smoke-Tests und der erste Resize-Render**: `packages/*-table/**/*.browser.spec.*` und
      `angular-builds/ng22/test` mounten über die Wrapper (Vorgabe 500 ms) – dieselbe Schwachstelle, bisher ohne
      Ausfall. Bei Bedarf `resizeEventDebounceDelay: 10` in den Options der Test-Modelle
      (`test-utils/wrapper-test-utils.ts`) setzen.
- [ ] **Sicherheits-Hinweise in package.json (WebStorm / `pnpm audit`, Stand 20.12.2026)** – behoben: Vite 6.4.4 /
      6.2.6 / ^5.1.1 → **6.4.6** in allen 19 Paketen und Demos (veröffentlichte Dateien byte-gleich),
      `vite-plugin-static-copy` ^0.17 → ^2.3.2, Website `astro` 7.3.8 → 7.4.7, `postcss` → ^8.5.23 (Website,
      `vue3-table-demo`), `svgo` 2.8.0 → 2.8.4, `vue-i18n` 11.1.2 → 11.4.14. **Offen, weil nicht gefahrlos:**
  - `@angular/core|common|compiler` in `angular-builds/ng14` … `ng19` und `apps/angular-table-demo` (Angular 17,
    auch `@angular/router`): für diese Majors gibt es keine korrigierte Version (`patched: <0.0.0`). Die Builds
    existieren, um alte Majors zu unterstützen – Anwender bringen ihr eigenes Angular mit (Peer-Dependency). Die
    Demo-App ließe sich nur mit einem Major-Sprung bereinigen (s. „Angular-Demo an lokale Builds koppeln“).
  - `angular-builds/ng20`: Angular 20.3.33 → 20.3.34 (ein Fund „moderate“ in `@angular/common`) – ändert die
    Versionsmarken im veröffentlichten `@guiexpert/angular-table@20`; mit dem nächsten Release bewusst anheben.
  - `apps/vue3-multi-demo`: `quasar` 2.18.6 → ≥ 2.32.2 und `@quasar/app-vite` 2.4.0 → ≥ 3.3.0 (Major-Sprung der
    Build-Kette einer Demo-App).
  - `packages/svelte-table`: `svelte4` = `npm:svelte@^4.2.20` ist Absicht (Tests gegen Svelte 4); Korrekturen gibt
    es nur in Svelte 5.
  - Transitiv (WebStorm zeigt sie nicht in der `package.json`): rund 600 Funde aus den Build-Ketten alter
    Angular-CLIs (`webpack-dev-server`, `node-forge`, `tar` …) – nur Entwicklungswerkzeuge, nichts davon wird
    ausgeliefert (der Core hat 0 Runtime-Abhängigkeiten).
- [ ] **Stackblitz-Projekte aktualisieren (Prompt 030, nur Marc kann das)**: alle sieben Links der Get-started-Seiten
      waren veraltet oder tot und stehen nicht mehr auf der Website (geprüft 20.12.2026):
      `stackblitz-guiexpert-react-table-typescript` (`@guiexpert/table` ^1.0.13, `react-table` ^1.0.4),
      `stackblitz-guiexpert-angular-simple` (Angular 16.2.11, `angular-table` ^16.0.4, `table` ^1.0.9),
      `stackblitz-guiexpert-tableplain-js-simple` (`table` 1.0.11), `stackblitz-guiexpert-preact-table-simple`
      (`table` 1.0.13, `preact-table` 1.0.5), `stackblitz-guiexpert-vue3-simple` (`table` 1.0.12, `vue3-table` 1.0.15),
      `stackblitz-guiexpert-table-webcomponents-simple` (`table` 1.0.13, `webcomponent-table` 1.0.3),
      `stackblitz-guiexpert-svelte-demo` (**404**). Nach dem Aktualisieren (Beispiel der Startseite,
      `training-examples/home/*`) je Leitfaden unter „Alternatives“ wieder verlinken
      (`apps/webpage-guiexpert/src/pages/getstarted/<fw>.astro`). Noch verlinkt: die Sammlung in `/doc/`
      (`doc.astro`) und `stackblitz-guiexpert-angular-simple` im Showcase-Text `arrayofarrays/info.md`.
- [x] **READMEs der Pakete = Root-README (20.12.2026)**: die neun `packages/*/README.md` werden aus der Root-README
      erzeugt (`pnpm readme:sync`, Prüfung `pnpm readme:check` in `ci:local` und `ci.yml`), je Paket mit eigenem
      „Get started“ aus `packages/<name>/readme/get-started.md` – dieselben Beispiel-Dateien wie Startseite und
      Leitfäden (`training-examples/home/*`). Die alten Bruchstücke (`headerData`/`bodyData`, ohne CSS-Import, ohne
      Höhe; der Angular-Text in der README der Demo-Modelle) sind damit weg. Gehen mit dem nächsten Release nach npm.
- [ ] `instructions.md` §4 nutzt in allen Schnellstarts `generateSimpleModel` aus `@guiexpert/demo-table-models` statt
      `rows` + `properties` (§2.1/2.2 nennen CSS und Höhe richtig) – an `training-examples/home/*` angleichen.
- [ ] **Nach dem Release 1.1.122 (Prompt 030)**: Video 16 (`videos/16-spaltenfilter/`) zeigt die Filterzeile mit den
      alten Platzhaltern („Search“) – neu aufnehmen (`pnpm record:video 16-spaltenfilter`), ggf. die ungültige Eingabe
      als Szene ergänzen. Die Bild-Baselines `apps/e2e/baselines/linux-ci/` (Showcase `columnfilter`, Training-Demo
      `filtering`: neue Platzhalter) über den Workflow `e2e.yml` mit `update_baselines` erneuern und das Artefakt
      committen – `macos-local` ist im Branch erneuert.
- [ ] **Nach dem Release 1.1.122 (Prompt 030)**: `apps/angular-table-demo` – Demo `sorting/headerdblclick` (Route
      `/demo/headerdblclick`, Kachel „Header Dblclick“) sortiert mit den neuen Paketen schon per Klick: Demo und Text
      in `apps/angular-table-demo/instructions.md` auf Klick umstellen (bzw. `columnSortTrigger: "doubleClick"` zeigen);
      Demos, die in `(mouseClicked)` selbst `sortByColumn` rufen, bekommen `columnSortTrigger: "none"`.
- [ ] **Angular-Demo an lokale Builds koppeln**: `apps/angular-table-demo` nutzt noch npm
      (seit 04.11.2026 `@guiexpert/angular-table@^17.1.105`, `@guiexpert/table@^1.1.105`, `demo-table-models@^1.1.105`;
      im Lockfile nur diese drei Einträge angehoben – `pnpm i` löst dabei zusätzlich `debug` neu auf
      (`supports-color@8.1.1` → `5.5.0`, 14 Stellen); deshalb die drei Einträge von Hand gesetzt und mit
      `pnpm i --frozen-lockfile` geprüft). **Folge der npm-Kopplung (Prompt 016):** mit 1.1.102 lag die East-Area auf
      `/demo/simple` (`fixedRightColumnCount: 2`) über dem klassischen Scrollbalken – er ließ sich nicht ziehen; im Core
      seit 1.1.104 behoben, in der Demo erst mit dem Anheben. Core-Fixes kommen in der Demo also erst nach Release +
      Anheben an. Die `workspace:`-Kopplung ändert das Lockfile über diese drei Einträge hinaus (npm-Einträge weg,
      `link:` dazu, Peer-Auflösung von Angular 17 neu) – deshalb noch nicht umgesetzt. Noch ohne Demo-Route: Overlays (002), Zustand (003),
      Zeilennummern (004), Summenzeile (005), Formeln (008), Row Drag (009), Fill/Batch (010), Master/Detail (011), RTL
      (012) – in `apps/table-demo` gibt es sie alle. Ziel: `workspace:`-Core +
      `link:../../angular-builds/ng17/dist` (oder Demo auf aktuelles Angular heben).
- [x] **Publish-Workflow**: ein Workflow `.github/workflows/npm-publish.yml` für alle 9 Pakete, npm Trusted Publishing
      (OIDC, kein Token), Release = Publish, manuell Dry-Run. Ablauf: `RELEASING.md`.
- [x] Versionen angeglichen (1.1.85); `version.mjs` setzt jetzt auch die Core-Peer-Dependency der Angular-Manifeste.
- [x] `@guiexpert/angular-table` sollte `@guiexpert/table` als `peerDependency` deklarieren (heute muss man es
      manuell mitinstallieren).
- [ ] Dependency-Hygiene: Babel-7-Pin (`@babel/core ~7.28.6` in 16 package.json) entfernen, sobald
      `vite-plugin-babel` Babel 8 unterstützt; Override `@jridgewell/sourcemap-codec ^1.6.0` entfernen, sobald
      `@angular/compiler-cli` die Range korrigiert.
- [ ] Alte `patch.js` je Paket löschen (ersetzt durch `scripts/version.mjs`).
- [ ] Alte Repos (`ge-table`, `angluar-14…17-table`, `angular-18…22-table`, `angular-table-demo`) auf GitHub
      archivieren und in deren README auf `guiexperttable/mono` verweisen.

## Packaging & Doku

- [x] `packages/table/package.json` → `exports` um `"./css/*": "./css/*"` ergänzen, damit
      `import "@guiexpert/table/css/main.css"` in Bundlern funktioniert.
- [x] CDN-Links auf der Website (`getstarted/*.md`, Demo-`index.html`) zeigen auf
      `cdn.jsdelivr.net/gh/guiexperttable/ge-table@main/libs/table/css/main.css` – den Ordner `libs/` gibt es nicht
      mehr. → `https://cdn.jsdelivr.net/npm/@guiexpert/table/css/main.css`.
- [x] Repository-Links (README der Pakete, `llms.txt`, Website, `package.json` → `repository`) von `ge-table` bzw.
      `angular-XX-table` auf `guiexperttable/mono` umstellen. `public/llms.txt` verlinkt
      `guiexperttable/angular-table` (existiert nicht).
- [x] Unit-Tests (Vitest) für Area-Modelle, Factories, SelectionModel einführen. → Vitest 5 in `packages/table`
      (Phase 0 + 1 von `TESTPLAN`, Okt. 2026): 74 Unit-Specs (Node, ~2 s) + 1 Browser-Spec (Chromium); dafür Vite
      6.3.4 → 6.4.4 in allen Paketen (Builds byte-identisch). Siehe CLAUDE.md §6.
- [x] Tests Phase 2: Browser-Tests für Rendering, Maus, Renderer, Editor, Spans/Header-Gruppen, Lebenszyklus, Theming,
      Baum, TableApi, CRUD (Branch `test/browser-rendering`, 10 Specs, 226 Tests) – Rendering-Abdeckung 43 → 96 %.
      Gefundene Fehler: Abschnitt „Gefunden durch die Browser-Tests“.
- [x] Tests Phase 3: wiederverwendbarer Workflow `.github/workflows/test-core.yml` (`test:types`, `docs:check`,
      `test:unit`, `test:browser` mit Chromium, Coverage-Artefakt) – aufgerufen von `ci.yml` (Push/PR) und von
      `npm-publish.yml` (Job `publish` hat `needs: test` → rote Tests = kein Release).
- [ ] GitHub → Settings → Branches → Regel für `main`: „Require status checks to pass“ mit
      `test-core / Test @guiexpert/table`, `test-wrappers / Test framework wrappers` und `build` (nur im GitHub-UI).
- [ ] Tests Phase 4 (Rest): Playwright-E2E gegen die Website-Showcases; ~~Angular-Wrapper-Smoke-Test (ng22)~~ –
      **erledigt in 1.1.100** (`angular-builds/ng22/test`, `pnpm test:angular`); weitere
      Browser (Firefox/WebKit) als `instances`.
- [ ] Später: Vite 7/8 (ändert das ausgelieferte Bundle; Vite 8 = Rolldown, `vite-plugin-babel` warnt) – erst mit
      ausreichend Browser-Tests. `ts-todo-demo` (Vite 6.2.6) und preact-/solid-Demo (Vite ^5) noch nicht angeglichen.

## Gefunden durch die Unit-Tests (Okt. 2026)

Jeder Punkt ist in einem Spec als `it.fails('<richtiges Verhalten>')` + `// BUG:` festgehalten: der Test ist grün,
solange der Fehler besteht, und wird rot, sobald er behoben ist → dann `it.fails` in `it` umwandeln.
Alle 42 vom unabhängigen Review bestätigt (2 davon „diskutabel“, markiert). Fragwürdiges, aber evtl. gewolltes
Verhalten steht als `// NOTE:` in den Specs.

**Hohe Wirkung (normale Bedienung im Browser):**
- [x] **Tastatur-Shortcuts komplett kaputt** (`action/shortcut.service.ts`): `findEntity` verglich das Event mit sich
      selbst → **jede** Taste löste `START_EDITING` aus (und wurde mit `preventDefault` geschluckt – auch Tab).
      Behoben: Vergleich mit `harmonizeShortcut(key)`; `harmonizeShortcut` versteht jetzt „arrowup“ **und** „up“
      (öffentliche Mappings bleiben gleich). Pfeil-Navigation (erstmals wirksam) bleibt am ersten/letzten Zeilen-/
      Spaltenrand stehen und scrollt die fokussierte Zeile ins Bild. Browser-Test `keyboard.browser.spec.ts`.
      Verhaltensänderung: Buchstaben öffnen den Editor nicht mehr – nur noch F2 (laut Mapping).
- [x] Optional: Excel-artig „Enter“ bzw. Tippen startet das Editieren (heute nur F2). (Pfeile scrollen seit
      `fix/visibility-wrappers` auch horizontal: `ensureColumnIsVisible`.) – erledigt mit `tableOptions.editing`
      (1.1.99, Prompt 013 Etappe 1); ohne Option bleibt F2/Doppelklick.
- [x] `onFocusChanged` feuerte bei Mausklick **zweimal** (`mouse-handler.ts`: `fm.clear()` vor `setFocus()`;
      `selection-service.ts`: zusätzlich `tableScope.onFocusChanged(fm)`). Jetzt einmal je echter Änderung
      (Branch `fix/selection`).
- [x] **Strg/⌘-Klick ergänzt die Selektion** (`selection-service.ts`): Klick = neue Selektion, Shift-Klick = Bereich ab
      letztem Klick, Strg/⌘-Klick = Zelle (bzw. Zeile/Spalte) **umschalten**, Strg/⌘+Alt-Klick = Zelle abwählen; jeder
      Klick ohne Shift ist Startpunkt für den nächsten Shift-Klick.
- [x] **Strg+A, Strg+C kopiert den ganzen (sichtbaren) Body** (`copy-service.ts`), gedeckelt durch
      `CopyService.maxCopyCells` (1.000.000; darüber Ablehnung + `console.warn`). `selectAll()` ist bei Typ `"none"`
      (Default-Modell) wirkungslos.
- [x] **Klicks wurden nicht gezeichnet** (`mouse-handler.ts`: Repaint auskommentiert) – Fokusrahmen/Selektion erst
      beim nächsten Scrollen. Jetzt verzögertes Repaint (~1 ms), aber nicht bei
      Klicks in `input`/`select`/`textarea`/`button`/Links/`contenteditable` einer Zelle (sonst verlieren Eingabefelder
      eigener Renderer Fokus und Text).
- [x] **Baum + Filter** (`area-model-tree.ts`, Branch `fix/tree-filter`): eine Pipeline – alle Zeilen (in Sortier-
      Reihenfolge) → sichtbar (alle Eltern aufgeklappt) → Filter – für Aufklappen, Zuklappen, Filter, Sortieren und
      „alle auf/zu“. Der Filter bleibt erhalten, findet auch Treffer unter zugeklappten Knoten (deren Vorfahren bleiben
      sichtbar, zugeklappt) und wirkt auf sortierten Bäumen. `doSort([])` ist ein No-op. „Alle auf/zu“ berechnet die
      Scrollhöhe neu (`repaintHard`).
- [x] Baum – behoben (Branch `fix/tree-2`): `api.reSort()` nutzte nur die von `autoRestoreOptions` gespeicherten
      Sortier-Items (sonst wirkungslos, für alle Tabellen) – jetzt die letzte `sort(fn)` bzw. die Spalten mit
      `sortState` · `api.sort(fn)` war auf Bäumen ein No-op – sortiert jetzt die Geschwister jeder Ebene (die Funktion
      bekommt die `TreeRow`s, wie der Filter) · das Filter-Prädikat lief bei jedem Auf-/Zuklappen über alle Knoten und
      bei aktiver Sortierung doppelt – jetzt nur bei `externalFilterChanged()` und `recalcVisibleTreeRows()` (neuer
      Parameter `refilter`, die Tabelle nutzt `false`); zugeklappte Teilbäume werden beim Aufbau der sichtbaren Zeilen
      gar nicht mehr durchlaufen · `getRowCount()` = Länge der Liste · `TreeCheckboxModel.checkAll()`/`checkRow()`
      O(n²) → linear, `isRowChecked()` ein Durchlauf · Eltern ohne angezeigte Kinder (gefiltert) zeigen keinen Pfeil
      (`AreaModelTree.hasDisplayedChildren()`) · Mehrspalten-Sortierung: erstes Item = Primärschlüssel (Baum und
      `AreaModelObjectArray`, s. „Mittel“) · `TableApi.expandAll()`, `collapseAll()`, `setRowExpanded(rowIndex, expanded)`
      (merkt den Zustand wie ein Klick; `TableScope.setTreeRowExpanded()`) · Header-Checkbox einer `CheckboxColumnDef`
      im Baum hakt den ganzen Baum an/ab · das „alle auf/zu“-Icon lag immer bei x = 16 der Header-Zeile – über der
      Header-Checkbox, bei fixierten Ost-Spalten in der Ost-Area, ohne horizontales Scrollen; jetzt im Header der
      Pfeil-Spalte.
- [x] **Abgewählte Zellen lassen sich wieder auswählen** (`selection-model.ts`): „letzte Operation je Zelle gewinnt“ –
      `addSelection`/`togglePoint`/`firstClick`/`toggleRow` heben negative Ranges für ihre Zellen auf (Rechteck-Differenz,
      auch unbegrenzte Zeilen/Spalten), `selectAll()` verwirft sie. `removeSelection` bei Typ `row`/`column` entfernt
      die ganze Spanne.
- [x] **`getMergedRowIndices(rowCount?)`** terminiert (ohne `rowCount` werden unbegrenzte Spalten-Selektionen
      übersprungen), sortiert, prüft alle Spalten der negativen Ranges.
- [x] Selektion – behoben (Branch `fix/selection-2`): Typ `"cell"` (und `"range"`): ein einfacher Klick selektiert die
      Zelle · Header-/Footer-Klicks ändern Selektion und Fokus nicht mehr · `onSelectionChanged` einmal je Klick
      (`TableScope.holdSelectionEvents()`; `addSelection()` feuerte selbst doppelt) · `setSelectionModel()` meldet die
      Tabelle am neuen Modell an (und am alten ab) · Strg/⌘+Ziehen fügt einen weiteren Bereich hinzu
      (`SelectionModel.createSnapshot()/restoreSnapshot()`) · ein Doppelklick erreicht `onMouseClicked` zweimal
      (clickCount 1 und 2) statt dreimal, die Selektion nur einmal (Strg: kein an/aus/an); ob zwei Klicks ein Doppelklick
      sind, entscheidet der Browser (`event.detail`, Doppelklick-Tempo des Betriebssystems) – zwei getrennte schnelle
      Klicks sind zwei Klicks (`doubleClickDelay` gilt nur noch für `element.click()`) · `hasSelection()` wird `false`,
      wenn alle Zellen abgewählt sind (vollständig abgewählte Bereiche fallen weg) · Strg+Alt rief `debugOnce()` →
      `console.clear()` (entfernt) · Zellenzählung im Beispiel von `SelectionModelIf` und in der Schulungs-Demo
      (für row/column ~9e15) → `getMergedRowIndices(rowCount)` · wiederholter Shift-Klick ändert das Rechteck vom selben
      Anker aus (vorher: zweiter Shift-Klick ohne Anker = neue Selektion).
- [ ] Selektion – offen: Klick-Repaint baut alle sichtbaren Zellen neu (Komponenten-Renderer werden neu gemountet) –
      besser nur Fokus-/Selektions-Overlay neu zeichnen (größerer Umbau in `RenderScope`).

**Mittel:**
- [x] Mehrspaltiges `doSort([a, b])`: das **letzte** Item war Primärschlüssel (JSDoc: „name desc, then age asc“) –
      jetzt das erste (Branch `fix/tree-2`).
- [x] Variable Zeilenhöhen: `TableModel.getAreaHeight` ignorierte `getRowHeight()`, sobald `defaultRowHeights.body`
      gesetzt war; `AbstractAreaModel.getYPosByRowIndex` ignorierte ein überschriebenes `getRowHeight()` → beide behoben
      in 1.1.107 (Prompt 017, s. „Gefunden im log-commander-Spike“).
- [x] `AreaModelArrayOfArrays` (`bodyData`-Tabellen): ~~`setValue` schreibt bei aktivem Filter in die falsche Zeile~~ (behoben 1.1.96, Prompt 010)
      (`:46`); ~~`changeColumnOrder` verschiebt ausgefilterte Zeilen nicht mit~~ (behoben 1.1.103: alle Zeilen, jedes
      Zeilen-Array genau einmal).
- [x] `ColumnDef`-Konstruktor überschreibt `minWidth`/`maxWidth` bei %-Breiten (`column-def.ts:62`). Behoben 1.1.103.
- [x] `createTableModel({headerData, bodyData})` ohne `columnSizes` → Spaltenbreiten −1 (`table-model.ts:512`). Behoben
      1.1.103: 100 px je Spalte (wie ein Default-`ColumnDef`).
- [x] `CoverGridBodyModel`: ~~Breite < 1 Cover → 0 Spalten → `getRowCount() = Infinity`; leere Extrazeile bei voller
      letzter Zeile (`floor+1` statt `ceil`)~~ – behoben 1.1.115 (Prompt 024): mindestens eine Spalte, `Math.ceil`;
      außerdem sortieren `sort()`/`doSort()` eine Kopie (das `items`-Array der App behält seine Reihenfolge).
- [x] `FocusModel("none")` wird ignoriert – entschieden in 1.1.115 (Prompt 024): der Typ wird **weiter nicht**
      ausgewertet (`new FocusModel()` hat die Vorgabe `"none"`, bestehende Apps verlören den Rahmen); dafür gibt es die
      Option `tableOptions.focusFrame: "always" | "keyboard" | "never"`. JSDoc von `FocusModel`/`FocusType` sagt es.
      Cover-Grid-Demo und -Showcase brauchen den CSS-Umweg nicht mehr.
- [ ] Header-Gruppen (`AreaModelCellGroups`, WIP): zugeklappte Gruppe überdeckt ihr „always“-Kind (`:130/168`).
- [x] Excel-Export: `NaN`/`Infinity` als `<v>NaN</v>` → Excel meldet defekte Datei (`excel-service.ts:194`). Behoben 1.1.103:
      Textzelle („NaN“, „Infinity“ wie in der Tabelle); ein `ExcelFormattedValueIf` mit solchem Wert ergab „[object Object]“
      – jetzt ebenfalls der Text.

**Gering:**
- [ ] `setValue` auf verschachteltem Pfad mit fehlendem Elternobjekt überschreibt das Elternfeld
      (`abstract-area-model.ts:157`).
- [x] `setColumnWidth` aktualisierte die x-Positionen nicht → `GeMouseEvent.columnLeft` veraltet (Branch
      `fix/columns-scrolling`).
- [x] `getColumnProperty` ohne ColumnDefs wirft statt `''` (`table-model.ts:457`) – behoben 1.1.103. (`buildByTypedRows(rows, [])` wirft
      nicht mehr – nebenbei behoben mit 004, 1.1.93.)
- [x] `TreeFactory`: `deepMaxLimit` off-by-one behoben (Zeilen bis Tiefe n, vorher n + 1); `TreeCheckboxModel.checkAll()`
      endlose Rekursion behoben (Argument optional, Default: ganzer Baum; entfernt weiterhin die Häkchen).
- [x] Excel: Autor nicht XML-escaped (`excel-service.ts:138`, „Smith & Co“ → defekte Datei). Behoben 1.1.103.
- [x] `CssVars` Blackboard-Theme: Tippfehler `otransparent` (`css-vars.ts:225`). Behoben 1.1.103.
- [x] `SchemeGenerator.renderTypeScriptInterfaces` liefert beim zweiten Aufruf `[]` (`scheme-generator-service.ts:83`).
      Behoben 1.1.103.
- [ ] Header-Gruppen: `getYPosByRowIndex` ist ein Stub (0); diskutabel: Gruppe mit eigener `property` + Kindern,
      `CellGroupExt.getColumnIndex` (unfertig).
- [ ] Nicht exportiert: `SorterService`, `AbstractStoreStateService` (bewusst?).
- [x] Cover Grid **ohne** `coverGridFill` mit klassischem Scrollbalken: das erste Layout rechnete mit der Breite ohne
      Balken (er erscheint erst nach dem Zeilen-Layout) – eine Spalte zu viel und ein waagerechter Balken, bis der
      entprellte `ResizeObserver`-Durchgang (500 ms) korrigierte. Gefunden mit Prompt 027, behoben 1.1.117: jedes
      Cover Grid zählt in `RenderScope.hasRelativeColumnWidths()` als breitenabhängig
      (`cover-grid/cover-grid-scroll-bar.scrollbars.browser.spec.ts`).

## llms.txt als Nutzungsanleitung (Prompt 020, 09.11.2026)

- [x] `llms.txt` neu: Rezepte R1–R17, Pitfalls, Quick answers, Feature-Referenz; `pnpm check:llms` (CI); Website-Kopie per
      `pre:build`, im npm-Paket (`dist/llms.txt`). Blindtest mit fremden Subagenten: Design-Dokument.
- [x] B5: `instructions.md` 6.5 sagte, React leite `scroll` nicht weiter – falsch (Callback-Prop `scroll`), korrigiert.
- [x] B6: vier JSDoc-Beispiele mit `new TableApi(tableScope)` → `tableScope.getApi()`.
- [ ] **B1 – kein Tastatur-Event** in `EventListenerIf` (`GeKeyEvent` exportiert, nie gemeldet). Heute: `keydown` am Host +
      `tableApi.getActiveCell()` (Rezept R4, Test `usage-recipes.browser.spec.ts`). Vorschlag: optionales
      `onKeyDown?(evt: GeKeyEvent)` mit Fokuszelle und ausgelöster `ActionId`, in allen Wrappern – eigener Prompt.
- [ ] **B7 – Komfort-Methode `tableApi.getSelectedRows<T>(): T[]`** (heute `getMergedRowIndices` + `getRowByIndex`, Rezept
      R5). Klein, additiv.
- [ ] `getSelectionAggregates()` rechnet über alle numerischen Zellen der Auswahl (bei Zeilenauswahl alle Spalten) – ein
      Parameter `property`/`columns` wäre für „Summe der ausgewählten Beträge“ naheliegend.
- [ ] `ShortcutService` loggt auf `localhost` (s. o., Prompt 021).

## Cover Grid mit der Tastatur (Prompt 024, 24.11.2026)

- [x] Prompt 024 umgesetzt (Branch `feat/cover-grid-tastatur`, Design `prompts/024-cover-grid-tastatur.design.md`,
      Zielversion 1.1.115): Kachel-Navigation über `AreaModelIf.getTileLayout?()` (`TileLayoutIf`, DOM-frei
      `navigateTiles`), `onCellActivated` (`GeCellActivateEvent`, alle Wrapper: `cellActivated`), Fokus folgt dem Item,
      `tableOptions.focusFrame`, Alias `createCoverGridDefaultOptions`, drei Modellfehler.
- [ ] Auswahlmodell für Kacheln (Mehrfachauswahl mit Shift/Strg, Leertaste) – heute App-Sache (Renderer markiert);
      Leertaste, Strg/⌘+A und Strg/⌘+C tun im Cover Grid bewusst nichts.
- [x] Option „Kacheln füllen die Breite“ im Core – Prompt 027 (Branch `feat/cover-grid-volle-breite`, Design
      `prompts/027-cover-grid-volle-breite.design.md`, Zielversion 1.1.117): `tableOptions.coverGridFill`,
      `tableApi.setCoverGridFill()`/`getCoverGridFill()`, DOM-frei `computeCoverGridFill`, `isCoverGridBodyModel`;
      Resize im selben Frame mit einem Render. Showcase `covergrid` und `apps/table-demo/cover-grid.html` umgestellt.
- [ ] Ausblick 027: `maxTileWidth`/`maxColumns` für `coverGridFill` (eine Spalte mehr, sobald die Kachel breiter als
      `max` würde); Abstand zwischen Kacheln (`gap`) als Option statt Innenabstand im Renderer.
- [ ] Resize ohne Entprellung für **alle** Tabellen prüfen (027 macht es nur mit `coverGridFill`: Callback des
      `ResizeObserver` = derselbe Frame, ein Render je Frame) – Last großer Tabellen mit %-Spalten beim Fensterziehen
      messen, `resizeEventDebounceDelay` bliebe als Opt-out.
- [ ] Film „Cover Grid zum Nachbauen“ (`videoserien`, Kapitel 011 „Kacheln strecken“) und Demo-Repo
      `krocon/cover-grid-demo`: Hinweis „seit 1.1.117 eine Option“ (`coverGridFill`) – nach dem Release.
- [ ] „Fokus folgt der Zeile“ für alle Tabellen (nach Sortieren/Filtern zeigt der Fokus einer normalen Tabelle auf
      eine andere Zeile; 024 löst es nur für Kachel-Layouts über das Item).
- [ ] CSS-Klasse an der fokussierten Zelle (z. B. `ge-table-cell-focused`) + Host-Klasse für „Tastatur-Bedienung“,
      damit ein Renderer einen eigenen Fokus-Ring zeichnen kann (runde Kacheln); heute nur der rechteckige Rahmen
      oder `focusFrame: "never"` + eigener Zustand in der App.
- [ ] Zellnavigation aller Tabellen am Rand: weiter zwei Render-Durchgänge (`ensureRowIsVisible` + `repaint`,
      NOTE in `perf-invariants`); der Kachel-Weg (`TableScope.showBodyRow`) braucht einen – übertragbar.
- [ ] `CoverGridBodyModel`: `getYPosByRowIndex(0)` meldet das Padding statt 0; `doSort` über Objekte vergleicht
      `"[object Object]"` (NOTEs in der Spec, im Cover Grid ohne Header nicht auslösbar).
- [x] Abschluss-Review (unabhängiger Agent, 24.11.2026), sechs Fehler mit Tests behoben: `focusFrame: "keyboard"`
      ersetzte Eingabefelder eigener Renderer (Repaint beim Wechsel Taste/Maus – jetzt nicht für Ereignisse aus
      Formularelementen); Dreifachklick behandelte den Doppelklick zweimal; Doppelklick auf Button/Link/Input einer
      Zelle meldete `onCellActivated`; Fokus vor dem Aufbau der Tabelle (eigenes `FocusModel`) folgte dem Item nicht;
      verlorener Doppelklick nahm den Index statt der Zeile/des Items; gehaltene Enter-Taste meldete je Wiederholung.
- [ ] Ein `FocusModel`, das sich zwei Kachel-Tabellen teilen: die Größenänderung der einen verschiebt den Fokus der
      anderen (Fokus folgt dem Item je Tabelle) – je Tabelle ein eigenes Modell verwenden.
- [ ] Enter wird für `onCellActivated` **nicht** verbraucht (Dialog/Formular um die Tabelle sieht die Taste weiter,
      Test `aria.browser.spec.ts` „Enter on a plain cell does nothing“). Falls gewünscht: Option oder
      `evt.preventDefault()` am `GeCellActivateEvent`.

## E2E der gebauten Apps (Prompt 026, 25.11.2026)

Etappe 1 (`apps/e2e`, `pnpm test:e2e`): Chromium + `angular-dev` ~35 s; `ci:local --e2e` auf dem Mac (Chromium + WebKit +
`angular-dev`): 431 grün, 8 übersprungen, 71 s – zweimal hintereinander stabil.

- [x] **Core: Mausrad über fixierten Spalten tat nichts** (`row-numbers.html`, `vue3-multi-demo /multisize`; flackernder
      E2E-Test, je nachdem, ob der Zeiger über einer fixierten Spalte stand). Die West-/East-Body-Areas liegen neben dem
      Scroll-Viewport. → `RenderScope.onFixedAreaWheel` (Listener in `MouseHandler`, Elemente aus
      `EleScope.getFixedBodyAreaElements()`), roter Test zuerst: `fixed-columns-wheel.realmouse.browser.spec.ts` (ltr/rtl,
      Chromium + WebKit, echter Mausrad über `realMouse.wheel`). Zielversion 1.1.118.
- [x] **`apps/table-demo` baute nur `index.html`** (Befund B1): die 22 Feature-Seiten (`row-grouping.html`,
      `cover-grid.html` …) fehlten in `dist/`. → `build.rollupOptions.input` aus allen `*.html` (`vite.config.ts`).
- [x] **Toter Link „ch. 21“** in `training/checklist` und `training/build-buy-or-guiexpert`: `<ChapterLink hash="column-filters">`
      ohne `#` → `/training/filtering/column-filters` (404). → `hash="#column-filters"`. Offen (klein): `ChapterLink` könnte
      ein fehlendes `#` selbst ergänzen oder den Build scheitern lassen (`new-features.ts` erwartet den Hash **ohne** `#`).
- [x] **`preact-table-demo` lud das Tabellen-CSS vom CDN** (`cdn.jsdelivr.net/npm/@guiexpert/table/css/main.css` = letztes
      npm-Release, der Code kommt aber aus `packages/table/src`). → Import von `packages/table/css/main.css` in `src/index.tsx`.
- [x] **`angular-table-demo` lud Google Fonts** (Roboto, Material Icons von `fonts.googleapis.com`/`fonts.gstatic.com`),
      obwohl `styles.css` dieselben Fonts aus `assets/fonts` einbindet. → die drei `<link>`s aus `src/index.html` entfernt.
- [ ] **`e2e.yml` sperrend machen** – Termin ~09.12.2026 (zwei Wochen ohne Fehlalarm), dann `continue-on-error` weg und
      `pnpm test:e2e` fest in `ci:local` (heute `--e2e`). Erster CI-Lauf prüft Playwrights Firefox (lokal der installierte, s. u.).
- [x] **Firefox lokal**: Playwrights Firefox 157 (1.64) startet unter macOS 27.2.1 nicht („Could not find profile folder“,
      auch ohne Sandbox und mit anderem `TMPDIR`). → Auf dem Mac der **installierte** Firefox (161) über WebDriver BiDi
      (`channel: "moz-firefox"`, automatisch bei `/Applications/Firefox.app`, `E2E_FIREFOX=installed|bundled`), 202 grün.
- [ ] Playwright-Fehler: im BiDi-Firefox kopiert `visitTraceEvent` Konsolenargumente ohne Zyklusschutz in den Trace
      (`console.debug(shortcutService)` der Demos → „Maximum call stack size exceeded“) – deshalb dort `trace: "off"`.
      Nach dem nächsten Playwright-Update prüfen (und Playwrights Firefox auf dem Mac erneut versuchen).
- [ ] `angular-table-demo` nutzt die npm-Pakete 1.1.105 (Befund B2, s. „Angular-Demo an lokale Builds koppeln“) – daher
      die erlaubte Warnung „no row objects“ in `/demo/covergrid` (`exceptions.ts`; seit 1.1.116 behoben). Nach der Kopplung entfernen.
- [ ] `/demo/chunksocket` (`angular-table-demo`) braucht den socket.io-Server auf `localhost:3334` – nicht im Repo, im E2E
      `skip`. Server ins Repo holen oder die Demo auf einen Mock umstellen?
- [ ] Showcase `crypto` lädt die Münz-Icons zur Laufzeit von `s2.coinmarketcap.com` (`CoinIconRenderer`, demo-table-models) –
      auf gui.expert ein Request an einen fremden Host (Datenschutz). Lokal ablegen? Im E2E erlaubt, aber nie geladen.
- [x] Etappe 2 (Screenshots): `__screenshots__` ist in `.gitignore` global ignoriert (Vitest) → die Baselines liegen
      in `apps/e2e/baselines/<plattform>/` (kein Ausnahme-Eintrag nötig).

Etappe 2 + 3 (01.12.2026, Branch `test/e2e-playwright`): `pnpm test:e2e:visual` (30 Bilder, ~15 s, 300
Wiederholungen stabil), `pnpm screenshots:training` (82 Poster, ~40 s), `pnpm record:video <NN-slug>` (Piloten 01 und 16,
je ~30 s).

- [x] **Showcase `columnfilter` zeigte „18 / 200,000 accounts · No filters“** (gefunden im ersten Regressionsbild): die
      Statuszeile nahm beim Start `tableApi.getDisplayedRowCount()` (Zeilen auf dem Bildschirm) statt der Zeilenzahl des
      Modells. → `bodyModel.getRowCount()`. Dazu der Hinweistext: „Revenue“/„Renewal“ hießen die Spalten nie (→ „MRR“,
      „Created“).
- [x] **`E2E_DEV=1` aus einer Claude-Sitzung: „Process from config.webServer exited early“**, der Dev-Server der Website
      blieb als Waise auf Port 4801 stehen. Astro 7 startet `astro dev` im Hintergrund, sobald es einen KI-Agenten
      erkennt (`CLAUDECODE`). → die Dev-Server der Playwright-Konfiguration leeren `CLAUDECODE`/`AI_AGENT`.
- [ ] **Baselines `linux-ci` fehlen** (lokal nicht erzeugbar: andere Schriften/Glättung). Nach dem Push: Workflow
      `E2E` von Hand mit `update_baselines` starten, Artefakt `e2e-baselines-linux-ci` als
      `apps/e2e/baselines/linux-ci/` committen. Bis dahin überspringt der Schritt „Visual regression“ in CI seine Tests.
- [ ] **Visuelle Regression sperrend machen** – Termin ~15.12.2026 (zwei Wochen ohne Fehlalarm nach den
      `linux-ci`-Baselines), zusammen mit `e2e.yml`; dann auch in `ci:local --e2e`.
- [ ] Die eingecheckten **Poster der Schulung** sind älter als der Core (z. B. Breite der Zeilennummern, Farbe der
      Fortschrittsbalken) und stammen aus einem Linux-Container. `pnpm screenshots:training` erzeugt alle 82 neu – auf
      dem Mac mit Mac-Schriftglättung. Einmal neu erzeugen und ansehen? (Entscheidung Marc; nicht automatisch geschehen.)
- [x] Toleranz: mit `maxDiffPixelRatio: 0.01` (14.400 Pixel) blieb ein geändertes Wort grün → **0,001**; 300
      Wiederholungen unter Last ohne Fehlalarm. Nach den ersten CI-Wochen prüfen, ob das auch für `linux-ci` hält.
- [ ] **Core/Website: Spaltenbreiten werden mit der Ersatzschrift gemessen, wenn die Webschrift später lädt** –
      gefunden als schwankendes Bild von `large` (5 von 30 Läufen unter Last): die Zeilennummern-Spalte ist dann 83
      statt 85 px breit, und sie korrigiert sich nicht (gemessen wird nur, wenn sich der Text der größten Nummer
      ändert). Dasselbe gilt vermutlich für `autoResizeColumns`. Idee: nach `document.fonts.ready` einmal neu messen
      (`RenderScope.adjustRowNumberColumnWidth`) – roter Vitest-Test zuerst. Die Regression prüft deshalb je Tabelle,
      ob die Schrift beim Bau geladen war, und lädt sonst neu (`gotoWithFonts`, `tablesBuiltBeforeFont` in
      `apps/e2e/visual.ts`) – fällt mit dem Core-Fix weg.
- [ ] Playwrights Fake-Uhr (`page.clock.install`) emuliert `requestAnimationFrame`: eine gezogene Bereichsauswahl
      endete damit unter Last zu früh (10 von 30). Nicht verwenden; falls doch einmal nötig, vorher klären, ob der Core
      beim `mouseup` die letzte Mausposition verliert, wenn der Drag-Frame noch aussteht.
- [ ] **Videoqualität**: Playwright filmt mit VP9, 25 fps, 2–3 Mbit/s – für Rohschnitt und Beleg gut, beim schnellen
      Scrollen (Folge 01) sieht man die Kompression. Für den fertigen Film: eigener Screencast über CDP
      (`Page.startScreencast`, PNG-Frames → `ffmpeg`) oder Bildschirmaufnahme. Vollbild (Folge 16) fehlt in der Aufnahme
      (headless hat keinen Bildschirm).
- [ ] Aufnahmen für die übrigen 14 Folgen (`apps/e2e/recordings/<NN-slug>.rec.ts` nach dem Muster der Piloten) – je
      Folge, wenn sie gedreht wird. Folge 02 (VoiceOver) und 14 (Angular-App) brauchen eigene Wege.
- [ ] Typprüfung des E2E-Pakets fehlt weiter (kein `typescript`/`@types/node` als Abhängigkeit, Playwright transpiliert
      nur); am 01.12.2026 einmalig mit dem `tsc` des Cores und den vorhandenen Node-Typen geprüft: 0 Fehler.

## Cover Grid ohne Warnung, Demo-Paket ohne Ballast (Prompt 025, 24.11.2026)

Herkunft: Probelauf des Hands-on-Films „Cover Grid zum Nachbauen“ mit den Paketen 1.1.115 (Befunde G10, G11).

- [x] **G10** Jedes Cover Grid mit `createCoverGridDefaultOptions` warnte beim Start „the body model has no row
      objects“ (`computeScroll` → `getRowByIndex()` = `undefined`). Jetzt speichert der Scrollzustand eines
      Kachel-Layouts (`getTileLayout()`) die Id des ersten Items der ersten sichtbaren Reihe und findet es bei anderer
      Spaltenzahl wieder (`TableStateService.tileIdAt`/`applyTileScroll`); Items ohne Id = nur Pixel, nie eine Warnung.
      Dazu zur Laufzeit: andere Breite/Kachelgröße (Resize, `fitCoversToWidth` + `repaintHard()`) hält das oberste Item
      oben (`TableScope.keepTileScrollAnchor`, ein Render-Durchgang) – die Cover-Grid-Demo landete nach dem Neuladen
      sonst nicht beim gespeicherten Buch (sie passt die Kacheln erst nach der Wiederherstellung an); deckt auch Breite 0
      beim Start und den nachträglich erscheinenden Scrollbalken ab (Review-Funde).
      Spec `state/cover-grid-state.browser.spec.ts`. Zielversion 1.1.116.
- [x] **G11** `@guiexpert/demo-table-models` zog 614 kB Seattle-Wetterdaten in jede App (Rechnung auf Modul-Ebene in
      `generateHeatmapSeattle.ts`); dazu weitere Modul-Seiteneffekte (`createTimeTableModel.ts`: `.map()`,
      `new ColumnDef()`, `{ ...new TableOptions() }` = +15 kB Core-Klassen; `generateHeatMapTableModel.ts`). Jetzt
      Cache-Funktion bzw. `/* @__PURE__ */`-Fabriken, `"sideEffects": false`, Personendaten **einmal** als JSON-Text
      (`demodata/tree-persons.ts`, `createTreePersons()` = eigene Objekte je Modell). Mini-App mit `BookCoverRenderer`
      633 → 11 kB, `dist/index.js` 10,7 → 3,5 MB (gzip 1.056 → 489 kB). Wache: `pnpm check:bundle`
      (`scripts/check-demo-bundle.mjs`, in `ci:local` und `ci.yml`), Unit-Tests `pnpm --filter
      @guiexpert/demo-table-models test` (erstmals Vitest im Demo-Paket).
- [ ] Core, Seiteneffekte auf Modul-Ebene (Prompt 025 Teil B.5, gemessen): jeder Import aus `@guiexpert/table` behält
      ~3 kB (minifiziert) – die Formel-Funktionstabellen `BUILT_IN_FUNCTIONS`/`LAZY_FUNCTIONS` (Aufrufe wie
      `ko(Math.abs)`, `Object.freeze([...Object.keys(…)].sort())` in `formula/compile-formula.ts`) und `FormulaError`.
      `"sideEffects"` im Manifest bringt nichts (gemessen: gleiche Größen), weil `index.js` **eine** Datei ist. Lohnt
      erst mit `/* @__PURE__ */`/Lazy-Tabellen, wenn jemand eine Mini-App baut – heute zu klein.
- [ ] Kachel-Layout mit `autoRestoreSelectedState: true` warnt weiter „no row objects“ (Auswahl ist reihenbasiert,
      `toStateRange` → `idAt`) – mit den Default-Options nicht erreichbar; gehört zu „Auswahlmodell für Kacheln“ (024).
- [ ] Website (Prompt 025 Teil C, gemessen 24.11.2026, nginx liefert gzip): die Showcases laden
      `/scripts/demo-table-models/index.js` jetzt mit 489 kB gzip (vorher 1.056 kB); Minifizieren spart dort nur noch
      9 kB. Der Core `/scripts/table/index.js` (39 Seiten) ginge minifiziert von 328 auf 189 kB gzip (1.271 → 669 kB) –
      braucht einen Minifier im `pre:build` der Website (weder `vite` noch `esbuild` ist dort auflösbar → neue
      devDependency) oder ein minifiziertes Zweit-Bundle des Cores; vorher prüfen, ob eine Seite Klassennamen liest.
- [ ] Demo-Paket: die Seattle-Rohdaten stehen weiter als Objektliteral in `dist/index.js` (958 kB, gzip-freundlich);
      als JSON-Text wie die Personen ≈ 600 kB.

## Spaltenfilter, Filter-Menü & Spaltenauswahl (Prompt 023, 1.1.114)

- [x] Teil A–E umgesetzt (Branch `feat/spaltenfilter`, Design `prompts/023-spaltenfilter.design.md`): DOM-freie Engine,
      `ColumnFilterService`, `onFilterChanged` (alle 7 Wrapper), Zustandsteil `"filters"` (`autoRestoreFilterState`),
      persistente Filterzeile (`filterRow`), Filter-Menü mit Operatoren + virtualisierter Excel-Werteliste
      (`columnFilterMenu`), Spaltenauswahl (`showColumnChooser`, `ColumnDef.hideable`), Demo `apps/table-demo/column-filter.html`,
      Showcase `columnfilter`, Training `filtering#column-filters`, Video `videos/16-spaltenfilter/`, `instructions.md` 6.28,
      `llms.txt` R19.
- [x] Gefunden im Abschluss-Review (24.11.2026, Tests `column-filter-review.browser.spec.ts` + Unit): Text-Kurzformen
      `=x`, `!=x`, `^a`, `z$`, `""` waren dokumentiert, aber nicht im Parser; der Anzeige-Text der Filterzeile ließ sich
      nicht zurücklesen (`= EMEA`, Dezimalkomma, `(Blanks)`) – Enter im Feld bzw. OK im Menü löschte oder verfälschte den
      Filter; unvollständige Eingabe (`>`) löschte den aktiven Filter; jede Filteränderung setzte auch die waagerechte
      Scrollposition zurück; das Menü schloss sich über sein eigenes Scroll-Ereignis (angeschnittene Spalte,
      `applyOnChange`, Live-Tail); `between` mit einer Grenze filterte nichts; Werteliste mit `Date`-Objekten brach nach
      dem Speichern und leerte die Wertelisten anderer Spalten; Typ-Erkennung sah nur die ersten 100 Zeilen (leere Zeilen
      am Anfang → Text) und merkte sich „Text“ einer leeren Tabelle; fokussierte Checkbox der Werteliste verlor beim
      Scrollen den Fokus; gekappte Werteliste (`maxValues`) blendete nicht gelistete Werte aus; Suche + „(Select all)“
      abwählen + Treffer anhaken behielt die übrige Auswahl; IME-Tasten (Pfeile, Escape) verließen das Filterfeld;
      Monatsangaben (`2026-03`, `2026-01..2026-03`) waren dokumentiert, aber nicht umgesetzt – alles behoben.
- [ ] `bodyData`-Tabellen (Array of arrays) ohne Property: Filter-Schlüssel ist die Position `#<index>`. Verschiebt der
      Nutzer die Spalte, gilt der Filter (auch im gespeicherten Zustand) für die Spalte, die jetzt an der Position steht.
      Lösung wäre ein stabiler Spaltenschlüssel für solche Modelle.
- [ ] `firstInit()` mit `externalFilterFunction` zeichnet seit 1.1.114 nicht mehr vor dem Layout (ein Render weniger,
      sichtbar gleich) – beobachten.
- [ ] Optionaler Folge-Prompt **Statusleiste** (`statusBar`): fertige, optionale Statusleiste unter dem Footer
      (Trefferzahl, Auswahl-Aggregate, Columns-/Filterzeilen-/Vollbild-Knöpfe) – aktuell bewusst als plain-HTML-Rezept.

## Zellen sichtbarer Zeilen behalten (Prompt 029, 01.12.2026)

- [x] Stufe 1: ein Scroll-Schritt baut nur die Zeilen, die neu ins Bild kommen (Body west/center/east, variable Höhen,
      Detailzeilen, Baum, Gruppen, Cover Grid); Kopf und Fuß werden senkrecht nicht mehr gebaut; waagerecht bleiben
      die fixierten Spalten. Option `keepCellsOnScroll` (Vorgabe `true`).
- [x] Stufe 1b: Klick, Pfeiltasten, Shift+Pfeil, Bereich ziehen, Kachel-Navigation bauen **keine** Zelle – Auswahl,
      Fokusrahmen, `aria-selected`, `aria-activedescendant` werden an den behaltenen Zellen nachgezeichnet.
- [x] Cleanups je Zeile (einmal beim Verlassen der Sicht), `updateCells` ruft das Cleanup der ersetzten Zelle sofort.
- [ ] **Stufe 2 – waagerechtes Scrollen je Spalte behalten**: heute baut ein waagerechter Schritt die Zellen der
      scrollbaren Spalten jeder sichtbaren Zeile neu (die x-Position steckt in jedem Kind des Zeilen-Divs: Zelle,
      Rahmen, Auswahl). Braucht einen inneren Träger je Zeile oder das Verschieben aller Kinder. Erst messen, ob es
      jemand braucht (`test:perf` „horizontal scroll render“: ~6 ms bei 10 000 Spalten).
- [ ] **Body mit Col-/Rowspans** wird weiter in jedem Durchgang komplett gebaut (Span-Zellen liegen außerhalb der
      Zeilen und hängen an der Scroll-Position). Stundenplan-Showcase mit Bildern wäre der Anlass.
- [ ] `toggleRowCheckbox` ruft `repaint()` („TODO repaint cell only“) – ein Klick auf eine Zeilen-Checkbox baut also
      weiter alle Zellen. Mit dem Zeilenschlüssel wäre „nur diese Zeile“ jetzt einfach (Checkbox-Zustand in
      `bodyRowEditorKey`).
- [ ] Row Drag und Fill-Handle scrollen beim Ziehen am Rand mit einem vollen Durchgang (`adjustAfterScrolling()`
      direkt) – unkritisch, aber dort flackern Bilder noch. Auf `renderKeepingRows()` umstellen, wenn es stört.
- [ ] `test:perf`: „real key → onFocusChanged“ misst seit 1.1.120 0,4 statt 0,3 ms (Zeit vom `keydown` bis zum
      Ereignis, 0,1-ms-Raster) – der ganze Tastendruck dauert dabei 1,7 statt 5,7 ms. Vermutung: der Hauptthread ist
      zwischen den Tasten „kälter“, weil weniger gerechnet wird; im Code liegt vor dem Ereignis nichts Neues.
- [ ] `mouse-press-lost.realmouse.browser.spec.ts` („1: body press, mouseup lost …“) war am 01.12.2026 in **einem**
      von fünf Läufen von `test:browser:scrollbars` rot (allein 3× grün) – echte Maus unter Last; beobachten.
      Wahrscheinlich dieselbe Ursache wie der nächste Punkt (Render des Größenbeobachters mitten im Test) – seit dem
      Fix dort weiter beobachten.
- [x] **v1.1.120 wurde nicht veröffentlicht** (Lauf 46700117597, 01.12.2026): im Job `test-core-macos` waren 4 Tests
      rot – `keep-cells-on-scroll` („a cover grid: arrow keys move the focus …“) und `mouse-press-lost` („a lost press
      that ends renders nothing by itself“), je ltr/rtl; Linux und lokal grün. Ursache in den **Specs**, nicht im Core:
      der erste ResizeObserver-Callback rendert einmal, mit der Vorgabe `resizeEventDebounceDelay: 500` erst 500 ms nach
      dem Aufbau – auf dem langsamen Runner mitten in der Messung. `mountPressTable` setzte keine 10 ms und wartete nur
      einen Frame; im Cover-Grid-Test überschrieb `createCoverGridDefaultOptions()` (vollständiges Options-Objekt) die
      10 ms des Helfers. Nachgestellt mit einer Pause von 600 ms vor der Messung (dieselben 4 Tests, dieselben
      Meldungen), danach grün. → `resizeEventDebounceDelay: 10` **nach** den Optionen des Tests + Warten in
      `mountPressTable`. Der macOS-Job desselben Commits im Push-Lauf wurde nach 15 min abgebrochen (Runner sehr langsam).
- [ ] Andere Zähl-Specs auf dasselbe Muster prüfen: `{ resizeEventDebounceDelay: 10, ...tableOptions }` mit einem
      vollständigen Options-Objekt (`new TableOptions()`, `create…DefaultOptions()`) hebt die 10 ms wieder auf.
- [ ] Cover-Grid-Demo und -Showcase rufen im Klick selbst `tableApi.repaint()` (ihr Renderer zeichnet den Rahmen des
      gewählten Buchs) – ein Klick baut dort weiter alle Kacheln. Auf `updateCells` für die zwei Kacheln oder auf
      `getCustomClassesAt` umstellen, dann bleibt auch dort alles stehen.
- [ ] keyframe-notes nach dem Upgrade auf ≥ 1.1.120: `SlidePictures` (`slide-pictures.ts` + Spec) und das
      `// TODO(guiexpert)` in `slide-table.ts` entfallen; der Renderer legt das `<img>` einfach an. Die von Hand
      wiederhergestellte Fokus-/Cursor-Position in der Videoliste prüfen (sollte ebenfalls entfallen können).

## Druck ohne `mouseup` (Prompt 028, 26.11.2026)

- [x] Die Tabelle blieb „gedrückt“, wenn das `mouseup` nie ankam (nativer Drag aus Tauri/Electron, HTML5-Drag,
      Systemdialog): der `MouseHandler` beendet den Druck selbst (`evt.buttons` je `mousemove` im Dokument,
      `pointercancel`, `dragstart`, Fenster-`blur`, nächstes `mousedown`); API `tableApi.releaseMouse()`,
      `isMouseDown()`. Spec `mouse-press-lost.realmouse.browser.spec.ts` (Chromium + WebKit, ltr/rtl).
- [x] Dasselbe Loch in `RowDragService`, `FillHandleService`, `FormulaAssist` (Pointer-Events: verlorenes `pointerup`
      ohne `pointercancel`) – ein `pointermove` mit `buttons: 0` bricht ab.
- [x] Regressionstest für die veraltete Spalten-Aktion nach einem Klick auf den Spaltenkopf (`drag-column`, behoben in
      1.1.110, bisher nur für den Resize-Griff getestet).
- [ ] `MouseHandler` auf Pointer-Events umbauen (`setPointerCapture`: `pointerup`/`pointercancel` kommen dann auch
      außerhalb des Fensters an, die `buttons`-Prüfung wäre nur noch Netz) – eigener, größerer Schritt: alle
      synthetischen Maus-Specs, Wrapper-Events (`GeMouseEvent.originalEvent` ist heute ein `MouseEvent`), Touch.
- [ ] Rechtsklick auf macOS/Linux: das Kontextmenü des Browsers schluckt das `mouseup` – der Druck endet seit 1.1.119
      mit der nächsten Mausbewegung. Prüfen, ob `onContextmenu` ihn sofort beenden soll (`isMouseDown()` bis dahin `true`).
- [ ] files-and-folders-tauri nach dem Upgrade auf ≥ 1.1.119: `releaseTableMouse` (`table-bridge.ts`) →
      `tableApi.releaseMouse()`, der `mousemove`-Filter `onPressMouseMove` (`file-list.ts`) entfällt.

## Spalten ziehen (Prompt 022, 09.11.2026)

- [x] Ereignisse `onColumnResizeStart/End`, `onColumnMoveStart/End` (alle Wrapper), Sperre `ColumnDef.resizable/movable`,
      Bereichsgrenze west/center/east, Escape, Doppelklick auf den Griff + `autoResizeColumn`, `columnAutoWidth`
      (`maxRows`, `getWidth`), Demo `apps/table-demo/column-drag.html`, `instructions.md` 6.27, `llms.txt` R18.
- [x] Gefunden: Doppelklick auf den Griff sortierte die Spalte (der Griff trägt `data-col-index`) – behoben.
- [x] Gefunden: ein Klick auf Griff/Titel ohne Ziehen ließ den Spalten-Zug stehen; das nächste Ziehen im Body änderte die
      Breite bzw. verschob die Spalte – behoben (`resetColumnDrag` bei jedem Druck).
- [ ] Spaltenbreite und -reihenfolge per Tastatur (`source: "keyboard"`) – weiter ARIA-Folgepunkt (Fokus im Kopf,
      Tasten, Ansagen).
- [ ] Prüfen: `CheckboxColumnDef` ist verschiebbar – bricht eine verschobene Checkbox-Spalte die Checkbox-/Baumpfeil-
      Erkennung (Versatz `getFirstDataColumnIndex`)? Ggf. `movable: false` setzen.
- [ ] Header-Gruppen (`AreaModelCellGroups.changeColumnOrder` ist leer): Spalten unter Gruppen lassen sich verschieben,
      die Gruppen folgen nicht – Sperre oder Gruppen mitziehen (vor 022 genauso).
- [ ] log-commander: `onHeaderMouseDown`, `onMouseUp` + `setTimeout(syncFromTable)`, `onHeaderDblClick`,
      `stopPropagation` der Zeilennummern entfernen (Design 022, letzter Abschnitt) – nach dem Release 1.1.110.

## Live-Daten (Prompt 019, 09.11.2026)

- [x] **Gefunden (Publish-Lauf v1.1.111, macOS, 09.11.2026)**: `log-tail.browser.spec.ts` „real clicks while 6,000
      lines/s“ – Fokus eine Update-Länge (~100 Zeilen) neben der geklickten Zeile, nicht reproduzierbar (lokal > 30 Läufe,
      auch CPU-gedrosselt; derselbe Commit im CI grün). Dabei zwei echte Schwächen behoben (1.1.112): ein `mousemove`
      ohne Bewegung (Chromium nach einem Render unter dem gedrückten Zeiger) startete einen Zug, und ein Drag-/End-Frame
      las den Zeilenindex des ersetzten Elements. Tritt der Test wieder auf: Fokus- und Auswahl-Ereignisse mitloggen.
      Publish v1.1.112 (nach dem Actions-Ausfall, macOS): wieder rot – 7 statt 8 Klicks (der Test prüfte, bevor der
      Ersatz-Klick per `setTimeout 0` kam; jetzt wartet er je Klick) und `mouse-handler` „dragging a ColumnDef without
      limits“ (`userEvent.dragAndDrop` sucht Quelle/Ziel per CSS-Pfad neu – alle Resize-/Drag-Tests dort jetzt mit
      echter Maus an festen Koordinaten, `realDrag`). Nur Tests geändert; 1.1.112 nicht veröffentlicht.

- [x] `appendRows`/`rowsAppended`, Showcase `logtail`, Demo `log-tail.html`, Training `live-data#append`, Video-Skript
      `videos/15-live-log/` (Design-Dokument `prompts/019-live-append.design.md`).
- [ ] Tastatur-Event für die App (`onKeyDown`, Entscheidungsfrage 7): bewusst **nicht** gebaut – App-Muster (`keydown`
      am Host + Fokus lesen). Bei Bedarf eigener Prompt (alle Wrapper).
- [ ] Ringpuffer bei sortierter Ansicht: Entfernen sucht per `Set` über alle angezeigten Zeilen (O(n), aber nur bei jedem
      Block ≥ 1 %); das Einsortieren verschiebt per `copyWithin` (in Node bei 10 Mio. Zeilen ~200 ms, in Chromium bei
      2 Mio. ~4 ms – Engine-abhängig).
- [ ] Zeilennummern `original` bauen ihren Index-Cache bei jeder neuen Zeilenzahl neu (O(n)); mit Zeilennummern zeichnet
      `appendRows` immer neu (Breite der Nummernspalte).
- [ ] Angehakte Zeilen (Checkbox-Modell, Zeilenobjekte), die der Ringpuffer entfernt, bleiben im Checkbox-Modell.
- [ ] Undo-Verlauf: Einträge zu Zeilen, die der Ringpuffer entfernt hat, schreiben beim Undo in das (nicht mehr
      angezeigte) Zeilenobjekt – wie bei ausgefilterten Zeilen.
- [ ] Fill-Handle-Ziehen und Row Drag während eines Updates: Quellbereich bzw. `session.rowIndices` (Indizes vom
      Drag-Start) werden nicht nachgeführt – mit Ringpuffer/sortiertem Einfügen würden falsche Zeilen gefüllt/verschoben
      (Review 019, nur durch Lesen gefunden). Ebenso `SelectionService.dragSnapshot` (Strg+Ziehen): entfernte/geteilte
      Ranges sind im Snapshot nicht nachgeführt. Die Ansicht bleibt stehen, solange gezogen wird.
- [x] Review 019 (unabhängiger Agent, 09.11.2026), behoben mit roten Tests (`live-append-review.browser.spec.ts`,
      Unit-Specs): (1) sortiertes Einfügen ließ `displayInDataOrder` stehen → Ringpuffer zeigte entfernte Zeilen weiter;
      (2) alter Zell-Editor (`getEditRenderer`) sprang auf eine andere Zeile; (3) `mouseup` außerhalb der Tabelle ließ
      `isButtonDown()` hängen → Live-Tail folgte nie wieder (Dokument-Listener je Druck); (4) Bereichsauswahl per Ziehen
      begann nach einem Update an einer anderen Zeile (`MouseHandler.adjustForRowChanges`); (5) Ranges bis zum Ende
      (`r1 > 0`, `r2 = MAX`) wurden je Update geteilt; (6) Spannen veraltet, wenn der Ringpuffer die Zeilenzahl hält;
      (7) Kopf-Checkbox „alle“ im Sparweg nicht neu gezeichnet; Strg+Klick auf dem Mac (Kontextmenü) meldete einen Klick.
- [ ] NOTE: `test:browser:scrollbars` meldete einmal unter Last „Hook onTestFinished() can only be called inside a test“
      (`test-utils/platform.ts` `mockPlatform`, `sheet-editing.browser.spec.ts` E12) – einzeln 5× grün; Vitest-Race,
      beobachten.
- [ ] Demo-Repo / Angular-Demo: nach dem Release (npm-Pakete).

## Performance-Absicherung (Prompt 021, 09.11.2026)

- [x] Drei Stufen eingerichtet: Invarianten (`perf-invariants.browser.spec.ts`, in `test:browser`), Verhältnisse
      (`pnpm test:perf`, `packages/table/perf/`), Trend gegen `perf/baseline.json` (Warnung). Gegenprobe: 4 künstliche
      Rückschritte, alle gefunden (Design-Dokument).
- [ ] **CI-Job `test-perf` sperrend machen** (Stufe 2): nach ~20 grünen Läufen auf GitHub ohne Wackler, frühestens
      **01.12.2026** – dann `continue-on-error` in `test-core.yml` entfernen. Stufe 3 bleibt Warnung.
- [ ] Erste Baseline `linux-ci` aus dem Artefakt `perf-results` des ersten CI-Laufs (`perf:baseline <datei>`, committen).
- [ ] NOTE (Stufe 1): ↓ am unteren Rand rendert zweimal (Scroll-Event von `ensureRowIsVisible` + Fokus-Repaint) –
      einer würde reichen. Kein Fehler, nur Arbeit; bei Bedarf eigener Prompt.
- [ ] NOTE (Stufe 1): das öffentliche `tableApi.repaint()` baut die Zeilenpositionen (`RowLayout`) neu
      (`invalidateAggregates`) – O(n) bei variablen Höhen je Aufruf. Gewollt (die App kann Daten geändert haben); für
      Live-Daten mit variablen Höhen `updateCells` nehmen.
- [ ] `ShortcutService` loggt auf `localhost` jede Taste per `console.debug` (`isDebug()` = `isLocalhost()`) – auch in
      Tests und lokalen Apps. Lieber an `setLoggingActive` koppeln.

## Gefunden durch die Browser-Tests (Okt. 2026)

- [x] **macOS (Prompt 016, 04.11.2026):** 16 Browser-Tests waren nur auf dem Mac rot. 15 davon nahmen Windows/Linux an
      (Strg statt ⌘, `{End}`/Strg+A im Input, ⌥+Buchstabe) → plattformneutral über `test-utils/platform.ts`, Mac **und**
      andere Plattform je Lauf (`it.each(PLATFORMS)` + `mockPlatform`). Ein echter Fehler (alle Plattformen):
      `SelectCellEditor` – Enter ohne Auswahl (Zellwert nicht in der Liste) leerte die Zelle; unter Linux fiel es nicht
      auf, weil Alt+↓ dort die native Liste öffnet und sie das Enter schluckt. Behoben 1.1.106
      (`sheet-editing-options.browser.spec.ts` „Enter without choosing a value writes nothing“). Plattform-Abfrage des
      Cores gebündelt in `common/platform.ts` (`isMacPlatform`, intern). `mouse-handler` „dragging a ColumnDef without
      limits“ war auf dem macOS-CI-Runner wieder rot – Ursache gefunden (unten, Wettlauf beim Ende eines Ziehens), behoben
      1.1.106. `table-state` „scrolling is reported once“: Entprellzeit im Test 20 → 500 ms (langsamer Runner).
- [x] **Wettlauf beim Ende eines Ziehens (`MouseHandler`, 1.1.106):** Das Ende wurde erst im nächsten Animation-Frame
      verarbeitet und las dann den gemeinsamen Zustand (`mouseEvent`, `startMouseEvent`); kam auf einem ausgelasteten
      Rechner vorher das `mousedown` des nächsten Ziehens, setzte der alte Frame dessen Start zurück – eine schnelle zweite
      Spaltenbreiten-Änderung ging verloren (auch die erste). Jetzt: das Ende hält seine eigenen Ereignisse fest und wird
      spätestens beim nächsten `mousedown` sofort ausgeführt (`flushDraggingEnd`), Frames eines beendeten Ziehens verfallen
      (`dragGeneration`). Test `mouse-handler.browser.spec.ts` „a second resize that starts before the end …“ (beide
      Ziehen in einer Task, ohne Frame dazwischen – deterministisch rot ohne Fix).
- [ ] **Offen (Entscheidung Marc):** ⌘Y als Redo auf macOS? Heute nur ⌘⇧Z (dokumentiert, instructions.md 6.22); Excel
      für Mac und Google Sheets kennen beide.
- [x] **macOS-Job in der CI** (Entscheidung Marc, 04.11.2026): Job `test-core-macos` in `test-core.yml` (`macos-15`,
      nur `test:browser`) – läuft bei jedem Push/PR und vor jedem npm-Publish. Kosten: macOS-Runner zählen bei privaten
      Repos 10× (öffentlich frei). Erster Lauf auf GitHub steht noch aus.

Je ein `it.fails('<richtiges Verhalten>')` + `// BUG:` in den Browser-Specs (`packages/table/src/**/*.browser.spec.ts`).

**Spaltenbreiten, Scrollen, fixierte Spalten**
- [x] **Gespeicherte Sortierung traf nach einem Spalten-Drag die falsche Spalte** (`autoRestoreSortingState`, Fall S5 aus
      Prompt 003): gespeichert wurde der Spaltenindex. Behoben in 1.1.92 (Sortierung nach Property); Regressionstest in
      `lifecycle.browser.spec.ts` und `state/table-state.browser.spec.ts`.
- [x] Behoben (Branch `fix/columns-scrolling`): %-Spaltenbreiten wurden bis zum ersten ResizeObserver-Callback (~500 ms)
      für 400 px berechnet – `firstInit()` nimmt jetzt die Host-Breite · `recalcColumnWidths(clientWidth)` las den noch
      alten Scroll-Viewport (nach Host-Resize eine Runde hinterher) – jetzt Host-Breite minus West-Spalten und
      senkrechte Scrollleiste · per `setColumnWidth`/`autoResizeColumns`/Ziehen gesetzte Breiten gingen beim nächsten
      Host-Resize (auch beim ersten Callback nach dem Mounten) verloren – `setColumnWidth` speichert die Breite jetzt im
      ColumnDef (`width` = neue px-`Size`; eine %-Spalte wird damit zur px-Spalte) und berechnet die x-Positionen neu.
- [x] Behoben (Branch `fix/columns-scrolling`): Ost-Trennlinie prüfte `getFixedLeftColumnCount()` · Header/East-Area trug
      `data-area="body"` · `scrollToIndex(0, n)` war vertikal daneben (1 px in der unteren Tabellenhälfte, mit Footer
      ~17 px – Scrollleisten- und Inhaltsbereich sind verschieden groß): `scrollToPixel()` rechnet jetzt immer um und
      zeichnet die exakte Position (wie bisher nur bei gedeckelter Höhe) · Row-Div-Cache wurde nie geleert (jede je
      gerenderte Zeile blieb mit ihren Zellen referenziert) – jeder Render-Durchlauf vergisst nicht gezeichnete Zeilen.

**Maus**
- [x] Behoben (Branch `fix/mouse`): Footer-Klicks/-Hover kamen als Body-Events mit −1 an (der Scroll-Viewport liegt
      über dem Footer, seine waagerechte Scrollleiste muss bedienbar bleiben) – `TableScope.getMouseEventTarget()` sucht
      das Footer-Element unter dem Zeiger · Doppelklick-Sortierung: Event wurde nach dem Repaint erzeugt (`areaIdent`
      undefined) · Spalten-Drag: schneller Drag zeigte die falsche Spalte im Ghost, Ghost renderte **alle** Body-Zeilen
      (jetzt nur die sichtbaren, an ihrer Position), `'overfllow'` – Ghost nicht beschnitten · Hover über Header
      markierte Body-Zeile 0 · Hover-Spalte fixierter West-/Ost-Spalten nach horizontalem Scrollen verschoben · zweiter
      Klick auf dieselbe Checkbox (bzw. Baum-Pfeil, „alle auf/zu“, Header-Gruppe) < 500 ms wurde als Doppelklick
      verschluckt – Aktions-Klicks zählen jetzt nie als Doppelklick · Header-Checkbox von `CheckboxColumnDef` hakte nichts
      an – jetzt alle Body-Zeilen an/ab, zeigt „full“/„semi“/„none“ · `onCheckboxChanged` bekommt eine Kopie der Zeilen
      (vorher das interne Array, das sich mit dem nächsten Klick änderte) · „semi“-Markup ohne schließendes `</span>`.
- [ ] Footer: bei klassischen (nicht überlagerten) Scrollleisten, z. B. Windows, verdeckt die waagerechte Scrollleiste den
      unteren Teil des Footers, die senkrechte liegt unter der Ost-Area (`z-index: 999`). Layout ändern (Viewport ohne
      Footer/Ost-Area) – vorher in Windows/Linux-Browsern prüfen.

**Renderer & Editor**
- [x] `NumberCellRenderer` und `PositiveAndNegativeNumberRenderer` zeigen 0 als leere Zelle; fehlendes Anführungszeichen
      `data-row-index=${rowIndex}"` (`positive-and-negative-number-renderer.ts`) – behoben (Branch `fix/crud`).
- [x] Ungültiges Datum: `RangeError` brach den Render-Durchlauf ab, Tabelle blieb leer (`DateToIsoCellRenderer`,
      `DateToTecCellRenderer`). Jetzt zeigen alle Datums-Renderer einen ungültigen Wert unverändert an (Branch
      `fix/date-renderers`; `DateToLocaleDateCellRenderer` zeigte „Invalid Date“).
- [x] **HTML-Injection in Renderern** (Branch `fix/crud`): neue Hilfsfunktion `escapeHtml()` (exportiert); Werte werden
      escaped in `InputCellRenderer` (Editor: `"` schnitt den Text ab, leere Zelle zeigte „undefined“),
      `SelectCellRenderer` (Optionen), `NumberCellRenderer`, `PositiveAndNegativeNumberRenderer`,
      `DateToIntlDDMMYYYYCellRenderer`, `CellGroupExtCellRenderer` (Header-Gruppen-Label), `ActionsCellRenderer` (`data-id`).
      Die übrigen `innerHTML`-Renderer schreiben nur Zahlen/Konstanten.
- [x] Behoben (Branch `fix/editor-spans`): Editor – Escape bricht ab (alter Wert bleibt, kein `onModelChanged`, Fokus
      zurück an die Tabelle; ein umgebender `<dialog>` schließt nicht mit) · Span-Modell wurde nie neu aufgebaut
      (`setRows()` mit weniger Zeilen + `repaintHard()` → TypeError) – `repaintHard()` baut die Col-/Rowspan-Bereiche
      neu, wenn sich die Zeilenzahl geändert hat (`ColAndRowspanModel.initIfRowCountChanged()`); veraltete Bereiche
      werden übersprungen.
- [x] Baum-CSS: `.ge-table-tree-deep-5` doppelt, keine Regel für Tiefe 6 – jetzt 0 … 9 je 20 px (Branch
      `fix/date-renderers`).

**CRUD** (`crud/*`)
- [x] Behoben (Branch `fix/crud`): **HTML-Injection** – View/Edit escapen Titel, Namen und Werte · Edit liest typgerecht
      (Zahl bleibt Zahl, leeres Zahlfeld = `null`, Checkbox = `true`/`false`, leeres Feld zu `null`/`undefined` bleibt so),
      ein `<form>` mit `<fieldset>` je Unterobjekt (Felder nach einem Unterobjekt gingen verloren), tiefe Kopie (das
      Original blieb nicht unverändert), Schlüssel mit Punkt bleiben flach, `__proto__`/`constructor`/`prototype` werden
      ignoriert · View und Edit verschwinden auch nach Escape aus dem DOM · CREATE sendet die Eingaben (vorher das leere
      Objekt), CLONE und CREATE senden **ohne** id · die Tabelle zeigt das Ergebnis: EDIT aktualisiert die Zeile (Antwort
      des Servers, falls sie ein Objekt mit id ist, sonst die Eingaben), CREATE/CLONE hängen das neue Objekt an (bzw. laden
      die Liste neu, wenn die Antwort keins enthält) · Actions-Spalte und DELETE nutzen `getIdKey()` (vorher fest `id`) ·
      Fehler werden per `console.error` gemeldet statt unbehandelt, `console.info`-Ausgaben entfernt · `CrudOptions`:
      `getIdByObject` nutzt `getIdKey()`, `deleteItem` Default `DELETE` (vorher GET), fehlende URL → Promise rejected
      (vorher `fetch('')`), HTTP-Fehlerstatus → rejected (vorher wurde z. B. bei 500 die Zeile trotzdem gelöscht), leere
      Antwort (204) → `undefined` (vorher Parse-Fehler: DELETE mit 204 entfernte die Zeile nie), `{id}` URL-kodiert und
      jedes Vorkommen ersetzt, JSON-Body mit `Content-Type: application/json`.
- [ ] Leere Liste: es entsteht keine Tabelle und der Aufrufer erfährt nichts (Spalten kommen aus der ersten Zeile) –
      Spalten könnten aus `columnDefs` bzw. `getEmptyItem()` kommen, dann ginge auch „Create“ bei leerer Liste.
- [ ] Tabellen-Aktion `DELETE_SELECTED` (in `CrudOptions.tableActions`) wird von der Factory nicht behandelt.
- [ ] `{ ...new CrudOptions(), getIdKey: () => 'uuid' }`: das kopierte `getIdByObject` ruft noch das `getIdKey` der
      Original-Instanz (Arrow-Function) – die Factory selbst nutzt `getIdKey()` und ist nicht betroffen.

Weitere fragwürdige Stellen (als `// NOTE:` in den Specs): `setColumnWidth()` zeichnet nicht neu · voreingestellter `sortState` zeigt das Icon,
sortiert aber nicht · Spaltenziehen ignoriert min/max · Kontextmenü-Drossel 50 ms · `setRows/addRows/…` zeichnen nicht neu,
`setRows` verwirft Filter + Sortierung (Icon bleibt) · alle Span-Bereiche werden bei jedem Render gezeichnet ·
Header-Gruppen-Zellen doppelt gezeichnet · Rahmenklassen bei `horizontalBorderVisible: false` uneinheitlich · Zeile 0 jeder
Objekt-Tabelle hat `ge-focused-row`.

## Gefunden im log-commander-Spike (Nov. 2026)

Herkunft: Tauri-Live-Log-Viewer mit `@guiexpert/table@1.1.106`, eigenem `AreaModel` (bis 10 Mio. Zeilen, 5000 neue
Zeilen/s). Umgesetzt mit Prompt `prompts/017-ein-render-je-update-und-scrollhoehe.md`, Branch
`fix/ein-render-je-update-scrollhoehe`.

- [x] **Drei Renders je Update**: `repaintHard()` renderte zweimal (`adjustContainersAndRows()` + am Ende), das nötige
      `scrollToPixel()` (Position halten bei gekappter Scrollhöhe) ein drittes Mal, das native `scroll`-Event ein viertes.
      → 1.1.107: `repaintHard()` rendert einmal (`EleScope.layoutContainers()` ohne Render), `repaintHard({ px, py })`
      setzt die Position im selben Durchgang (`RenderScope.setContentScrollPosition`, gemeinsam mit `scrollToPixel`), der
      `scroll`-Listener `onViewportScroll()` überspringt eine schon gezeichnete Position. Gemessen (Headless-Chromium,
      Mac, 2 Spalten, ~23 sichtbare Zeilen, +500 Zeilen je Update, 100 Updates): Render-Durchgänge je Update 4,02 → 1,01;
      Dauer des synchronen Teils p50 4,6 → 2,8 ms, p95 5,2 → 3,6 ms, max 5,7–6,6 → 3,9 ms – mit 1 Mio. und 10 Mio. Zeilen
      gleich. Nebenwirkung: `adjustContainersAndRows()` mit %-/Gewichtsspalten, deren Breite sich wegen des senkrechten
      Balkens ändert, rendert jetzt einmal statt zweimal. Test `repaint-count.browser.spec.ts`.
- [x] **Scrollhöhe aus `defaultRowHeights` statt aus dem Area-Modell**: `TableModel.getAreaHeight` nahm zuerst
      `defaultRowHeights[area]` (Factory: immer 34), gezeichnet wurde mit `getConstantRowHeight()`/`getRowHeight()` → ein
      Modell mit 20 px bekam 15 Zeilen = 511 px Scrollhöhe (Balken ohne Überlauf), zu kleiner Daumen, falsche Bereiche für
      `scrollFactorY`, `scrollToPixel`, Rad-Skalierung, gekappte Höhe; ebenso Header/Footer eigener Modelle. → 1.1.107:
      konstante Höhe des Modells, sonst Summe, `defaultRowHeights` nur, wenn alle Höhen 0 sind. Tests `scroll-height.browser.spec.ts` (inkl. Regressionswerte für Objekt-Array,
      `bodyData`, Baum, Gruppen, Pivot, Master/Detail) und `scroll-bars.scrollbars.browser.spec.ts`.
- [x] **Entschieden (Marc, 07.11.2026): das „+1“ der Scrollhöhe bleibt** (Inhalt genau so hoch wie der Body → 1-px-Balken).
      Grund: die Linie unter der letzten Zeile wird immer gezeichnet (`RenderScope`, `lastRowOfModel`, unabhängig von
      `horizontalBorderVisible`), der Fokusrahmen ist 1 px höher als die Zelle – ohne das „+1“ wären beide am Ende
      abgeschnitten. Test `scroll-height.browser.spec.ts` („1 px to scroll – also without horizontal borders“).
- [x] **`overflowY: "hidden"` nicht gebaut**: dasselbe leistet eine CSS-Zeile
      `.ge-table-scroll-viewport { scrollbar-width: none; }` – die Tabelle misst dann 0-px-Balken und nutzt die volle
      Fläche, Rad/Touch/Tastatur/API scrollen weiter (Test in `scroll-bars.scrollbars.browser.spec.ts`, Doku
      `instructions.md` 6.9). Eine Option erst bei konkretem Bedarf (z. B. Scrollen per Rad sperren).
- [x] `AbstractAreaModel.getYPosByRowIndex` ignorierte ein überschriebenes `getRowHeight()` (Unterklasse von
      `AreaModelObjectArray`/`ArrayOfArrays`/`Tree`) → `scrollToIndex`/`ensureRowIsVisible` daneben (Zeile 1134 statt
      1001 bei 20/40 px). → 1.1.107: `getConstantRowHeight()` × Index, sonst Summe (kein veralteter `init()`-Cache mehr,
      `yPositions` `@deprecated`); `RenderScope.getBodyRowTop` nimmt immer das `RowLayout` (eine Quelle mit dem
      Rendern); `AreaModelCellGroups.getYPosByRowIndex` war ein Stub (0). Tests: zwei `it.fails` → `it`,
      `scroll-height.browser.spec.ts`.
- [ ] Optional: „nur geänderte Zeilen neu aufbauen“ statt `innerText = ''` je Render (eigener Prompt, falls gewünscht).
- [x] **Klick geht verloren, wenn die App zwischen `mousedown` und `mouseup` rendert** (Prompt 018, 09.11.2026): der
      Browser schickt `click` nur, wenn beide dasselbe Element treffen; ein `repaint()`/`repaintHard()`/`scrollToPixel()`
      der App ersetzt die gedrückte Zelle (Chromium und WebKit gleich). → 1.1.108: `MouseHandler` merkt sich beim
      `mousedown` (linke Taste) die Zelle (Area, Seite, Zeile, Spalte, Aktion, Zeilenobjekt); ist das gedrückte Element
      beim `mouseup` nicht mehr im DOM und die Maus ≤ `clickMoveTolerance` (4 px) bewegt, meldet er den Klick nach dem
      Task selbst (`setTimeout 0`, nur wenn kein natives `click` kam) – für die **gedrückte** Zeile (Index des
      Zeilenobjekts, auch wenn Zeilen davor dazukamen/wegfielen; entfernt = kein Klick; Modelle mit wechselnden
      Zeilenobjekten → alter Index), dazu der Doppelklick (`dblclick`: Editor, Sortieren). Neu
      `TableScope.createGeMouseEventForCell`. Tests mit **echter** Maus (`test-utils/real-mouse.ts`, Vitest-Commands mit
      Playwright `page.mouse`), `click-during-render.realmouse.browser.spec.ts`, ltr/rtl, auch WebKit
      (`pnpm --filter @guiexpert/table test:browser:webkit`).
- [x] **018 Teil B – kein Zellen-Neuaufbau bei reinem Zeilenzuwachs** außerhalb des sichtbaren Bereichs: umgesetzt mit
      Prompt 019 (`RenderScope.updateRowCountWithoutRender`, 1.1.108). Offen: Zellen nach Zeilenindex wiederverwenden
      (Follow-Modus baut weiter alle sichtbaren Zellen neu; beim Ringpuffer verschieben sich die Indizes → Render).
- [ ] Aus log-commander (Prompt 018, nicht umgesetzt): (1) Spalten-/Zeilenspannen – `ColAndRowspanModel.init()` ruft bei
      jeder neuen Zeilenzahl `getColspanAt`/`getRowspanAt` für **jede Zelle aller Zeilen**, sobald ein Modell Spannen ≥ 2
      meldet (`initIfRowCountChanged`, 10 Mio. × 7 = 70 Mio. Aufrufe je Update); `isInRange` je gezeichneter Zelle
      linear über alle Spannen; (2) `adjustArea` zeichnet am Ende **alle** Spannen der Area (`drawBigCell` ohne
      Sichtbarkeitsprüfung) – vor einer Änderung mit einem Test klären, was log-commander beobachtet hat; (3) feste
      linke Spalte (Zeilennummern) lässt sich nicht gegen Verschieben sperren; (4) Spaltenbreite nur per Maus änderbar;
      (5) kein Ereignis „Spalten-Ziehen beendet“.

## Für die Release-Notes (nächstes Release) – Verhaltensänderungen

- **1.1.122**, Core (Prompt 030, Rückmeldung eines externen Testers):
  - **Breaking-ish: column headers sort on a single click; `columnSortTrigger: "doubleClick"` restores the old
    behaviour, `"none"` leaves sorting to your own click handler.** Im Einzelnen: ein einfacher Klick (linke Taste,
    ohne Strg/⌘/Shift/Alt, kein Ziehen) auf die unterste Kopfzelle einer Spalte mit `sortable` sortiert – nicht auf
    Griff, Trichter, Gruppen-Schalter, Buchstabenzeile, „#“-Ecke oder einen Button eines Kopf-Renderers. Ein
    Doppelklick sind zwei Schritte (asc, dann desc). Enter auf der Kopfzelle und `sortByColumn()` unverändert.
  - **Apps mit eigenem Klick-Sortieren** (`mouseClicked` → `tableApi.sortByColumn(...)`): `onMouseClicked` wird zuerst
    gemeldet; hat der Handler sortiert, sortiert die Tabelle nicht noch einmal (React, Preact, Solid, Svelte, Web
    Component, Plain TS). **Angular und Vue** melden Klicks verzögert (`debounceMouseClickDelay`, 150 ms) – dort
    sortiert die Spalte doppelt: Handler entfernen oder `columnSortTrigger: "none"`.
  - **Neu: Hover-Hinweis** – ein blasser Pfeil in sortierbaren, unsortierten Kopfzellen, solange die Maus darüber ist
    (`ge-table-sort-hint-div`, `--ge-table-sort-hint-opacity`; kein Platzbedarf, kein Layout-Wechsel), und
    `cursor: pointer` auf Kopfzellen, die ein Klick sortiert (`ge-table-header-sort-click`).
  - Der Klick auf den Kopf leert die Auswahl (wie bisher der Doppelklick). Das `click`-Ereignis wird nicht angehalten.
  - **Fix: Sortier-Symbol senkrecht mittig.** Das Symbol (`ge-table-sorted-icon-div`) übernahm die Zeilenhöhe der Zelle
    (`line-height: 2.5` × Schriftgröße, passend nur für 34-px-Zeilen bei 14 px Schrift) und hing bei anderen Kopfhöhen
    oder Schriftgrößen zu tief oder zu hoch (Showcase „order“: Kopf 24 px → 4 px zu tief). Symbol und Hover-Hinweis
    stehen jetzt per Flexbox in der Mitte der Kopfzelle. Wer das mit eigenem CSS am Symbol ausgeglichen hat
    (`padding-top`, `line-height`), kann es entfernen.
  - **Für Tests mit synthetischen Ereignissen**: ein `click` auf einen sortierbaren Kopf sortiert jetzt; ein bloßes
    `dblclick` nicht mehr (nur mit `columnSortTrigger: "doubleClick"`).
  - **Neu: die Filterzeile zeigt Text, der kein Filter ist.** Unvollständig (`>`, `10..`) oder ungültig (`abc` in einer
    Zahlspalte): wie bisher bleibt der letzte gültige Filter – jetzt mit rotem Rahmen
    (`ge-table-filter-input-invalid`, `aria-invalid`), sichtbarem Hinweis unter dem Feld, solange es fokussiert ist
    („Not a number filter – try 100, >100, 10..20. Still applied: > 40“, `role="tooltip"`, auch als `title`) und einer
    Ansage. Nach der Entprellung, bei Enter und beim Verlassen des Feldes – nie je Tastendruck. Kein Filterlauf, kein
    Render, kein `onFilterChanged`.
  - **Verhaltensänderung: Platzhalter der Filterzeile je Spaltentyp** – Zahl `>100, 10..20`, Datum
    `2026-03, >2026-01-01`, Boolean `true, false`, Text weiter `Search`. Wer `filterRow.placeholder` oder
    `ColumnDef.filter.placeholder` setzt, sieht keinen Unterschied. Neue optionale Texte in `columnFilterTexts`:
    `numberPlaceholder`, `datePlaceholder`, `booleanPlaceholder`, `invalidNumber`, `invalidDate`, `invalidText`,
    `invalidBoolean`, `stillApplied(filterText)`; Farben `--ge-table-filter-input-invalid-border/-bg/-text`.
    Neue Helfer `getFilterPlaceholder`, `getInvalidFilterText`.
  - Doku-Korrektur: Boolean-Spalten haben in der Filterzeile ein Textfeld (`true`/`false`/`yes`/`no`), kein
    „tri-state select“ (stand so in `instructions.md`, `llms.txt`, Showcase-Text).

- **1.1.120**, Core (Prompt 029, gefunden in keyframe-notes):
  - **Neu: Zellen sichtbarer Zeilen bleiben erhalten** (`tableOptions.keepCellsOnScroll`, Vorgabe `true`). Ein
    Scroll-Schritt (Balken, Mausrad, `scrollToPixel`/`scrollToIndex`/`ensureRowIsVisible`/`ensureColumnIsVisible`)
    baut nur noch die Zeilen, die neu ins Bild kommen; Zeilen, die sichtbar bleiben, behalten ihr Zeilen-Element mit
    allen Zellen. Ein Klick, die Pfeiltasten, Shift+Pfeil, Strg/⌘+A, das Ziehen einer Bereichsauswahl und die
    Kachel-Navigation bauen **keine** Zelle mehr: Auswahl und Fokusrahmen werden an den vorhandenen Zellen
    nachgezeichnet. Folge: ein `<img>`, `<canvas>`, `<video>`, `<input>` oder eine Framework-Komponente in einer
    Zelle ist dasselbe Element, solange die Zeile sichtbar ist – Bilder laden nicht neu (kein Flackern), Eingabefelder
    behalten Fokus und Cursor, Komponenten ihren Zustand. Gemessen (`test:perf`, 5 Spalten, ~25 Zeilen): Scroll-Schritt
    um eine Zeile 3,2 → 0,5 ms, Pfeiltaste 5,7 → 1,7 ms; ein Sprung und `repaint()` unverändert.
  - **Verhaltensänderung – der Renderer läuft nicht mehr bei jedem Durchgang.** `CellRendererIf.render()` läuft einmal,
    wenn die Zeile ins Bild kommt, und bei jedem Repaint, der andere Daten zeigen kann (`repaint()`, `repaintHard()`,
    `updateCells()`, Sortieren, Filtern, Spaltenbreiten …). Die Cleanup-Funktion läuft einmal, wenn die Zeile das Bild
    verlässt, die Zelle neu gebaut oder die Tabelle zerstört wird (vorher: vor jedem Durchgang).
  - **Verhaltensänderung – Daten ohne Repaint.** Wer Werte in seinen Zeilenobjekten ändert, ohne `updateCells()`,
    `repaint()` oder `repaintHard()` zu rufen, sah sie bisher zufällig beim nächsten Scroll-Schritt oder Klick. Jetzt
    erst, wenn die Zeile neu gebaut wird. Ausnahme: `setRows`, `addRows`, `addRowsAt`, `removeRows`, `updateRows` der
    `TableApi` merken sich die Änderung – der nächste Durchgang baut alles (wie bisher).
  - **Verhaltensänderung – Renderer, die an Auswahl oder Fokus hängen**, werden bei deren Änderung nicht mehr gerufen.
    Eigene Klassen/Styles über `getCustomClassesAt()`/`getCustomStyleAt()` wirken weiter (eine geänderte Klasse baut
    die Zeile neu); sonst `tableApi.repaint()` in `onSelectionChanged`/`onFocusChanged`.
  - **Verhaltensänderung – `updateCells()`** ruft die Cleanup-Funktion des ersetzten Zellinhalts sofort (vorher mit
    dem nächsten Durchgang).
  - **Alles wie vorher:** `keepCellsOnScroll: false`. Unverändert außerdem: waagerechtes Scrollen (die scrollbaren
    Spalten werden gebaut, die fixierten bleiben jetzt aber stehen), ein Body mit Col-/Rowspans.
  - **Neu (optional): `DomServiceIf.insertBefore?(parent, child, before)`** – eigene DOM-Services brauchen nichts zu
    tun (die Tabelle fällt auf das DOM zurück); `SimpleDomService` und Angulars `DomService` haben sie.

- **1.1.119**, Core (Prompt 028, gefunden in files-and-folders-tauri):
  - **Fix: die Tabelle bleibt nicht mehr „gedrückt“, wenn das `mouseup` nie ankommt** – nativer System-Drag aus
    Tauri/Electron (`startDrag`), HTML5-Drag aus einer Zelle (`draggable`, `<img>`), Systemdialog. Vorher: kein Hover,
    Bereichsauswahl und Spalten-Resize/-Move liefen ohne Taste hinter dem Zeiger her, das nächste `mousedown` wurde
    ignoriert, `appendRows({ follow: "auto" })` folgte nicht mehr. Jetzt endet der Druck von selbst: mit der ersten
    Mausbewegung im Dokument ohne die gedrückte Taste (`MouseEvent.buttons`), bei `pointercancel`, bei einem nicht
    verhinderten `dragstart`, wenn das Fenster den Fokus verliert, oder beim nächsten Druck. Nichts wird „gedroppt“:
    ein laufender Spalten-Resize/-Move wird wie mit Escape abgebrochen (`onColumnResizeEnd`/`onColumnMoveEnd` mit
    `type: "cancel"`), die Bereichsauswahl bleibt stehen, kein `mouseClicked`, `onMouseDraggingEnd` genau einmal, wenn
    `onMouseDragging` gemeldet wurde (mit der letzten Position des Zugs).
  - **Neu: `tableApi.releaseMouse()`** (beendet den Druck sofort – für Apps, die selbst einen nativen Drag starten) und
    **`tableApi.isMouseDown()`**. Kein Wrapper-Code.
  - **Row Drag, Fill-Handle, Formel-Zeigemodus**: ein `pointermove` ohne Taste (`buttons: 0` – das `pointerup` kam nie
    an) bricht den Zug ab.
  - **Verhaltensänderung für Tests mit synthetischen Ereignissen**: ein `new MouseEvent("mousemove")` hat
    `buttons: 0` und beendet jetzt einen Druck – Tests, die so ziehen, setzen `buttons: 1` (ebenso `pointermove` bei
    Row Drag/Fill-Handle). Echte Browser-Ereignisse sind nicht betroffen.
  - Für **files-and-folders-tauri**: nach dem Upgrade ersetzt `tableApi.releaseMouse()` das synthetische `mouseup` in
    `releaseTableMouse` (`table-bridge.ts`), und der `mousemove`-Filter `onPressMouseMove` (`file-list.ts`) entfällt.

- **1.1.118**, Core (gefunden durch die E2E-Smoke-Tests, Prompt 026):
  - **Fix: Mausrad über fixierten Spalten** (west/east, z. B. Zeilennummern, `fixedLeftColumnCount`) scrollt die Tabelle
    jetzt wie über der Mitte (senkrecht und waagerecht). Vorher geschah dort nichts – die fixierten Bereiche liegen neben
    dem Scroll-Viewport. Am Ende der Tabelle, mit Strg (Zoom) und über Formularfeldern bleibt das Rad beim Browser.
  - Demo-Apps/Website: `apps/table-demo` baut alle Seiten, Preact-Demo ohne CDN-CSS, Angular-Demo ohne Google Fonts,
    toter Link „ch. 21“ im Training behoben; neues Paket `apps/e2e` (`pnpm test:e2e`).

- **1.1.117**, Core + `demo-table-models` (Prompt 027):
  - **Neu: `tableOptions.coverGridFill`** (`CoverGridFillOptionsIf`: `tileWidth`, `aspectRatio`, `extraHeight`) – die
    Kacheln eines Cover Grids füllen die ganze Breite (bündig am Rand, auch neben einem klassischen Balken), die Höhe
    wächst mit dem Seitenverhältnis; ein Resize wirkt im selben Frame mit einem Render, das oberste und das
    fokussierte Item bleiben. `tableApi.setCoverGridFill(parts | true | false)`, `getCoverGridFill()`; Modell
    `CoverGridBodyModel.setFill()`; DOM-frei `computeCoverGridFill()`, `isCoverGridBodyModel()`. Kein Wrapper-Code.
  - **Cover Grid schneller beim Resize** (auch ohne Option): `CoverGridBodyModel.getConstantRowHeight()` (=
    `coverHeight`, nicht mit `firstRowPaddingTop`) und `getMaxColspan()`/`getMaxRowspan()` = 1 (vorher 31) – vorher
    baute jede neue Spaltenzahl die Reihen-Präfixsummen und die Span-Suche über alle Reihen neu (1 Mio. Items:
    O(Reihen)). Eine Unterklasse, die `getRowHeight` bzw. `getColspanAt`/`getRowspanAt` überschreibt, behält das alte
    Verhalten (keine konstante Höhe bzw. 31).
  - **Cover Grid neben einem klassischen Balken (Bugfix, auch ohne Option):** das erste Bild hatte eine Spalte zu viel
    und einen waagerechten Balken, bis der entprellte Resize (500 ms) korrigierte – jetzt im selben Layout.
  - **% -/Gewichtsspalten und `coverGridFill` neben einem klassischen Balken:** verschwindet der Balken nach der
    Neuverteilung wieder (Kacheln mit `aspectRatio` werden niedriger), bleibt das schmalere Layout (kein waagerechter
    Balken, eine Lücke in Balkenbreite) – vorher hätte jedes `repaintHard` zwischen beiden Layouts gewechselt.
  - `createCoverGridModelAndOptions(…, { fill: true })` (`demo-table-models`); `fitCoversToWidth` bleibt für ältere
    Versionen.

- **1.1.116**, Core + `demo-table-models` (Prompt 025):
  - **Cover Grid ohne Konsolen-Warnung:** `createCoverGridDefaultOptions` schrieb bei jedem Start „the body model has
    no row objects …“. Der gespeicherte Scrollzustand eines Kachel-Layouts merkt sich jetzt das erste sichtbare
    **Item** (`scroll.firstRowId` = `id`/`uuid` des Items bzw. eigenes `getRowId(item, index)`) und zeigt es nach einer
    Wiederherstellung mit anderer Breite oben; Items ohne Id: nur die Pixelposition. **Verhaltensänderung:** auch zur
    Laufzeit bleibt das oberste Item oben, wenn sich Breite oder Kachelgröße ändern (vorher blieben die Pixel und oben
    standen andere Cover).
  - **`@guiexpert/demo-table-models` ohne Ballast:** nichts wird mehr beim Import gerechnet (Seattle-Heatmap,
    Zeitplan, Temperatur-Heatmap), `"sideEffects": false`, die Personen der Baum-Demos nur noch einmal (als JSON).
    Eine App, die nur `BookCoverRenderer` importiert: 633 → 11 kB; `index.js` 10,7 → 3,5 MB. Jeder Aufruf von
    `generateTreeCheckboxModel()`/`createTreePeopleModelAndOptions()` bekommt eigene Personen-Objekte (vorher teilten
    sich mehrere Modelle desselben Aufrufers die Objekte).

- **1.1.115**, Core + alle Wrapper (Prompt 024):
  - **Neu: `onCellActivated`** (`GeCellActivateEvent`; Wrapper `cellActivated`) – Enter auf der fokussierten
    Body-Zelle und Doppelklick melden dasselbe Ereignis („Zeile/Kachel öffnen“), in jeder Tabelle. Nur wenn die Geste
    nichts anderes tat (Checkbox, Detailzeile, Baumknoten, Editor). Enter wird dabei nicht verbraucht.
  - **Neu: `tableOptions.focusFrame`** `"always"` (Vorgabe, wie bisher) | `"keyboard"` | `"never"`.
  - **Cover Grid, Verhaltensänderungen:** Die Tasten navigieren von Item zu Item (Umbruch am Reihenende, Pos1/Ende =
    erstes/letztes Item); leere Kacheln bekommen keinen Fokus mehr (auch nicht per Klick); der Fokus folgt dem Item
    nach Sortieren, Filtern, Größenänderung; der Fokusrahmen erscheint nur noch nach Tastatur
    (`createCoverGrisDefaultOptions` setzt `focusFrame: "keyboard"`) und liegt innen an der Kachel; Strg/⌘+C kopiert
    in einem Kachel-Layout ohne Texte nichts mehr (vorher: leerer Text in die Zwischenablage).
  - **Cover Grid, Fehler:** Breite < eine Kachel → eine Spalte (vorher 0 Spalten, `Infinity` Zeilen); keine leere
    Extrazeile bei voller letzter Reihe (Scrollhöhe kleiner); `sort()`/`doSort()` sortieren eine Kopie – das
    `items`-Array der App wird nicht mehr umsortiert (wer sich darauf verlassen hat: `bodyModel.filteredItems` lesen).
    Folge: Wer nach einem `sort()` ohne Filter Items an `items` **anhängt** und nur `repaintHard()` ruft, sieht sie
    nicht mehr (vorher war `filteredItems` dasselbe Array) – wie dokumentiert `bodyModel.filteredItems = bodyModel.items`
    setzen (bzw. `externalFilterChanged()`) und neu sortieren.
  - **Doppelklick trotz Render im Klick-Handler:** Rendert die App in `onMouseClicked` (markiert die angeklickte
    Zeile/Kachel), ging der `dblclick` verloren – kein Editor, kein Baum-Umschalten. Jetzt behandelt der `MouseHandler`
    ihn selbst (genau einmal, für die Zeile bzw. das Item des Klicks).
  - Alias `CoverGridFactory.createCoverGridDefaultOptions`; `createCoverGrisDefaultOptions` ist `@deprecated`.
  - Apps mit Cover Grid: `shortcutActionsDisabled: true` und das CSS `.ge-table-focus-border { display: none }`
    entfernen.

- **1.1.112**, Core:
  - Live-Daten: ein Druck, unter dem die App rendert, wird nicht mehr zum Zug, nur weil der Browser danach ein
    `mousemove` an derselben Stelle schickt (vorher: `onMouseDragging`/`onMouseDraggingEnd` für einen Klick, mit
    Bereichsauswahl evtl. eine Auswahl zur falschen Zeile und ein verschluckter Klick).
  - Ein Zug, dessen Element ein Render ersetzt hat, nimmt die Zelle unter dem Zeiger statt des alten Zeilenindex.
  - 1.1.111 (nur `dragTo` entfernt) wurde nicht veröffentlicht: der macOS-Browserjob im Publish-Lauf war rot.

- **1.1.110**, Core + alle Wrapper (Prompt 022):
  - **Neu: Spalten-Ereignisse** `onColumnResizeStart/End` (`GeColumnResizeEvent`), `onColumnMoveStart/End`
    (`GeColumnMoveEvent`) – nur Nutzeraktionen, ein Ende je Zug nach der Änderung, Escape = `"cancel"`; Wrapper-Events
    `columnResizeStart/End`, `columnMoveStart/End`; API `isColumnDragging()`, `cancelColumnDrag()`.
  - **Neu: Sperre je Spalte** `ColumnDef.resizable: false` / `movable: false` (`RowNumberColumnDef` nutzt sie).
  - **Neu: Doppelklick auf den Spaltengriff** passt die Breite an (`columnAutoWidth: { doubleClick, maxRows, getWidth }`,
    `tableApi.autoResizeColumn(column)`); neue Exporte `ColumnAutoWidthOptions(If)`, `ColumnAutoWidthContextIf`.
  - Verhalten: ein Doppelklick auf den Griff sortiert nicht mehr; ein Zug beginnt erst nach 4 px (darunter Klick);
    eine Spalte bleibt beim Ziehen in ihrem Bereich (fixiert links / Mitte / fixiert rechts); `autoResizeColumns()` misst
    über 10 000 Zeilen nur die gezeichneten Zeilen (vorher alle – Hänger bei Millionen) und lässt `resizable: false` aus;
    ein Klick auf Griff/Titel ohne Ziehen wirkt nicht mehr auf das nächste Ziehen im Body nach; `autoResizeColumns()`
    blendet ausgeblendete Spalten nicht mehr ein; Spalten-Drag in Tabellen ohne `columnDefs` (`bodyData`) fügte
    `undefined`-Einträge in die leere Liste ein (`TableModel.arrayMove`) – behoben.

- **1.1.108** (in Arbeit), Core (`@guiexpert/table`) + `@guiexpert/demo-table-models`:
  - **Neu: Live-Daten anhängen** – `tableApi.appendRows(rows, { follow, maxRows })` und `tableApi.rowsAppended(count,
    { follow, removedAtStart })`: in place, O(k), Filter/Sortierung nur für neue Zeilen, Auswahl/Fokus/Anker bleiben an
    ihren Zeilen, Folgen/Einfrieren, Ringpuffer, ein Render je Update (keiner bei Zuwachs unterhalb der Ansicht). Neue
    Exporte: `RowIndexShift`, `AppendFollowMode`, `AppendRowsOptionsIf`, `RowsAppendedOptionsIf`, `AppendRowsResultIf`,
    `AppendRowsContextIf`, `AppendRowsModelResultIf`; optionale Member `AreaModelIf.appendRows`,
    `SelectionModelIf/FocusModelIf.adjustForRowChanges`; `AreaModelObjectArray.appendRows/createSortComparator`,
    `MouseHandler.isButtonDown`, `ColAndRowspanModel.updateForInsertedRows`. Demo-Modelle: `LogGenerator`,
    `LogTailController`, `createLogTailModelAndOptions`, `LogLevelCellRenderer`, `LogLineIf`. Showcase `logtail`.
  - Spannen (`ColAndRowspanModel`) werden beim Anhängen nur für die neuen Zeilen gesucht (vorher bei jeder neuen
    Zeilenzahl über alle Zeilen × Spalten).
  - Ein `mouseup` außerhalb der Tabelle beendet den Druck jetzt auch (vorher blieb der Zustand „Taste gedrückt“ bis zum
    nächsten `mouseup` in der Tabelle; ein Ziehen, das außerhalb endete, ging beim Wiedereintritt weiter).
  - `llms.txt` ist eine Nutzungsanleitung (Rezepte, Pitfalls, kompilierte Snippets) und liegt im npm-Paket
    (`node_modules/@guiexpert/table/llms.txt`).
  - Ein Klick, während die Anwendung über die API rendert (`repaint()`, `repaintHard()`, `scrollToPixel()` zwischen
    `mousedown` und `mouseup`, z. B. Live-Tail), geht nicht mehr verloren: die Tabelle meldet `mouseClicked` (Fokus,
    Auswahl, Doppelklick) für die gedrückte Zelle selbst – genau einmal. Neu: `MouseHandler.clickMoveTolerance` (4 px),
    `TableScope.createGeMouseEventForCell()`.

- **1.1.107 – Bugfix-Release mit kleiner API-Ergänzung**, nur Core (`@guiexpert/table`), neuer Typ `ScrollPositionIf`
  (keine neuen Laufzeit-Exporte):
  - `TableApi.repaintHard(scrollTo?: { px?, py? })`: Zeilen neu zählen und in **einem** Render-Durchgang eine
    Inhaltsposition zeigen (wie `scrollToPixel`, exakt auch bei gekappter Scrollhöhe) – ein Live-Tail braucht einen
    Render je Update statt vier. Ohne Argument wie bisher, nur mit einem statt zwei Render-Durchgängen.
  - Das `scroll`-Event des Browsers für eine Position, die die Tabelle schon gezeichnet hat (`scrollToPixel`,
    `repaintHard({ py })`, `ensureColumnIsVisible`), zeichnet nicht noch einmal; `onScroll` kommt dafür nicht doppelt.
  - **Verhaltensänderung Höhen:** Header-, Body- und Footer-Höhe kommen aus den Zeilenhöhen des Area-Modells
    (`getConstantRowHeight()`, sonst Summe von `getRowHeight()`), `defaultRowHeights` nur noch für Modelle ohne eigene
    Höhen. Betrifft jedes Area-Modell, dessen Höhe von `defaultRowHeights` abweicht – eigene Klassen und eingebaute, die
    mit einer eigenen Höhe erzeugt und übergeben werden (`bodyAreaModel`, `createByAreaModels`); von der Fabrik gebaute
    Modelle nehmen ihre Höhe aus `defaultRowHeights` und bleiben gleich. Folge: richtige Scrollhöhe, kein Balken ohne
    Überlauf. Wer bisher `defaultRowHeights.body` an sein Modell angepasst hat, kann das lassen. Ohne
    `getConstantRowHeight()` wird bei jedem `repaintHard()` summiert (O(n)).
  - Mit Zeilennummern sendet ein Render-Durchgang, in dem die Nummernspalte breiter wird, ein `onScroll` statt zwei.
  - `AreaModelIf.getYPosByRowIndex()` der eingebauten Modelle folgt einem überschriebenen `getRowHeight()` (vorher
    `defaultRowHeight × Index`); `scrollToIndex`/`ensureRowIsVisible` treffen die Zeile auch dann.
    `AreaModelCellGroups.getYPosByRowIndex()` liefert die echte Position statt 0. `AbstractAreaModel.yPositions` ist
    `@deprecated` (wird nicht mehr gelesen).


- **1.1.106 – Bugfix-Release**, nur Core (`@guiexpert/table`), keine neuen Exporte:
  - `SelectCellEditor`: Enter (oder ein anderer Commit) ohne gewählten Wert – der Zellwert steht nicht in der Liste –
    schreibt nichts mehr; vorher wurde die Zelle geleert (`""`). Ein gewählter Wert wird wie bisher geschrieben.
  - Intern: die Plattform-Erkennung (⌘-Kürzel, ⌥+Buchstabe tippt, `aria-keyshortcuts`) an einer Stelle
    (`navigator.platform`, Verhalten gleich).
  - Spaltenbreite mit der Maus: eine zweite Änderung kurz nach der ersten (bevor deren Ende gezeichnet war) ging auf
    langsamen Rechnern verloren; das Ende eines Ziehens wird jetzt vor dem nächsten `mousedown` abgeschlossen.

- **1.1.103 – Bugfix-Release**, nur Core (`@guiexpert/table`), keine neuen Exporte:
  - `headerSeparatorBorderVisible: false` entfernt jetzt wirklich die Linie zwischen Header und Body, und
    `fixedWestSeparatorBorderVisible: false` die Linie hinter den fixierten West-Spalten (beide wurden zusätzlich von
    `RenderScope` gezeichnet, ohne die Option zu beachten). **DOM-Änderung:** bei `false` gibt es die Divs
    `.ge-table-header-border`, `.ge-table-footer-border`, `.ge-table-west-fixed-column-border`,
    `.ge-table-east-fixed-column-border` gar nicht mehr (vorher `display: none`).
  - `ColumnDef.minWidth`/`maxWidth` begrenzen jetzt auch das Ziehen der Spaltenbreite mit der Maus und bleiben bei
    %-Breiten erhalten (der Konstruktor hat sie überschrieben). **Verhaltensänderung:** ein `ColumnDef` ohne Angabe meldet
    `minWidth = 0px`, `maxWidth = 100000px` (vorher bei px-Spalten `100px`/`100px`). Wer bei eigenen `ColumnDefIf`-Objekten
    Grenzen setzt, die nicht zur Breite passen, kann die Spalte nur noch in Richtung dieser Grenzen ziehen (eine Breite
    außerhalb springt beim Ziehen nicht, sie lässt sich nur nicht weiter nach außen ziehen). Achtung bei gespeicherten
    oder gespreizten Konfigurationen mit den alten Defaults `minWidth = maxWidth = 100px`: so eine Spalte lässt sich nur
    noch bis 100 px verbreitern bzw. verschmälern. Neu begrenzt beim Ziehen: `CheckboxColumnDef` (50–100 px),
    `RowGroupColumnDef` (60–2000 px), `PivotColumnDef` (40–2000 px), Spreadsheet-Spalten (20–2000 px).
    `%`-Grenzen beziehen sich wie im Layout auf die Breite der %-Spalten (Host minus fixierte West-Spalten und
    Scrollleiste). Auch `api.autoResizeColumns()` hält die Grenzen jetzt ein.
  - Excel-Export: `NaN`/`±Infinity` als Textzelle statt ungültiger Zahl (Excel meldete die Datei als defekt); ein
    formatierter Wert (`{ value, numberFormat }`) mit solchem Wert ergab „[object Object]“; der Autor wird XML-escaped
    („Smith & Co“ machte die Datei kaputt); ein ungültiges `Date` brach den ganzen Export mit `RangeError` ab (jetzt Text
    „Invalid Date“); Steuerzeichen (U+0000–U+001F außer Tab, LF, CR) in Zellen und Autor werden entfernt (XML-ungültig).
  - `AreaModelArrayOfArrays.changeColumnOrder` verschiebt auch die gerade ausgefilterten Zeilen (Spalten-Drag bei
    `bodyData`-Tabellen mit Filter).
  - `TableFactory.createTableModel({ headerData, bodyData })` ohne `columnSizes`: 100 px je Spalte statt −1.
  - `TableModel.getColumnProperty()` ohne Spaltendefinitionen liefert `''` statt eines TypeErrors.
  - `CssVars` Blackboard-Theme: `--ge-table-footer-center-vertical-border` war `otransparent` (Tippfehler).
  - `SchemeGenerator.renderTypeScriptInterfaces()` liefert auch beim zweiten Aufruf auf derselben Instanz ein Ergebnis.
  - Außerdem (seit 1.1.86 offen): `vue3-table` hat die unnötigen Laufzeit-Abhängigkeiten `vue-i18n`/`vue-router` nicht mehr.

- **1.1.100 – Angular Signals (015)**, additiv, nur `@guiexpert/angular-table` für Angular 22 und später:
  `TableSignalComponent` (`<guiexpert-table-signal>`): `input()` `tableModel`, `tableOptions`, `loading`,
  `debounceMouseClickDelay`; `tableApi = model<TableApi | undefined>()` (`[(tableApi)]`, `(tableApiChange)`), **kein**
  `tableReady`; `output()` wie `TableComponent`, aber `contextMenu`; zoneless, kein RxJS, SSR ohne Tabelle. Pakete für
  Angular 14–21 und `TableComponent` unverändert; Core unverändert. Neu im Repo: `pnpm test:angular`,
  `test:wrappers` enthält Angular 22 (braucht vorher `pnpm build:core`), Demo `apps/angular-signal-demo`.

- **1.1.99 – Excel-Bedienung (013, Etappe 1)**, additiv: `TableOptionsIf.editing` (`EditingOptionsIf`,
  `EditingOptions`), `ColumnDefIf.editor`/`emptyValue`, `CellEditorIf` + `TextCellEditor`, `NumberCellEditor`,
  `DateCellEditor`, `SelectCellEditor`, `CellEditorService` (Internals), `findDataEdge`, `editingShortcutLayer`,
  `GeEditEvent` + `EventListenerIf.onEditingChanged?` (Wrapper-Event `editingChanged` in allen sieben Wrappern),
  `TableApi.subscribe/startEditing/stopEditing/isEditing/getEditingCell/clearCells`, 22 neue `ActionId`s,
  `AriaTextsIf.editingStarted/readOnlyCell/cellsCleared/clearTooLarge/rangeSelected/rowSelected/columnSelected/
  gridEditingHint`, `AbstractAreaModel.defaultEditable`, `DEFAULT_GET_EDIT_RENDERER`, `SelectionService.getAnchor/
  getExtent/collapseTo/extendTo`, CSS `table-sheet-editing.css` (`--ge-table-cell-editor-*`).
  **Typ-Erweiterung:** `CellChangeSource` hat den neuen Wert `"clear"` (ein erschöpfendes `switch` beim Anwender meldet
  ihn). **Verhaltensänderungen ohne Option:** (1) `shortcutActionIdMapping` ersetzt jetzt dieselbe Taste auch in anderer
  Schreibweise (`"meta+arrowleft"` statt System-`"meta+left"`) – vorher gewann still der zuerst eingetragene Schlüssel;
  `getShortcutActionMapping()` enthält je Taste nur noch eine Schreibweise. (2) `InputCellRenderer` und
  `SelectCellRenderer` bauen ihr Feld mit DOM-APIs statt `innerHTML` – keine Inline-Handler/-Styles mehr (strikte CSP);
  die Styles kommen aus `main.css` (`input.ge-table-cell-editor-input`, `select.ge-table-cell-editor-select`).
  (3) Der Zell-Editor behält getippten Text über Repaints (Scrollen, `updateCells`, `api.repaint()`); wiederhergestellter
  Text wird mit Enter bzw. beim Verlassen übernommen. (4) `TableOptions.getEditRenderer` ist eine gemeinsame Konstante
  (`DEFAULT_GET_EDIT_RENDERER`) statt einer Funktion je Instanz. (5) `tableScope.getEventListener()` liefert einen Proxy
  um den eigenen Listener (für `api.subscribe`); ohne Abonnenten ruft er genau die Methoden des eigenen Listeners.
  (6) Der „change“-Handler ignoriert Eingaben eines Zell-Editors, der schon geschlossen ist (kein doppeltes Schreiben).
  **Zwischenablage (013, Etappe 2)**, additiv: `TableOptionsIf.clipboard` (`ClipboardOptionsIf`, `ClipboardOptions`,
  `CopyContextIf`, `PasteContextIf`), `ClipboardService` (Internals), `toTsv`, `parseTsv`, `toHtmlTable`,
  `parseHtmlTable`, `HtmlTableCellIf`, `computePastePlan`, `getPasteSize`, `PasteRequestIf`, `PastePlanIf`,
  `createNumberInputPipe`, `createDateInputPipe`, `booleanInputPipe`, `sheetInputPipe`, `clipboardShortcutLayer`,
  `TableApi.copySelection/cutSelection/pasteText/getSelectionAsText/cancelCut`, `ActionId`s `CUT_2_CLIPBOARD`,
  `PASTE_FROM_CLIPBOARD`, `AriaTextsIf.cellsPasted/pasteTooLarge/copyTooLarge/cutMarked/copiedLastRangeOnly`,
  `TableScope.writePastedCells/selectBodyRange/getClipboardService`, CSS `table-clipboard.css`
  (`--ge-table-cut-range-border`, `--ge-table-cut-range-border-alt`). **Typ-Erweiterung:** `CellChangeSource` hat die
  neuen Werte `"paste"` und `"cut"`. Ohne Option keine Verhaltensänderung (Strg/⌘+X bleibt `DESELECT_ALL`).
  **Undo/Redo (013, Etappe 3)**, additiv: `TableOptionsIf.undo` (`UndoOptionsIf`, `UndoOptions`), `UndoableIf`,
  `UndoResultIf`, `UndoStack`, `CellChangesUndoable`, `PendingChangesUndoable`, `PendingSnapshotIf`, `UndoService`
  (Internals), `undoShortcutLayer`, `GeUndoEvent` + `EventListenerIf.onUndoStackChanged?` (Wrapper-Event
  `undoStackChanged` in allen sieben Wrappern), `TableApi.undo/redo/canUndo/canRedo/clearUndoHistory/getUndoState/
  batchUndoable`, `TableApi.applyCellChanges(changes, source, opts?)` (3. Parameter `{ undoable }`), `ActionId`s `UNDO`,
  `REDO`, `AriaTextsIf.undone/redone/nothingToUndo/nothingToRedo/undoSkipped/undoHistoryCleared`,
  `BatchEditService.getPendingEntry/restorePending`, `PendingCellChanges.put`, `TableScope.writeUndoCells/
  getUndoOptions/getUndoTexts`. **Typ-Erweiterung:** `CellChangeSource` hat die neuen Werte `"undo"` und `"redo"`.
  Ohne Option keine Verhaltensänderung.
  **Zellformel-Engine (013, Etappe 4)**, additiv: `SheetEngine`, `SheetDataSourceIf`, `SheetRecalcResultIf`,
  `isFormulaText`, `CellFormulaOptionsIf`, `CellFormulaOptions`, `SheetDate`, `isSheetDate`, `dateToSerial`,
  `serialToDate`, `FormulaRange`, `isFormulaRange`, `SheetValue`, `columnLetter`, `columnIndexOfLetter`, `toCellAddress`,
  `parseCellAddress`, `parseRangeAddress`, `CellAddressIf`, `RangeAddressIf`, `SHEET_MAX_ROWS`, `SHEET_MAX_COLUMNS`,
  `formatFormula`, `shiftFormula`, `offsetReferences`, `adjustFormula`, `SheetStructureEditIf`,
  `FORMULA_FUNCTION_INFO`, `FormulaFunctionInfoIf`, `FormulaRefNode`. **Typ-Erweiterungen:** `FormulaNode` hat die
  Knoten `ref`, `range`, `error` und den unären Operator `"%"` (Spaltenformeln 008 erzeugen sie nie; ein erschöpfendes
  `switch` beim Anwender meldet sie), `FormulaErrorCode` hat `"#REF!"` und `"#N/A"`. Spaltenformeln (008) unverändert.
  **Zellformeln in der Tabelle (013, Etappe 5)**, additiv: `TableOptionsIf.cellFormulas`, `ColumnDefIf.cellFormulas`
  (+ `ColumnDef.create`), optional `AreaModelIf.getInputValueAt?` (Objekt- und Array-Modell), `TableSheet` (Internals),
  `ExcelFormulaCellIf`, `isExcelFormulaCell`, `ExcelServiceIf.supportsFormulas?`, `ExcelExportOptionsIf.cellFormulas`,
  `TableApi.downloadExcel(fileName, author, options?)` (3. Parameter), `TableApi.hasCellFormulas/getCellAddress/
  getCellByAddress/getCellInput/getCellValue/setCellInput/evaluateFormula/getSheetValue/recalculate/getPrecedents/
  getDependents/getSheetEngine`, `TableScope.getCellInput/getCopyValue/resolvePastedValue`, `RenderScope.tableSheet`.
  `FormulaNode` `literal` darf `value: null` haben (leeres Argument in Zellformeln). Ohne Option keine
  Verhaltensänderung – bis auf eine: `ExcelService` schreibt eine Matrixzelle der Form `{ formula: string, value }`
  jetzt als Formel (vorher als Text `[object Object]`).
  **Formel-Eingabe (013, Etappe 6)**, additiv: `FormulaAssist` (Internals), `AriaTextsIf.formulaError/
  functionSuggestions/referenceInserted`, `TableScope.nextShownColumn/getTypedCellValue/getFormulaErrorText`,
  `TableSheet.rowCount`, CSS-Variablen `--ge-table-formula-ref-0…7`, `--ge-table-formula-popup-*`. Ohne
  `cellFormulas` keine Verhaltensänderung.
  **Spreadsheet-Modus (013, Etappe 7)**, additiv: `SpreadsheetFactory`, `SpreadsheetParamIf`, `SpreadsheetTableModel`,
  `isSpreadsheetTableModel`, `AreaModelSheet`, `AreaModelSheetSnapshotIf`, `AreaModelSheetHeader`, `SpreadsheetOptionsIf`,
  `applySpreadsheetPreset`, `TableOptionsIf.spreadsheet`, `CreateTableModelPara.columnLetters`, `FormulaBar`,
  `FormulaBarOptionsIf`, `StructureEditIf`, `applyStructureEdit` (Internals), `TableApi.getActiveCell/goToAddress/
  insertRows/deleteRows/insertColumns/deleteColumns/getSheetData`, `SheetDataSourceIf.forEachInput?`,
  `UndoService.addStep`, `TableSheet.inputAt/writeInput/rowsArray`, `TableScope.refreshAfterStructureChange`,
  `AriaTextsIf.rowsInserted/rowsDeleted/columnsInserted/columnsDeleted`, CSS `css/table-spreadsheet.css`,
  `--ge-table-formula-bar-*`. **Typ-Erweiterung:** `CellChangeSource` hat `"structure"`. Zeilennummern `original`
  fragen `getPhysicalRowIndex` des Modells, wenn es eins hat. Ohne Option keine Verhaltensänderung.
  (7) `ColumnDef.create()` ohne `editable` setzt eine eigene „nicht editierbar“-Funktion statt `FalseFn` (gleiches
  Ergebnis `false`; nur ein Vergleich `def.editable === FalseFn` beim Anwender ändert sich).

- **1.1.98 – Rechts-nach-links (012)**, additiv: neue optionale Member `TableOptionsIf.direction` (Default `"ltr"`),
  `ExcelServiceIf.downloadExcel(…, options?)` (4. Parameter, eigene Implementierungen mit drei Parametern bleiben
  gültig), `ExcelService.createExcelBlob(matrix, author, options?)`; neue Exporte `TableDirection`,
  `ResolvedTableDirection`, `ExcelExportOptionsIf`, `resolveTableDirection`, `getLogicalScrollLeft`,
  `setLogicalScrollLeft`, `toPhysicalScrollLeft`, `canScrollHorizontally`, `toLogicalX`, `mirrorArrowKeys`;
  `TableApi.getDirection()`; `EleScope.direction`, `isRtl()`, `getViewportScrollLeft()`, `setViewportScrollLeft()`,
  `clientXToHostX()`; `ConvenienceDomService.setDirection/getDirection/toPhysicalStyleKey/getInlineStart`.
  **Verhaltensänderungen in LTR (keine Pixel):** der Host bekommt `dir="ltr"` (vorher kein Attribut; `destroy()` stellt
  den alten Wert her) – eine Tabelle auf einer RTL-Seite (`<html dir="rtl">`) ist damit eine saubere LTR-Tabelle (vorher
  falsche Positionen, negatives `scrollLeft`); wer sie gespiegelt will: `direction: "rtl"`/`"auto"`. Das CSS nutzt
  logische Eigenschaften: berechnete Werte heißen jetzt `start`/`end` bzw. `padding-inline-*` (z. B.
  `getComputedStyle(cell).textAlign` = `"end"` statt `"right"` für `ge-table-text-align-right`), gezeichnet wird gleich.
  Eigene Styles aus `AreaModelIf.getCustomStyleAt()` gehen direkt an den `DomServiceIf` (werden nie gespiegelt; vorher
  über `ConvenienceDomService.setStyle` – gleiches Ergebnis in LTR). `main.css` hat die neuen RTL-Regeln (`[dir="rtl"]`).
  Eingabe-/Select-Editor: `padding-inline-start` statt `padding-left` (gleich in LTR). CRUD-Dialoge bekommen `dir` der
  Tabelle (neues optionales Feld `direction` an `CrudObjectView`/`CrudObjectEdit`).
  `dist/index.js` 819 → 826 kB.

- **1.1.97 – Master/Detail (011) und Prefix-Summen**, nur additiv: neue optionale Member `TableOptionsIf.masterDetail`,
  `EventListenerIf.onDetailExpandedChanged?`, `AriaTextsIf.detailExpanded?/detailCollapsed?`,
  `AutoRestoreOptionsIf.autoRestoreDetailState?`, `TableStateIf.detailRowIds?`; `TableStatePart` kennt `"details"`,
  `ALL_TABLE_STATE_PARTS` hat einen Eintrag mehr (vor `"scroll"`). `EventAdapter` hat eine neue leere Methode. Neue Exporte
  `RowLayout`, `MasterDetailOptions`, `MasterDetailService`, `GeDetailEvent` (+ Typen). `RenderScope`/`TableScope`: neue
  Methoden `getBodyRowLayout`, `getBodyRowTop`, `getBodyRowIndexAtY`, `invalidateRowLayout`, `setBodyRowExtra`,
  `isEventInDetail`, `setDetailExpanded`, `toggleDetail` …; `EleScope.getBodyContentHeight()`/`adjustDetailLayerBounds()`.
  **Verhalten ohne `masterDetail` gleich** – mit einer Ausnahme: Bodies mit **variablen** Zeilenhöhen speichern die
  Prefix-Summen; ändert ein eigenes Modell `getRowHeight()` ohne Benachrichtigung, braucht es `api.repaint()` (für die
  Scrollhöhe brauchte es schon immer `repaintHard()`). `api.setRows()` invalidiert das Layout selbst. Mit `masterDetail`
  ist der Host `role="treegrid"`. Wrapper: Event `detailExpandedChanged`, Klasse `DetailComponentRendererWrapper` (Angular
  `DetailRenderWrapperFactory`, `DetailComponentRendererIf`, `DetailRendererWrapper`). Neue CSS-Datei
  `table-master-detail.css` (in `main.css` enthalten). `dist` 3,0 MB → 3,2 MB (`index.js` 770 → 818 kB).

- **1.1.96 – Fill-Handle und Batch-Edit (010)**, nur additiv: neue optionale Member `TableOptionsIf.fillHandle`,
  `TableOptionsIf.batchEdit`, `ColumnDefIf.validate`, `EventListenerIf.onBatchEditChanged?`, `AriaTextsIf.cellsFilled?`
  `/fillTooLarge?/pendingChanges?/changesCommitted?/changesDiscarded?/commitBlocked?/invalidValue?`; `EventAdapter` hat eine
  neue leere Methode. `GeModelChangeEvent` hat die optionalen Felder `changes` und `source` (Konstruktor additiv) und kommt
  jetzt auch nach Füllen und Batch-Commit – **einmal je Vorgang** mit allen Zellen (ein Edit: wie bisher eine Zelle).
  `TableScope.updateModelValueAfterEdit` schreibt über die neue `applyCellChanges`-Schreibstelle (Verhalten gleich; ein
  `ColumnDef.validate`, der eine Meldung liefert, verhindert das Schreiben). `ActionId` kennt `FILL_DOWN`/`FILL_RIGHT`
  (Standard-Mappings Strg+D/Strg+R bzw. ⌘D/⌘R – nur verbraucht, wenn `fillHandle` an und ein Bereich markiert ist; sonst
  bleibt die Browser-Aktion); `TableScope.actionsBlockedWhileLoading` enthält sie. `InputCellRenderer`/`SelectCellRenderer`
  zeigen den übergebenen `cellValue` (bei der Tabelle = Modellwert bzw. vorgemerkter Wert), nur ohne ihn den Modellwert.
  Neue CSS-Datei `table-fill-batch.css` (in `main.css` enthalten). `dist` 1,97 MB → 2,07 MB (`index.js` 716 → 767 kB).
  **Verhaltensänderungen:** `editInputPipeForNumber(0)` liefert jetzt `0` statt `""` (leere Eingabe bleibt `""`) – sonst
  wurden gefüllte Nullen gelöscht. `AreaModelArrayOfArrays.setValue` schreibt bei aktivem Filter in die **angezeigte**
  Zeile (vorher in `arr[rowIndex]`, also die falsche) und gibt für einen Index außerhalb `false` zurück.

- **1.1.95 – Zeilen ziehen (009)**, nur additiv: neue optionale Member `ColumnDef.rowDrag`, `TableOptionsIf.rowDragOptions`,
  `CreateTableModelPara.rowDrag`, `AreaModelIf.canMoveRows?/moveRows?`, `EventListenerIf.onRowDragStart?/Move?/End?`,
  `AriaTextsIf.rowDragStarted?/rowMoved?/rowMoveNotPossible?`; `EventAdapter` hat drei neue leere Methoden. `ActionId`
  kennt `MOVE_ROW_UP`/`MOVE_ROW_DOWN` (Strg+Alt+↑/↓ in beiden Standard-Mappings – wer diese Tasten selbst belegt, prüft
  sein `shortcutActionIdMapping`). `TableApi.triggerAction()` gibt jetzt `boolean` zurück (vorher `void`).
  `TableScope.actionsBlockedWhileLoading` enthält die beiden neuen Aktionen. Neue CSS-Datei `table-row-drag.css` (in
  `main.css` enthalten).

- **1.1.95 – berechnete Spalten (008)**, nur additiv: `ColumnDef` hat die neuen (leeren) Felder `valueGetter`,
  `valueSetter`, `showValuesAs`, `formula`; eine berechnete Spalte ist nie editierbar ohne `valueSetter` (auch nicht mit
  `editable: TrueFn`). `AreaModelObjectArray` und `AreaModelTree` implementieren jetzt `invalidateDerivedValues()` (leert
  nur eigene Caches) – nach `updateCells()` ohne `repaintAll` werden deshalb auch Footer-Zellen eines Objekt-Array-Footers
  neu gezeichnet. `AreaModelTree.getValueAt` liest über die neue geschützte Methode `getRawValueOfRow()` (Unterklassen,
  die `getValueAt` überschreiben, laufen unverändert). Excel ohne Zahlenformate: `styles.xml` unverändert.

- **Tastatur**: Shortcuts funktionieren (vorher löste jede Taste `START_EDITING` aus); Buchstaben öffnen den Editor
  nicht mehr (nur F2); Tab verlässt die Tabelle; Pfeile navigieren.
- **Maus/Selektion**: Strg/⌘-Klick schaltet Zellen/Zeilen um (Einzelmodus: Strg-Klick auf die selektierte Zeile wählt
  sie ab – Master/Detail-Ansichten prüfen), Strg/⌘+Alt-Klick wählt ab; Klicks werden sofort gezeichnet;
  `onFocusChanged` einmal je Änderung (vorher zweimal, auch ohne Änderung); `getMergedRowIndices(rowCount?)` sortiert.
- **Baum**: ein Filter bleibt beim Auf-/Zuklappen und Sortieren erhalten und findet Treffer unter zugeklappten Knoten
  (Vorfahren sichtbar); das Filter-Prädikat bekommt weiterhin die `TreeRow`, `index`/`array` beziehen sich jetzt auf alle
  Zeilen; `api.reSort()` wirft nicht mehr; „alle auf/zu“ aktualisiert die Scrollleiste; `deepMaxLimit: n` erzeugt keine
  Zeilen tiefer als n (vorher n + 1).
- **API**: `scrollToIndex(x, y)` scrollt horizontal zur Spalte (fixierte West-Spalte → x = 0, `-1` behält x);
  `setColumnVisible/setHeaderVisible/setFooterVisible` funktionieren (`setColumnVisible` liefert jetzt `boolean`);
  `isHeaderVisible()/isFooterVisible()` melden den echten Zustand; Selektion auf eigenem `AreaModel` wird gezeichnet
  (`isSelectable()` Default `true`).
- **Pakete**: `exports` mit Typen für `import`; relative `.d.ts`-Importe mit `.js` (node16/nodenext); `vue3-table` ist
  ESM (`"type": "module"`).
- **Wrapper**: Preact, Vue, Solid und Web Component bauen die Tabelle bei neuem `tableModel`/`tableOptions` neu auf
  (Inline-`tableOptions={…}` erzeugt sie bei jedem Render neu – Options einmal erzeugen); Vue: `tableOptions`-Default je
  Instanz; Preact: `mouseMoved` wird aufgerufen. Web Component: Events auf dem Element (`event.target`), `contextmenu`
  nicht bubbling, Entfernen = `destroy()`, Wieder-Einfügen = Neuaufbau mit erneutem `tableReady`, `tableReady` eines noch
  nicht eingehängten Elements erst beim Einhängen, `el.data = undefined` gibt die Tabelle frei.
- **Kopieren**: Strg+A, Strg+C kopiert den sichtbaren Body (max. `CopyService.maxCopyCells` = 1.000.000 Zellen);
  `selectAll()` bei Typ `"none"` ohne Wirkung.
- **HTML-Escaping**: CRUD-Dialoge und die Renderer `InputCellRenderer`, `SelectCellRenderer`, `NumberCellRenderer`,
  `PositiveAndNegativeNumberRenderer`, `DateToIntlDDMMYYYYCellRenderer`, `CellGroupExtCellRenderer` und
  `ActionsCellRenderer` (`data-id`) zeigen Daten als **Text** – wer bisher bewusst HTML in Header-Gruppen-Labels oder
  Select-Optionen geschrieben hat, braucht einen eigenen Renderer. Neue Hilfsfunktion `escapeHtml()` für eigene Renderer.
  `NumberCellRenderer`/`PositiveAndNegativeNumberRenderer` zeigen 0 an (vorher leer).
- **Spaltenbreiten**: `setColumnWidth()` (auch `autoResizeColumns()` und Ziehen) schreibt die Breite in den ColumnDef
  (`columnDef.width` = neue px-`Size`) – sie bleibt bei Host-Resize erhalten (vorher zurückgesetzt); %-Spalten passen
  ab dem ersten Zeichnen und nach jedem Host-Resize (vorher 400 px bis ~500 ms nach dem Mounten bzw. eine Runde
  hinterher) und lassen Platz für die senkrechte Scrollleiste. `scrollToIndex()` trifft die Zeile exakt (auch mit Footer).
  Ost-Trennlinie bei nur rechts fixierten Spalten.
- **Baum/Sortierung**: `api.reSort()` sortiert nach der aktuellen Sortierung (letzte `sort(fn)` bzw. Spalten-Icons),
  auch ohne `autoRestoreOptions`; `api.sort(fn)` sortiert Bäume (Funktion bekommt `TreeRow`s); `doSort([a, b])`: das
  **erste** Item ist der Primärschlüssel (vorher das letzte); neu `api.expandAll()`, `collapseAll()`, `setRowExpanded()`;
  der Baum-Filter läuft nicht mehr bei jedem Auf-/Zuklappen (der `index`-Parameter des Prädikats bezieht sich auf die
  Reihenfolge beim letzten `externalFilterChanged()`); Eltern ohne angezeigte Kinder zeigen keinen Pfeil.
- **Selektion**: ein Klick selektiert bei Typ `"cell"`/`"range"` die Zelle (vorher nichts); `onSelectionChanged` einmal je
  Klick (vorher bis zu dreimal), `addSelection()` feuert einmal (vorher zweimal), bei Typ `"none"` gar nicht;
  Header-/Footer-Klicks lassen Selektion und Fokus in Ruhe; Shift-Klicks ändern das Rechteck vom selben Anker aus;
  Strg/⌘+Ziehen = weiterer Bereich; `hasSelection()` ist nach dem Abwählen aller Zellen `false`; `setSelectionModel()`
  meldet Änderungen des neuen Modells; Strg+Alt leert nicht mehr die Browser-Konsole.
- **Doppelklick**: `onMouseClicked` kommt je Doppelklick zweimal (clickCount 1, dann 2 – das `dblclick` wird nicht mehr
  zusätzlich gemeldet); der Browser entscheidet, was ein Doppelklick ist (`event.detail`), zwei getrennte Klicks auf
  dieselbe Zelle sind zwei Einzelklicks (vorher < 500 ms = Doppelklick).
- **Editor**: Escape bricht das Editieren ab (vorher übernahm der nächste Blur den Text).
- **Maus**: Footer-Zellen melden Klick/Hover/Kontextmenü als Footer-Events (vorher Body mit −1); zwei schnelle Klicks
  auf eine Checkbox, einen Baum-Pfeil, „alle auf/zu“ oder eine Header-Gruppe schalten zweimal um (vorher wurde der
  zweite als Doppelklick verschluckt); die Header-Checkbox einer `CheckboxColumnDef` hakt alle Body-Zeilen an/ab;
  `onCheckboxChanged` bekommt eine Kopie des Arrays; ein Doppelklick, der sortiert, meldet `areaIdent` "header".
- **Spalten-Sichtbarkeit**: Pfeiltasten überspringen ausgeblendete Spalten und scrollen die fokussierte Spalte
  horizontal ins Bild (neu `api.ensureColumnIsVisible()`); Gewichts-Breiten verteilen sich auf die angezeigten Spalten;
  mit Header-Gruppen gilt: angezeigt nur, wenn weder `setColumnVisible(…, false)` noch eine zugeklappte Gruppe die
  Spalte ausblendet; `AreaModelCellGroups` schreibt nichts mehr in die Konsole (`console.table`).
- **Wrapper (2)**: Solid exportiert die Props-Typen direkt (`import type { GuiexpertTableProps }` – vorher ein
  Namespace-Objekt); das `scroll`-CustomEvent von Solid und Web Component bubbelt nicht mehr (Listener direkt auf dem
  Element registrieren); Solid: `contextmenu`-CustomEvent kommt an; Vue: `class`, `style` und andere Attribute am
  `<GuiexpertTable>` landen am Wurzel-Element (vorher verworfen).
- **Datums-Renderer**: ein ungültiges Datum wird unverändert angezeigt (vorher leerte es bei `DateToIsoCellRenderer`/
  `DateToTecCellRenderer` die ganze Tabelle, `DateToLocaleDateCellRenderer` zeigte „Invalid Date“). Baum: Einrückung
  bis Tiefe 9 (Tiefe 5 war wie Tiefe 6 eingerückt).
- **CRUD**: `deleteItem` sendet per Default `DELETE` (vorher GET); CLONE/CREATE senden das Objekt **ohne** id-Property;
  `updateItem`/`createItem` senden `Content-Type: application/json` (bei Cross-Origin-Servern ggf. CORS-Header erlauben);
  `{id}` in URLs wird URL-kodiert; die REST-Promises werden bei HTTP-Fehlerstatus und fehlender URL rejected, eine leere
  Antwort liefert `undefined`; `getIdByObject` liefert `o[getIdKey()]` (ohne die Property `undefined`, vorher das Objekt
  selbst); die Tabelle zeigt gespeicherte/neue Zeilen sofort; Actions-Spalte und DELETE nutzen `getIdKey()`; keine
  `console.info`-Ausgaben mehr. Edit-Dialog: Zahlen bleiben Zahlen, Booleans werden als `true`/`false` gespeichert.

- **Barrierefreiheit (1.1.91)**: die Tabelle ist ein WAI-ARIA-`grid` (Baum: `treegrid`) – neue Attribute an Host,
  Zeilen und Zellen (bestehende Klassen und `data-*` unverändert); neue Optionen `ariaLabel`, `ariaLabelledBy`,
  `ariaDescribedBy`, `ariaTexts`, neu `tableApi.announce()`/`getHeaderFocus()`, `DomServiceIf.removeAttribute?()`.
  Verhaltensänderungen: **Pos1/Ende/Bild↑/Bild↓/Enter** werden von der Tabelle verarbeitet (vorher scrollte z. B.
  Bild↓ die Seite; Enter nur, wenn es etwas auslöst); ↑ in der ersten Zeile führt in den Header; **Tab** in die Tabelle
  setzt den Fokus auf die erste sichtbare Zelle (`onFocusChanged`); der Scroll-Viewport ist kein eigener Tab-Stopp
  mehr (`tabindex="-1"`, vorher in Chrome ≥ 130 zweiter Tab-Stopp); teilweise markierte Checkbox = natives
  `indeterminate` statt blassem ✓; Span-Zellen liegen in einem eigenen Div `.ge-table-span-row`; Fokusrahmen 2 px
  (`ConvenienceDomService.focusBorderWidthInPx`); Light-Theme: Sterne `#a86f00`, Fortschrittsbalken `#1e874b`
  (Kontrast ≥ 3 : 1); Live-Region-Div in `document.body` (beim `firstInit()` angelegt, mit `destroy()` entfernt);
  Host-Fokusring `.ge-table:focus-visible` (2 px); während eine Header-Zelle den Fokus hat, ist der Body-Fokusrahmen
  ausgeblendet; Checkboxen und Action-Buttons/-Links in Zellen haben `tabindex="-1"` (kein Tab-Stopp je Zeile mehr –
  bedient per Maus bzw. Enter auf der Fokuszelle), Tasten auf einem fokussierten Button/Link gehören ihm;
  `MaleFemaleToIconCellRenderer` legt das Symbol in ein `span[role=img]`; `ConvenienceDomService.addDiv()` setzt
  `aria-hidden`; `destroy()` stellt vorherige ARIA-Attribute des Hosts wieder her.

- **Overlays (002, ab 1.1.92)**: Eine Tabelle mit leerem Body zeigt jetzt „No rows to show“ (bzw. „No matching rows“, wenn der
  Filter alle Zeilen ausblendet) – abschaltbar mit `overlayOptions: { autoNoRows: false }`. Neues Div
  `.ge-table-overlay` im Host (`aria-hidden`, z-index 10000); Host bekommt beim Laden `aria-busy="true"`.
  `CrudTableModelFactory` zeigt während Anfragen „Loading…“ und blockiert dabei Maus und Editieren.
- **Zustand speichern (003, ab 1.1.92)**: `autoRestoreOptions` speichern in **einem** Schlüssel `<key>tableState` (JSON wie
  `api.getState()`); die drei alten Schlüssel werden einmal gelesen und beim nächsten Speichern entfernt (ein Downgrade
  verliert den Zustand). Sortierung wird nach **Property** gespeichert – vorher nach Index, nach einem Spalten-Drag wurde
  die falsche Spalte sortiert. `autoRestoreCheckedState` und `autoRestoreSelectedState` wirken jetzt (vorher ohne
  Wirkung). Neue Flags `autoRestoreColumnLayout`, `autoRestoreHeaderGroupState`, `autoRestoreCustomState`. Gespeichert wird
  300 ms nach der letzten Änderung (`stateChangedDebounceDelay`), auch der Scroll-Zustand (vorher 500 ms). Ein
  `autoRestore…`-Flag ohne `getStorageKeyFn` erzeugt eine `console.warn`. Neu: `onStateChanged` im `EventListenerIf`
  bzw. `stateChanged` in allen Wrappern. `isSame` ist `@deprecated` (wurde nie benutzt). Zeilen ohne `id`/`uuid` und
  ohne eigene `getRowId` werden nicht mehr gespeichert (vorher diente das JSON der ganzen Zeile als Id – auch für
  aufgeklappte Baumknoten; deren gespeicherter Zustand geht dann einmal verloren).
- **Zeilennummern (004, ab 1.1.93)**: neu `rowNumbersVisible` / `RowNumberColumnDef`, `api.getColumnIndex()`. Ohne
  Nummernspalte keine Verhaltensänderung. Mit Nummernspalte an Index 0 sitzen `CheckboxColumnDef`, Baumpfeil und
  `showCheckboxWihoutExtraColumn` an Index 1 (vorher fest an 0). `TableFactory.buildByTypedRows(rows, [])` wirft nicht
  mehr. `RenderScope.getTreeArrowColumnIndex()` liefert `number` statt `0 | 1` (protected).
- **Pivot (007, ab 1.1.94)**: neu `PivotFactory`, `PivotTableModel`, `AreaModelPivot`, `AreaModelPivotFooter`, `pivotRows()`,
  `api.setPivotConfig()`/`getPivotConfig()`. Ohne Pivot keine Verhaltensänderung, außer: `AreaModelCellGroups.groups` ist nicht
  mehr `readonly` (neu `setGroups()`); neues optionales `AreaModelIf.isRowHeaderCell?()`; Zeilen-Divs eines Bereichs, deren
  Zellen alle von einem Span darüber verdeckt sind (z. B. zweite Header-Zeile einer fixierten Spalte unter Header-Gruppen),
  bekommen `role="presentation"` statt `row` (vorher axe-Fehler „aria-required-children“).
- **Row Grouping (006, ab 1.1.94)**: neu `RowGroupFactory`, `AreaModelRowGroups`, `groupRows()`/`aggregateRowGroups()`,
  `api.setRowGroupBy()`/`getRowGroupBy()`. Ohne Gruppierung keine Verhaltensänderung, außer: `AreaModelIf.invalidateDerivedValues?()`
  bekommt nach Edit und `updateCells()` ein optionales Argument `{ area, rowIndices }` (eigene Modelle dürfen es ignorieren);
  ändert ein Edit die Zeilenzahl des Bodys, zeichnet die Tabelle hart neu (vorher nur `repaint()` – falsche Scrollhöhe).
  Neues Script `pnpm --filter @guiexpert/table bench` (Messungen außerhalb von `src/`).
- **Aggregation (005, ab 1.1.94)**: neu `footerAggregates`, `AreaModelAggregateFooter`, `aggregate()`/`aggregateColumns()`,
  `api.getSelectionAggregates()`. Ohne Aggregat-Footer keine Verhaltensänderung. `api.repaint()`/`repaintHard()` rufen
  zusätzlich `invalidateDerivedValues?()` der drei Area-Modelle (neues optionales Member von `AreaModelIf`); `updateCells()` ohne
  `repaintAll` zeichnet dann auch die Footer-Zellen neu. Mit `footerAggregates` wird `footerData` ignoriert (Warnung).

## Gefunden beim Aufbau der Schulung und der API-Doc (Okt. 2026)

- [x] Schulung `/training/` (34 Kapitel, 26 Live-Demos) + API-Doc überarbeitet (Kategorien, typedoc.json, `docs:check`:
      243 `@example`-Blöcke kompilieren; vorher u. a. erfundene Methoden wie `selectCell`, `getScrollLeft`,
      `tableComponent.api`, `initializeTable()` in den Beispielen). Siehe CLAUDE.md §6 und §11.
- [x] `TableApi.downloadExcel()` hat jetzt den Rückgabetyp `Promise<void>` (vorher `void | Promise<void>` durch `ExcelServiceIf`).
- [x] `CreateTableModelPara` ist jetzt ein `interface` (vorher `type`) – jedes Feld dokumentiert und in typedoc verlinkbar.
- [x] `ExcelServiceIf` wird exportiert (Typ des letzten `TableScope`-Arguments).
- [x] Website: `/showcase/idfilter/` zeigte die Excel-Demo statt des Slider-Filters; Tab-Links der Platzhalter-Showcases
      zeigten auf `/showcase/simple/…`; `.md`-Links der Seiten `/api/docs/interfaces/*` führten ins Leere.
- [ ] Platzhalter-Showcases `sorting1`, `inputfilter`, `sliderfilter`, `renderer1`, `rowspan`, `nobel` mit echtem Inhalt
      füllen oder entfernen (zeigen „Simple demo“ / „Dies ist ein Test“).
- [ ] `TableApi.setRows/addRows/addRowsAt/removeRows` zeichnen nicht neu und setzen Filter + Sortierung zurück –
      Anwender müssen `externalFilterChanged()` + `repaintHard()` selbst aufrufen (jetzt dokumentiert). Automatisch machen?
- [x] `ColumnDef.minWidth/maxWidth` wirken nur bei %-Breiten, nicht beim Ziehen mit der Maus. Begrenzen? (Die Folge 013 der
      Videoreihe zeigt `minWidth: px80, maxWidth: px200` an einer px-Spalte – ohne Wirkung.) → **1.1.103**: Ziehen wird auf
      `minWidth`/`maxWidth` begrenzt (`TableScope.clampToColumnWidthLimits`, px direkt, % relativ zur Host-Breite, `weight`
      ignoriert). Damit Standardspalten weiter frei ziehbar sind, meldet `ColumnDef` ohne Angabe jetzt `0px`/`100000px`
      (vorher bei px-Spalten `100px`/`100px`, damals ungenutzt).
- [ ] Ohne `getSelectionModel` ist nichts auswählbar (eigenes `SelectionModel()` vom Typ `"none"`). Bewusst so?
- [ ] `TableOptions.headerToggleExpandCollapseIcons` wird nirgends ausgewertet.
- [ ] `ColumnDef`-Felder erben die Doku von `ColumnDefIf` nicht (typedoc) – ggf. `@inheritDoc`.
- [ ] Demo-Repo `krocon/guiexpert-table-step-by-step-demo`: Tags `ep-001` … `ep-034` pushen (die Schulung verlinkt sie).
      Neu: `ep-035` (Kapitel 35 „Accessibility“) nach dem Release 1.1.91 anlegen – Code-Vorlage
      `apps/webpage-guiexpert/src/training/demos/accessibility.ts`.

## Gefunden beim Bau der Startseite (Okt. 2026)

- [x] `TableApi.scrollToIndex(indexX, indexY)` scrollt jetzt zur Spalte (erste Spalte des scrollbaren Mittelteils,
      im Rahmen des Scrollbereichs); fixierte West-Spalte = zurück an den Anfang (x = 0, wie bisher), fixierte Ost-Spalte
      und `-1` = horizontale Position behalten. `ensureRowIsVisible` (und damit die Pfeiltasten) behält x.
- [x] `scrollToIndex` vertikal leicht daneben (mit Footer ~17 px) – behoben (Branch `fix/columns-scrolling`).
- [x] Zellen eines eigenen `AreaModel` sind auswählbar: `AreaModel.isSelectable()` Default `true` (wie
      `AbstractAreaModel` und die Doku); Opt-out: überschreiben und `false` liefern.
- [x] Typen bei `skipLibCheck: false` (TS7016 in `vue3-table`): `exports` aller Pakete mit
      `"import": { "types": "./index.d.ts", "default": "./index.js" }, "require": "./index.cjs"`; `vue3-table` ist jetzt
      `"type": "module"` (Node-`import()` ging vorher gar nicht); relative Importe in den `.d.ts` bekommen `.js`
      (`scripts/fix-dts-imports.mjs` im `afterBuild` von vite-plugin-dts) – nötig für `moduleResolution` node16/nodenext.
      Geprüft mit gepackten Tarballs: bundler 0 Fehler, node16-ESM 0 (bis auf svelte-table), node16-CJS wie vorher TS7016.
- [ ] Typen – offen: CJS-Konsumenten mit `moduleResolution: node16` bekommen weiterhin TS7016 (keine `.d.cts`) ·
      svelte-table: `.d.ts` importiert `./GuiexpertTable.svelte` (Svelte-Konvention; unter node16 TS2307).

## Erledigt beim Aufsetzen (Okt. 2026)

- [x] Ein gemeinsamer Angular-Quellcode für Angular 14–22 (`packages/angular-table` + `angular-builds/ngNN`);
      alle 9 Builds getestet.
- [x] `table.component.css` wird aus dem Core-CSS generiert (vorher veraltete Kopie ohne CRUD-Dialog-Styles).
- [x] Angular: interner Import `rxjs/internal/Observable` → `rxjs`.
- [x] Dist-Tags für Angular-Publish korrigiert (früher `--tag latest` für jede Major).
- [x] Ein Versions-Skript statt `patch.js` je Paket + `package.js`.

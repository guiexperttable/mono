# Feature-Prompts – GuiExpert Table

Arbeitsaufträge für neue Features, jeweils für **eine neue Claude-Sitzung** im Mono-Repo. Jeder Prompt führt in Phasen
vom API-Entwurf über Vitest, Code, Doku, Demos, Website und Training bis zur Video-Folge. Nach dem API-Entwurf hält
er an und wartet auf Freigabe.

**So startet man einen Prompt:** neue Sitzung im Mono-Repo, dann z. B.
„Lies `prompts/000-arbeitsweise.md` und führe `prompts/002-overlays-laden-keine-daten.md` aus.“

Herkunft: Abgleich mit ag-Grid 36.2 (Okt. 2026). Die Lücken sind in `TODO.md` (Abschnitt „Feature-Prompts“) eingetragen.

## Reihenfolge

| Nr. | Prompt | Feature | ag-Grid | Braucht | Umfang |
|---|---|---|---|---|---|
| 000 | [000-arbeitsweise.md](000-arbeitsweise.md) | gemeinsamer Ablauf, Regeln, Phasen | – | – | – |
| 001 | [001-aria-screenreader.md](001-aria-screenreader.md) | Screenreader-Unterstützung (ARIA) | Community | – | L |
| 002 | [002-overlays-laden-keine-daten.md](002-overlays-laden-keine-daten.md) | Overlays „Lädt…“ / „Keine Daten“ (plain HTML/CSS) | Community | 001 | S |
| 003 | [003-zustand-speichern.md](003-zustand-speichern.md) | Zustand speichern vervollständigen + State-API | Community | – | M |
| 004 | [004-zeilennummern.md](004-zeilennummern.md) | Zeilennummern | Enterprise | 001 | S |
| 005 | [005-aggregation-gesamtzeile.md](005-aggregation-gesamtzeile.md) | Aggregation, Gesamtzeile, Auswahl-Summen | Enterprise | (001) | M |
| 006 | [006-row-grouping.md](006-row-grouping.md) | Row Grouping | Enterprise | 005 | L |
| 007 | [007-pivot.md](007-pivot.md) | Pivot-Tabellen | Enterprise | 005, 006 | L |
| 008 | [008-formeln-berechnete-spalten-show-values-as.md](008-formeln-berechnete-spalten-show-values-as.md) | Berechnete Spalten, „Show values as“, Formeln | Enterprise | 005 (006, 007 für Teil B) | XL |
| 009 | [009-row-drag.md](009-row-drag.md) | Zeilen ziehen (Row Drag) | Community | 001 (004, 006) | M |
| 010 | [010-fill-handle-batch-edit.md](010-fill-handle-batch-edit.md) | Fill-Handle, Batch-Edit | Enterprise | 001 (005, 008) | M |
| 011 | [011-master-detail.md](011-master-detail.md) | Master/Detail | Enterprise | 001, 003 | XL |
| 012 | [012-rtl.md](012-rtl.md) | Rechts-nach-links-Sprachen (RTL) | Community | alle vorherigen | L |
| 013 | [013-tabellenkalkulation.md](013-tabellenkalkulation.md) | Tabellenkalkulation: Excel-Bedienung, Zwischenablage, Undo/Redo, Zellformeln mit A1-Bezügen, Spreadsheet-Modus (5 Teile, 9 Etappen) | Enterprise (teils Community) | 001, 004, 008, 010, 012 | XL |
| 015 | [015-angular-signal-table.md](015-angular-signal-table.md) | signal-native Angular-Komponente `<guiexpert-table-signal>` (`input()`, `output()`, `model()` für die `TableApi`, zoneless) ab Angular 22 und allen Folgeversionen | – | – | M |
| 016 | [016-macos-tests-und-angular-demo-scrollbar.md](016-macos-tests-und-angular-demo-scrollbar.md) | Bugfix: 16 Browser-Tests nur auf macOS rot (⌘ statt Strg), Scrollbalken der Angular-Demo verdeckt (npm 1.1.102) | – | – | S–M |
| 017 | [017-ein-render-je-update-und-scrollhoehe.md](017-ein-render-je-update-und-scrollhoehe.md) | Bugfix aus dem log-commander-Spike: `repaintHard` + Position in einem Render statt drei; Scrollhöhe aus der Zeilenhöhe des Area-Modells statt `defaultRowHeights` (Balken ohne Überlauf) – **umgesetzt** (Branch `fix/ein-render-je-update-scrollhoehe`, Release 1.1.107) | – | – | M |
| 018 | [018-klick-trotz-api-render.md](018-klick-trotz-api-render.md) | Bugfix aus dem log-commander: `mouseClicked` geht verloren, wenn die Anwendung zwischen `mousedown` und `mouseup` über die API rendert (natives `click` braucht dasselbe Element); empfohlen dazu: kein Zellen-Neuaufbau bei reinem Zeilenzuwachs | – | – | S–M |
| 019 | [019-live-append.md](019-live-append.md) | Live-Daten anhängen (Log-Viewer): `appendRows`/`rowsAppended` in O(k) ohne Kopie, Filter und Sortierung nur für neue Zeilen, Auswahl/Fokus/Position bleiben (auch Ringpuffer `maxRows`), ein Render je Update; Freeze als App-Muster; Showcase `logtail` (rollendes Log, „Freeze scroll“, „Scroll to end“, Anzeige von Maus- und Tastatur-Events); Geschwindigkeit, Klicks und Tasten im Live-Betrieb über die Vitest-Checks aus 021 (kein E2E) | Community (Transactions) | 018, 021 | L |
| 020 | [020-llms-txt-nutzungsanleitung.md](020-llms-txt-nutzungsanleitung.md) | Doku: `llms.txt` als Nutzungsanleitung für KI-Assistenten – Rezepte (Maus-/Tastatur-Events, Zeilen-Selektion, Zellen performant updaten, Zeilen anhängen, Millionen Zeilen, Wrapper …) und Pitfalls, Snippets kompiliert, Gegenprobe mit fremden Subagenten | – | (018, 019) | S–M |
| 021 | [021-performance-regressionsschutz.md](021-performance-regressionsschutz.md) | Test-Infrastruktur: Performance-Rückschritte fallen in der CI auf – nur Vitest, drei Stufen: Invarianten zählen (Renders, neu gebaute Zellen, Aufrufe; in `test:browser`, sperrt den Release), Verhältnisse messen (`test:perf`, kleines vs. großes n), absolute Zeiten als Trend gegen eine Baseline (Warnung); Regel für alle künftigen Prompts. **Vor 019 ausführen** | – | 018 | M |
| 022 | [022-spalten-ziehen-ereignisse-und-sperren.md](022-spalten-ziehen-ereignisse-und-sperren.md) | Aus dem log-commander: Ereignisse beim Ziehen von Spalten (`onColumnResizeStart/End`, `onColumnMoveStart/End`, Ende mit Ergebnis, nur Nutzeraktionen), Sperre je Spalte (`resizable`/`movable` in `ColumnDef`, ersetzt den Sonderfall der Zeilennummern), Doppelklick auf den Griff passt die Breite an (`autoResizeColumn(index)`, Messung unabhängig von n, Haken `getAutoColumnWidth`) | Community | 004, 018, 021 | M |
| 023 | [023-spaltenfilter.md](023-spaltenfilter.md) | Spaltenfilter (Vergleich mit NitGrid): Filter-Modell je Spalte mit API, Zustandsteil `filters` und `onFilterChanged`; Filterzeile im Header über **eine** Option (`filterRow`, Vorgabe `false`); Filter-Menü je Spalte (Trichter, Vergleich, Werteliste mit Checkboxen, OK/Cancel); Spaltenauswahl „Columns“ als Popup. Fußleiste bleibt App-Sache | Community (Werteliste, Spalten-Panel: Enterprise – prüfen) | 001, 003, 012, 019, 021, 022 | L |
| 024 | [024-cover-grid-tastatur.md](024-cover-grid-tastatur.md) | Cover Grid mit der Tastatur: Kachel-Navigation (Umbruch, keine leeren Kacheln, Pos1/Ende = erstes/letztes Item), Ereignis „Kachel öffnen“ für Enter **und** Doppelklick (`onCellActivated`, alle Wrapper), Fokus folgt dem Item nach Sortieren/Filtern/Größe, Fokusrahmen ohne CSS-Umweg abschaltbar (`FocusModel("none")`); dazu drei Modellfehler (0 Spalten → `Infinity`, leere Extrazeile, `sort()` sortiert das Array der App). Herkunft: Hands-on-Film „Cover Grid“ (`videoserien`) | – | 001, 012, 019, 021 | M |
| 025 | [025-cover-grid-warnung-und-demo-paket.md](025-cover-grid-warnung-und-demo-paket.md) | Bugfix aus dem Cover-Grid-Film: Konsolen-Warnung „no row objects“ bei jedem Cover Grid (Scrollzustand merkt sich künftig das erste sichtbare Item), `demo-table-models` zieht 624 kB Seattle-Wetterdaten in jede App (Seiteneffekt beim Import, kein `sideEffects`, Personendaten doppelt, 11 MB `index.js`) + Bundle-Check in `ci:local`; prüfen: Showcases laden 12 MB unminifiziert | – | 021, 024 | S–M |
| 026 | [026-e2e-playwright.md](026-e2e-playwright.md) | Test-Infrastruktur: Paket `apps/e2e` mit `@playwright/test` (gleiche Version wie `playwright` im Core) – Etappe 1 Smoke-Test je Showcase, Training-Kapitel und Demo-App (Liste generiert, Konsole/404 = rot, Chromium + Firefox, Build + preview), Etappe 2 Screenshots/visuelle Regression (light/dark/RTL, Baselines je Plattform, ersetzt `training-screenshots.mjs`), Etappe 3 Video-Aufnahmen je Folge; Core-Tests bleiben bei Vitest | – | 021, 025 | M |
| 027 | [027-cover-grid-volle-breite.md](027-cover-grid-volle-breite.md) | Cover Grid in voller Breite über **eine** Option (`coverGridFill`: Wunschbreite, Seitenverhältnis, Zusatzhöhe): Spaltenzahl aus der Breite, Kacheln strecken bündig bis zum Rand, sofort beim Resize (statt nach 500 ms) mit einem Render, oberstes Item bleibt oben, Kachelgröße zur Laufzeit per API. Ersetzt `fillWidth` + eigenen `ResizeObserver` der App. Herkunft: Hands-on-Film „Cover Grid“ (`videoserien`, Befund G4) | – | 021, 024, 025 | M |
| 028 | [028-press-ohne-mouseup.md](028-press-ohne-mouseup.md) | Bugfix aus files-and-folders-tauri: die Tabelle bleibt „gedrückt“, wenn das `mouseup` nie ankommt (nativer System-Drag aus Tauri/Electron, HTML5-Drag, `pointercancel`) – Hover tot, Bereichsauswahl und Spalten-Drag laufen ohne Taste weiter, das nächste `mousedown` wird ignoriert, Live-Daten folgen nicht. Teil A: der `MouseHandler` beendet den Druck selbst, sobald die Taste in `evt.buttons` fehlt; Teil B: `tableApi.releaseMouse()` / `isMouseDown()`; Regressionstest für die veraltete Spalten-Aktion nach einem Klick auf den Kopf (seit 1.1.110 behoben) | – | 018, 019, 022 | S–M |
| 029 | [029-zellen-beim-scrollen-behalten.md](029-zellen-beim-scrollen-behalten.md) | Aus keyframe-notes: Bilder in Zellen flackern beim Scrollen, weil jeder Scroll-Schritt alle sichtbaren Zellen neu baut (`adjustArea` leert die Bereiche, die Zeilen-Divs werden geleert wiederverwendet). Ziel: Zeilen, die sichtbar bleiben, behalten ihre Zellen; Renderer und Cleanup laufen je Zelle einmal; Invarianten aus 021 anpassen | – | 018, 019, 021 | M–L |
| 030 | [030-feedback-erster-eindruck.md](030-feedback-erster-eindruck.md) | Feedback eines externen Testers (Dez. 2026), vier Etappen auf einem Branch: A Lizenz-Hinweis auf der Startseite; B Sortieren per **Klick** als Vorgabe (`columnSortTrigger: "click" \| "doubleClick" \| "none"`, Hover-Pfeil, Schutz vor doppeltem Sortieren bei eigenem Klick-Handler); C Filterzeile zeigt ungültige Eingabe (rot, Hinweis, `aria-invalid`) und Platzhalter je Spaltentyp; D alle sieben Get-started-Seiten beginnen mit dem Beispiel der Startseite, Rest unter „Alternatives“ | Community | 022, 023, 026, 028 | M–L |
| 031 | [031-stackblitz-projekte-aktualisieren.md](031-stackblitz-projekte-aktualisieren.md) | **Für Claude im Browser, nicht für eine Sitzung im Repo:** die sieben StackBlitz-Beispiele (React, Angular, Plain JS, Preact, Vue, Web Component, Svelte – Letzteres neu anlegen) auf 1.1.122 und das Beispiel der Startseite bringen; Code aus `training-examples/home/`, Prüfschritte, Berichtstabelle für die Links in den Get-started-Leitfäden | – | 030 | S |

022 umgesetzt (Branch `feat/spalten-ziehen`, Design `022-spalten-ziehen.design.md`, Zielversion 1.1.110).
023 umgesetzt (Branch `feat/spaltenfilter`, Design `023-spaltenfilter.design.md`, Zielversion 1.1.114).
027 umgesetzt (Branch `feat/cover-grid-volle-breite`, Design `027-cover-grid-volle-breite.design.md`, Zielversion 1.1.117).
025 umgesetzt (Branch `fix/cover-grid-warnung-demo-paket`, Design `025-cover-grid-warnung-und-demo-paket.design.md`, Zielversion 1.1.116).
024 umgesetzt (Branch `feat/cover-grid-tastatur`, Design `024-cover-grid-tastatur.design.md`, Zielversion 1.1.115).
028 umgesetzt (Branch `fix/press-ohne-mouseup`, ohne Design-Dokument, Zielversion 1.1.119).
029 umgesetzt (Branch `feat/zellen-beim-scrollen-behalten`, Design `029-zellen-beim-scrollen-behalten.design.md`, Zielversion 1.1.120).
030 umgesetzt (Branch `feat/feedback-erster-eindruck`, Design `030-feedback-erster-eindruck.design.md`, Zielversion 1.1.122).

**Nächste Reihenfolge (ab 09.11.2026):** 016 (prüfen, ob erledigt) → 018 → **021** → 019 → 020. 021 kommt vor 019, weil
019 seine Geschwindigkeits-, Klick- und Tastatur-Checks in die Infrastruktur von 021 einhängt; 020 beschreibt den Stand
nach allen anderen.

Umfang: S ≈ 1 Sitzung, M ≈ 2–3, L ≈ 3–5, XL = mehr (in Teilen liefern). Grobe Schätzung, nur zum Planen.

## Warum diese Reihenfolge

- **001 zuerst:** Barrierefreiheit ist die gefährlichste Lücke (bei ag-Grid kostenlos, für viele Kunden Pflicht) und
  betrifft jedes DOM-Element. Alle späteren Features setzen die ARIA-Regeln gleich mit um.
- **002–004:** kleine, sichtbare Gewinne mit Video-Potenzial. 003 schließt Lücken in einem Feature, das es halb schon
  gibt, und bietet einen State-Mechanismus, in den sich spätere Features einhängen.
- **005 → 006 → 007 → 008:** eine Kette. 005 baut die Aggregatoren, 006 die Gruppierung, 007 die Pivot-Spalten, 008
  „Show values as“ braucht alle drei.
- **009, 010:** Bedien-Features, die von Zeilennummern (Griff), Gruppen und berechneten Spalten profitieren.
- **011:** greift tief ins Rendering ein (variable Höhen, dauerhafte Detail-Ebene), daher spät.
- **012 zuletzt:** RTL spiegelt Layout, Scrollen, Maus und CSS **aller** Features. Einmal am Ende ist günstiger als
  jedes Feature zweimal. Die anderen Prompts bereiten das mit logischen CSS-Eigenschaften vor.
- **013 Tabellenkalkulation:** ein Excel-ähnliches Grid, das Anwender ohne Konfiguration bedienen (Vorbilder:
  Handsontable, HyperFormula, Google Sheets, Excel im Web). Die fünf Teile hängen eng zusammen (Editor ↔ Formel-Eingabe,
  Änderungssätze ↔ Einfügen ↔ Undo), deshalb **ein** Design mit einem Haltepunkt; umgesetzt in Etappen mit je eigenem PR,
  jede releasefähig; Website, Training und Video einmal am Ende. Sitzungswechsel laufen über den Abschnitt
  „Fortschritt“ im Design-Dokument. RTL (012) und ARIA (001) gelten von Anfang an.

- **015 Angular-Signal-Komponente:** reiner Wrapper-Prompt (kein Core-Feature), deshalb unabhängig von der Kette. Ab
  Angular 22 zusätzlich zu `TableComponent`; ng14–21 bleiben unverändert. Bringt nebenbei das erste Angular-Test-Setup.
  (`014 - webseite schaerfen.md` ist eine Notiz zur Website/SEO, kein Feature-Prompt.)

**Vorschlag (noch kein Prompt):** 014 Kontextmenü – ein eingebautes, barrierefreies Kontextmenü für alle Tabellen
(Ausschneiden/Kopieren/Einfügen, Zeilen/Spalten einfügen/löschen, eigene Einträge). 013 zeigt es nur als Beispiel
(`apps/table-demo/spreadsheet.html`, plain HTML über `onContextmenu`).

**Vorschlag (noch kein Prompt):** Statusleiste – optionale, konfigurierbare Statusleiste unter dem Footer (Trefferzahl,
Auswahl-Aggregate aus `getSelectionAggregates()`, Umschalter für Filterzeile, Spaltenauswahl-Knopf, Vollbild). 023 zeigt
das Muster bewusst als plain-HTML-Rezept (`apps/table-demo/column-filter.html`, Showcase `columnfilter`).

## Gemeinsame Konventionen

- Branch `feat/<slug>`, Design-Dokument `prompts/NNN-<slug>.design.md` (Slug steht im Kopf jedes Prompts).
- Neue Training-Kapitel kommen hinten in **Teil 8** (`"advanced"`), Nummer = höchste + 1. Tag im Demo-Repo `ep-NNN`.
- Nichts veröffentlichen, deployen, pushen oder hochzählen ohne ausdrückliche Anweisung.
- 006 und 007 sind älter und enthalten die Regeln noch ausführlich. Bei Widersprüchen gilt `000-arbeitsweise.md`.

## Status

Erledigte Prompts hier und in `TODO.md` abhaken; das Design-Dokument bleibt als Entscheidungsprotokoll liegen.

- [x] 001 (Screenreader-Tests offen)
- [x] 002 (Angular-Smoke-Test offen)
- [x] 003 (Demo-Repo entfällt, Angular-Demo nach dem Release)
- [x] 004 (Demo-Repo entfällt, Angular-Demo nach dem Release)
- [x] 005 (Demo-Repo entfällt, Angular-Demo nach dem Release)
- [x] 006 (Demo-Repo `ep-036` und Angular-Demo nach dem Release)
- [x] 007 (Demo-Repo `ep-037` und Angular-Demo nach dem Release)
- [x] 008 (Demo-Repo `ep-039`, Videos offen)
- [x] 009 (Angular-Demo nach dem Release; Demo-Repo entfällt)
- [x] 010 (Angular-Demo nach dem Release; Demo-Repo entfällt)
- [x] 011 (Demo-Repo `ep-038` und Angular-Demo nach dem Release)
- [x] 012 (Firefox/Safari manuell, Angular-Demo nach dem Release; Demo-Repo entfällt)
- [x] 013 (Screenreader und Excel-Rundreise in Firefox/Safari manuell, Demo-Repo `ep-040`; Angular-Demo-Route `spreadsheet` seit 1.1.99)
- [x] 015 (Video 14 nach dem Release; AOT-App und SSR manuell; Demo-Repo entfällt)
- [x] 016 (Release 1.1.106; macOS-CI-Job `test-core-macos`)
- [x] 017 (Release 1.1.107)
- [x] 018 Teil A (Release 1.1.108; Teil B – kein Zellen-Neuaufbau bei reinem Zeilenzuwachs – übernimmt 019)
- [x] 019 (Video 15 nach dem Release; Tastatur-Event bewusst App-Muster; Angular-Demo nach dem Release)
- [x] 020 (Blindtest mit fremden Subagenten im Design-Dokument; Lücken B1/B7 als Vorschläge in `TODO.md`)
- [x] 021 (CI-Lauf `test-perf` und erste `linux-ci`-Baseline nach dem nächsten Push; Stufe 2 sperrend ab ~01.12.2026)
- [x] 022 (Release 1.1.110, Branch `feat/spalten-ziehen`)
- [x] 023 (Zielversion 1.1.114, Branch `feat/spaltenfilter`; Video 16 Aufnahme nach dem Release; Demo-Repo entfällt)
- [x] 024 (Zielversion 1.1.115, Branch `feat/cover-grid-tastatur`, Design `024-cover-grid-tastatur.design.md`; Film im Repo `videoserien`, Serie `covergrid`; Demo-Repo und Video entfallen hier)
- [x] 025 (Zielversion 1.1.116, Branch `fix/cover-grid-warnung-demo-paket`, Design `025-cover-grid-warnung-und-demo-paket.design.md`; Website-Minifizierung des Cores offen in `TODO.md`)
- [x] 026 (Branch `test/e2e-playwright`, Design `026-e2e-playwright.design.md`): Etappe 1 (`apps/e2e`, `pnpm test:e2e`,
      `e2e.yml` nicht sperrend), Etappe 2 (`pnpm test:e2e:visual`/`test:e2e:update`, Baselines `macos-local`,
      `pnpm screenshots:training` ersetzt `training-screenshots.mjs`) und Etappe 3 (`pnpm record:video`, Piloten 01 und 16)
      umgesetzt; offen in `TODO.md`: Baselines `linux-ci` (erst nach einem CI-Lauf), „sperrend“-Termine, Videoqualität
- [x] 027 (Zielversion 1.1.117, Branch `feat/cover-grid-volle-breite`, Design `027-cover-grid-volle-breite.design.md`; Showcase `covergrid` und `apps/table-demo` umgestellt; offen nach dem Release: Film `covergrid` und Demo-Repo `cover-grid-demo`, s. `TODO.md`)
- [x] 028 (Zielversion 1.1.119, Branch `fix/press-ohne-mouseup`, kein Design-Dokument – Lösung wie im Prompt empfohlen;
      dasselbe Loch in Row Drag, Fill-Handle und Formel-Zeigemodus mit behoben; Folgepunkte in `TODO.md`)
- [x] 029 (Zielversion 1.1.120, Branch `feat/zellen-beim-scrollen-behalten`, Design `029-zellen-beim-scrollen-behalten.design.md`;
      Stufe 1 (Scrollen) und 1b (Auswahl/Fokus werden an behaltenen Zeilen nachgezeichnet); Stufe 2 (waagerecht je
      Spalte) offen in `TODO.md`; kein Training, kein Video, kein `new-features.ts`-Eintrag)

# Videos – „GuiExpert Table in 60 Sekunden“

Ein Ordner pro Folge: `NN-slug/` mit `script.md` (Drehbuch), `snippet.ts` (Code im Video, ≤ 15 Zeilen, muss
gegen die echte API kompilieren) und einer Aufnahme-Seite (`demo.html`).

Regeln und Episoden-Backlog: siehe `CLAUDE.md` § 10.

**Aufnahme per Befehl** (Prompt 026, Etappe 3): `pnpm build:core`, dann `pnpm record:video <NN-slug>` – spielt
`apps/e2e/recordings/<NN-slug>.rec.ts` ab (Playwright bedient die Aufnahme-Seite wie ein Mensch: sichtbarer Zeiger,
weiche Bewegungen) und schreibt `NN-slug/out/<NN-slug>-portrait.webm` + `.mp4` + `.scenes.json` (git-ignored).
`--landscape` = 1920 × 1080, `--scale <n>` = Zoom. Aufnahmen gibt es bisher für **01** und **16** (Piloten); eine neue
Folge bekommt eine eigene `.rec.ts` nach deren Muster. Details: `apps/e2e/README.md`.

| # | Folge | Status |
|---|---|---|
| 01 | [2 Millionen Zeilen ohne Ruckeln](01-zwei-millionen-zeilen/script.md) | Drehbuch + Demo fertig; Aufnahme nach Merge von `perf/constant-row-height` + `fix/huge-scroll-height` |
| 02 | [Barrierefreie Tabelle in 60 Sekunden](02-barrierefreie-tabelle/script.md) | Drehbuch + Demo fertig; Aufnahme nach Release 1.1.91 (Branch `feat/aria`) mit VoiceOver |
| 03 | [Lade-Spinner und leere Tabelle – ohne Library, nur CSS](03-lade-spinner/script.md) | Drehbuch + Demo fertig; Aufnahme nach Release 1.1.92 (Branch `feat/overlays`) |
| 04 | [Spalten anpassen, neu laden – alles noch da](04-zustand-merken/script.md) | Drehbuch + Demo fertig; Aufnahme nach Release 1.1.92 (Branch `feat/table-state`) |
| 05 | [Zeilennummern wie in Excel – eine Zeile Code](05-zeilennummern/script.md) | Drehbuch + Demo fertig; Aufnahme nach Release 1.1.93 (Branch `feat/row-numbers`) |
| 06 | [Summenzeile in einer Zeile Code](06-summenzeile/script.md) | Drehbuch + Demo fertig; Aufnahme nach Release 1.1.94 (Branch `feat/aggregation`) |
| 07 | [Row Grouping in 60 Sekunden – ohne Enterprise-Lizenz](07-row-grouping/script.md) | Drehbuch + Demo fertig; Aufnahme nach Release 1.1.94 (Branch `feat/row-grouping`) |
| 08 | [Pivot-Tabelle in 60 Sekunden – ohne Enterprise-Lizenz](08-pivot-ohne-enterprise/script.md) | Drehbuch + Demo fertig; Aufnahme nach Release 1.1.94 (Branch `feat/pivot`) |
| 09 | [Zeilen per Drag & Drop sortieren – mit Maus, Touch und Tastatur](09-zeilen-ziehen/script.md) | Drehbuch + Demo fertig; Aufnahme nach Release 1.1.95 (Branch `feat/row-drag`) |
| 10 | [Excel-Feeling ohne Enterprise-Lizenz: Fill-Handle und Änderungen sammeln](10-fill-handle-batch-edit/script.md) | Drehbuch + Demo fertig; Aufnahme nach Release 1.1.96 (Branch `feat/fill-batch`) |
| 11 | [Master/Detail ohne Enterprise-Lizenz](11-master-detail/script.md) | Drehbuch + Demo fertig; Aufnahme nach Release 1.1.97 (Branch `feat/master-detail`) |
| 12 | [Arabisch, Hebräisch: Tabelle von rechts nach links – eine Option](12-rechts-nach-links/script.md) | Drehbuch + Demo fertig; Aufnahme nach Release 1.1.98 (Branch `feat/rtl`) |
| 13 | [Excel im Browser: Formeln, Copy & Paste, Undo – MIT-lizenziert](13-excel-im-browser/script.md) | Drehbuch + Demo fertig; Aufnahme nach Release 1.1.99 (Branches `feat/spreadsheet-*`) |
| 14 | [Angular Signals: die Tabelle als Signal – zoneless in 60 Sekunden](14-angular-signals/script.md) | Drehbuch + Demo-App fertig (`apps/angular-signal-demo`); Aufnahme nach Release 1.1.100 (Branch `feat/angular-signal-table`) |
| 15 | [Live-Log mit 1 Mio. Zeilen: anhängen, Auswahl bleibt, Freeze und Scroll to end](15-live-log/script.md) | Drehbuch + Demo fertig; Aufnahme nach Release 1.1.108 (Branch `feat/live-append`) |
| 16 | [Spaltenfilter & Excel-Werteliste im Header – eine Option (Werteliste bei ag-Grid Enterprise)](16-spaltenfilter/script.md) | Drehbuch + Demo fertig; Aufnahme nach Release 1.1.114 (Branch `feat/spaltenfilter`) |

# 030 – Feedback „erster Eindruck“: Sortieren per Klick, ungültige Filtereingabe, Get-started, Lizenz-Hinweis

> Für eine neue Claude-Sitzung im Mono-Repo. Zuerst `prompts/000-arbeitsweise.md` lesen (Regeln, Phase 10 =
> Release-Block), dann `CLAUDE.md`. **Vier Etappen auf einem Branch** `feat/feedback-erster-eindruck` (von `main`),
> je Etappe eigene Commits. Zielversion: die nächste nach 1.1.121 (in `packages/table/package.json` nachsehen).
>
> Die Entscheidungen unten sind am 20.12.2026 mit Marc abgestimmt (Empfehlung jeweils in Klammern). Phase 1 ist hier
> ein **kurzes** Design-Dokument `prompts/030-feedback-erster-eindruck.design.md` (Bausteintabelle, die Entscheidungen
> mit Begründung, was sich gegenüber diesem Prompt geändert hat) – schreiben und weiterarbeiten.
> **Haltepunkt nur**, wenn die Umsetzung von einer Empfehlung abweichen muss oder ein mit 🛑 markierter Punkt eintritt.
>
> **Commits** je Etappe sind mit diesem Prompt freigegeben (lokal, auf dem Branch). **Kein** Push, kein Versionssprung,
> kein Release, kein Website-Deploy. Jede Code-Änderung am Core folgt der Regel „zuerst ein roter Test“.

## Herkunft

Rückmeldung eines externen Testers zur Website und zu den Demos (Dez. 2026). Sein Fazit: Die Performance beim Scrollen
durch eine Million Zeilen überzeugt – die Demos und der Einstieg sollen der Qualität des Kerns gerecht werden.

1. In den Demos mit Sortierung (Persisted Layout, Order Table, Crypto) bewirkt ein einfacher Klick auf den
   Spaltenkopf nichts. Erst Kapitel 20 der Schulung nennt den Doppelklick. Wer andere Tabellen kennt, hält die
   Sortierung für defekt. Wunsch: ein Hinweis und ein Sortierpfeil beim Überfahren.
2. Spaltenfilter-Demo (`/showcase/columnfilter/run/`): „Seats“ nach einer Zahl gefiltert, dann Buchstaben getippt – die
   Tabelle behält das alte Ergebnis, Feld und Daten passen nicht mehr zusammen. Wunsch: Feld rot, Hinweis, und ein
   Platzhalter, der die Syntax zeigt (statt „Search“).
3. Das React-Beispiel der Startseite und der React-Leitfaden (`/getstarted/react/`) unterscheiden sich in CSS-Import,
   Modell-API und Höhenangabe. Wunsch: Leitfaden beginnt mit dem Beispiel der Startseite, der Rest unter „Alternativen“.
4. Die Startseite betont „kostenlos“, die Lizenzseite hält eine spätere kommerzielle Lizenz offen. Für einen Tech Lead
   ist das ein Risiko, wenn er es erst dort liest. Wunsch: ein klarer Satz auf der Startseite.

## Befund (20.12.2026, gegen 1.1.121 im Quelltext gelesen)

| Punkt | Heute | Stelle |
|---|---|---|
| 1 | Sortiert wird nur im `dblclick`-Zweig. Ein einfacher Klick auf den Kopf tut im Core nichts (Auswahl und Fokus ignorieren Kopf-Klicks, Ausnahmen: „#“-Ecke, Buchstabenzeile). Enter auf der fokussierten Kopfzelle sortiert schon | `mouse-handler.ts` `handleDblClick` (Zweig `areaIdent === "header"`) → `TableScope.onHeaderDblClicked` → `sortByColumn`; `selection-service.ts` Zeile ~108–116; `table-scope.ts` `activateHeaderCell` |
| 1 | Der zweite Klick eines Doppelklicks kehrt in `handleClick` früh zurück (`secondClick && !isClickAction`), nur „Klick-Aktionen“ (Checkbox, Pfeil, Gruppen-Schalter, Trichter) laufen zweimal | `mouse-handler.ts` `handleClick`, `isClickAction` |
| 1 | Für eine **unsortierte** Spalte gibt es kein Symbol-Element: `if (sortState)` ist bei `''` falsch. `SortedOptions.iconPlaceholder` (transparentes „↑“) wird praktisch nie gezeichnet. Das Label bekommt nur mit Symbol Platz (`:has(> .ge-table-sorted-icon-div)`) | `convenience-dom.service.ts` ~428 und `addSortedIcon`; `render-scope.ts` ~3141; `css/table-classes.css` ~197 |
| 2 | `parseFilterInput` liefert `null` für **unvollständig und ungültig**; `commitCellInput` behält dann den aktiven Filter und merkt sich nur den Text (`drafts`). Das war Absicht (kein Springen beim Tippen von `>1` → `>10`), aber nichts zeigt es an | `column-filter/filter-row-service.ts` `commitCellInput`, `parse-filter-input.ts` |
| 2 | Platzhalter der Filterzeile ist für jeden Typ `columnFilterTexts.searchPlaceholder` („Search“); je Spalte gibt es `filter.placeholder`, für alle `filterRow.placeholder`. Das Menü setzt für Datum fest „YYYY-MM-DD“ | `filter-row-service.ts` ~536, `column-filter-options.ts` (`ColumnFilterTexts`), `column-filter-menu-service.ts` ~467 |
| 3 | Startseite: `import "@guiexpert/table/css/main.css"`, `TableFactory.createTableModel({ rows, properties })`, `<div style={{ height: 500 }}>`. Leitfaden: CDN-`<link>`, `headerData`/`bodyData`, `html, body, #root { height: 100% }`, oben ein Stackblitz-Link. Die anderen sechs Leitfäden sind ähnlich gemischt | `apps/webpage-guiexpert/training-examples/home/*` (über `components/home/code-tabs.astro` + `Snippet.astro`), `src/components/getstarted/*.md`, `src/pages/getstarted/*.astro` |
| 4 | Startseite sagt an vier Stellen „MIT“/„free“; der Vorbehalt steht auf `/license/`, `/pricing/` und in allen READMEs, aber nicht auf der Startseite | `src/components/home/hero.astro` (Eyebrow, Trust-Liste), `home/why.astro` (Karte „Free – really“, Vergleichstabelle), `components/license.astro`, `components/pricing.astro` |

## Etappe A – Lizenz-Hinweis auf der Startseite (Website, klein)

Ziel: Wer die Startseite liest, kennt den Vorbehalt, bevor er `/license/` öffnet – ohne neues Versprechen.

- Karte „Free – really“ in `home/why.astro`, Text (Wortlaut abgestimmt, Feinschliff erlaubt, Aussage nicht):
  „Every released version is MIT licensed and stays MIT – also for commercial use. No licence key, no watermark, no
  paid tier for Excel export, range selection or tree tables. A future version may be offered under a dual licence;
  that never affects a version you already use.“ Link „Licence“ bleibt.
- Vergleichstabellen (`home/why.astro` `ROWS`, `pages/training/build-buy-or-guiexpert.astro`,
  `pages/training/checklist.astro`): prüfen, ob „MIT, free – also commercially“ für sich stehen kann; wenn die Karte
  nicht in der Nähe steht, einen kurzen Verweis auf `/license/` ergänzen. Trust-Liste und Eyebrow im Hero bleiben.
- `/license/`: oben eine Zeile „What you can rely on“ mit denselben zwei Aussagen (veröffentlichte Versionen bleiben
  MIT; eine Änderung gilt nur für Versionen nach der Ankündigung). Der Lizenztext und die bestehenden Absätze bleiben
  **unverändert**.
- Regeln: nichts zusagen, was `/license/` nicht schon sagt (keine Fristen, keine „für immer kostenlos“-Aussage über
  künftige Versionen); Wortwahl nach `CLAUDE.md` §8, keine Preise. 🛑 nur, wenn ein Text mehr oder weniger aussagen
  müsste als `/license/`.
- Im Abschlussbericht: alle geänderten Sätze im Wortlaut (vorher → nachher).

## Etappe B – Sortieren per Klick (Core)

### Ziel

Ein einfacher Klick auf den Kopf einer sortierbaren Spalte sortiert – als Vorgabe. Das bisherige Verhalten bleibt per
Option erreichbar. Ein blasser Pfeil beim Überfahren zeigt, dass der Kopf sortiert.

```ts
/** What sorts a column with the mouse. @since 1.1.122 */
export type ColumnSortTrigger = "click" | "doubleClick" | "none";

// TableOptionsIf – optional (additiv), fehlt sie, gilt "click"; TableOptions setzt "click"
columnSortTrigger?: ColumnSortTrigger;
```

Eigene Datei für den Typ (Muster `column-filter/column-filter-type.type.ts`), Export in `src/index.ts`, `@category
Options` bzw. „Sorting & filtering“, JSDoc mit `@example`. Die Schreibweise `doubleClick` folgt `columnAutoWidth.doubleClick`.

### Entscheidungen (Empfehlung in Klammern)

1. **Vorgabe.** (`"click"`. Das ist eine Verhaltensänderung in einem Patch-Release – bewusst: der Fehleindruck entsteht
   beim ersten Kontakt. `"doubleClick"` verhält sich **bit-gleich** zu 1.1.121, `"none"` schaltet nur die Maus ab.)
2. **Was sortiert.** (Linke Taste ohne Strg/⌘/Shift/Alt, kein Ziehen – also ein Klick im Sinn des `MouseHandler` –
   auf die **unterste** Kopfzelle einer Spalte mit `sortable()`, dieselbe Bedingung wie `aria-sort` und
   `activateHeaderCell`. Nicht: Resize-Griff, Trichter, Gruppen-Schalter, Checkbox im Kopf, Sortier-fremde
   `data-ge-action`, Buchstabenzeile des Spreadsheets, „#“-Ecke, Gruppenzellen über mehreren Spalten. Klicks mit
   Modifikator tun nichts – Shift+Klick bleibt für Mehrspalten-Sortierung frei, s. `TODO.md`.)
3. **Doppelklick im Modus `"click"`.** (Zwei Schritte: der zweite Klick sortiert weiter wie bei einer Klick-Aktion –
   asc, dann desc; das `dblclick`-Ereignis sortiert **nicht** ein drittes Mal. `onMouseClicked` kommt wie heute mit
   `clickCount` 1, dann 2.)
4. **Apps mit eigenem Klick-Sortieren** (`mouseClicked` → `tableApi.sortByColumn(...)` – `llms.txt` hat das bisher als
   Ausweg genannt) würden doppelt sortieren. (Erst `onMouseClicked` melden, dann sortieren – und nur, wenn während des
   Meldens **nicht** schon über `sortByColumn` sortiert wurde, z. B. Zähler in `TableScope`. Schützt React, Preact,
   Solid, Svelte, Web Component und Plain TS. Angular und Vue melden Klicks verzögert (`debounceMouseClickDelay`
   150 ms) – dort greift der Schutz nicht: in Release-Notes, `llms.txt` und FAQ `columnSortTrigger: "none"` nennen.
   Wird der Schutz länger als ein paar Zeilen oder macht er Tests unzuverlässig: weglassen, im Design begründen.)
5. **Auswahl beim Sortieren.** (Wie der Doppelklick heute: `clearSelection()` vor dem Sortieren. Nicht ändern.)
6. **Tastatur.** (Enter auf der fokussierten Kopfzelle sortiert in allen drei Modi, `sortByColumn` ebenso.)
7. **Hover-Hinweis.** (Eigenes Element, z. B. `ge-table-sort-hint-div`, `aria-hidden`, in der untersten Kopfzelle
   jeder sortierbaren, **unsortierten** Spalte, wenn `sortIconVisible` es erlaubt und der Modus nicht `"none"` ist.
   Inhalt: das Symbol des nächsten Zustands (erster Eintrag aus `sortStatesOrder ?? sortOrder` → `iconAsc`/`iconDesc`
   der `sortedOptions`). Unsichtbar, sichtbar bei `:hover` der Kopfzelle; kein reservierter Platz, es überdeckt beim
   Hover das Ende des Labels mit dem Kopf-Hintergrund – so ändert sich unsortiert **kein** Layout und keine
   Bild-Baseline. Sichtbarkeit über eine Variable, z. B. `--ge-table-sort-hint-opacity`, light und dark; RTL über
   `dom.setStyle` wie `addSortedIcon`. Im Modus `"click"` zusätzlich `cursor: pointer` auf sortierbaren Kopfzellen.
   Die vorhandene `iconPlaceholder`-Option nicht umdeuten.)

### Stellen im Code

- `mouse-handler.ts`: `handleClick` (früher Rücksprung beim zweiten Klick, `isClickAction`, Reihenfolge mit
  `publishGeMouseEvent`), `handleDblClick` (Kopf-Zweig nur noch im Modus `"doubleClick"`), `checkLostClick` /
  `prepareLostDblClickCheck` (Klick trotz Render: auch dieser Weg muss genau einmal sortieren), `releaseMouse`
  (verlorener Druck sortiert nicht).
- `table-scope.ts`: `onHeaderDblClicked`, `sortByColumn`, Spalten-Zug (`beginColumnDrag`, `clickMoveTolerance`).
- `convenience-dom.service.ts`, `render-scope.ts`, `css/table-classes.css`, `css/table-color-vars.css`, Website-Kopie
  `apps/webpage-guiexpert/src/styles/ge-table.css`.
- `data/options/table-options.if.ts` (auch die Tabelle im Kopfkommentar), `table-options.ts`.

### Tests (zuerst rot)

Neue Dateien `column-sort-trigger.browser.spec.ts` und `column-sort-trigger.realmouse.browser.spec.ts` (echte Maus,
ltr und rtl, läuft auch in WebKit). Alles mit der Vorgabe, wo nicht anders gesagt.

1. Klick auf einen sortierbaren Kopf: asc, Symbol, `aria-sort`, Ansage; genau ein `doSort`, ein Render, ein
   `onMouseClicked` (`clickCount` 1). Zweiter, später Klick: desc. Mit `sortOrder: ["asc", "desc", ""]` der dritte:
   unsortiert.
2. Echter Doppelklick: asc, dann desc – zwei Sortierläufe, kein dritter durch `dblclick`.
3. `"doubleClick"`: Klick tut nichts, Doppelklick sortiert einmal. `"none"`: weder noch; Enter auf der Kopfzelle und
   `sortByColumn` sortieren weiter.
4. Nicht sortierbare Spalte, Zeilennummern-Spalte, „#“-Ecke, Buchstabenzeile, Gruppenzelle: kein Sortieren, kein
   Zeiger-Cursor, kein Hinweis-Element.
5. Klick auf Resize-Griff, Trichter, Gruppen-Schalter: deren Aktion, kein Sortieren. Doppelklick auf den Griff passt
   weiter die Breite an und sortiert nicht (bestehende Tests bleiben grün).
6. Ziehen (echte Maus): Spalte verschieben und woanders bzw. am Ausgangsplatz loslassen, Breite ziehen → kein
   Sortieren. Druck, Zittern unter 4 px, Loslassen → sortiert.
7. Klick mit Shift, Strg/⌘ (Helfer aus `test-utils/platform.ts`, beide Plattformen), Alt; rechte und mittlere Taste:
   kein Sortieren.
8. Schutz aus Entscheidung 4: Listener sortiert in `onMouseClicked` dieselbe Spalte → insgesamt ein Sortierlauf.
9. Klick trotz Render: `mousedown` auf dem Kopf → `repaintHard()` → `mouseup` → genau ein Sortierlauf.
   `tableApi.releaseMouse()` zwischen Drücken und Loslassen → keiner.
10. Baum, Row Grouping, Pivot (Wertspalte): der Klick sortiert wie bisher der Doppelklick. Loading-Overlay: wie der
    Doppelklick heute (festhalten).
11. Hinweis-Element: nur wie in Entscheidung 7, `aria-hidden`, `axeViolations(host)` leer, Label-Breite der
    unsortierten Kopfzelle unverändert gegenüber `"none"`; nach dem Sortieren ersetzt das echte Symbol den Hinweis.
12. Zustand: nach dem Klick ein `onStateChanged` mit `sort`; `autoRestoreSortingState` stellt ihn her.
13. Invariante in `perf-invariants.browser.spec.ts`: ein Kopf-Klick = ein Sortierlauf + ein Render.
14. Wrapper-Smoke in React und Web Component: Klick auf den Kopf sortiert (`packages/table/test-utils/wrapper-test-utils.ts`).

**Bestehende Specs:** Eine grobe Suche (`grep -rn "dblclick\|double click" packages/table/src --include='*.spec.ts' |
grep -i "header\|sort"`) findet rund 40 Stellen in 15 Dateien (am meisten in `mouse-handler.browser.spec.ts`,
`area-model-tree.browser.spec.ts`, `calculated-columns.browser.spec.ts`). Tests, die das **alte** Verhalten festhalten,
bekommen ausdrücklich `columnSortTrigger: "doubleClick"` und bleiben sonst unverändert; alle anderen sortieren per
Klick. Die Vorgabe **nicht** zentral in `mountTable` überschreiben – sie muss so getestet sein, wie sie ausgeliefert
wird. Danach `test:browser`, `test:browser:scrollbars`, `test:browser:webkit`.

### Doku, Demos, Website

Suche: `grep -rn -i "double.click\|doppelklick" llms.txt instructions.md packages/*/README.md packages/angular-table/instructions.md
packages/table/src apps/webpage-guiexpert/src apps/table-demo videos CLAUDE.md` – jede Stelle, die das **Sortieren**
meint, anpassen (Editor, Kachel öffnen, Griff bleiben Doppelklick).

- JSDoc: `TableOptionsIf.sortOrder` und das Beispiel mit „Double click a header to sort.“, `ColumnDefIf.sortable` /
  `sortStatesOrder`, `ColumnDef.create`, `AreaModel.doSort`, `TableApi.sortByColumn`, `AriaTextsIf.sorted`,
  `TableScope.onHeaderDblClicked`. `docs:check`, `typedoc:website`.
- `llms.txt` (Root): R3, das Sortier-Rezept („The header sorts on double click“), Pitfall „Single click on the header
  does not sort“ → neu: eigener Klick-Handler mit `sortByColumn` sortiert doppelt → Handler entfernen oder `"none"`.
  `pnpm check:llms`.
- `instructions.md`: Abschnitt Sortieren, Pivot/Row Grouping („a double click on a value header sorts“), FAQ 6.26
  („How do I sort on double click again / switch click sorting off?“), Optionen-Tabelle. `packages/table/README.md`
  „Quick answers“.
- Training: Kapitel `sorting` (Überschrift mit `id="dblclick"`: Text auf Klick umstellen, die alte id als Anker
  behalten), Demo-Bildunterschriften, `training/demos/sorting.ts`, `chapters.ts`, dazu die Kapitel aus der Suche
  (`table-options`, `persist-state`, `row-grouping`, `pivot-tables`, `tree-table`, `checklist`). `check:training`.
- Website: `components/showcase/order/info.md` („A double click on a header …“), `components/doc/doc.astro`
  (`OPTION_GROUPS`), Showcases `state`, `order`, `crypto` im Browser prüfen (ein Klick sortiert, Pfeil beim
  Überfahren, light und dark). Ein eigener Hinweistext über den Tabellen ist dann nicht nötig. Kein Eintrag in
  `new-features.ts` (Verhaltensänderung, kein Feature) – dafür ein Satz in `TODO.md` „Für die Release-Notes“:
  „Breaking-ish: column headers sort on a single click; `columnSortTrigger: "doubleClick"` restores the old
  behaviour, `"none"` leaves sorting to your own click handler.“
- `CLAUDE.md` §3.6 („Sortierung“), §3.7 (Optionenliste), §6 (Zahlen der Specs).
- `apps/angular-table-demo` (Demo `sorting/headerdblclick`) nutzt die npm-Pakete: nach dem Release, Eintrag in `TODO.md`.
- Videos: Skripte unter `videos/*/script.md` nach „Doppelklick“ durchsuchen und anpassen; Aufnahmen
  (`apps/e2e/recordings/*.rec.ts`) klicken heute keinen Kopf doppelt – trotzdem `pnpm record:video` der beiden
  Piloten nur, wenn sich ihr Ablauf ändert.

## Etappe C – Filterzeile: ungültige Eingabe sichtbar, Platzhalter je Typ (Core)

### Ziel

Text, der kein gültiger Filter ist, wird als solcher gezeigt. Die Tabelle behält den letzten gültigen Filter (kein
Springen beim Tippen), aber Feld und Daten widersprechen sich nicht mehr stumm.

### Entscheidungen (Empfehlung in Klammern)

1. **Was die Tabelle zeigt.** (Wie heute: der letzte gültige Filter bleibt. Verworfen: Filter löschen – die Tabelle
   springt beim Tippen auf alle Zeilen; null Treffer – falsch für halb Getipptes.)
2. **Wann das Feld rot wird.** (Wenn der entprellte Commit, Enter oder `focusout` `null` bekommt – nie je
   Tastendruck. Unvollständig (`>`, `10..`) und ungültig (`abc` in einer Zahlspalte) zeigen denselben Zustand „nicht
   angewendet“; `parseFilterInput` bleibt in Signatur und Ergebnis unverändert.)
3. **Wie.** (Klasse `ge-table-filter-input-invalid` am Input – roter Rahmen aus den vorhandenen
   `--ge-table-cell-invalid-*` oder eigenen `--ge-table-filter-input-invalid-*`, light und dark –, `aria-invalid="true"`,
   ein **sichtbarer** Hinweis unter dem Feld, solange es fokussiert und ungültig ist (`role="tooltip"`,
   `aria-describedby`, Text über `textContent`), dazu `title` und **eine** Ansage über `tableScope.announce()` beim
   Wechsel in den Zustand. `axeViolations(host)` bleibt leer; lässt sich der sichtbare Hinweis nicht ohne axe-Fund
   bauen, dann nur `title` + Ansage und das im Design begründen.)
4. **Zustand ist abgeleitet.** (Ungültig = es gibt einen Entwurf (`drafts`), der für den Spaltentyp nicht parst. Die
   Filterzellen werden beim waagerechten Scrollen neu gebaut – der Zustand muss danach wieder stimmen, ohne eigenes
   Flag. Leeres Feld, gültiger Text, Escape, „×“, `setColumnFilter` von außen, `applyState`: Zustand weg.)
5. **Texte.** (Neue **optionale** Member in `ColumnFilterTextsIf`, englische Vorgaben in `ColumnFilterTexts`,
   `create()` reicht sie durch: `numberPlaceholder` „>100, 10..20“, `datePlaceholder` „2026-03, >2026-01-01“,
   `invalidNumber` „Not a number filter – try 100, >100, 10..20“, `invalidDate` „Not a date filter – try 2026-03,
   >2026-01-01, 2026-01..2026-06“, `invalidText` „Incomplete filter – try abc, =abc, ^abc, abc$“. Dem Hinweis folgt,
   wenn ein Filter aktiv ist, der noch angewendete Filter in der Schreibweise von `formatFilterCondition`.)
6. **Platzhalter-Reihenfolge.** (`ColumnDef.filter.placeholder` → `filterRow.placeholder` (wie heute für alle Typen)
   → Text je Typ aus Entscheidung 5 → `searchPlaceholder`. Der Typ kommt aus `getColumnFilterType` (gecacht) – die
   Ermittlung darf nicht je Render laufen. Das Filter-**Menü** bleibt, wie es ist.)

### Tests (zuerst rot)

`column-filter/filter-row.browser.spec.ts` erweitern, DOM-freie Teile (Platzhalter- und Hinweiswahl) als Unit-Spec.

1. Zahlspalte: `>5` filtert. Dann `abc`: nach der Entprellung Klasse, `aria-invalid`, Hinweistext mit dem noch
   aktiven Filter; `getColumnFilters()` und Zeilenzahl unverändert, **kein** `onFilterChanged`, kein Render des Body.
2. Korrektur auf `>7`: Zustand weg, Filter angewendet, ein `onFilterChanged`. Feld leeren: Filter weg, Zustand weg.
3. Unvollständig (`>`, `10..`): derselbe Zustand, aber erst nach der Entprellung – direkt nach dem Tastendruck nicht.
4. Enter und `focusout` mit ungültigem Text: sofort. Escape und „×“: Feld leer, Zustand weg.
5. Neuaufbau der Zelle (waagerecht weg- und zurückscrollen, `repaintHard()`): Text und Zustand sind wieder da.
6. `setColumnFilter` über die API, während das Feld ungültig ist: Feld zeigt den neuen Filter, Zustand weg.
   `applyState` mit Filtern: Felder gültig. Wertelisten-Filter (Feld schreibgeschützt): nie ungültig.
7. Datumsspalte und Textspalte (`=` ohne Wert) mit ihren Texten; Boolean-Auswahl kann nicht ungültig sein.
8. Platzhalter: je Typ, und jede Stufe der Reihenfolge aus Entscheidung 6; `filterRow.placeholder` gesetzt =
   Verhalten wie 1.1.121.
9. HTML-Injection: `columnFilterTexts.invalidNumber = '<img src="x" onerror=…>'` → kein `img`, Text sichtbar.
10. `axeViolations(host)` leer mit sichtbarem Hinweis; ltr und rtl (`describe.each(DIRECTIONS)`).
11. Invariante: ungültiger Text = 0 Filterläufe, 0 Body-Renders (`perf-invariants` oder Feature-Spec).

### Doku, Demos, Website

- CSS in `css/table-column-filter.css` + Variablen in `table-color-vars.css`, Kopie in der Website
  (`src/styles/ge-table.css`).
- `instructions.md` 6.28, `llms.txt` (Spaltenfilter-Rezept + Pitfall „typed text is not applied“), FAQ 6.26, JSDoc der
  neuen Texte, `CLAUDE.md` §3.6 „Spaltenfilter“.
- Showcase `columnfilter` und `apps/table-demo/column-filter.html`: im Browser den Fall des Testers nachstellen
  („Seats“ `>50`, dann Buchstaben). Der Hinweistext über der Tabelle bleibt.
- Die neuen Platzhalter ändern Bilder: `pnpm test:e2e:build`, `pnpm test:e2e:visual` (Showcase `columnfilter`), Diff
  ansehen, `pnpm test:e2e:update` für `macos-local`; die `linux-ci`-Baselines entstehen über den Workflow `e2e.yml`
  (`update_baselines`) – in `TODO.md` und im Abschlussbericht nennen. Poster der betroffenen Training-Demos:
  `pnpm screenshots:training -g "poster filtering"` (Namen in `apps/e2e/training-demos.ts` nachsehen).
- Video 16 (`videos/16-spaltenfilter/`) zeigt die Filterzeile: Neuaufnahme erst nach dem Release, Eintrag in `TODO.md`.

## Etappe D – Get-started-Seiten (Website)

Ziel: Startseite und Leitfaden zeigen **denselben** ersten Code – aus derselben Datei, damit sie nicht wieder
auseinanderlaufen. Gilt für alle sieben Leitfäden (`angular`, `plainjs`, `preact`, `react`, `svelte`, `vue`,
`webcomponent`), nicht nur React.

- Die Leitfäden sind Markdown (`src/components/getstarted/<fw>.md`, eingebunden in `src/pages/getstarted/<fw>.astro`)
  und können `<Snippet>` nicht nutzen. (Auf `.astro` umstellen und `<Snippet file="examples/home/…">` verwenden, wie
  `home/code-tabs.astro`. **Keine** neue Abhängigkeit wie `@astrojs/mdx` – Lockfile-Fallen in `CLAUDE.md` §2.)
- Aufbau jeder Seite: (1) Install – derselbe Befehl wie im Tab der Startseite, am besten aus einer gemeinsamen
  Liste mit `code-tabs.astro`; (2) die Komponente = die Datei der Startseite; (3) „The container needs a height“ – ein
  Satz, warum; (4) Next steps: Training-Kapitel des Frameworks, Showcases, `/doc/`; (5) **Alternatives**: CSS per
  CDN-`<link>` oder aus `node_modules`, Daten als Arrays (`headerData`/`bodyData`), Tabelle über die ganze Seite
  (`html, body, #root { height: 100% }`), Stackblitz.
- Zuordnung: React → `home/react.tsx`, Angular → `home/angular.ts`, Vue → `home/vue.vue`, Svelte →
  `home/svelte.svelte`, Web Component → `home/web-component.ts`, Plain JS → `home/typescript.ts`. **Preact** hat kein
  Startseiten-Beispiel: `training-examples/home/preact.tsx` nach dem Muster von React anlegen (nur Anzeige; wie die
  anderen geprüft wurden, steht in `training-examples/README.md`).
- Angular: der Leitfaden beginnt mit dem Beispiel der Startseite; die Signal-Komponente (Angular 22+) nur als Verweis
  auf `/training/angular/#signals`.
- Stackblitz-Links (stehen heute ganz oben): je Link prüfen, ob er lädt und welche Paketversion er nutzt (Browser).
  Aktuelle Links nach „Alternatives“; veraltete oder tote entfernen und im Abschlussbericht auflisten – die
  Stackblitz-Projekte selbst kann nur Marc aktualisieren.
- Übersicht `src/pages/getstarted.astro` und die Links der Tabs („React guide →“) prüfen.
- READMEs der Pakete (`packages/*/README.md`, gehen mit dem Release nach npm) und `instructions.md` §1–4: den ersten
  Code mit der Startseite vergleichen (CSS-Import, Modell-API, Höhe). Reine Textangleichungen machen, eigener Commit;
  alles Größere nur auflisten.
- Prüfen: `pnpm build:webpage-guiexpert` (Link-Prüfungen), `pnpm test:e2e:website` (Top-Level-Seiten laufen im
  Smoke-Test mit), Seiten in light und dark ansehen. Astro-Fallen aus `CLAUDE.md` §2 (kein `//` in `<style>`,
  `compressHTML: false` ist Absicht).

## Nicht Teil dieses Prompts

- Mehrspalten-Sortierung per Shift+Klick (steht in `TODO.md`; der Klick mit Modifikator bleibt dafür frei).
- Ein Sortier-Menü im Kopf, Sortieren über das Filter-Menü.
- Umbau von `parseFilterInput` (z. B. getrennte Ergebnisse für „unvollständig“ und „ungültig“) und des Filter-Menüs.
- Neue Zusagen zur Lizenz, Änderungen am Lizenztext, Preise.
- Aktualisieren der Stackblitz-Projekte, Neuaufnahme von Videos, Angular-Demo (npm-Pakete) – nach dem Release.

## Reihenfolge und Commits

A (Minuten) → B → C → D. B und C sind unabhängig voneinander; D braucht nichts aus B/C. Nach jeder Etappe: die für
sie genannten Prüfungen grün, dann committen (`feat(table): …`, `docs(website): …`), kurze Zeile zum Stand im
Design-Dokument („Fortschritt“) – so kann eine weitere Sitzung dort weitermachen. Am Ende Phase 10 aus
`000-arbeitsweise.md` vollständig, dazu `pnpm test:e2e:build && pnpm test:e2e` und `pnpm test:e2e:visual`.

Schwerpunkte für das Abschluss-Review durch einen Agenten, der den Code nicht geschrieben hat:

- `MouseHandler`: jeder Weg vom Druck zum Klick sortiert genau einmal oder gar nicht (zweiter Klick, `dblclick`,
  verlorener Klick nach Render, verlorener Druck, Ziehen, Griff, Modifikator) – in allen drei Modi, ltr und rtl.
- Keine Stelle in Doku, Training, Website und JSDoc behauptet noch „sortiert per Doppelklick“ ohne die Option.
- Filterzeile: Zustand nach Neuaufbau der Zelle, nach API-Änderungen und nach `applyState`; keine Daten in `innerHTML`.
- Lizenz-Sätze sagen nicht mehr als `/license/`.

## Fertig, wenn

- [x] Design-Dokument mit den Entscheidungen und einem Abschnitt „Fortschritt“
- [x] A: Startseite, `/license/`, Vergleichstabellen; geänderte Sätze im Abschlussbericht
- [x] B: Tests 1–14 erst rot, dann grün; bestehende Specs angepasst (alte Fälle mit `"doubleClick"`); Export-Snapshot
      nur Zugänge; Doku, Training, Showcases, `CLAUDE.md`, Release-Notiz in `TODO.md`
- [x] C: Tests 1–11 erst rot, dann grün; CSS auch in der Website-Kopie; Baselines `macos-local` und Poster erneuert,
      `linux-ci` in `TODO.md`
- [x] D: sieben Leitfäden auf dem Startseiten-Beispiel, „Alternatives“, Stackblitz-Liste, READMEs verglichen
- [x] Phase 10 grün (inkl. `test:browser:scrollbars`, `test:browser:webkit`, `test:e2e`, `test:e2e:visual`);
      Zeile und Status in `prompts/README.md` auf „umgesetzt“ mit Branch und Zielversion
- [x] Abschlussbericht mit dem Merge- und Release-Block (Phase 10) – ausführen tut ihn Marc

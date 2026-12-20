# 030 – Feedback „erster Eindruck“: Design

> Kurzes Design-Dokument zu `prompts/030-feedback-erster-eindruck.md`. Die Entscheidungen des Prompts sind am
> 20.12.2026 mit Marc abgestimmt; hier steht, wie sie umgesetzt werden und wo die Umsetzung den Prompt präzisiert.
> Branch `feat/feedback-erster-eindruck`, Zielversion **1.1.122**.

## Bausteine

| Baustein | Wofür | Stand |
|---|---|---|
| `MouseHandler.handleClick` / `handleDblClick` | Klick auf den Kopf → Sortieren | **erweitern**: neuer Zweig „Sortier-Klick“ (nach dem Melden des Klicks); `dblclick`-Zweig des Kopfes nur noch im Modus `"doubleClick"` |
| `MouseHandler.checkLostClick` (Klick trotz Render) | derselbe Weg, `cell` statt Ziel-Element | passt: `handleClick(evt, target, cell)` entscheidet über `cell` |
| `MouseHandler.releaseMouse`, `onMouseMove` | verlorener Druck / Ziehen sortiert nicht | **erweitern**: Merker `pressSpoiled` (Bewegung > `clickMoveTolerance` oder Druck verloren), gilt für den Klick dieses Drucks |
| `TableScope.sortByColumn` | sortiert, Symbol, Zustand, Ansage | passt; **neu** Zähler `sortRequestCount` (Schutz, Entscheidung B4) |
| `TableScope.onHeaderDblClicked` | alter Weg | bleibt unverändert (Modus `"doubleClick"` bit-gleich) |
| `RenderScope.applyCellAria` (Bedingung für `aria-sort`) | „unterste Kopfzelle einer sortierbaren Spalte“ | dieselbe Bedingung neu als `RenderScope.isSortHeaderCell(row, col)` für Klick, Hinweis, Cursor (zusätzlich: keine Buchstabenzeile). `applyCellAria` selbst bleibt unverändert – `aria-sort` und Enter gelten dort weiter wie in 1.1.121 |
| `ConvenienceDomService.addColumnDiv` / `addSortedIcon` | Sortier-Symbol | **erweitern**: `sortHint` → `addSortHint` (eigenes Element), `iconPlaceholder` bleibt unberührt |
| `TableOptionsIf` / `TableOptions` | Option | **additiv**: `columnSortTrigger?: ColumnSortTrigger` (eigene Datei `column-sort-trigger.type.ts`) |
| `FilterRowService` (`drafts`, `timers`, `commitCellInput`) | ungültige Eingabe | **erweitern**: abgeleiteter Zustand, Klasse, `aria-invalid`, `title`, Hinweis, Ansage |
| `FilterPopupShell` (Popover außerhalb des `role="grid"`) | Muster für den sichtbaren Hinweis | Muster übernommen in kleiner Klasse `FilterInputHint` (intern) |
| `ColumnFilterTextsIf` / `ColumnFilterTexts` | Texte | **additiv**: fünf optionale Member |
| `getColumnPlaceholder` (in `filter-row-service.ts`) | Platzhalter | **herausziehen** DOM-frei nach `filter-row-texts.ts` (+ Hinweiswahl), Unit-Spec |
| `Snippet.astro`, `home/code-tabs.astro` | Get-started aus derselben Datei | passt; Leitfäden werden `.astro`-Komponenten, Install-Befehle in gemeinsamer Liste |

Breaking Changes: keine API verschwindet. **Verhaltensänderung** (bewusst, Entscheidung B1): ein einfacher Klick auf
einen sortierbaren Kopf sortiert. Export-Snapshot: nur Zugänge (`ColumnSortTrigger`).

## Etappe A – Lizenz-Hinweis

Wie im Prompt. Karte „Free – really“ mit dem abgestimmten Wortlaut; `/license/` bekommt oben „What you can rely on“
(zwei Aussagen, die die Seite schon macht); Vergleichstabellen bekommen einen Verweis auf `/license/`, wo die Karte
nicht daneben steht. Lizenztext und bestehende Absätze unverändert.

## Etappe B – Sortieren per Klick

Entscheidungen 1–7 des Prompts gelten unverändert. Umsetzung:

- **Sortier-Klick** (`MouseHandler.getSortClickColumn`): Modus `"click"`, `button === 0`, kein Strg/⌘/Shift/Alt, der
  Druck ist nicht „verdorben“ (`pressSpoiled`), Ziel liegt in einer Kopfzelle, die `isSortHeaderCell(row, col)`
  erfüllt, Aktion des Ziels ist leer oder `drag-column` (also nicht Griff, Trichter, Gruppen-Schalter,
  Auf-/Zuklappen), kein Formularelement/Button/Link eines Kopf-Renderers (`isInteractiveCellElement`).
  Die Zelle wird **vor** dem Melden gelesen (der Listener der App darf rendern).
- **`isSortHeaderCell(row, col)`**: `row + rowspan ≥ Kopfzeilen`, `colspan === 1`, `columnDef.sortable?.()`, keine
  Buchstabenzeile (`isColumnLetterRow`). Zeilennummern- und Checkbox-Spalte sind nicht sortierbar → nie.
- **Reihenfolge je Klick**: Aktionen/Fokus wie heute → `onMouseClicked` melden (`clickCount` 1 bzw. 2) → wenn während
  des Meldens kein `sortByColumn` lief (`sortRequestCount` unverändert) und die Tabelle noch lebt:
  `clearSelection()` + `sortByColumn(col)`. Der zweite Klick eines Doppelklicks geht denselben Weg (asc, dann desc);
  `handleDblClick` sortiert im Modus `"click"` nicht.
- **Kein `preventDefault`/`stopPropagation` am `click`** (Präzisierung): der alte `dblclick`-Weg hält das Ereignis an,
  ein einfacher Klick auf den Kopf soll für die Seite ein normaler Klick bleiben (Menüs der App schließen bei Klick
  außerhalb). Im Modus `"doubleClick"` bleibt es beim Anhalten des `dblclick` (bit-gleich).
- **`pressSpoiled`**: `false` bei `mousedown`; `true`, sobald sich die Maus bei gedrückter Taste weiter als
  `clickMoveTolerance` (4 px) vom Druckpunkt entfernt hat (auch wenn sie zurückkehrt) oder der Druck über
  `releaseMouse()` endet. Der Klick dieses Drucks liest und löscht den Merker; ohne Klick löscht ihn ein
  `setTimeout(0)` nach dem `mouseup` (ein späteres `element.click()` sortiert wieder).
- **Schutz B4**: `TableScope.sortRequestCount++` am Anfang von `sortByColumn` – vier Zeilen, bleibt. Angular und Vue
  melden Klicks verzögert: dort `columnSortTrigger: "none"` (Release-Notes, `llms.txt`, FAQ).
- **Hinweis-Element** `ge-table-sort-hint-div` (`aria-hidden`, `pointer-events: none`, absolut am Ende der Zelle wie
  das Symbol) mit innerem `span.ge-table-sort-hint-icon` (Symbol des ersten Zustands aus
  `sortStatesOrder ?? sortOrder`; ist der `""`, kein Hinweis). Unsichtbar (`visibility: hidden`), sichtbar bei
  `:hover` der Kopfzelle; Deckkraft des Symbols `--ge-table-sort-hint-opacity` (light und dark). Nur wenn
  `isSortHeaderCell`, Spalte unsortiert, `sortIconVisible` erlaubt, Modus ≠ `"none"`.
  **Präzisierung gegenüber dem Prompt** („überdeckt das Ende des Labels mit dem Kopf-Hintergrund“): der
  Kopf-Hintergrund ist im hellen Thema halbtransparent und die Hover-Spalte liegt hinter der Zelle – ein Kasten in
  Kopffarbe war im Browser als grauer Fleck auf der blauen Hover-Spalte zu sehen. Stattdessen blendet eine
  **Maske** das Ende des Labels beim Hover aus (`mask-image` an `.ge-table-label`, RTL gespiegelt, neben dem
  Trichter um 28 px versetzt). Wirkung wie abgestimmt: kein reservierter Platz, kein Layout-Wechsel.
- **Cursor**: Klasse `ge-table-header-sort-click` an sortierbaren Kopfzellen im Modus `"click"` → `cursor: pointer`.

## Etappe C – Filterzeile

Entscheidungen 1–6 des Prompts gelten. Umsetzung:

- **Abgeleiteter Zustand**: nach einem Commit mit `null` bleibt der Text in `drafts`; ein gültiger Commit, Escape,
  „×“ und jede Änderung von außen löschen ihn. Also: *ungültig = Entwurf vorhanden und kein Entprell-Timer offen*.
  Kein eigenes Flag; nach Neuaufbau der Zelle wird derselbe Ausdruck ausgewertet.
- **Während des Tippens** bleibt ein schon roter Zustand stehen, bis der nächste Commit entscheidet (kein Flackern);
  ein noch nicht roter wird erst mit dem Commit rot.
- **`focusout`** (Präzisierung): wertet den Zustand sofort aus (roter Rahmen ohne Warten), **wendet aber keinen Filter
  an** – ein Filterlauf im `focusout` würde zwischen `mousedown` und `mouseup` eines Klicks in den Body rendern. Ein
  gültiger Text wird wie heute vom Timer angewendet.
- **Sichtbarer Hinweis**: `FilterInputHint` – ein Element je Tabelle, `role="tooltip"`, `popover="manual"`, gemountet
  wie `FilterPopupShell` (Vollbild-Element / ShadowRoot / `document.body`), also **nicht** im `role="grid"` und nicht
  von `overflow` beschnitten; Lage unter dem Feld (`position: fixed`, bei jedem `update()` nachgeführt), Text über
  `textContent`. Das Feld bekommt `aria-describedby`, `aria-invalid`, `title`. Sichtbar nur, solange das Feld
  fokussiert und ungültig ist. Ansage einmal beim Wechsel (nur aus dem Commit-Weg, nicht beim Neuaufbau).
- **Text des Hinweises** (DOM-frei `getInvalidFilterText`): Text je Typ, dahinter – wenn ein Filter aktiv ist –
  „Still applied: <formatFilterCondition>“ (neuer Text `stillApplied(filterText)`, sechster optionaler Member; nötig,
  weil der Satzteil sonst nicht übersetzbar wäre).
- **Platzhalter** (DOM-frei `getFilterPlaceholder`): `ColumnDef.filter.placeholder` → `filterRow.placeholder` →
  Text je Typ → `searchPlaceholder`. Typ aus `getColumnFilterType` (gecacht), nur beim Bau der Zelle.
- **Abweichung vom Prompt – Boolean** („Boolean-Auswahl kann nicht ungültig sein“): die Filterzeile hat für
  Boolean-Spalten **kein Select**, sondern ein Textfeld (`true`/`false`/`yes`/`no` …; die Doku behauptete ein
  „tri-state select“ – korrigiert). `maybe` ist dort also ungültig. Darum zwei weitere optionale Texte:
  `booleanPlaceholder` („true, false“) und `invalidBoolean` („Not a yes/no filter – try true, false, yes, no“).
- **`aria-describedby`** zeigt nur auf den Hinweis, solange er den Text **dieses** Feldes zeigt (ein Element je
  Tabelle; ein verstecktes, referenziertes Element würde sonst den Text eines anderen Feldes beschreiben). Der
  `title` trägt die Beschreibung immer.

## Etappe D – Get-started

Wie im Prompt: sieben Leitfäden als `.astro` mit `<Snippet file="examples/home/…">`, gemeinsame Install-Liste
(`src/components/home/install-commands.ts`), `training-examples/home/preact.tsx` neu. Aufbau: Install → Komponente →
Höhe → Next steps → Alternatives.

## Website, Training, Demo-Repo, Video

Kein neues Showcase, kein neues Kapitel, kein Eintrag in `new-features.ts`, keine neue Videofolge (Prompt). Training:
Kapitel `sorting` und die Nachbarn textlich auf Klick umstellen. Demo-Repo unberührt.

## Fortschritt

- 20.12.2026: Design geschrieben, Branch angelegt.
- 20.12.2026: **Etappe A fertig** (Commit „docs(website): the home page says what the licence reserves“).
- 20.12.2026: **Etappe B fertig**: Option, Klick-Zweig, Hinweis, Cursor; neue Specs
  `column-sort-trigger.browser.spec.ts` (58 Tests) und `column-sort-trigger.realmouse.browser.spec.ts` (26, auch
  WebKit), Invariante, Wrapper-Smoke (React, Web Component); 9 bestehende Tests angepasst (alte Fälle mit
  `"doubleClick"`); Doku, Training, Showcase-Texte, Videoskripte, `CLAUDE.md`, `TODO.md`. Offen bis Phase 10:
  Website-Build, E2E, Bild-Baselines.
- 20.12.2026: **Etappe C fertig**: `filter-row-texts.ts` (+ Unit-Spec, 16 Tests), `FilterInputHint`,
  `refreshInvalidState`/`syncHint` im `FilterRowService`; 28 neue Browser-Tests in `filter-row.browser.spec.ts`
  (ltr + rtl); CSS + Website-Kopie; Doku, FAQ, `CLAUDE.md`, `TODO.md`. Im Browser nachgestellt (Showcase
  `columnfilter`: „Seats“ `>50`, dann `abc` → rot, Hinweis, 111.457 Zeilen bleiben). Baselines `macos-local` und
  Poster kommen mit dem E2E-Build nach Etappe D (ein Build für beides).
- 20.12.2026: **Etappe D fertig**: `components/home/framework-examples.ts` (eine Liste für Startseiten-Tabs und
  Leitfäden), `components/getstarted/guide.astro` + `alternatives.astro`, sieben Seiten
  `pages/getstarted/<fw>.astro`; die Markdown-Leitfäden und `GetStartedLayout.astro` sind entfernt;
  `training-examples/home/preact.tsx` (mit `tsc` geprüft) und `orders.ts` neu. Alle sieben Stackblitz-Links waren
  veraltet (1.0.x) oder tot (Svelte: 404) → entfernt, Liste in `TODO.md`. READMEs: nur Verweis auf den Leitfaden und
  Tippfehler (fehlendes Komma, „react project“ in Vue/Solid), der Rest ist in `TODO.md` aufgelistet.
- 20.12.2026: **Phase 10 und Review** (Agent, der den Code nicht geschrieben hat). Behoben, je mit rotem Test:
  (1) ein Filter in einer anderen Spalte überschrieb den Text eines roten Feldes mit dem angewendeten Filter – das
  Feld blieb rot; (2) `clearColumnFilters()` / derselbe Filter noch einmal / `applyState` ohne Änderung beendeten den
  roten Zustand nicht (`commitFilters` kehrte vor dem Abgleich zurück); (3) lag die Tabelle in einem
  `contenteditable`- oder `<a href>`-Vorfahren, sortierte kein Klick; (4) eine zweite Maustaste während eines Zugs
  machte ihn wieder zum Klick; (5) nach einem verlorenen Druck blieb ein späteres `element.click()` einmal ohne
  Wirkung; (6) der Hinweis zeigte `sortOrder[0]` statt des Zustands, zu dem der Klick führt
  (`RenderScope.getNextSortState`, auch von `sortByColumn` genutzt); dazu eine Doku-Stelle in `/doc/` und zwei Sätze
  der Get-started-Seiten. Nicht geändert: `aria-sort` nutzt weiter seine eigene Bedingung (s. Tabelle oben).
- 20.12.2026: Nachtrag (Marc, Showcase „order“): Sortier-Symbol und Hinweis hingen bei Kopfzeilen ≠ 34 px nicht in der
  Mitte (geerbte `line-height: 2.5`). Jetzt `height: 100%` + Flexbox + `line-height: 1` für
  `.ge-table-sorted-icon-div` und `.ge-table-sort-hint-div` (Core und Website-Kopie), Spec für 24/34/60 px.

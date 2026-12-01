# 029 – Zellen sichtbarer Zeilen beim Scrollen behalten

> Für eine neue Claude-Sitzung im Mono-Repo. Zuerst `prompts/000-arbeitsweise.md` lesen (Regeln, Phase 10 =
> Release-Block). Änderung am Render-Kern mit **Haltepunkt nach Phase 1** (Design-Dokument
> `prompts/029-zellen-beim-scrollen-behalten.design.md`, Freigabe abwarten). Jede Code-Änderung am Core folgt der Regel
> „zuerst ein roter Test“. Branch: `feat/zellen-beim-scrollen-behalten`. Zielversion: die nächste nach 1.1.119 (in
> `packages/table/package.json` nachsehen). Braucht: 018, 019, 021 (Zähler `countCellBuilds`).
>
> Herkunft: **keyframe-notes** (Tauri 2 + Angular 22, `@guiexpert/table@1.1.119`,
> `@guiexpert/angular-table@22.1.119`, `<guiexpert-table-signal>`). Die Tabelle „Slides“ zeigt je Zeile Zeit, ein Bild
> (`<img>`, 1920 × 1080, Zeilenhöhe 96 px) und Text; 90 Zeilen, etwa 6 sichtbar.

## Befund (01.12.2026)

Beim Scrollen der Slide-Tabelle im echten Tauri-Fenster (macOS, WKWebView) **verschwinden die Bilder zwischendurch**
und kommen wieder – die Tabelle flackert (Screenshot des Nutzers).

Ursache, im Quelltext von 1.1.119 gelesen (`packages/table/src/lib/table/render-scope.ts`):

1. Jeder Scroll-Schritt läuft durch `adjustAfterScrolling()` → `adjustBody()` → `adjustArea('body')`. Dort werden die
   drei Bereiche geleert (`westArea.child.innerText = ''` usw.), alle Cleanup-Funktionen des Bereichs laufen, und für
   **jede** sichtbare Zeile ruft `adjustColumnsToRowParent` **jeden** Renderer neu auf.
2. Die Zeilen-Divs werden schon wiederverwendet (`ConvenienceDomService.addRowDiv` → `getDivOrCreateDiv`, Aufräumen in
   `pruneRowDivCache`), aber vorher geleert. Der Kommentar dort sagt, was fehlt:
   `div.innerText = ""; // erst mal leer machen, später col-cache nutzen`.
3. Ein Renderer, der ein `<img>` anlegt (so steht es auch im Rezept in `llms.txt`, Abschnitt Cover Grid), erzeugt
   also bei jedem Scroll-Schritt ein **neues** Element je sichtbarem Bild. Der Browser muss es neu laden (hier:
   eigenes URI-Schema, Antwort `no-store`, also jedes Mal ein Aufruf nach Rust) und neu dekodieren. Bis dahin ist die
   Zelle leer.

Gemessen in der App (Chromium, Mock-Backend, drei Mausrad-Schritte hin und drei zurück): 12 Render-Durchgänge,
**48-mal** wurde ein `<img>` in eine Zelle gehängt – für **7** verschiedene Bilder. Ohne den Umweg der App sind das 48
neue Elemente und 48 Ladevorgänge.

Dasselbe trifft alles, was in einer Zelle teuer oder zustandsbehaftet ist: Bilder (Cover Grid!), `<canvas>`,
`<video>`, Web Components, Framework-Komponenten als Renderer, Eingabefelder (Fokus und Cursor gehen bei jedem
Durchgang verloren – keyframe-notes stellt beides in seiner Videoliste von Hand wieder her), laufende
CSS-Übergänge.

## Wie die App es umgeht (keyframe-notes, Branch `feat/durchstich`)

`src/app/features/result/slide-pictures.ts` (+ Spec): ein kleiner Cache „Adresse → `<img>`-Element“ (die zuletzt
gezeichneten 32). Der Renderer in `slide-table.ts` hängt das alte Element wieder ein, statt ein neues anzulegen
(markiert mit `// TODO(guiexpert)`). Das hilft nur diesem einen Renderer und nur für Bilder.

## Ziel

Ein reiner Scroll-Schritt baut **nur die Zellen der Zeilen, die neu ins Bild kommen**. Zeilen, die sichtbar bleiben,
behalten ihr Zeilen-Div **mit** Zellen; nur die Position (`top`) ändert sich. Renderer und Cleanup-Funktion laufen je
Zelle einmal beim Erscheinen bzw. einmal beim Verschwinden.

## Vorschlag (im Design-Dokument prüfen und entscheiden)

- **Wann darf eine Zeile bleiben?** Nur wenn sich seit dem letzten Durchgang nichts geändert hat außer der
  Scroll-Position: gleicher Zeilenindex, gleiche Breiten/Höhen, gleiche sichtbare Spalten. Alles andere baut wie
  bisher neu: `repaint()`, `repaintHard()`, `updateCells()`, `setRows()`, Auswahl, Fokus, Sortieren, Filtern,
  Spaltenbreite/-reihenfolge, Größe des Hosts, Baum auf/zu, Master/Detail. Vorschlag: eine „Generation“ im
  `RenderScope`, die jeder dieser Wege hochzählt; ein gemerktes Zeilen-Div gilt nur für seine Generation.
- **Cleanup-Funktionen je Zeile** statt je Bereich (`cleanupFunctions[areaIdent]`), damit sie genau dann laufen, wenn
  die Zeile das Bild verlässt oder neu gebaut wird.
- **Waagerechtes Scrollen:** erste Stufe = baut wie bisher neu (die sichtbaren Spalten ändern sich); zweite Stufe
  (optional, eigene Entscheidung) = Zellen je Spalte behalten.
- **Colspan/Rowspan** (`drawBigCell`, am Ende von `adjustArea`), **Zeilengruppen**, **Detailzeilen**, **fixierte
  Spalten west/east** (eigene Zeilen-Divs je Seite): benennen, ob sie in Stufe 1 mitmachen oder neu bauen.
- **Kopf und Fuß:** laut 021 baut jeder Render die Kopfzeile mit. Senkrechtes Scrollen braucht das nicht – mit
  aufnehmen oder begründet lassen.
- **Hover, Auswahl, Fokusrahmen:** prüfen, wo ihre Klassen gesetzt werden (beim Zellbau oder am Zeilen-Div) und ob
  ein behaltenes Div dadurch veraltet aussehen kann.

### Entscheidungsfragen

1. Immer an oder Option (`TableOptions`, z. B. `keepCellsOnScroll`)? Empfehlung: immer an, wenn kein bestehender Test
   und kein Showcase sich anders verhält; sonst Option mit Vorgabe `true`. Es gibt Renderer, die von der
   Scroll-Position abhängen könnten – suchen.
2. Stufe 2 (waagerecht) jetzt oder später?
3. Ändert sich die dokumentierte Zusage „der Renderer läuft bei jedem Durchgang“ (`CellRendererIf`, Guides,
   `llms.txt`)? Wenn ja: als Verhaltensänderung in die Release-Notes.

## Tests (zuerst rot, `*.browser.spec.ts`, Helfer aus `test-utils/`)

- Renderer legt je Zelle ein Element an. Eine Zeile weiter scrollen: das Element einer Zeile, die sichtbar bleibt,
  ist **dasselbe** (`toBe`), und es hängt im Dokument.
- `countCellBuilds` beim Scrollen um eine Zeile = Zellen **einer** Zeile (heute: alle sichtbaren + Kopf). Die
  Invariante aus 021 („neu gebaute Zellen = sichtbare Body-Zellen + Header-Zellen“) entsprechend ändern; 10.000 und
  1 Mio. Zeilen gleich.
- Cleanup-Funktion: läuft genau einmal, wenn die Zeile das Bild verlässt; nicht für Zeilen, die bleiben.
- Ein `<input>` in einer Zelle behält Fokus und Cursor über einen Scroll-Schritt (solange die Zeile sichtbar ist).
- Gegenproben – danach ist alles neu gebaut und richtig: `repaint()`, `updateCells()` mit geändertem Wert,
  `setRows()`, Auswahl einer Zeile, Sortieren, Spaltenbreite ziehen, Host-Größe, `appendRows` (019).
- Weit springen (Balken ziehen, `scrollToIndex`): keine Zeile bleibt, nichts Altes im DOM, `pruneRowDivCache` räumt auf
  (kein Speicherleck: Zahl der gemerkten Divs ≤ sichtbare Zeilen).
- Variable Zeilenhöhen und offene Detailzeilen (`RowLayout`): behaltene Zeilen stehen an der richtigen Stelle.
- Cover Grid: Kacheln mit `<img>` behalten ihr Element beim Scrollen.
- RTL (012) und Zeilennummern (004) einmal mitlaufen lassen.

## Doku und Demos

- `llms.txt`, Angular-/React-Guides, `instructions.md`: wann ein Renderer läuft, wann die Cleanup-Funktion. Rezept
  „Bilder in Zellen“.
- Showcase Cover Grid und `logtail` im Browser ansehen (Scrollen, Hover, Auswahl).
- Kein eigenes Trainingskapitel, kein Video (in Phase 1 bestätigen).

## Nicht Teil dieses Prompts

- Ein Bild-Cache in der Tabelle selbst.
- Zellen über Zeilen hinweg recyceln (ein Div für wechselnde Zeilen): anderes Modell, eigene Frage.

## Definition of Done

- [ ] Design-Dokument freigegeben
- [ ] Tests oben grün, `test:browser`, `test:perf`, `test:wrappers` grün
- [ ] Invarianten aus 021 angepasst (weniger Zellbauten je Scroll-Schritt)
- [ ] Doku (`llms.txt`, Guides, `instructions.md`), Release-Notes mit der Verhaltensänderung
- [ ] `prompts/README.md` und `TODO.md` gepflegt
- [ ] Rückmeldung an keyframe-notes: `SlidePictures` und das `// TODO(guiexpert)` in `slide-table.ts` können weg

# 029 – Zellen sichtbarer Zeilen beim Scrollen behalten · Design-Notiz (Phase 1)

> Prompt: `029-zellen-beim-scrollen-behalten.md` · Branch `feat/zellen-beim-scrollen-behalten` · Zielversion **1.1.120**.
> Status: **freigegeben am 01.12.2026** mit allen Empfehlungen (Weiße Liste, Option mit Vorgabe `true`, Stufe 2
> später, **Stufe 1b jetzt**, Umfang wie Entscheidung 3, kein Training/Video/`new-features.ts`-Eintrag).
> Was bei der Umsetzung anders wurde als unten entworfen: Abschnitt „Umsetzung – Abweichungen vom Entwurf“ am Ende.

## Bestand (im Quelltext von 1.1.119 gelesen)

| Baustein | Wofür | Stand |
|---|---|---|
| `RenderScope.adjustAfterScrolling()` | **der** Render-Durchgang – für Scrollen, `repaint()`, `repaintHard()` und 10 weitere direkte Aufrufer | kennt den Anlass nicht → muss ihn erfahren |
| `RenderScope.onViewportScroll()` | Listener des nativen `scroll`-Events (seit 1.1.107) | **passt**: die einzige Stelle, die sicher „nur gescrollt“ bedeutet |
| `adjustArea(area, yStart)` | leert west/center/east (`innerText = ''`), ruft alle Cleanups, baut jede sichtbare Zeile | muss erweitert werden (zweiter Weg „behalten“) |
| `ConvenienceDomService.addRowDiv` / `getDivOrCreateDiv` | Zeilen-Div je Index aus `DivScope.cache`, **geleert** und neu angehängt | muss erweitert werden (nicht leeren, nicht umhängen) |
| `pruneRowDivCache` | vergisst Divs, die nicht mehr im Bereich hängen | passt, bleibt |
| `cleanupFunctions[area]` | eine Liste je Bereich | bleibt für Span-Zellen, Geisterspalte, Kopf/Fuß; dazu **je Zeile** |
| `drawBigCell` | Span-Zellen in eigenen `.ge-table-span-row`, Position aus `yStart` | Stufe 1: Bereich mit Spans baut wie bisher |
| `ariaFocusedCell` / `updateHostAria()` | `aria-activedescendant` – die Zelle meldet sich **beim Bau** | fehlt: eine behaltene Fokuszelle meldet sich nicht → Host verlöre das Attribut |
| `TableScope.beforeRenderPass()` + `focusFrameDirty` | sagt den entprellten Repaint ab, „weil dieser Durchgang ihn zeichnet“ | muss erweitert werden (gilt bei behaltenen Zeilen nicht mehr) |
| `MouseHandler` (`repaintAfterMouseUp`) | hält den Klick-Repaint bis `mouseup` zurück | muss erweitert werden (Zeilen bis dahin als veraltet markieren) |
| `DomServiceIf` | kein `insertBefore`, kein `removeChild` | fehlt → zwei **optionale** Methoden (Muster `removeAttribute?`, 1.1.91) |
| `countCellBuilds` (021) | zählt neu gebaute Zellen per `MutationObserver` | passt unverändert |

Was am Zeilen-Div hängt und damit „Zustand der Zeile“ ist: Zellen, Auswahl-Hintergrund, Rahmen-Divs, Fokusrahmen,
Drop-Ziel der Spalte, letzte waagerechte Linie (`lastRowOfModel`). **Hover** ist ein eigenes Div am Host – unabhängig.
Auswahl/Fokus entstehen beim Zellbau; sie ändern sich nie ohne einen Nicht-Scroll-Durchgang – mit drei Ausnahmen
(nächster Abschnitt, Punkt 3).

Zwei Dinge, die das Ziel bestimmen: (1) Ein Element, das im DOM **umgehängt** wird (`appendChild` eines schon
eingehängten Knotens), verliert Fokus und Cursor, startet Übergänge neu und lädt `<iframe>` neu. Behaltene Zeilen
dürfen also nicht nur nicht geleert, sondern **gar nicht angefasst** werden – außer `top`. (2) Heute laufen die
Cleanups, **nachdem** die Zeilen aus dem Dokument entfernt wurden; das bleibt so.

## Entscheidungen

### 1. Wann darf eine Zeile bleiben – Weiße Liste statt „Generation überall hochzählen“

Der Prompt schlägt vor, dass jeder ändernde Weg eine Generation hochzählt. Das sind rund 90 Stellen
(74 × `.repaint()`, 8 × `debounceRepaint()`, 12 direkte `adjustAfterScrolling()` ohne den Scroll-Listener); eine vergessene Stelle = veraltete
Zelle. **Empfehlung: umgekehrt.** Jeder Durchgang baut wie bisher alles neu – außer er kommt aus
`onViewportScroll()`. Nur der setzt `keepRowsRequested`; `adjustAfterScrolling()` liest und löscht das Flag am Anfang
(ein verschachtelter Durchgang, z. B. neue Zeilennummern-Breite, baut also voll).

In einem Scroll-Durchgang bleibt eine Zeile, wenn alles gilt:

1. **Durchgang gleich:** `renderGeneration` unverändert, dazu ein billiger Schlüssel aus Spaltenzahl, fixierten
   Spalten, Breite von west/center/east (fängt Layout-Änderungen ohne Render, z. B. `updateRowCountWithoutRender`).
2. **Zeile gleich:** gleicher Index, gleiche Höhe, gleiches `lastRowOfModel`.
3. **Nichts ist als veraltet markiert:** `invalidateRenderedRows()` (= `renderGeneration++`) rufen genau die Stellen,
   die einen Repaint **anfordern, aber noch nicht ausführen**: `debounceRepaint()`, das Zurückhalten im
   `MouseHandler`, `focusFrameDirty`, dazu `onSelectionChanged`/`onFocusChanged` (eigene Modelle der App, die ohne
   Repaint ändern – heute zeigt der nächste Scroll-Schritt die Änderung, das bleibt so).

Jeder volle Durchgang zählt die Generation selbst hoch. Verworfen: Vergleich des Zeilenobjekts
(`getRowByIndex(i) ===`) – Modelle, die Zeilen je Aufruf erzeugen, würden still nie etwas behalten; Cover Grid liefert
immer `undefined`.

**Bekannte Grenze (Verhaltensänderung):** Ändert die App Werte im Modell, ohne `repaint()`/`updateCells()` zu rufen,
zeigte bisher der nächste Scroll-Schritt die neuen Werte auch in sichtbar gebliebenen Zeilen. Künftig erst, wenn die
Zeile neu ins Bild kommt oder die App `repaint()` ruft. → Release-Notes, Pitfall in `llms.txt`.

### 2. Ablauf im Body (Scroll-Durchgang)

```ts
/** Was von einer gezeichneten Zeile gemerkt wird (intern, je Bereich Map<rowIndex, RenderedRow>). */
interface RenderedRow {
  generation: number; height: number; lastRowOfModel: boolean;
  divs: { west?: HTMLDivElement; center: HTMLDivElement; east?: HTMLDivElement };
  centerScrollLeft: number;              // waagerechter Versatz, mit dem center gebaut wurde
  cleanups: RendererCleanupFnType[];     // der Zellen dieser Zeile
  ariaFocused?: { element: HTMLDivElement; columnIndex: number };
}
```

Bereich **nicht** leeren. Schleife über die sichtbaren Indizes wie heute; je Index: gültiger Eintrag → nur `top`
setzen (wenn anders); sonst bauen und an der richtigen Stelle einhängen (Index kleiner als der erste alte →
`insertBefore` vor dessen Div, sonst `appendChild`) – die DOM-Reihenfolge bleibt die Zeilenreihenfolge. Danach alle
nicht mehr gesehenen Einträge: Div entfernen, Cleanups rufen (je genau einmal), Eintrag und Cache-Eintrag löschen.
Gemerkte Einträge ≤ sichtbare Zeilen. `aria-activedescendant`: die gemerkte Fokuszelle einer behaltenen Zeile meldet
sich wieder an.

Voller Durchgang: **Code-Pfad wie heute** (leeren, alles bauen), nur dass die Cleanups je Zeile im Eintrag liegen.
`rerenderCellContent` (`updateCells`) hängt sein Cleanup an den Eintrag der Zeile; `destroy()` ruft alle.

### 3. Was in Stufe 1 mitmacht

| Fall | Stufe 1 |
|---|---|
| Fixierte Spalten west/east | **ja** – eigene Divs je Seite im selben Eintrag |
| Variable Zeilenhöhen, Detailzeilen (Master/Detail), Baum, Zeilengruppen, Pivot-Body, Cover Grid | **ja** – nur `top` aus dem `RowLayout`; die Detail-Ebene ist ohnehin eigenständig |
| **Kopf und Fuß** | senkrechtes Scrollen ruft `adjustArea('header'/'footer')` **nicht** mehr (nichts ändert sich) |
| Waagerechtes Scrollen | center baut neu wie bisher; **west/east bleiben** (hängen nicht an `scrollLeft`) – fällt aus dem Schlüssel je Seite ab |
| Body mit Col-/Rowspans (`colAndRowspanModels.body` hat Ranges) | **baut wie bisher** – Span-Zellen liegen außerhalb der Zeilen und hängen an `yStart` |
| Kopf mit Gruppen (Spans) | beim waagerechten Scrollen wie bisher; senkrecht gar nicht mehr |
| `keepCellsOnScroll: false` | alles wie 1.1.119 |

### 4. Die Entscheidungsfragen des Prompts

**Frage 1 – immer an oder Option?** Empfehlung: **Option `tableOptions.keepCellsOnScroll`, Vorgabe `true`** (weicht
von der Tendenz des Prompts „immer an“ ab). Gründe: (a) Änderung am Render-Kern – wer einen Fehler trifft, schaltet
ab, statt auf 1.1.119 zurückzugehen; (b) die Tests bekommen ein **Orakel**: nach einer festen Scroll-Folge ist das
DOM der neun Areas gleich dem einer zweiten Tabelle mit `false`; (c) Renderer, die bei jedem Scroll-Schritt laufen
müssen. Gesucht in Core-Renderern, `demo-table-models`, `apps/table-demo`, Website, Angular-Demo: **keiner** hängt an
der Scroll-Position. Kosten: eine Verzweigung, eine Doku-Zeile.

**Frage 2 – Stufe 2 (waagerecht je Spalte)?** **Später, eigener Prompt.** Die x-Position steckt in jedem Kind des
Zeilen-Divs (Zelle, Rahmen, Auswahl) – das braucht einen Umbau der Zeile (innerer Träger oder alle Kinder
verschieben). Für keyframe-notes und Cover Grid unnötig; erst messen, ob es jemand braucht.

**Frage 3 – ändert sich die Zusage „der Renderer läuft bei jedem Durchgang“?** Geschrieben steht sie nirgends so
(`CellRendererIf` schweigt; `instructions.md` 1235: Cleanup „called before the cell is re-rendered“ – bleibt wahr).
Faktisch ja → Release-Notes „Verhaltensänderung“, JSDoc von `CellRendererIf.render` und `RendererCleanupFnType`
bekommen den Lebenszyklus: Renderer einmal, wenn die Zeile ins Bild kommt bzw. bei jedem `repaint`; Cleanup einmal,
wenn sie es verlässt, neu gebaut wird oder die Tabelle zerstört wird.

### 5. Neuer Fund, neue Frage 4: Klick und Pfeiltasten bauen weiter alles neu

Der Prompt lässt „Auswahl, Fokus“ ausdrücklich neu bauen. Folge für die Herkunft: In der Slide-Tabelle lädt **jeder
Klick auf eine Zeile und jede Pfeiltaste** weiter alle sichtbaren Bilder neu (Klick → `debounceRepaint()`,
`changeFocusCell` → `repaint()`). Der letzte Punkt der DoD („`SlidePictures` kann weg“) wäre mit Stufe 1 allein
**nicht** erfüllt – das Flackern beim Scrollen wäre weg, das beim Auswählen bliebe.

- **Option A – Stufe 1b im selben Prompt (Empfehlung):** ein dritter Durchgangstyp „nur Auswahl/Fokus“. Je Zeile ein
  Zustandsschlüssel (Auswahlzahl der gezeichneten Spalten, Fokusspalte, Rahmen sichtbar, `aria-selected`); eine Zeile
  bleibt, wenn auch er gleich ist. Wieder Weiße Liste: nur Klick-Repaint der Auswahl, `changeFocusCell`,
  Kachel-Navigation und `setKeyboardModality` fordern ihn an, alles andere baut voll. Derselbe Schlüssel ersetzt dann
  in Scroll-Durchgängen die Listener aus Entscheidung 1 Punkt 3. Eigene rote Tests, eigener Commit nach Stufe 1.
  Aufwand: aus M–L wird L.
- **Option B – nur Stufe 1:** `SlidePictures` bleibt in keyframe-notes, bis ein Folge-Prompt 1b bringt; die
  Rückmeldung an keyframe-notes sagt das ausdrücklich.

Nicht lösbar in beiden: Apps, die im Klick-Handler selbst `api.repaint()` rufen – das heißt „Daten können anders
sein“. Rezept dafür: `updateCells` für die betroffenen Zeilen.

## Öffentliche Änderungen (alle additiv, `@since 1.1.120`)

```ts
interface TableOptionsIf { keepCellsOnScroll?: boolean }        // Vorgabe true (TableOptions)
interface DomServiceIf {
  insertBefore?(parent: HTMLElement, child: HTMLElement, before: HTMLElement | null): void;
  removeChild?(parent: HTMLElement, child: HTMLElement): void;  // fehlt eine: die Tabelle ruft das DOM selbst
}
class RenderScope { invalidateRenderedRows(): void }            // @category Internals
```

`SimpleDomService` und Angulars `DomService` (`Renderer2.insertBefore/removeChild`, in 14–22 vorhanden) bekommen
beide Methoden. Kein neues Event, kein Wrapper-Code, kein neues CSS, kein neues DOM-Element (also auch kein neues
ARIA).

## Beispiel (Doku, Rezept „Bilder in Zellen“)

```ts
class PictureRenderer implements CellRendererIf {
  render(cell: HTMLDivElement, _r: number, _c: number, _a: AreaIdent, _m: AreaModelIf, url: unknown) {
    const img = document.createElement("img");   // einmal je Zeile im Bild – nicht je Scroll-Schritt
    img.src = String(url);
    img.alt = "";
    cell.append(img);
    return () => img.removeAttribute("src");     // einmal, wenn die Zeile das Bild verlässt
  }
}
```

Erwartet: Mausrad eine Zeile weiter → 1 neues `<img>` (heute: eines je sichtbarer Zeile), die übrigen Elemente sind
dieselben Objekte.

## Tests (Phase 2, zuerst rot)

Neue Spec `keep-cells-on-scroll.browser.spec.ts` (ltr/rtl über `DIRECTIONS`), Helfer aus `test-utils/`:

- Die Fälle des Prompts: dasselbe Element (`toBe`) und im Dokument; `countCellBuilds` = Zellen der neuen Zeilen;
  Cleanup genau einmal beim Verlassen, nie für bleibende; `<input>` behält Fokus und Cursor; Gegenproben (`repaint`,
  `updateCells`, `setRows`, Auswahl, Sortieren, Spaltenbreite, Host-Größe, `appendRows`); weiter Sprung; variable
  Höhen und Detailzeilen; Cover Grid mit `<img>`; RTL; Zeilennummern.
- Dazu: **Orakel** (DOM gleich dem einer Tabelle mit `keepCellsOnScroll: false` nach fester Scroll-Folge auf und ab,
  IDs normalisiert); DOM-Reihenfolge der Zeilen = Index nach Scrollen nach oben; `aria-activedescendant` bleibt, solange
  die Fokuszeile sichtbar ist, und verschwindet danach; `axeViolations` nach dem Scrollen; Kopf wird senkrecht nicht
  gebaut; west/east bleiben waagerecht; Body mit Spans baut wie bisher (Charakterisierung); `focusFrame: "keyboard"`
  + Taste + Mausrad vor dem entprellten Repaint → Rahmen da; Auswahl per Modell ohne Repaint, dann scrollen → sichtbar;
  gedrückte Maustaste + Mausrad → Auswahl sichtbar; gemerkte Einträge ≤ sichtbare Zeilen; `destroy()` ruft alle
  Cleanups; eigener `DomServiceIf` ohne die neuen Methoden.
- Bestehend anpassen: `perf-invariants` „scrolling one row“ (neue Zellen = Zellen der neuen Zeilen, **ohne** Kopf;
  „far away“ = sichtbare Zellen ohne Kopf), `renderer.browser.spec.ts` (Cleanup-Zeitpunkte). Alles andere muss
  unverändert grün bleiben – auch `test:browser:scrollbars`, `test:browser:webkit`, `test:wrappers`.
- `test:perf`: Szenario „eine Zeile scrollen“ für 10 000 / 10 Mio. Zeilen (`expectScalesFlat`), Vorher/Nachher-Zahlen
  in den Abschlussbericht, danach `perf:baseline`.
- Mit Option A zusätzlich: Klick bzw. Pfeiltaste baut nur die Zeilen, deren Auswahl/Fokus sich ändert; das `<img>`
  der anderen ist dasselbe.

## Phasen 4–9

- **Doku:** JSDoc (s. Frage 3), `instructions.md` (Renderer-Abschnitt + FAQ 6.26 „Warum läuft mein Renderer nicht bei
  jedem Scrollen?“), `llms.txt` (Rezept „Bilder in Zellen“, Pitfall, Feature-Zeile), Guides Angular/React,
  `CLAUDE.md` § 3.3 (der Satz „DOM wird pro Render neu aufgebaut“), `TODO.md` (Release-Notes, Stufe 2 als offener Punkt).
- **Demos:** kein neues Modell, keine neue Seite. Cover Grid und `logtail` im Browser ansehen (Scrollen, Hover,
  Auswahl), light und dark.
- **Website:** kein Eintrag in `new-features.ts` (kein neues Bedienelement, kein Showcase) – oder doch gewünscht?
- **Training, Demo-Repo, Video:** nichts (wie im Prompt vorgeschlagen).
- **Wrapper:** kein Code; ein Smoke-Test in React und Web Component, dass eine Framework-Komponente als Zelle einen
  Scroll-Schritt überlebt (nicht neu gemountet wird).

## Umsetzung – Abweichungen vom Entwurf (01.12.2026)

Der Entwurf oben ist der freigegebene Stand. Bei der Umsetzung anders geworden:

1. **Zustandsschlüssel statt Generation und Listenern** (Entscheidung 1 Punkt 3, Entscheidung 5 Option A): je
   Zeilenseite ein `stateKey` (Auswahlzahl je gezeichneter Spalte, Fokusspalte, Rahmen sichtbar, `aria-selected` der
   Zeile). Er gilt in **jedem** behaltenden Durchgang, also auch beim Scrollen – damit entfallen die Listener auf
   `onSelectionChanged`/`onFocusChanged` und `focusFrameDirty`. Statt einer Generation je Eintrag gibt es ein Flag
   `renderedRowsStale` (`invalidateRenderedRows()`), gesetzt von `debounceRepaint(false)`.
2. **Auswahl/Fokus werden nachgezeichnet, nicht neu gebaut** (weiter als Option A): Der Entwurf baute die Zeilen neu,
   deren Auswahl/Fokus sich ändert. Dann hätte bei jedem Klick das Bild der angeklickten Zeile neu geladen – genau
   dort, wo der Nutzer hinsieht. `redecorateRowSide` ersetzt nur Auswahl-Hintergründe und Fokusrahmen (an denselben
   DOM-Stellen wie ein Neubau) und setzt Klasse, `aria-selected`, `id`. Ändern sich eigene Klassen/Styles einer Zelle
   (`getCustomClassesAt`/`getCustomStyleAt`, z. B. „markiere die ausgewählte Zeile“), wird die Seite gebaut.
   **Neue Grenze:** ein Renderer, dessen Inhalt an Auswahl/Fokus hängt, wird nicht mehr gerufen (Release-Notes).
3. **Zweiter Schlüssel `editorKey`** (im Entwurf nicht vorgesehen, vom Browser-Lauf gefunden): Zustand, der beim
   Zellbau gezeichnet wird und sich zwischen einem vollen und einem behaltenden Durchgang ändern kann – offener
   Zell-Editor (`getEditRenderer`), `aria-owns` des Editors über der Zelle, vorgemerkte Batch-Werte, gezogene Zeile,
   offenes Detail. Anderer Schlüssel → Neubau der Seite. Auslöser: `spreadsheet.browser.spec.ts` X12 (Zelle behielt
   `aria-owns` des geschlossenen Editors, axe schlug an).
4. **Weiße Liste um die Scroll-API erweitert** (Entscheidung 1): außer `onViewportScroll` behalten auch
   `scrollToPixel` (damit `scrollToIndex`, `ensureRowIsVisible`), `ensureColumnIsVisible` und `showBodyRow` – sie
   ändern nur die Position, und `scrollToPixel` rendert schon heute nicht immer selbst. Sonst hätte jede Pfeiltaste am
   Rand und jedes programmatische Mitscrollen (Wiedergabe in keyframe-notes) wieder alles gebaut.
5. **`TableApi.setRows/addRows/addRowsAt/removeRows/updateRows` rufen `invalidateRenderedRows()`**: sie ändern Daten
   ohne Repaint – der nächste Durchgang (auch ein Scroll-Schritt) baut alles, wie bisher.
6. **`DomServiceIf` bekommt nur `insertBefore?`**, kein `removeChild?`: die Tabelle entfernt Elemente schon heute
   direkt (`innerText = ''`, `element.remove()`); Angulars Animations-Renderer verzögert `removeChild`.
7. **`updateCells()` ruft das Cleanup der ersetzten Zelle sofort** (für gemerkte Zeilen): sonst sammelten sich bei
   einem Live-Ticker die Cleanups einer Zeile, bis sie die Sicht verlässt.
8. **`test:perf`**: das Szenario „scroll render“ springt jetzt um mehr als eine Ansicht (vorher drei Zeilen – bei
   großem n mit gestauchtem Balken ohnehin ein Sprung, bei kleinem n seit 1.1.120 fast nichts: kleines und großes n
   taten Verschiedenes). Neu: „scroll step of one row“.

9. **Aus dem Review (eigener Agent, nur lesend) – je ein roter Test, dann behoben:**
   - offener Zell-Editor (`getEditRenderer`) bekam nach einem Klick auf eine andere Zelle den Fokus nicht zurück
     (vorher gab ihn jeder Durchgang beim Zellbau zurück) → `refocusInCellEditor` an behaltenen Zeilen;
   - eigene Klassen/Styles wurden nur an Seiten geprüft, deren eigener `stateKey` sich änderte (fixierte Spalte, „aktive
     Zeile/Spalte markieren“) → hat sich Auswahl oder Fokus seit dem letzten Durchgang geändert
     (`selectionOrFocusChanged`, `renderedFocusKey`), werden die `customKeys` **aller** behaltenen Seiten verglichen;
   - `updateCells()` löscht, was die Tabelle selbst in die Zelle gezeichnet hat (Baumpfeil, Zeilen-Checkbox,
     Drag-Griff, Detail-Schalter), und lässt alte eigene Klassen stehen – alter Fehler, den bisher der nächste
     Durchgang heilte → die Seite wird markiert (`rebuild`) und vom nächsten Durchgang gebaut;
   - Fuß: `aria-rowindex` nach `appendRows` ohne Render (Body-Zeilenzahl im Schlüssel); Cleanups ersetzter
     Kopf-/Fußzellen sammelten sich (der Bereich wird nach `updateCells` vom nächsten Durchgang gebaut);
   - Spaltenfilter mit `managed: false`: der Trichter im Kopf zeigte den Filter erst nach einem vollen Durchgang
     (`invalidateRenderedRows()`);
   - ein Durchgang **im** Durchgang (Renderer oder Fokus-Handler ruft `repaint()`) warf einen TypeError → der äußere
     Durchgang läuft mit seinem Zustand weiter (`BodyPass.interrupted`), der nächste baut alles;
   - ein Renderer, der wirft, hinterließ eine halb gebaute, gemerkte Zeile → der nächste Durchgang baut alles.

Gemessen auf diesem Rechner (macOS, `test:perf`, 5 Spalten, ~25 sichtbare Zeilen), vorher → nachher: Scroll-Schritt
um eine Zeile 3,2 → 0,5 ms; Tastendruck ↓ (ganzer Handler) 5,7 → 1,7 ms; Sprung/`repaintHard`/`updateCells`
unverändert (3,1 / 5,2 / 0,6 ms).

## Bitte entscheiden

1. Weiße Liste (nur `onViewportScroll` behält) statt Generation an jedem ändernden Weg – einverstanden?
2. Option `keepCellsOnScroll` mit Vorgabe `true` – oder immer an?
3. Stufe 2 (waagerecht je Spalte) später – einverstanden?
4. **Auswahl/Fokus (Stufe 1b): Option A (jetzt mit) oder B (Folge-Prompt)?**
5. Kopf/Fuß senkrecht nicht mehr bauen, west/east waagerecht behalten, Body mit Spans wie bisher – einverstanden?
6. Kein `new-features.ts`-Eintrag, kein Training, kein Video – einverstanden?

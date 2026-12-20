## Get started

```bash
npm i @guiexpert/table @guiexpert/angular-table@22
```

The major version of `@guiexpert/angular-table` is the major version of Angular:

| Angular | Install | npm dist-tag |
|---|---|---|
| 22 | `@guiexpert/angular-table@22` | `latest` |
| 21 | `@guiexpert/angular-table@21` | `a21` |
| 20 | `@guiexpert/angular-table@20` | `a20` |
| 19 | `@guiexpert/angular-table@19` | `a19` |
| 18 | `@guiexpert/angular-table@18` | `a18` |
| 17 | `@guiexpert/angular-table@17` | `a17` |
| 16 | `@guiexpert/angular-table@16` | `a16` |
| 15 | `@guiexpert/angular-table@15` | `a15` |
| 14 | `@guiexpert/angular-table@14` | `a14` |

<!-- include: apps/webpage-guiexpert/training-examples/home/angular.ts ts -->

`orders` is any array of objects – `properties` names the fields that become columns:

<!-- include: apps/webpage-guiexpert/training-examples/home/orders.ts ts -->

Four things to know:

- **The element needs a height.** The table fills `<guiexpert-table>` and draws only the rows that fit into it (virtual
  scrolling) – without a height there is nothing to see. The element is `display: inline` by default: give it
  `display: block` and a height (`500px` in the example, or `100%` of a parent with a height).
- **`TableComponent` is standalone** – import it into your component (Angular 14 – 18: add `standalone: true`) or into
  an NgModule. A new `[tableModel]` rebuilds the table; create model and options once.
- **Events are outputs:** `(tableReady)` gives you the `TableApi`, `(mouseClicked)`, `(selectionChanged)`,
  `(modelChanged)`, `(cellActivated)`, `(contextMenu)` … Your own Angular components in cells:
  `RenderWrapperFactory.create(MyComponent, cdr)`. Angular 22 and later: `<guiexpert-table-signal>`
  (`TableSignalComponent`) with signal inputs and the `TableApi` as a signal (`[(tableApi)]="api"`), zoneless-ready.
- **No CSS import.** The component ships the table styles. To change colors, override the `--ge-table-*` CSS
  variables in your global styles.

Step by step: [Angular guide](https://gui.expert/getstarted/angular/) · explained with a live demo: [training chapter “Angular”](https://gui.expert/training/angular/) · the same table in another framework: [gui.expert/getstarted](https://gui.expert/getstarted/)

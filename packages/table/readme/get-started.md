## Get started

```bash
npm i @guiexpert/table
```

```html
<div id="orders" style="height: 500px"></div>
```

<!-- include: apps/webpage-guiexpert/training-examples/home/typescript.ts ts -->

`orders` is any array of objects – `properties` names the fields that become columns:

<!-- include: apps/webpage-guiexpert/training-examples/home/orders.ts ts -->

Four things to know:

- **The container needs a height.** The table fills its container and draws only the rows that fit into it (virtual
  scrolling) – without a height there is nothing to see. The example uses `500px`; `100%` of a parent with a height
  works as well.
- **A model, a host element, one call.** `TableFactory.createTableModel()` builds the model, `TableScope` draws it into
  the host, `firstInit()` renders. `getApi()` returns the `TableApi`: scroll, sort, filter, export, update cells.
  Before you replace or remove the table: `tableApi.destroy()`.
- **Events:** extend `EventAdapter` and override what you need – `onMouseClicked`, `onSelectionChanged`,
  `onModelChanged`, `onCellActivated` … Plain JavaScript: leave out the type annotations and `override`.
- **Styles.** `import "@guiexpert/table/css/main.css"` lets your bundler add the stylesheet. Without a bundler:
  `<link href="https://cdn.jsdelivr.net/npm/@guiexpert/table/css/main.css" rel="stylesheet" />`.

Step by step: [plain JS / TypeScript guide](https://gui.expert/getstarted/plainjs/) · explained with a live demo: [training chapter “The first table”](https://gui.expert/training/first-table/) · the same table in another framework: [gui.expert/getstarted](https://gui.expert/getstarted/)

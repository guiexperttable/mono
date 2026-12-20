## Get started

```bash
npm i @guiexpert/table @guiexpert/vue3-table
```

<!-- include: apps/webpage-guiexpert/training-examples/home/vue.vue vue -->

`orders` is any array of objects – `properties` names the fields that become columns:

<!-- include: apps/webpage-guiexpert/training-examples/home/orders.ts ts -->

Four things to know:

- **The container needs a height.** The table fills its container and draws only the rows that fit into it (virtual
  scrolling) – without a height there is nothing to see. The example uses `500px`; `100%` of a parent with a height
  works as well.
- **Model and options are plain objects** – no `ref()` needed, the table keeps its own state. A new model or options
  object rebuilds the table; if you replace the model, keep it in a `shallowRef`.
- **Events are Vue events:** `@tableReady` (gives you the `TableApi`), `@mouseClicked`, `@selectionChanged`,
  `@modelChanged`, `@cellActivated` … Your own Vue components in cells: `ComponentRendererWrapper`.
- **Styles.** `import "@guiexpert/table/css/main.css"` lets your bundler add the stylesheet. Without a bundler:
  `<link href="https://cdn.jsdelivr.net/npm/@guiexpert/table/css/main.css" rel="stylesheet" />`.

Step by step: [Vue guide](https://gui.expert/getstarted/vue/) · explained with a live demo: [training chapter “Vue”](https://gui.expert/training/vue/) · the same table in another framework: [gui.expert/getstarted](https://gui.expert/getstarted/)

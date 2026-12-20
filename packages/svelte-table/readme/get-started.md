## Get started

```bash
npm i @guiexpert/table @guiexpert/svelte-table
```

<!-- include: apps/webpage-guiexpert/training-examples/home/svelte.svelte svelte -->

`orders` is any array of objects – `properties` names the fields that become columns:

<!-- include: apps/webpage-guiexpert/training-examples/home/orders.ts ts -->

Four things to know:

- **The container needs a height.** The table fills its container and draws only the rows that fit into it (virtual
  scrolling) – without a height there is nothing to see. The example uses `500px`; `100%` of a parent with a height
  works as well.
- **Create the model once** – not in a reactive statement. A new model rebuilds the table. The package ships the
  component as Svelte source and runs under Svelte 4 and Svelte 5.
- **Events:** callback props in Svelte 5 (`onTableReady` gives you the `TableApi`, `onMouseClicked`,
  `onSelectionChanged` …), events in Svelte 4 (`on:tableReady={e => …}`, the payload is in `e.detail`). Your own
  Svelte components in cells: `ComponentRendererWrapper`.
- **Styles.** `import "@guiexpert/table/css/main.css"` lets your bundler add the stylesheet. Without a bundler:
  `<link href="https://cdn.jsdelivr.net/npm/@guiexpert/table/css/main.css" rel="stylesheet" />`.

Step by step: [Svelte guide](https://gui.expert/getstarted/svelte/) · explained with a live demo: [training chapter “One model, every framework”](https://gui.expert/training/one-model-every-framework/) · the same table in another framework: [gui.expert/getstarted](https://gui.expert/getstarted/)

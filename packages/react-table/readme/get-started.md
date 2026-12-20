## Get started

```bash
npm i @guiexpert/table @guiexpert/react-table
```

<!-- include: apps/webpage-guiexpert/training-examples/home/react.tsx tsx -->

`orders` is any array of objects – `properties` names the fields that become columns:

<!-- include: apps/webpage-guiexpert/training-examples/home/orders.ts ts -->

Four things to know:

- **The container needs a height.** The table fills its container and draws only the rows that fit into it (virtual
  scrolling) – without a height there is nothing to see. The example uses `500px`; `100%` of a parent with a height
  works as well.
- **Create model and options once** – outside the component, or with `useMemo` if they depend on props or state.
  A new model or options object rebuilds the table.
- **Events are callback props:** `tableReady` (gives you the `TableApi`), `mouseClicked`, `selectionChanged`,
  `modelChanged`, `cellActivated` … Your own React components in cells: `ComponentRendererWrapper`.
- **Styles.** `import "@guiexpert/table/css/main.css"` lets your bundler add the stylesheet. Without a bundler:
  `<link href="https://cdn.jsdelivr.net/npm/@guiexpert/table/css/main.css" rel="stylesheet" />`.

Step by step: [React guide](https://gui.expert/getstarted/react/) · explained with a live demo: [training chapter “React”](https://gui.expert/training/react/) · the same table in another framework: [gui.expert/getstarted](https://gui.expert/getstarted/)

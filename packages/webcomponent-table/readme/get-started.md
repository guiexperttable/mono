## Get started

```bash
npm i @guiexpert/table @guiexpert/webcomponent-table
```

<!-- include: apps/webpage-guiexpert/training-examples/home/web-component.ts ts -->

`orders` is any array of objects – `properties` names the fields that become columns:

<!-- include: apps/webpage-guiexpert/training-examples/home/orders.ts ts -->

Four things to know:

- **The container needs a height.** The table fills its container and draws only the rows that fit into it (virtual
  scrolling) – without a height there is nothing to see. The example uses `500px`; `100%` of a parent with a height
  works as well.
- **You register the element** – the package does not: `customElements.define("guiexpert-table", GuiexpertTable)`,
  with the tag name you like. A custom element is `display: inline` by default: give it `display: block`.
  Assigning `data` again rebuilds the table.
- **Events are bubbling `CustomEvent`s** on the element: `tableReady` (its `detail` is the `TableApi`),
  `mouseClicked`, `selectionChanged`, `modelChanged`, `cellActivated` …
- **Styles.** `import "@guiexpert/table/css/main.css"` lets your bundler add the stylesheet. Without a bundler:
  `<link href="https://cdn.jsdelivr.net/npm/@guiexpert/table/css/main.css" rel="stylesheet" />`.

Step by step: [Web Component guide](https://gui.expert/getstarted/webcomponent/) · explained with a live demo: [training chapter “Web Component and CDN”](https://gui.expert/training/web-component-and-cdn/) · the same table in another framework: [gui.expert/getstarted](https://gui.expert/getstarted/)

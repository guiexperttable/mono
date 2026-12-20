## Get started

```bash
npm i @guiexpert/table @guiexpert/demo-table-models
```

Every `create…ModelAndOptions()` returns `{ tableModel, tableOptions }` – ready for the table of any framework:

```ts
import { EventAdapter, SimpleDomService, TableScope } from "@guiexpert/table";
import "@guiexpert/table/css/main.css";
import { createLargeModelAndOptions } from "@guiexpert/demo-table-models";

const { tableModel, tableOptions } = createLargeModelAndOptions(2_000_000);    // two million rows

const host = document.querySelector<HTMLDivElement>("#demo")!;                  // <div id="demo" style="height: 500px">
new TableScope(host, tableModel, new SimpleDomService(), tableOptions, new EventAdapter()).firstInit();
```

Some of the models – each one is a showcase on [gui.expert](https://gui.expert/showcase/):

| Function | What it shows |
|---|---|
| `generateSimpleModel(rows, columns)` | a plain table of any size (returns the model only) |
| `createLargeModelAndOptions(rowCount)` | millions of rows with row numbers and a progress bar |
| `createRowGroupModelAndOptions()` | row grouping with aggregates |
| `createPivotModelAndOptions()` | a pivot table with subtotals |
| `createMasterDetailModelAndOptions()` | master/detail: orders with their items |
| `createColumnFilterModelAndOptions()` | filter row, value checklist, column chooser |
| `createSpreadsheetQuoteModelAndOptions()` | a spreadsheet with formulas |
| `createCoverGridModelAndOptions()` | a grid of tiles instead of rows |
| `createLogTailModelAndOptions()` | a live log that keeps growing |
| `createTreePeopleModelAndOptions()` | a tree table |

Use them for prototypes, demos and tests; your application gets its model from
`TableFactory.createTableModel({ rows, properties })` of `@guiexpert/table` – see
[gui.expert/getstarted](https://gui.expert/getstarted/).

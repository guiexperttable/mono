[GuiExpert Table API](../README.md) / [Exports](../modules.md) / ColumnFilterTextsIf

# Interface: ColumnFilterTextsIf

Localizable UI labels of the filter row, filter menu and column chooser ([TableOptionsIf.columnFilterTexts](TableOptionsIf.md#columnfiltertexts)).

**`Example`**

```ts
const tableOptions: TableOptionsIf = {
  ...new TableOptions(),
  columnFilterTexts: { searchPlaceholder: "Suchen", ok: "Übernehmen", cancel: "Abbrechen", clear: "Zurücksetzen" }
};
```

**`Since`**

1.1.114

## Implemented by

- [`ColumnFilterTexts`](../classes/ColumnFilterTexts.md)

## Table of contents

### Properties

- [andLabel](ColumnFilterTextsIf.md#andlabel)
- [blanks](ColumnFilterTextsIf.md#blanks)
- [booleanPlaceholder](ColumnFilterTextsIf.md#booleanplaceholder)
- [cancel](ColumnFilterTextsIf.md#cancel)
- [clear](ColumnFilterTextsIf.md#clear)
- [columnsTitle](ColumnFilterTextsIf.md#columnstitle)
- [datePlaceholder](ColumnFilterTextsIf.md#dateplaceholder)
- [invalidBoolean](ColumnFilterTextsIf.md#invalidboolean)
- [invalidDate](ColumnFilterTextsIf.md#invaliddate)
- [invalidNumber](ColumnFilterTextsIf.md#invalidnumber)
- [invalidText](ColumnFilterTextsIf.md#invalidtext)
- [noValues](ColumnFilterTextsIf.md#novalues)
- [numberPlaceholder](ColumnFilterTextsIf.md#numberplaceholder)
- [ok](ColumnFilterTextsIf.md#ok)
- [operators](ColumnFilterTextsIf.md#operators)
- [searchColumnsPlaceholder](ColumnFilterTextsIf.md#searchcolumnsplaceholder)
- [searchPlaceholder](ColumnFilterTextsIf.md#searchplaceholder)
- [searchValuesPlaceholder](ColumnFilterTextsIf.md#searchvaluesplaceholder)
- [selectAll](ColumnFilterTextsIf.md#selectall)
- [selectedValuesCount](ColumnFilterTextsIf.md#selectedvaluescount)
- [stillApplied](ColumnFilterTextsIf.md#stillapplied)
- [valuesTruncated](ColumnFilterTextsIf.md#valuestruncated)

## Properties

### andLabel

• **andLabel**: `string`

#### Defined in

[src/lib/table/column-filter/column-filter-options.if.ts:178](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/column-filter/column-filter-options.if.ts#L178)

___

### blanks

• **blanks**: `string`

#### Defined in

[src/lib/table/column-filter/column-filter-options.if.ts:174](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/column-filter/column-filter-options.if.ts#L174)

___

### booleanPlaceholder

• `Optional` **booleanPlaceholder**: `string`

Placeholder of a filter row input of a **boolean** column. Default `"true, false"`.

**`Since`**

1.1.122

#### Defined in

[src/lib/table/column-filter/column-filter-options.if.ts:195](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/column-filter/column-filter-options.if.ts#L195)

___

### cancel

• **cancel**: `string`

#### Defined in

[src/lib/table/column-filter/column-filter-options.if.ts:176](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/column-filter/column-filter-options.if.ts#L176)

___

### clear

• **clear**: `string`

#### Defined in

[src/lib/table/column-filter/column-filter-options.if.ts:177](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/column-filter/column-filter-options.if.ts#L177)

___

### columnsTitle

• **columnsTitle**: `string`

#### Defined in

[src/lib/table/column-filter/column-filter-options.if.ts:182](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/column-filter/column-filter-options.if.ts#L182)

___

### datePlaceholder

• `Optional` **datePlaceholder**: `string`

Placeholder of a filter row input of a **date** column. Default `"2026-03, >2026-01-01"`.

**`Since`**

1.1.122

#### Defined in

[src/lib/table/column-filter/column-filter-options.if.ts:193](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/column-filter/column-filter-options.if.ts#L193)

___

### invalidBoolean

• `Optional` **invalidBoolean**: `string`

The same for a **boolean** column. Default `"Not a yes/no filter – try true, false, yes, no"`.

**`Since`**

1.1.122

#### Defined in

[src/lib/table/column-filter/column-filter-options.if.ts:208](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/column-filter/column-filter-options.if.ts#L208)

___

### invalidDate

• `Optional` **invalidDate**: `string`

The same for a **date** column. Default `"Not a date filter – try 2026-03, >2026-01-01, 2026-01..2026-06"`.

**`Since`**

1.1.122

#### Defined in

[src/lib/table/column-filter/column-filter-options.if.ts:204](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/column-filter/column-filter-options.if.ts#L204)

___

### invalidNumber

• `Optional` **invalidNumber**: `string`

Shown (hint below the field, `title`, announcement) when the text typed into the filter row of a **number**
column is no filter – incomplete (`>`, `10..`) or invalid (`abc`). The table keeps the last valid filter.
Default `"Not a number filter – try 100, >100, 10..20"`.

**`Since`**

1.1.122

#### Defined in

[src/lib/table/column-filter/column-filter-options.if.ts:202](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/column-filter/column-filter-options.if.ts#L202)

___

### invalidText

• `Optional` **invalidText**: `string`

The same for a **text** column (a lone operator like `=`). Default `"Incomplete filter – try abc, =abc, ^abc, abc$"`.

**`Since`**

1.1.122

#### Defined in

[src/lib/table/column-filter/column-filter-options.if.ts:206](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/column-filter/column-filter-options.if.ts#L206)

___

### noValues

• **noValues**: `string`

#### Defined in

[src/lib/table/column-filter/column-filter-options.if.ts:181](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/column-filter/column-filter-options.if.ts#L181)

___

### numberPlaceholder

• `Optional` **numberPlaceholder**: `string`

Placeholder of a filter row input of a **number** column – it shows the syntax. Default `">100, 10..20"`.
Order: [ColumnFilterColumnOptionsIf.placeholder](ColumnFilterColumnOptionsIf.md#placeholder) of the column, [FilterRowOptionsIf.placeholder](FilterRowOptionsIf.md#placeholder)
(for every type), this text, then `searchPlaceholder`.

**`Since`**

1.1.122

#### Defined in

[src/lib/table/column-filter/column-filter-options.if.ts:191](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/column-filter/column-filter-options.if.ts#L191)

___

### ok

• **ok**: `string`

#### Defined in

[src/lib/table/column-filter/column-filter-options.if.ts:175](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/column-filter/column-filter-options.if.ts#L175)

___

### operators

• **operators**: `Record`\<[`ColumnFilterOperator`](../modules.md#columnfilteroperator), `string`\>

#### Defined in

[src/lib/table/column-filter/column-filter-options.if.ts:184](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/column-filter/column-filter-options.if.ts#L184)

___

### searchColumnsPlaceholder

• **searchColumnsPlaceholder**: `string`

#### Defined in

[src/lib/table/column-filter/column-filter-options.if.ts:183](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/column-filter/column-filter-options.if.ts#L183)

___

### searchPlaceholder

• **searchPlaceholder**: `string`

#### Defined in

[src/lib/table/column-filter/column-filter-options.if.ts:171](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/column-filter/column-filter-options.if.ts#L171)

___

### searchValuesPlaceholder

• **searchValuesPlaceholder**: `string`

#### Defined in

[src/lib/table/column-filter/column-filter-options.if.ts:172](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/column-filter/column-filter-options.if.ts#L172)

___

### selectAll

• **selectAll**: `string`

#### Defined in

[src/lib/table/column-filter/column-filter-options.if.ts:173](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/column-filter/column-filter-options.if.ts#L173)

___

### selectedValuesCount

• **selectedValuesCount**: (`count`: `number`) => `string`

#### Type declaration

▸ (`count`): `string`

##### Parameters

| Name | Type |
| :------ | :------ |
| `count` | `number` |

##### Returns

`string`

#### Defined in

[src/lib/table/column-filter/column-filter-options.if.ts:179](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/column-filter/column-filter-options.if.ts#L179)

___

### stillApplied

• `Optional` **stillApplied**: (`filterText`: `string`) => `string`

#### Type declaration

▸ (`filterText`): `string`

Appended to the text above while a filter of the column is still applied; gets the filter as the filter row
writes it ([formatFilterCondition](../modules.md#formatfiltercondition)). Default `"Still applied: > 40"`.

##### Parameters

| Name | Type |
| :------ | :------ |
| `filterText` | `string` |

##### Returns

`string`

**`Example`**

```ts
const tableOptions: TableOptionsIf = {
  ...new TableOptions(),
  filterRow: true,
  columnFilterTexts: { invalidNumber: "Kein Zahlenfilter – z. B. 100, >100, 10..20", stillApplied: f => `Noch aktiv: ${f}` }
};
```

**`Since`**

1.1.122

#### Defined in

[src/lib/table/column-filter/column-filter-options.if.ts:222](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/column-filter/column-filter-options.if.ts#L222)

___

### valuesTruncated

• **valuesTruncated**: (`max`: `number`) => `string`

#### Type declaration

▸ (`max`): `string`

##### Parameters

| Name | Type |
| :------ | :------ |
| `max` | `number` |

##### Returns

`string`

#### Defined in

[src/lib/table/column-filter/column-filter-options.if.ts:180](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/column-filter/column-filter-options.if.ts#L180)

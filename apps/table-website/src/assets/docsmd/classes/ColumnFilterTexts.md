[GuiExpert Table API](../README.md) / [Exports](../modules.md) / ColumnFilterTexts

# Class: ColumnFilterTexts

Default English UI texts of [TableOptionsIf.columnFilterTexts](../interfaces/TableOptionsIf.md#columnfiltertexts).

**`Example`**

```ts
const texts = ColumnFilterTexts.create({ ok: "Übernehmen", cancel: "Abbrechen" });
```

**`Since`**

1.1.114

## Implements

- [`ColumnFilterTextsIf`](../interfaces/ColumnFilterTextsIf.md)

## Table of contents

### Constructors

- [constructor](ColumnFilterTexts.md#constructor)

### Properties

- [andLabel](ColumnFilterTexts.md#andlabel)
- [blanks](ColumnFilterTexts.md#blanks)
- [booleanPlaceholder](ColumnFilterTexts.md#booleanplaceholder)
- [cancel](ColumnFilterTexts.md#cancel)
- [clear](ColumnFilterTexts.md#clear)
- [columnsTitle](ColumnFilterTexts.md#columnstitle)
- [datePlaceholder](ColumnFilterTexts.md#dateplaceholder)
- [invalidBoolean](ColumnFilterTexts.md#invalidboolean)
- [invalidDate](ColumnFilterTexts.md#invaliddate)
- [invalidNumber](ColumnFilterTexts.md#invalidnumber)
- [invalidText](ColumnFilterTexts.md#invalidtext)
- [noValues](ColumnFilterTexts.md#novalues)
- [numberPlaceholder](ColumnFilterTexts.md#numberplaceholder)
- [ok](ColumnFilterTexts.md#ok)
- [operators](ColumnFilterTexts.md#operators)
- [searchColumnsPlaceholder](ColumnFilterTexts.md#searchcolumnsplaceholder)
- [searchPlaceholder](ColumnFilterTexts.md#searchplaceholder)
- [searchValuesPlaceholder](ColumnFilterTexts.md#searchvaluesplaceholder)
- [selectAll](ColumnFilterTexts.md#selectall)

### Methods

- [selectedValuesCount](ColumnFilterTexts.md#selectedvaluescount)
- [stillApplied](ColumnFilterTexts.md#stillapplied)
- [valuesTruncated](ColumnFilterTexts.md#valuestruncated)
- [create](ColumnFilterTexts.md#create)

## Constructors

### constructor

• **new ColumnFilterTexts**(): [`ColumnFilterTexts`](ColumnFilterTexts.md)

#### Returns

[`ColumnFilterTexts`](ColumnFilterTexts.md)

## Properties

### andLabel

• **andLabel**: `string` = `"and"`

#### Implementation of

[ColumnFilterTextsIf](../interfaces/ColumnFilterTextsIf.md).[andLabel](../interfaces/ColumnFilterTextsIf.md#andlabel)

#### Defined in

[src/lib/table/column-filter/column-filter-options.ts:127](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/column-filter/column-filter-options.ts#L127)

___

### blanks

• **blanks**: `string` = `"(Blanks)"`

#### Implementation of

[ColumnFilterTextsIf](../interfaces/ColumnFilterTextsIf.md).[blanks](../interfaces/ColumnFilterTextsIf.md#blanks)

#### Defined in

[src/lib/table/column-filter/column-filter-options.ts:123](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/column-filter/column-filter-options.ts#L123)

___

### booleanPlaceholder

• **booleanPlaceholder**: `string` = `"true, false"`

Placeholder of a filter row input of a **boolean** column. Default `"true, false"`.

**`Since`**

1.1.122

#### Implementation of

[ColumnFilterTextsIf](../interfaces/ColumnFilterTextsIf.md).[booleanPlaceholder](../interfaces/ColumnFilterTextsIf.md#booleanplaceholder)

#### Defined in

[src/lib/table/column-filter/column-filter-options.ts:148](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/column-filter/column-filter-options.ts#L148)

___

### cancel

• **cancel**: `string` = `"Cancel"`

#### Implementation of

[ColumnFilterTextsIf](../interfaces/ColumnFilterTextsIf.md).[cancel](../interfaces/ColumnFilterTextsIf.md#cancel)

#### Defined in

[src/lib/table/column-filter/column-filter-options.ts:125](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/column-filter/column-filter-options.ts#L125)

___

### clear

• **clear**: `string` = `"Clear"`

#### Implementation of

[ColumnFilterTextsIf](../interfaces/ColumnFilterTextsIf.md).[clear](../interfaces/ColumnFilterTextsIf.md#clear)

#### Defined in

[src/lib/table/column-filter/column-filter-options.ts:126](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/column-filter/column-filter-options.ts#L126)

___

### columnsTitle

• **columnsTitle**: `string` = `"Columns"`

#### Implementation of

[ColumnFilterTextsIf](../interfaces/ColumnFilterTextsIf.md).[columnsTitle](../interfaces/ColumnFilterTextsIf.md#columnstitle)

#### Defined in

[src/lib/table/column-filter/column-filter-options.ts:129](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/column-filter/column-filter-options.ts#L129)

___

### datePlaceholder

• **datePlaceholder**: `string` = `"2026-03, >2026-01-01"`

Placeholder of a filter row input of a **date** column. Default `"2026-03, >2026-01-01"`.

**`Since`**

1.1.122

#### Implementation of

[ColumnFilterTextsIf](../interfaces/ColumnFilterTextsIf.md).[datePlaceholder](../interfaces/ColumnFilterTextsIf.md#dateplaceholder)

#### Defined in

[src/lib/table/column-filter/column-filter-options.ts:147](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/column-filter/column-filter-options.ts#L147)

___

### invalidBoolean

• **invalidBoolean**: `string` = `"Not a yes/no filter – try true, false, yes, no"`

The same for a **boolean** column. Default `"Not a yes/no filter – try true, false, yes, no"`.

**`Since`**

1.1.122

#### Implementation of

[ColumnFilterTextsIf](../interfaces/ColumnFilterTextsIf.md).[invalidBoolean](../interfaces/ColumnFilterTextsIf.md#invalidboolean)

#### Defined in

[src/lib/table/column-filter/column-filter-options.ts:152](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/column-filter/column-filter-options.ts#L152)

___

### invalidDate

• **invalidDate**: `string` = `"Not a date filter – try 2026-03, >2026-01-01, 2026-01..2026-06"`

The same for a **date** column. Default `"Not a date filter – try 2026-03, >2026-01-01, 2026-01..2026-06"`.

**`Since`**

1.1.122

#### Implementation of

[ColumnFilterTextsIf](../interfaces/ColumnFilterTextsIf.md).[invalidDate](../interfaces/ColumnFilterTextsIf.md#invaliddate)

#### Defined in

[src/lib/table/column-filter/column-filter-options.ts:150](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/column-filter/column-filter-options.ts#L150)

___

### invalidNumber

• **invalidNumber**: `string` = `"Not a number filter – try 100, >100, 10..20"`

Shown (hint below the field, `title`, announcement) when the text typed into the filter row of a **number**
column is no filter – incomplete (`>`, `10..`) or invalid (`abc`). The table keeps the last valid filter.
Default `"Not a number filter – try 100, >100, 10..20"`.

**`Since`**

1.1.122

#### Implementation of

[ColumnFilterTextsIf](../interfaces/ColumnFilterTextsIf.md).[invalidNumber](../interfaces/ColumnFilterTextsIf.md#invalidnumber)

#### Defined in

[src/lib/table/column-filter/column-filter-options.ts:149](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/column-filter/column-filter-options.ts#L149)

___

### invalidText

• **invalidText**: `string` = `"Incomplete filter – try abc, =abc, ^abc, abc$"`

The same for a **text** column (a lone operator like `=`). Default `"Incomplete filter – try abc, =abc, ^abc, abc$"`.

**`Since`**

1.1.122

#### Implementation of

[ColumnFilterTextsIf](../interfaces/ColumnFilterTextsIf.md).[invalidText](../interfaces/ColumnFilterTextsIf.md#invalidtext)

#### Defined in

[src/lib/table/column-filter/column-filter-options.ts:151](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/column-filter/column-filter-options.ts#L151)

___

### noValues

• **noValues**: `string` = `"No values"`

#### Implementation of

[ColumnFilterTextsIf](../interfaces/ColumnFilterTextsIf.md).[noValues](../interfaces/ColumnFilterTextsIf.md#novalues)

#### Defined in

[src/lib/table/column-filter/column-filter-options.ts:128](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/column-filter/column-filter-options.ts#L128)

___

### numberPlaceholder

• **numberPlaceholder**: `string` = `">100, 10..20"`

Placeholder of a filter row input of a **number** column – it shows the syntax. Default `">100, 10..20"`.
Order: [ColumnFilterColumnOptionsIf.placeholder](../interfaces/ColumnFilterColumnOptionsIf.md#placeholder) of the column, [FilterRowOptionsIf.placeholder](../interfaces/FilterRowOptionsIf.md#placeholder)
(for every type), this text, then `searchPlaceholder`.

**`Since`**

1.1.122

#### Implementation of

[ColumnFilterTextsIf](../interfaces/ColumnFilterTextsIf.md).[numberPlaceholder](../interfaces/ColumnFilterTextsIf.md#numberplaceholder)

#### Defined in

[src/lib/table/column-filter/column-filter-options.ts:146](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/column-filter/column-filter-options.ts#L146)

___

### ok

• **ok**: `string` = `"OK"`

#### Implementation of

[ColumnFilterTextsIf](../interfaces/ColumnFilterTextsIf.md).[ok](../interfaces/ColumnFilterTextsIf.md#ok)

#### Defined in

[src/lib/table/column-filter/column-filter-options.ts:124](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/column-filter/column-filter-options.ts#L124)

___

### operators

• **operators**: `Record`\<[`ColumnFilterOperator`](../modules.md#columnfilteroperator), `string`\>

#### Implementation of

[ColumnFilterTextsIf](../interfaces/ColumnFilterTextsIf.md).[operators](../interfaces/ColumnFilterTextsIf.md#operators)

#### Defined in

[src/lib/table/column-filter/column-filter-options.ts:131](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/column-filter/column-filter-options.ts#L131)

___

### searchColumnsPlaceholder

• **searchColumnsPlaceholder**: `string` = `"Search columns…"`

#### Implementation of

[ColumnFilterTextsIf](../interfaces/ColumnFilterTextsIf.md).[searchColumnsPlaceholder](../interfaces/ColumnFilterTextsIf.md#searchcolumnsplaceholder)

#### Defined in

[src/lib/table/column-filter/column-filter-options.ts:130](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/column-filter/column-filter-options.ts#L130)

___

### searchPlaceholder

• **searchPlaceholder**: `string` = `"Search"`

#### Implementation of

[ColumnFilterTextsIf](../interfaces/ColumnFilterTextsIf.md).[searchPlaceholder](../interfaces/ColumnFilterTextsIf.md#searchplaceholder)

#### Defined in

[src/lib/table/column-filter/column-filter-options.ts:120](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/column-filter/column-filter-options.ts#L120)

___

### searchValuesPlaceholder

• **searchValuesPlaceholder**: `string` = `"Search values…"`

#### Implementation of

[ColumnFilterTextsIf](../interfaces/ColumnFilterTextsIf.md).[searchValuesPlaceholder](../interfaces/ColumnFilterTextsIf.md#searchvaluesplaceholder)

#### Defined in

[src/lib/table/column-filter/column-filter-options.ts:121](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/column-filter/column-filter-options.ts#L121)

___

### selectAll

• **selectAll**: `string` = `"(Select all)"`

#### Implementation of

[ColumnFilterTextsIf](../interfaces/ColumnFilterTextsIf.md).[selectAll](../interfaces/ColumnFilterTextsIf.md#selectall)

#### Defined in

[src/lib/table/column-filter/column-filter-options.ts:122](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/column-filter/column-filter-options.ts#L122)

## Methods

### selectedValuesCount

▸ **selectedValuesCount**(`count`): `string`

#### Parameters

| Name | Type |
| :------ | :------ |
| `count` | `number` |

#### Returns

`string`

#### Implementation of

[ColumnFilterTextsIf](../interfaces/ColumnFilterTextsIf.md).[selectedValuesCount](../interfaces/ColumnFilterTextsIf.md#selectedvaluescount)

#### Defined in

[src/lib/table/column-filter/column-filter-options.ts:154](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/column-filter/column-filter-options.ts#L154)

___

### stillApplied

▸ **stillApplied**(`filterText`): `string`

Appended to the text above while a filter of the column is still applied; gets the filter as the filter row
writes it ([formatFilterCondition](../modules.md#formatfiltercondition)). Default `"Still applied: > 40"`.

#### Parameters

| Name | Type |
| :------ | :------ |
| `filterText` | `string` |

#### Returns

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

#### Implementation of

[ColumnFilterTextsIf](../interfaces/ColumnFilterTextsIf.md).[stillApplied](../interfaces/ColumnFilterTextsIf.md#stillapplied)

#### Defined in

[src/lib/table/column-filter/column-filter-options.ts:158](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/column-filter/column-filter-options.ts#L158)

___

### valuesTruncated

▸ **valuesTruncated**(`max`): `string`

#### Parameters

| Name | Type |
| :------ | :------ |
| `max` | `number` |

#### Returns

`string`

#### Implementation of

[ColumnFilterTextsIf](../interfaces/ColumnFilterTextsIf.md).[valuesTruncated](../interfaces/ColumnFilterTextsIf.md#valuestruncated)

#### Defined in

[src/lib/table/column-filter/column-filter-options.ts:162](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/column-filter/column-filter-options.ts#L162)

___

### create

▸ **create**(`partial?`): [`ColumnFilterTextsIf`](../interfaces/ColumnFilterTextsIf.md)

#### Parameters

| Name | Type |
| :------ | :------ |
| `partial?` | `Partial`\<[`ColumnFilterTextsIf`](../interfaces/ColumnFilterTextsIf.md)\> |

#### Returns

[`ColumnFilterTextsIf`](../interfaces/ColumnFilterTextsIf.md)

#### Defined in

[src/lib/table/column-filter/column-filter-options.ts:166](https://github.com/guiexperttable/mono/blob/main/packages/table/src/lib/table/column-filter/column-filter-options.ts#L166)

import type { ColumnFilterTextsIf } from "./column-filter-options.if";
import { ColumnFilterTexts } from "./column-filter-options";
import type { ColumnFilterType } from "./column-filter-type.type";

/**
 * The placeholder of a filter row input ({@link TableOptionsIf.filterRow}). Order: the placeholder of the column
 * ({@link ColumnFilterColumnOptionsIf.placeholder}), the one of the row ({@link FilterRowOptionsIf.placeholder} – for
 * every type, as up to 1.1.121), the text of the column type (`numberPlaceholder`, `datePlaceholder`,
 * `booleanPlaceholder` of {@link ColumnFilterTextsIf}: it shows the syntax), then `searchPlaceholder`.
 *
 * @param {ColumnFilterType} type - the filter type of the column
 * @param {ColumnFilterTextsIf} texts - the texts of the table ({@link TableOptionsIf.columnFilterTexts})
 * @param {string} [columnPlaceholder] - the placeholder of the column (`""` switches it off)
 * @param {string} [rowPlaceholder] - the placeholder of the filter row
 * @returns {string} the placeholder, `""` for none
 *
 * @example
 * getFilterPlaceholder("number", new ColumnFilterTexts());              // ">100, 10..20"
 * getFilterPlaceholder("number", new ColumnFilterTexts(), "min. seats"); // "min. seats"
 *
 * @category Sorting & filtering
 * @since 1.1.122
 */
export function getFilterPlaceholder(
  type: ColumnFilterType,
  texts: ColumnFilterTextsIf,
  columnPlaceholder?: string,
  rowPlaceholder?: string,
): string {
  if (columnPlaceholder !== undefined) {
    return columnPlaceholder;
  }
  if (rowPlaceholder !== undefined) {
    return rowPlaceholder;
  }
  const byType = type === "number" ? texts.numberPlaceholder
    : type === "date" ? texts.datePlaceholder
      : type === "boolean" ? texts.booleanPlaceholder
        : undefined;
  return byType ?? texts.searchPlaceholder ?? "";
}

/**
 * The text that says that the text typed into a filter row input is not applied – incomplete (`>`, `10..`) or
 * invalid for the column type (`abc` in a number column). If a filter of the column is still applied, it is named.
 *
 * @param {ColumnFilterType} type - the filter type of the column
 * @param {ColumnFilterTextsIf} texts - the texts of the table (missing members: the English defaults)
 * @param {string} [appliedFilterText] - the filter that is still applied, as {@link formatFilterCondition} writes it
 * @returns {string} e.g. `"Not a number filter – try 100, >100, 10..20. Still applied: > 40"`
 *
 * @example
 * getInvalidFilterText("number", new ColumnFilterTexts(), "> 40");
 * // "Not a number filter – try 100, >100, 10..20. Still applied: > 40"
 *
 * @category Sorting & filtering
 * @since 1.1.122
 */
export function getInvalidFilterText(
  type: ColumnFilterType,
  texts: ColumnFilterTextsIf,
  appliedFilterText?: string,
): string {
  const defaults = new ColumnFilterTexts();
  const text = type === "number" ? texts.invalidNumber ?? defaults.invalidNumber
    : type === "date" ? texts.invalidDate ?? defaults.invalidDate
      : type === "boolean" ? texts.invalidBoolean ?? defaults.invalidBoolean
        : texts.invalidText ?? defaults.invalidText;
  if (!appliedFilterText) {
    return text;
  }
  const still = texts.stillApplied ? texts.stillApplied(appliedFilterText) : defaults.stillApplied(appliedFilterText);
  return `${text}. ${still}`;
}

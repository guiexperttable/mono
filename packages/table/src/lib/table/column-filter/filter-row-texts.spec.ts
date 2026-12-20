// Prompt 030, stage C: the DOM-free parts of the filter row – which placeholder an input shows and which text says
// that the typed filter is not applied.
import { describe, expect, it } from "vitest";
import { ColumnFilterTexts, getFilterPlaceholder, getInvalidFilterText } from "@guiexpert/table";
import type { ColumnFilterTextsIf, ColumnFilterType } from "@guiexpert/table";

const texts = new ColumnFilterTexts();

describe("ColumnFilterTexts – texts of the filter row (since 1.1.122)", () => {
  it("has English defaults that show the syntax", () => {
    expect(texts.numberPlaceholder).toBe(">100, 10..20");
    expect(texts.datePlaceholder).toBe("2026-03, >2026-01-01");
    expect(texts.booleanPlaceholder).toBe("true, false");
    expect(texts.invalidNumber).toBe("Not a number filter – try 100, >100, 10..20");
    expect(texts.invalidDate).toBe("Not a date filter – try 2026-03, >2026-01-01, 2026-01..2026-06");
    expect(texts.invalidText).toBe("Incomplete filter – try abc, =abc, ^abc, abc$");
    expect(texts.invalidBoolean).toBe("Not a yes/no filter – try true, false, yes, no");
    expect(texts.stillApplied("> 40")).toBe("Still applied: > 40");
  });

  it("create() passes own texts through and keeps the defaults of the others", () => {
    const own = ColumnFilterTexts.create({
      numberPlaceholder: "z. B. >100", invalidNumber: "Keine Zahl", stillApplied: f => `Noch aktiv: ${f}`,
    });
    expect(own.numberPlaceholder).toBe("z. B. >100");
    expect(own.invalidNumber).toBe("Keine Zahl");
    expect(own.stillApplied?.("> 40")).toBe("Noch aktiv: > 40");
    expect(own.datePlaceholder).toBe(texts.datePlaceholder);
    expect(own.booleanPlaceholder).toBe(texts.booleanPlaceholder);
    expect(own.invalidDate).toBe(texts.invalidDate);
    expect(own.invalidText).toBe(texts.invalidText);
    expect(own.invalidBoolean).toBe(texts.invalidBoolean);
    expect(own.searchPlaceholder).toBe("Search");
  });
});

describe("getFilterPlaceholder", () => {
  it.each<[ColumnFilterType, string]>([
    ["number", ">100, 10..20"],
    ["date", "2026-03, >2026-01-01"],
    ["boolean", "true, false"],
    ["text", "Search"],
    ["set", "Search"],
  ])("a %s column shows its own text", (type, expected) => {
    expect(getFilterPlaceholder(type, texts)).toBe(expected);
  });

  it("order: the column, then filterRow.placeholder (for every type, as up to 1.1.121), then the type, then searchPlaceholder", () => {
    expect(getFilterPlaceholder("number", texts, "per column", "per row")).toBe("per column");
    expect(getFilterPlaceholder("number", texts, undefined, "per row")).toBe("per row");
    expect(getFilterPlaceholder("date", texts, undefined, "per row")).toBe("per row");
    expect(getFilterPlaceholder("number", texts, "", "per row")).toBe("");       // a column may switch it off
    expect(getFilterPlaceholder("number", texts, undefined, "")).toBe("");         // … and so may the row
    expect(getFilterPlaceholder("number", texts)).toBe(">100, 10..20");
  });

  it("texts without the new members (an own object written before 1.1.122) fall back to searchPlaceholder", () => {
    const old = { searchPlaceholder: "Suchen" } as ColumnFilterTextsIf;
    expect(getFilterPlaceholder("number", old)).toBe("Suchen");
    expect(getFilterPlaceholder("date", old)).toBe("Suchen");
    expect(getFilterPlaceholder("boolean", old)).toBe("Suchen");
  });
});

describe("getFilterPlaceholder – incomplete texts", () => {
  it("no text at all is an empty placeholder", () => {
    expect(getFilterPlaceholder("text", {} as ColumnFilterTextsIf)).toBe("");
    expect(getFilterPlaceholder("number", {} as ColumnFilterTextsIf)).toBe("");
  });
});

describe("getInvalidFilterText", () => {
  it.each<[ColumnFilterType, string]>([
    ["number", texts.invalidNumber],
    ["date", texts.invalidDate],
    ["boolean", texts.invalidBoolean],
    ["text", texts.invalidText],
    ["set", texts.invalidText],
  ])("a %s column has its own text", (type, expected) => {
    expect(getInvalidFilterText(type, texts)).toBe(expected);
  });

  it("names the filter that is still applied", () => {
    expect(getInvalidFilterText("number", texts, "> 40"))
      .toBe("Not a number filter – try 100, >100, 10..20. Still applied: > 40");
    expect(getInvalidFilterText("number", texts, "")).toBe(texts.invalidNumber);
  });

  it("an object without the new members: English defaults for every type", () => {
    const old = { searchPlaceholder: "Suchen" } as ColumnFilterTextsIf;
    expect(getInvalidFilterText("date", old)).toBe(texts.invalidDate);
    expect(getInvalidFilterText("boolean", old)).toBe(texts.invalidBoolean);
    expect(getInvalidFilterText("text", old)).toBe(texts.invalidText);
    expect(getInvalidFilterText("set", old)).toBe(texts.invalidText);
  });

  it("own texts; an object without the new members gets the English defaults", () => {
    const own = ColumnFilterTexts.create({ invalidDate: "Kein Datum", stillApplied: f => `Noch aktiv: ${f}` });
    expect(getInvalidFilterText("date", own, "2026-03")).toBe("Kein Datum. Noch aktiv: 2026-03");
    const old = { searchPlaceholder: "Suchen" } as ColumnFilterTextsIf;
    expect(getInvalidFilterText("number", old, "> 40")).toBe(`${texts.invalidNumber}. Still applied: > 40`);
  });
});

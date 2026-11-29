import type { FormatUnit, Formatters } from "../../shared/i18n/format";

/** A demo hub post's age as the mock writes it: "45s", "5h", "1d", "2w". */
const DEMO_POST_AGE_PATTERN = /^(\d+)\s*(s|m|min|h|d|w)$/;

const DEMO_POST_AGE_UNIT: Partial<Record<string, FormatUnit>> = {
  s: "second",
  m: "minute",
  min: "minute",
  h: "hour",
  d: "day",
  w: "week",
};

/**
 * A demo hub post's age in the reader's language, drawn the same way live
 * cards draw theirs through `formatRelativeCompact` (src/shared/lib/date.ts):
 * "5h" reads "5h" in English and "5 h" in Portuguese, "1d" reads "1 dia". A
 * string of any other shape is returned as it is.
 */
export function formatDemoPostAge(
  rawAge: string,
  formatters: Formatters,
): string {
  const [, amount, unitMark] = DEMO_POST_AGE_PATTERN.exec(rawAge.trim()) ?? [];
  if (amount === undefined || unitMark === undefined) return rawAge;
  const unit = DEMO_POST_AGE_UNIT[unitMark];
  if (!unit) return rawAge;
  return formatters.unit(Number(amount), unit, { unitDisplay: "narrow" });
}

/** Words and signs that mean money. Live Cinema pages render none of them, so
 * every live page test asserts `findMoneyText(document.body.textContent ?? "")`
 * is null. Word-bounded and case-insensitive, so "Current" and "free" pass.
 * Stems take their plural and verb forms; `fee` skips "fee-free" and `earned`
 * only matches the earnings stat ("earned to date"), so award copy such as
 * "Earned a Teddy award" passes. */
export const MONEY_TEXT_PATTERN =
  /[€$£]|\b(?:EUR|USD|GBP|CHF|euros?|rent(?:s|al|als|ed|ing)?|buy(?:s|ing)?|tip(?:s|ped|ping)?|tiers?|sustain(?:er|ers|ing)?|patrons?|ledgers?|payouts?|stipends?|fees?(?!-free)|splits?|pric(?:e|es|ed|ing)|earnings?|earned (?:to date|so far|in total)|total earned|revenues?|per month|offline downloads?|downloads? for offline)\b|\/mo(?:nth)?\b/i;

/** The first money word or sign found in `text`, or null when there is none. */
export function findMoneyText(text: string): string | null {
  const match = MONEY_TEXT_PATTERN.exec(text);
  return match ? match[0] : null;
}

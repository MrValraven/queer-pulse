/**
 * Canonical avatar-initials helpers. Before this module, ~30 features each
 * reimplemented the same "name → two-letter mark" logic inline (with subtly
 * different edge-case handling). Everything now routes through here.
 *
 * Three distinct semantics are needed in practice, so there are three helpers:
 *   - `initialsFromName`  — personal names: first + last word ("Maria João Silva" → "MS")
 *   - `leadingInitials`   — org / community names: the leading words ("Community Arts Space" → "CA")
 *   - `initialsFromParts` — DTOs that carry `firstName` / `lastName` separately
 *   - `orgBadgeInitials`  — org logo chips that pad a single-word name to two letters
 */

/**
 * Two-letter initials from a display name, taking the FIRST and LAST words and
 * skipping anything in between ("Maria João Silva" → "MS"). The right choice for
 * personal names, where the surname is the last word. Empty or whitespace-only
 * names yield `fallback` (default "").
 *
 * A persona titled "Owner Name | Poet" (`personaTitleName`) takes its initials
 * from the owner part before the bar ("Tiago Costa | Poet" → "TC").
 */
export function initialsFromName(fullName: string, fallback = ""): string {
  const [ownerPart = ""] = fullName.split(" | ");
  const words = ownerPart.trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return fallback;
  const firstInitial = words[0]?.[0] ?? "";
  const lastInitial =
    words.length > 1 ? (words[words.length - 1]?.[0] ?? "") : "";
  return (firstInitial + lastInitial).toUpperCase();
}

/** Short lowercase words that join a name's parts and carry no identity of
 *  their own ("Noite de Poesia" reads as N and P). */
const NAME_CONNECTOR_WORDS: ReadonlySet<string> = new Set([
  "de",
  "da",
  "do",
  "das",
  "dos",
  "e",
  "of",
  "the",
  "and",
]);

/**
 * Initials from the LEADING words of a name ("Community Arts Space" → "CA") —
 * one letter per word for the first `wordCount` words (default 2). Preferred for
 * org / community names, where the leading words carry the identity. Empty or
 * whitespace-only names yield `fallback` (default "").
 */
export function leadingInitials(
  fullName: string,
  {
    wordCount = 2,
    fallback = "",
    shouldSkipConnectors = false,
  }: {
    wordCount?: number;
    fallback?: string;
    /** Skips lowercase connector words (de, da, of, the, and ...) when picking
     *  letters. Falls back to the plain leading words when fewer than two
     *  words remain, so a one-word name keeps its old result. */
    shouldSkipConnectors?: boolean;
  } = {},
): string {
  const allWords = fullName.trim().split(/\s+/).filter(Boolean);
  if (allWords.length === 0) return fallback;
  const wordsWithoutConnectors = allWords.filter(
    (word) => !NAME_CONNECTOR_WORDS.has(word),
  );
  const words =
    shouldSkipConnectors && wordsWithoutConnectors.length >= 2
      ? wordsWithoutConnectors
      : allWords;
  return words
    .slice(0, wordCount)
    .map((word) => word[0] ?? "")
    .join("")
    .toUpperCase();
}

/**
 * Initials from an explicit first-name / last-name pair ("Ana", "Silva" → "AS").
 * Either part may be empty. The canonical form for `MemberRef`-style DTOs that
 * carry `firstName` / `lastName` separately.
 */
export function initialsFromParts(firstName: string, lastName: string): string {
  return `${firstName[0] ?? ""}${lastName[0] ?? ""}`.toUpperCase();
}

/**
 * Badge / logo initials for an organisation or company name: the first letters
 * of the first two words ("Casa Trans" → "CT"), or the first two characters when
 * there is only a single word ("Rádio" → "RÁ") so the mark never looks unbalanced.
 * Empty names yield `fallback` (default "QP").
 */
export function orgBadgeInitials(name: string, fallback = "QP"): string {
  const words = name.trim().split(/\s+/).filter(Boolean);
  if (words.length >= 2) {
    return `${words[0]?.[0] ?? ""}${words[1]?.[0] ?? ""}`.toUpperCase();
  }
  return ((words[0] ?? "").slice(0, 2) || fallback).toUpperCase();
}

import type { AvatarTone } from "../ui";

/** The initials tones a staff avatar picks from, by user id. */
export const STAFF_AVATAR_TONES: readonly AvatarTone[] = [
  "plum",
  "coral",
  "jade",
  "violet",
  "amber",
];

/** Whether this staff member is the person reading the page. */
export function isStaffViewer(
  summary: { id: string },
  viewerId: string | null,
): boolean {
  return viewerId !== null && summary.id === viewerId;
}

/** Up to two capitals: the first and last word's first letters. A blank
 *  name gives "", so the avatar draws its plain fallback. */
export function staffInitialsOf(displayName: string): string {
  const words = displayName.trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return "";
  const firstLetterOf = (word: string): string => Array.from(word)[0] ?? "";
  const firstWord = words[0] ?? "";
  const lastWord = words.length > 1 ? (words.at(-1) ?? "") : "";
  return (firstLetterOf(firstWord) + firstLetterOf(lastWord)).toUpperCase();
}

/** One steady initials tone per person, picked from the user id. */
export function staffToneOf(userId: string): AvatarTone {
  let codePointSum = 0;
  for (const character of userId) codePointSum += character.codePointAt(0) ?? 0;
  return STAFF_AVATAR_TONES[codePointSum % STAFF_AVATAR_TONES.length] ?? "plum";
}

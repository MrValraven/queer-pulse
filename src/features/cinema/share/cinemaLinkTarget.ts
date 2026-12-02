import { resolvedOwnOriginUrl } from "../../studio/share/studioLinkTarget";
import { CINEMA_LIMITS, CINEMA_PATTERNS } from "../api/cinema.types";

/**
 * The Cinema link grammar (contract section 6), mirroring the Studio one
 * (`studioLinkTarget.ts`): an absolute URL on one of this deployment's
 * origins, or a root-relative path, whose path is a film page:
 * `/cinema/films/<slug>`, or the same with `/watch`, which reads as the film.
 * Origins come from the Studio module, never a copy. Every other `/cinema/...`
 * path stays a plain link.
 */
export interface CinemaLinkTarget {
  kind: "film";
  slug: string;
}

export interface CinemaLinkMatch {
  target: CinemaLinkTarget;
  /** The exact substring found in the text. */
  url: string;
  /** Where `url` starts in the scanned text. */
  index: number;
}

const FILM_PATH_PATTERN =
  /^\/cinema\/films\/([a-z0-9]+(?:-[a-z0-9]+)*)(?:\/watch)?$/;
// A candidate starts at the text's start or after one of the boundary
// characters, so `example.com/cinema/...` never reads as a relative path.
const URL_START_PATTERN = /(?<=^|[\s([{<«'"])(?:https?:\/\/|\/cinema\/)\S*/gi;
const CINEMA_PATH = /^\/cinema(?:\/|$)/i;
// Trimmed off a candidate's end; `>` closes a `<` boundary, `»` closes `«`.
const TRAILING_CHARACTERS: ReadonlySet<string> = new Set([...".,;:!?)]}>»'\""]);
const SPACE_CHARACTERS: ReadonlySet<string> = new Set([" ", "\t"]);
const NEWLINE_CHARACTERS: ReadonlySet<string> = new Set(["\n"]);
// The closer that pairs with each opener a link can sit inside.
const CLOSER_BY_OPENER: ReadonlyMap<string, string> = new Map([
  ["(", ")"],
  ["[", "]"],
  ["{", "}"],
  ["<", ">"],
  ["«", "»"],
  ["'", "'"],
  ['"', '"'],
]);
/** A note with nothing left to read: brackets, punctuation and spaces only. */
const LEFTOVER_ONLY = /^[\s.,;:!?()[\]{}<>«»'"]*$/;

function withoutTrailing(text: string, characters: ReadonlySet<string>) {
  let endIndex = text.length;
  while (endIndex > 0 && characters.has(text.charAt(endIndex - 1))) {
    endIndex -= 1;
  }
  return text.slice(0, endIndex);
}

function withoutLeading(text: string, characters: ReadonlySet<string>) {
  let startIndex = 0;
  while (startIndex < text.length && characters.has(text.charAt(startIndex))) {
    startIndex += 1;
  }
  return text.slice(startIndex);
}

/** The film a link points at, or null for anything else. */
export function parseCinemaLink(url: string): CinemaLinkTarget | null {
  const parsed = resolvedOwnOriginUrl(url);
  if (!parsed) return null;
  if (parsed.username !== "" || parsed.password !== "") return null;
  const filmMatch = FILM_PATH_PATTERN.exec(parsed.pathname);
  const slug = filmMatch?.[1];
  if (
    slug === undefined ||
    slug.length > CINEMA_LIMITS.slugMax ||
    !CINEMA_PATTERNS.slug.test(slug)
  ) {
    return null;
  }
  return { kind: "film", slug };
}

/** The first Cinema link in free text: the first candidate that parses. */
export function findCinemaLink(text: string): CinemaLinkMatch | null {
  for (const candidate of text.matchAll(URL_START_PATTERN)) {
    const url = withoutTrailing(candidate[0], TRAILING_CHARACTERS);
    const target = parseCinemaLink(url);
    if (target) return { target, url, index: candidate.index };
  }
  return null;
}

/** Joins the text on either side of a removed link (Studio's note rule). */
function joinedAroundLink(rawBefore: string, rawAfter: string): string {
  let before = withoutTrailing(rawBefore, SPACE_CHARACTERS);
  let after = withoutLeading(rawAfter, SPACE_CHARACTERS);
  const closer = CLOSER_BY_OPENER.get(before.charAt(before.length - 1));
  if (closer !== undefined && after.startsWith(closer)) {
    before = withoutTrailing(before.slice(0, -1), SPACE_CHARACTERS);
    after = withoutLeading(after.slice(closer.length), SPACE_CHARACTERS);
  }
  const beforeText = withoutTrailing(before, NEWLINE_CHARACTERS);
  const afterText = withoutLeading(after, NEWLINE_CHARACTERS);
  const beforeBreakCount = before.length - beforeText.length;
  const afterBreakCount = after.length - afterText.length;
  if (beforeBreakCount > 0 && afterBreakCount > 0) {
    // A link with a line or a paragraph to itself leaves one such break.
    const breakCount = Math.max(beforeBreakCount, afterBreakCount);
    return `${beforeText}${"\n".repeat(breakCount)}${afterText}`;
  }
  const shouldJoinWithSpace =
    before !== "" &&
    after !== "" &&
    beforeBreakCount === 0 &&
    afterBreakCount === 0 &&
    !TRAILING_CHARACTERS.has(after.charAt(0));
  return `${before}${shouldJoinWithSpace ? " " : ""}${after}`;
}

/** The text with the matched link taken out (Studio's removal rules): CRLF
 *  read as LF; an opener right before the link and its closer right after it
 *  dropped with it; the two sides joined by one space (none before closing
 *  punctuation or across a line break); then trimmed. "" when only brackets,
 *  punctuation and spaces are left. */
export function textWithoutCinemaLink(
  text: string,
  match: { url: string; index: number },
): string {
  const normalizedText = text.replace(/\r\n/g, "\n");
  const shiftedIndex = text.slice(0, match.index).replace(/\r\n/g, "\n").length;
  const linkIndex = normalizedText.startsWith(match.url, shiftedIndex)
    ? shiftedIndex
    : normalizedText.indexOf(match.url);
  if (linkIndex === -1) return normalizedText.trim();
  const note = joinedAroundLink(
    normalizedText.slice(0, linkIndex),
    normalizedText.slice(linkIndex + match.url.length),
  ).trim();
  return LEFTOVER_ONLY.test(note) ? "" : note;
}

/** The canonical root-relative path; a `/watch` link reads as the film. */
export function cinemaLinkPath(target: CinemaLinkTarget): string {
  return `/cinema/films/${target.slug}`;
}

/** One key per card target. */
export function cinemaShareTargetKey(target: CinemaLinkTarget): string {
  return `${target.kind}:${target.slug}`;
}

function decodedOrSelf(pathname: string): string {
  try {
    return decodeURIComponent(pathname);
  } catch {
    return pathname;
  }
}

/**
 * Whether `href` points anywhere under `/cinema` on this deployment, card or
 * no card (the rule of `isOwnStudioUrl`): case-blind, percent-decoded one
 * pass and with repeated slashes collapsed. Userinfo on an own origin still
 * counts as own.
 */
export function isOwnCinemaUrl(href: string): boolean {
  const url = resolvedOwnOriginUrl(href);
  if (!url) return false;
  return [url.pathname, decodedOrSelf(url.pathname)].some((pathname) =>
    CINEMA_PATH.test(pathname.replace(/\/{2,}/g, "/")),
  );
}

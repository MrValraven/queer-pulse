import type { TFunction } from "../../shared/i18n/types";
import {
  POST_LINK_KINDS,
  type PostLinkKind,
} from "../../shared/links/postLinkCards/postLinkCards";
import {
  findStudioLink,
  isStudioLinkBoundary,
  resolvedOwnOriginUrl,
  type StudioLinkMatch,
  type StudioShareKind,
  textWithoutStudioLink,
} from "../studio/share/studioLinkTarget";
import {
  findCinemaLink,
  textWithoutCinemaLink,
} from "../cinema/share/cinemaLinkTarget";
import {
  CINEMA_SHARE_LABEL_KEY,
  cinemaShareLabelText,
} from "../cinema/share/cinemaShareLabel";
import {
  cinemaLinkInQuoteSnippet,
  studioKindInQuoteSnippet,
} from "./internalLinkTargets";
import {
  studioShareLabelKey,
  studioShareLabelText,
} from "../studio/share/studioShareLabel";

/**
 * An inbox row's text for a message that carries a Studio link: the note,
 * then the "Studio track" style label where the URL stood (spec section 2).
 * The label names the kind only, because a title would need a Studio read per
 * row. A translator that echoes the key (a namespace still loading, or the
 * live-patch path, which has none) falls back to the eager `shared` catalog.
 * The text is the whole message (never cut by the server), so no tail step.
 */
export function studioSharePreviewText(
  text: string,
  translate?: TFunction,
): string {
  const match = findStudioLink(text);
  if (!match) return hiddenLinkPreviewText(text, translate);
  // A Cinema link beside the Studio one carries a film slug (a title), and a
  // preview link carries a bearer token; the first Studio link names the
  // label, and every Studio, film and preview link leaves the note (SEC-163).
  const note = withoutEveryHiddenLink(withoutEveryPostLink(text));
  return joinedWithLabel(note, match.target.kind, translate);
}

/**
 * The text with every whole Cinema film link taken out, by the same note rule
 * as one link. A film slug carries the film's title, so no preview keeps one.
 * Stops once nothing matches or a pass leaves the text as long as it was.
 */
export function withoutEveryCinemaLink(text: string): string {
  let remaining = text;
  for (
    let match = findCinemaLink(remaining);
    match !== null;
    match = findCinemaLink(remaining)
  ) {
    const shorter = textWithoutCinemaLink(remaining, match);
    if (shorter.length >= remaining.length) return remaining;
    remaining = shorter;
  }
  return remaining;
}

/**
 * The same reading for a text the server cut (a search hit, a starred row, a
 * pinned banner snippet, a quote): the first Studio link (whole, or cut at
 * the tail) names the label, else a film link, else a Studio preview link.
 * SEC-123: the note then drops EVERY Studio link, film link and preview
 * link, whole ones anywhere and a Cinema or Studio link cut at the tail, so
 * no film slug, partial slug or preview token shows. Text with none of them
 * comes back as it is.
 */
export function studioSnippetPreviewText(
  text: string,
  translate?: TFunction,
): string {
  const label = snippetLabelOf(text, translate);
  if (label === null) return text;
  const note = withoutCutLinkAtTail(
    withoutEveryHiddenLink(withoutEveryPostLink(text)),
  );
  return note ? `${note} · ${label}` : label;
}

/** SEC-121: a Studio preview link's label key. */
export const STUDIO_PREVIEW_LABEL_KEY = "shared:studioShare.preview";
const STUDIO_PREVIEW_LABEL_FALLBACK = "Studio preview";

/** Where a Studio or Cinema link candidate may start (the grammars' heads). */
const SNIPPET_LINK_START = /https?:\/\/|\/(?:studio|cinema)\//gi;
// Sticky: reads the non-whitespace run from `lastIndex` without slicing.
const SNIPPET_RUN = /\S+/y;
const SNIPPET_TRAILING: ReadonlySet<string> = new Set([...".,;:!?)]}>»'\""]);
const SNIPPET_OPENERS: ReadonlySet<string> = new Set([..."([{<«'\""]);
const WHITESPACE_CHARACTER = /\s/;
/** A film page: its slug is the film's title. */
const CINEMA_FILM_PATH = /^\/cinema\/films\//i;
/** A preview page: its token is a bearer secret. */
const STUDIO_PREVIEW_PATH = /^\/studio\/preview(?:\/|$)/i;
/** A film page or a preview page, whatever the rest of the path holds. */
const HIDDEN_LINK_PATH = /^\/(?:cinema\/films\/|studio\/preview(?:\/|$))/i;
/** Any Cinema or Studio page, for a link the server cut at the tail. */
const OWN_LINK_FAMILY_PATH = /^\/(?:cinema|studio)(?:\/|$)/i;

interface SnippetLinkCandidate {
  url: string;
  index: number;
}

/** The label the snippet reads as, or null when it holds no such link. */
function snippetLabelOf(text: string, translate?: TFunction): string | null {
  const kind = studioKindInQuoteSnippet(text);
  if (kind) return labelOf(kind, translate);
  const candidates = linkCandidatesOf(text);
  if (
    cinemaLinkInQuoteSnippet(text) ||
    candidates.some(({ url }) => isOwnPathMatch(url, CINEMA_FILM_PATH))
  ) {
    return cinemaLabelOf(translate);
  }
  if (candidates.some(({ url }) => isOwnPathMatch(url, STUDIO_PREVIEW_PATH))) {
    return previewLabelOf(translate);
  }
  return null;
}

/** The Studio preview label, translated when the translator resolves it. */
function previewLabelOf(translate?: TFunction): string {
  const translated = translate?.(STUDIO_PREVIEW_LABEL_KEY);
  return translated && translated !== STUDIO_PREVIEW_LABEL_KEY
    ? translated
    : STUDIO_PREVIEW_LABEL_FALLBACK;
}

/** Every link candidate in `text`, scanned as the Studio grammar scans:
 *  a start inside a scanned run is never a candidate of its own. */
function linkCandidatesOf(text: string): SnippetLinkCandidate[] {
  const candidates: SnippetLinkCandidate[] = [];
  let scannedUntil = 0;
  for (const start of text.matchAll(SNIPPET_LINK_START)) {
    const startIndex = start.index;
    if (startIndex < scannedUntil) continue;
    if (startIndex > 0 && !isStudioLinkBoundary(text.charAt(startIndex - 1))) {
      continue;
    }
    SNIPPET_RUN.lastIndex = startIndex;
    const run = SNIPPET_RUN.exec(text)?.[0] ?? "";
    scannedUntil = startIndex + run.length;
    const url = withoutTrailingCharacters(run, SNIPPET_TRAILING);
    if (url !== "") candidates.push({ url, index: startIndex });
  }
  return candidates;
}

/** True when `url` sits on this deployment (userinfo or not) and its path,
 *  case-blind, decoded one pass and with repeated slashes collapsed, matches. */
function isOwnPathMatch(url: string, pathPattern: RegExp): boolean {
  const parsed = resolvedOwnOriginUrl(url);
  if (!parsed) return false;
  return [parsed.pathname, decodedOrSelf(parsed.pathname)].some((pathname) =>
    pathPattern.test(pathname.replace(/\/{2,}/g, "/")),
  );
}

function decodedOrSelf(pathname: string): string {
  try {
    return decodeURIComponent(pathname);
  } catch {
    return pathname;
  }
}

/** The text with every whole Studio link taken out by the note rule. */
function withoutEveryStudioLink(text: string): string {
  let remaining = text;
  for (
    let match = findStudioLink(remaining);
    match !== null;
    match = findStudioLink(remaining)
  ) {
    const shorter = textWithoutStudioLink(remaining, match);
    if (shorter.length >= remaining.length) return remaining;
    remaining = shorter;
  }
  return remaining;
}

/**
 * SEC-123/163: security text. Each card kind's redaction for a preview note.
 * The map is complete over `PostLinkKind`, so a new kind fails to compile
 * until its redaction is decided.
 */
const WITHOUT_EVERY_LINK_BY_KIND = {
  studio: withoutEveryStudioLink,
  cinema: withoutEveryCinemaLink,
} satisfies Record<PostLinkKind, (text: string) => string>;

/** The text with every whole card link of every kind taken out, kind by
 *  kind in `POST_LINK_KINDS` order (Studio, then Cinema). */
function withoutEveryPostLink(text: string): string {
  let remaining = text;
  for (const kind of POST_LINK_KINDS) {
    remaining = WITHOUT_EVERY_LINK_BY_KIND[kind](remaining);
  }
  return remaining;
}

/** The text with every film or preview link the card grammars leave alone
 *  (userinfo, an odd spelling, a preview token) taken out by the note rule. */
function withoutEveryHiddenLink(text: string): string {
  let remaining = text;
  for (
    let candidate = firstHiddenLinkOf(remaining);
    candidate !== undefined;
    candidate = firstHiddenLinkOf(remaining)
  ) {
    const shorter = textWithoutStudioLink(remaining, noteMatchOf(candidate));
    if (shorter.length >= remaining.length) return remaining;
    remaining = shorter;
  }
  return remaining;
}

function firstHiddenLinkOf(text: string): SnippetLinkCandidate | undefined {
  return linkCandidatesOf(text).find(({ url }) =>
    isOwnPathMatch(url, HIDDEN_LINK_PATH),
  );
}

/** `textWithoutStudioLink` finds the link by its url and reads nothing else,
 *  so any url goes out by the same note rule through this match. */
function noteMatchOf(candidate: SnippetLinkCandidate): StudioLinkMatch {
  return {
    target: { kind: "track", id: "", startAtSeconds: null },
    url: candidate.url,
  };
}

/** The text without a Cinema or Studio link the server cut at the tail
 *  (whatever is left of its slug, id or token), and without the opener
 *  that stood right before it. Any other text comes back trimmed. */
function withoutCutLinkAtTail(text: string): string {
  const trimmed = text.trimEnd();
  let lastRunStart = trimmed.length;
  while (
    lastRunStart > 0 &&
    !WHITESPACE_CHARACTER.test(trimmed.charAt(lastRunStart - 1))
  ) {
    lastRunStart -= 1;
  }
  const lastRun = trimmed.slice(lastRunStart);
  const cutLink = linkCandidatesOf(lastRun)[0];
  if (!cutLink) return trimmed.trim();
  const cutText = lastRun.slice(cutLink.index);
  if (!isOwnPathMatch(cutText, OWN_LINK_FAMILY_PATH)) return trimmed.trim();
  const kept = trimmed.slice(0, lastRunStart + cutLink.index);
  return withoutTrailingCharacters(kept, SNIPPET_OPENERS).trim();
}

function withoutTrailingCharacters(
  text: string,
  characters: ReadonlySet<string>,
): string {
  let endIndex = text.length;
  while (endIndex > 0 && characters.has(text.charAt(endIndex - 1))) {
    endIndex -= 1;
  }
  return text.slice(0, endIndex);
}

/** A whole message with no Studio card link. A film link (whole, or one the
 *  Cinema grammar leaves alone, such as userinfo) reads as the note, then the
 *  Cinema label where the link stood; else a Studio preview link reads as the
 *  note, then the preview label (SEC-163). Either way every film and preview
 *  link leaves the note, so no slug or token shows. Any other text comes back
 *  as it is. */
function hiddenLinkPreviewText(text: string, translate?: TFunction): string {
  const candidates = linkCandidatesOf(text);
  const hasFilmLink =
    findCinemaLink(text) !== null ||
    candidates.some(({ url }) => isOwnPathMatch(url, CINEMA_FILM_PATH));
  if (hasFilmLink) {
    const note = withoutEveryHiddenLink(withoutEveryCinemaLink(text));
    return joinedWithNoteLabel(note, cinemaLabelOf(translate));
  }
  const hasPreviewLink = candidates.some(({ url }) =>
    isOwnPathMatch(url, STUDIO_PREVIEW_PATH),
  );
  if (hasPreviewLink) {
    return joinedWithNoteLabel(
      withoutEveryHiddenLink(text),
      previewLabelOf(translate),
    );
  }
  return text;
}

function joinedWithNoteLabel(note: string, label: string): string {
  return note ? `${note} · ${label}` : label;
}

function cinemaLabelOf(translate?: TFunction): string {
  const translated = translate?.(CINEMA_SHARE_LABEL_KEY);
  return translated && translated !== CINEMA_SHARE_LABEL_KEY
    ? translated
    : cinemaShareLabelText();
}

function joinedWithLabel(
  note: string,
  kind: StudioShareKind,
  translate?: TFunction,
): string {
  const label = labelOf(kind, translate);
  return note ? `${note} · ${label}` : label;
}

function labelOf(kind: StudioShareKind, translate?: TFunction): string {
  const key = studioShareLabelKey(kind);
  const translated = translate?.(key);
  return translated && translated !== key
    ? translated
    : studioShareLabelText(kind);
}

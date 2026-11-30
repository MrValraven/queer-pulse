import { personaPath } from "../../app/routeMap";
import type { ImageSlotTint } from "../../shared/components/ui";
import type { Language, TFunction } from "../../shared/i18n/types";
import {
  CINEMA_FILMMAKER_PERSONA_KIND,
  type CinemaBrowseSort,
  type CinemaCreditRole,
  type CinemaFormat,
  type CinemaIdentityTag,
  type CinemaMadeBy,
  type CinemaMood,
  type CinemaOpenCallType,
  type CinemaSubmissionStatus,
  type CinemaTitleKind,
} from "./api/cinema.types";
import { SORT_OPTIONS } from "./cinemaBrowse.data";
import { cinemaFilmmakerPath } from "./cinemaPaths";
import { IDENTITY_TAGS } from "./cinemaSubmit.data";

/** Label keys for every Cinema vocabulary, so a page never builds a key by
 * hand. Each record is exhaustive over its contract vocabulary. */

export const KIND_LABEL_KEYS: Record<CinemaTitleKind, string> = {
  film: "cinema:format.feature",
  short: "cinema:format.short",
};

export const FORMAT_LABEL_KEYS: Record<CinemaFormat, string> = {
  documentary: "cinema:format.documentary",
  experimental: "cinema:format.experimental",
  narrative: "cinema:live.format.narrative",
  animation: "cinema:live.format.animation",
  essay: "cinema:live.format.essay",
  hybrid: "cinema:live.format.hybrid",
};

export const MOOD_LABEL_KEYS: Record<CinemaMood, string> = {
  slow: "cinema:browse.mood.slow",
  tender: "cinema:browse.mood.tender",
  political: "cinema:browse.mood.political",
  funny: "cinema:browse.mood.funny",
  healing: "cinema:browse.mood.healing",
  joyful: "cinema:browse.mood.joyful",
};

export const MADE_BY_LABEL_KEYS: Record<CinemaMadeBy, string> = {
  trans: "cinema:browse.madeBy.trans",
  lesbian: "cinema:browse.madeBy.lesbian",
  gay: "cinema:browse.madeBy.gay",
  "non-binary": "cinema:browse.madeBy.nonBinary",
  members: "cinema:browse.madeBy.qpMembers",
  bi: "cinema:live.madeBy.bi",
  queer: "cinema:live.madeBy.queer",
  intersex: "cinema:live.madeBy.intersex",
  asexual: "cinema:live.madeBy.asexual",
};

export const IDENTITY_TAG_LABEL_KEYS = Object.fromEntries(
  IDENTITY_TAGS.map((option) => [option.value, option.labelKey]),
) as Record<CinemaIdentityTag, string>;

export const CREDIT_ROLE_LABEL_KEYS: Record<CinemaCreditRole, string> = {
  director: "cinema:live.role.director",
  co_director: "cinema:live.role.coDirector",
  writer: "cinema:live.role.writer",
  producer: "cinema:live.role.producer",
  cinematographer: "cinema:live.role.cinematographer",
  editor: "cinema:live.role.editor",
  composer: "cinema:live.role.composer",
  cast: "cinema:live.role.cast",
  other: "cinema:live.role.other",
};

export const OPEN_CALL_TYPE_LABEL_KEYS: Record<CinemaOpenCallType, string> = {
  commission: "cinema:live.openCalls.type.commission",
  residency: "cinema:live.openCalls.type.residency",
  mentorship: "cinema:live.openCalls.type.mentorship",
  programme: "cinema:live.openCalls.type.programme",
};

export const SUBMISSION_STATUS_LABEL_KEYS: Record<
  CinemaSubmissionStatus,
  string
> = {
  received: "cinema:live.submissions.status.received",
  in_review: "cinema:live.submissions.status.inReview",
  accepted: "cinema:live.submissions.status.accepted",
  declined: "cinema:live.submissions.status.declined",
  withdrawn: "cinema:live.submissions.status.withdrawn",
};

export const SORT_LABEL_KEYS = Object.fromEntries(
  SORT_OPTIONS.map((option) => [option.value, option.labelKey]),
) as Record<CinemaBrowseSort, string>;

/** Terms versions that have a translated record. A version with no entry
 * shows the English record alone. */
export const TERMS_TRANSLATION_KEYS: Record<string, string> = {
  "cinema-screening-2026-11": "cinema:live.terms.cinemaScreening202611",
};

const SECONDS_PER_MINUTE = 60;
const MINUTES_PER_HOUR = 60;

/** "1 h 32 min" style label, or null when the runtime is unknown. */
export function formatDurationLabel(
  durationSeconds: number | null,
  t: TFunction,
): string | null {
  if (
    durationSeconds === null ||
    !Number.isFinite(durationSeconds) ||
    durationSeconds <= 0
  ) {
    return null;
  }
  const totalMinutes = Math.max(
    1,
    Math.round(durationSeconds / SECONDS_PER_MINUTE),
  );
  // Non-breaking spaces keep "1h 44m" (pt "1 h 44 min") on one line in
  // narrow card meta rows.
  if (totalMinutes >= MINUTES_PER_HOUR) {
    return keepOnOneLine(
      t("cinema:live.common.durationHours", {
        hours: Math.floor(totalMinutes / MINUTES_PER_HOUR),
        minutes: totalMinutes % MINUTES_PER_HOUR,
      }),
    );
  }
  return keepOnOneLine(
    t("cinema:live.common.durationMinutes", { minutes: totalMinutes }),
  );
}

const NON_BREAKING_SPACE = " ";

function keepOnOneLine(label: string): string {
  return label.replace(/ /g, NON_BREAKING_SPACE);
}

/** 65 becomes "1:05", 3725 becomes "1:02:05". */
export function formatTimecode(seconds: number): string {
  const safeSeconds = Number.isFinite(seconds) ? Math.max(0, seconds) : 0;
  const wholeSeconds = Math.floor(safeSeconds);
  const hours = Math.floor(wholeSeconds / 3600);
  const minutes = Math.floor((wholeSeconds % 3600) / SECONDS_PER_MINUTE);
  const remainder = wholeSeconds % SECONDS_PER_MINUTE;
  const paddedRemainder = String(remainder).padStart(2, "0");
  if (hours > 0) {
    return `${hours}:${String(minutes).padStart(2, "0")}:${paddedRemainder}`;
  }
  return `${minutes}:${paddedRemainder}`;
}

const displayNamesCache = new Map<string, Intl.DisplayNames>();

function localeOf(language: Language): string {
  return language === "pt" ? "pt-PT" : "en";
}

function displayName(
  type: "region" | "language",
  code: string,
  language: Language,
): string {
  const cacheKey = `${language}:${type}`;
  try {
    let displayNames = displayNamesCache.get(cacheKey);
    if (!displayNames) {
      displayNames = new Intl.DisplayNames([localeOf(language)], { type });
      displayNamesCache.set(cacheKey, displayNames);
    }
    return displayNames.of(code) ?? code;
  } catch (error) {
    if (error instanceof RangeError) return code;
    throw error;
  }
}

/** ISO 3166 region code to a country name; unknown codes come back as given. */
export function countryName(code: string, language: Language): string {
  return displayName("region", code, language);
}

/** BCP 47 code to a language name, region kept ("pt-BR"); unknown codes come
 * back as given. */
export function languageName(code: string, language: Language): string {
  return displayName("language", code, language);
}

/** "A, B and C" in the member's language. */
export function listNames(names: string[], language: Language): string {
  try {
    return new Intl.ListFormat(localeOf(language), {
      style: "long",
      type: "conjunction",
    }).format(names);
  } catch (error) {
    if (error instanceof RangeError) return names.join(", ");
    throw error;
  }
}

const DEFAULT_TINT: ImageSlotTint = "coral";
const TINTS: readonly ImageSlotTint[] = [DEFAULT_TINT, "jade", "plum"];

/** A stable tint per id, so a poster placeholder keeps its colour. */
export function tintForId(id: string): ImageSlotTint {
  let hash = 0;
  for (let index = 0; index < id.length; index += 1) {
    hash = (hash * 31 + id.charCodeAt(index)) >>> 0;
  }
  return TINTS[hash % TINTS.length] ?? DEFAULT_TINT;
}

/** Splits a display name so the last word can be emphasised. */
export function splitDisplayName(name: string): { pre: string; em: string } {
  const trimmedName = name.trim();
  if (trimmedName === "") return { pre: "", em: "" };
  const lastSpaceIndex = trimmedName.lastIndexOf(" ");
  if (lastSpaceIndex === -1) return { pre: "", em: trimmedName };
  return {
    pre: trimmedName.slice(0, lastSpaceIndex + 1),
    em: trimmedName.slice(lastSpaceIndex + 1),
  };
}

/** First letters of the first and last word, at most two, uppercase. */
export function initialsOf(name: string): string {
  const words = name.trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return "";
  const firstLetterOf = (word: string | undefined) =>
    word === undefined ? "" : (Array.from(word)[0] ?? "");
  const letters =
    words.length === 1
      ? firstLetterOf(words[0])
      : firstLetterOf(words[0]) + firstLetterOf(words.at(-1));
  return letters.toUpperCase();
}

/** Directors and filmmaker personas link to the Cinema filmmaker page; every
 * other credit links to the member's public persona page. */
export function personaLinkFor(
  persona: { handle: string; kind: string },
  roles: CinemaCreditRole[],
): string {
  const isFilmmaker =
    persona.kind === CINEMA_FILMMAKER_PERSONA_KIND ||
    roles.includes("director") ||
    roles.includes("co_director");
  return isFilmmaker
    ? cinemaFilmmakerPath(persona.handle)
    : personaPath(persona.handle);
}

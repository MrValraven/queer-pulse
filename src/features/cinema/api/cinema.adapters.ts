import type { Formatters } from "../../../shared/i18n/format";
import type { ImageSlotTint } from "../../../shared/components/ui";
import type { Language, TFunction } from "../../../shared/i18n/types";
import type { CoverView } from "../CinemaHero";
import type {
  HubCollectionView,
  HubShortView,
  ProgrammeFilmView,
} from "../CinemaCatalog";
import type { FilmCrewView } from "../FilmBody";
import type { FilmFactView, FilmHeroView } from "../FilmHero";
import type { RelatedFilmView } from "../FilmRelated";
import {
  CREDIT_ROLE_LABEL_KEYS,
  FORMAT_LABEL_KEYS,
  KIND_LABEL_KEYS,
  MOOD_LABEL_KEYS,
  countryName,
  formatDurationLabel,
  formatTimecode,
  initialsOf,
  languageName,
  listNames,
  personaLinkFor,
  tintForId,
} from "../cinemaLabels";
import {
  cinemaCollectionPath,
  cinemaFilmPath,
  cinemaFilmWatchPath,
  cinemaFilmmakerPath,
} from "../cinemaPaths";
import type { FilmSaveInput } from "../live/film/useFilmSave";
import type {
  CinemaCollectionCard,
  CinemaContentNote,
  CinemaCredit,
  CinemaCreditRole,
  CinemaIdentityTag,
  CinemaPick,
  CinemaTitleCard,
  CinemaTitleDetail,
} from "./cinema.types";

const MAX_PERCENT = 100;
// The space before the dot is a no-break space, so a wrapped meta line breaks
// after the dot and the next line never opens with one.
const META_SEPARATOR = " · ";

export interface CinemaLabelContext {
  t: TFunction;
  language: Language;
  fmt: Formatters;
}

export interface FilmCardView {
  id: string;
  slug: string;
  filmHref: string;
  watchHref: string;
  title: string;
  /** Kind or format label, then " · " and the year when known. */
  eyebrow: string;
  /** Directors, country names and duration joined by " · ", empty parts dropped. */
  metaLine: string;
  coverUrl?: string;
  tint: ImageSlotTint;
  /** "CC " and the language name, one per caption language. */
  captionTags: string[];
  durationLabel: string | null;
  progressPercent: number | null;
  isFinished: boolean;
  saveInput: FilmSaveInput;
}

export interface FilmCreditView extends Omit<FilmCrewView, "actions"> {
  creditId: string;
  displayName: string;
  roleLabel: string;
  isMine: boolean;
  myIdentityTags: CinemaIdentityTag[] | null;
}

export interface ContentNoteView {
  key: string;
  topic: string;
  detail: string | null;
  timeLabel: string | null;
}

export interface FilmDetailView {
  id: string;
  slug: string;
  title: string;
  watchHref: string;
  isResumable: boolean;
  durationLabel: string | null;
  hero: FilmHeroView;
  synopsis: string[];
  statement: string[];
  credits: FilmCreditView[];
  notes: ContentNoteView[];
  hasPhotosensitivityWarning: boolean;
  collections: {
    key: string;
    to: string;
    title: string;
    curatorLine: string;
  }[];
  /** First director credit with a persona. */
  leadFilmmaker: {
    name: string;
    href: string;
    avatarUrl: string | null;
  } | null;
  related: RelatedFilmView[];
  saveInput: FilmSaveInput;
}

/** Director names joined for the member's language; "" when there are none. */
export function directorsLine(
  card: CinemaTitleCard,
  language: Language,
): string {
  if (card.directors.length === 0) return "";
  return listNames(
    card.directors.map((director) => director.name),
    language,
  );
}

/** Finished is 100; null without progress or a known length; otherwise the
 * watched share, rounded and kept inside 0 to 100. */
export function progressPercentOf(card: CinemaTitleCard): number | null {
  const progress = card.myProgress;
  if (progress === null) return null;
  if (progress.finished) return MAX_PERCENT;
  const { durationSeconds } = card;
  if (
    durationSeconds === null ||
    !Number.isFinite(durationSeconds) ||
    durationSeconds <= 0
  ) {
    return null;
  }
  const rawPercent = (progress.positionSeconds / durationSeconds) * MAX_PERCENT;
  if (!Number.isFinite(rawPercent)) return null;
  return Math.min(MAX_PERCENT, Math.max(0, Math.round(rawPercent)));
}

/** Splits on blank lines; each paragraph is trimmed and empty ones dropped. */
export function splitParagraphs(text: string | null): string[] {
  if (text === null) return [];
  return text
    .split(/\r?\n\s*\r?\n/)
    .map((paragraph) => paragraph.trim())
    .filter((paragraph) => paragraph !== "");
}

function countriesLine(countries: string[], language: Language): string {
  if (countries.length === 0) return "";
  return listNames(
    countries.map((code) => countryName(code, language)),
    language,
  );
}

function formatLabelOf(card: CinemaTitleCard, t: TFunction): string {
  return t(
    card.format === null
      ? KIND_LABEL_KEYS[card.kind]
      : FORMAT_LABEL_KEYS[card.format],
  );
}

function eyebrowOf(card: CinemaTitleCard, t: TFunction): string {
  const formatLabel = formatLabelOf(card, t);
  return card.year === null
    ? formatLabel
    : `${formatLabel}${META_SEPARATOR}${card.year}`;
}

function metaLineOf(card: CinemaTitleCard, labels: CinemaLabelContext): string {
  return [
    directorsLine(card, labels.language),
    countriesLine(card.countries, labels.language),
    formatDurationLabel(card.durationSeconds, labels.t) ?? "",
  ]
    .filter((part) => part !== "")
    .join(META_SEPARATOR);
}

function saveInputOf(
  card: CinemaTitleCard,
  labels: CinemaLabelContext,
  synopsis: string | null,
): FilmSaveInput {
  return {
    id: card.id,
    slug: card.slug,
    title: card.title,
    directorsLine: directorsLine(card, labels.language),
    durationLabel: formatDurationLabel(card.durationSeconds, labels.t),
    synopsis,
  };
}

export function toFilmCardView(
  card: CinemaTitleCard,
  labels: CinemaLabelContext,
): FilmCardView {
  const { t, language } = labels;
  return {
    id: card.id,
    slug: card.slug,
    filmHref: cinemaFilmPath(card.slug),
    watchHref: cinemaFilmWatchPath(card.slug),
    title: card.title,
    eyebrow: eyebrowOf(card, t),
    metaLine: metaLineOf(card, labels),
    ...(card.coverImageUrl === null ? {} : { coverUrl: card.coverImageUrl }),
    tint: tintForId(card.id),
    captionTags: card.captionLanguages.map(
      (code) => `CC ${languageName(code, language)}`,
    ),
    durationLabel: formatDurationLabel(card.durationSeconds, t),
    progressPercent: progressPercentOf(card),
    isFinished: card.myProgress?.finished === true,
    saveInput: saveInputOf(card, labels, null),
  };
}

/** A new arrival on the hub programme row: no badge and no curator note. */
export function toArrivalFilmView(
  card: CinemaTitleCard,
  labels: CinemaLabelContext,
): ProgrammeFilmView {
  return {
    key: card.id,
    to: cinemaFilmPath(card.slug),
    ...(card.coverImageUrl === null ? {} : { image: card.coverImageUrl }),
    tint: tintForId(card.id),
    kicker: eyebrowOf(card, labels.t),
    title: { pre: card.title },
    meta: metaLineOf(card, labels),
  };
}

/** A programme pick: the curator's note, then the curator's name. */
export function toProgrammeFilmView(
  pick: CinemaPick,
  labels: CinemaLabelContext,
): ProgrammeFilmView {
  return {
    ...toArrivalFilmView(pick.title, labels),
    ...(pick.note === null ? {} : { note: pick.note }),
    ...(pick.curator === null ? {} : { by: pick.curator.name }),
  };
}

export function toCoverView(
  pick: CinemaPick,
  labels: CinemaLabelContext,
): CoverView {
  const { t } = labels;
  const { title: card } = pick;
  return {
    ...(card.coverImageUrl === null ? {} : { image: card.coverImageUrl }),
    kicker: t("cinema:live.hub.coverKicker"),
    title: { pre: card.title },
    meta: metaLineOf(card, labels),
    ...(pick.curator === null
      ? {}
      : {
          curatorWho: t("cinema:live.hub.programmedBy", {
            name: pick.curator.name,
          }),
        }),
    ...(pick.note === null ? {} : { curatorBody: pick.note }),
  };
}

export function toHubCollectionView(
  card: CinemaCollectionCard,
  labels: CinemaLabelContext,
): HubCollectionView {
  const { t, language, fmt } = labels;
  const curatorNames = card.curators.map((curator) => curator.persona.name);
  return {
    key: card.id,
    to: cinemaCollectionPath(card.slug),
    tag: fmt.date(new Date(card.publishedAt), {
      month: "long",
      year: "numeric",
    }),
    title: { pre: card.title },
    desc: card.tagline ?? "",
    by: curatorNames.length === 0 ? "" : listNames(curatorNames, language),
    avatarInitials: initialsOf(curatorNames[0] ?? ""),
    count: t("cinema:live.common.filmCount", { count: card.titleCount }),
  };
}

/** A short on the hub "made here" row, with no watch count. */
export function toHubShortView(
  card: CinemaTitleCard,
  labels: CinemaLabelContext,
): HubShortView {
  return {
    key: card.id,
    to: cinemaFilmPath(card.slug),
    eyebrow: eyebrowOf(card, labels.t),
    title: { pre: card.title },
    desc: [
      countriesLine(card.countries, labels.language),
      formatDurationLabel(card.durationSeconds, labels.t) ?? "",
    ]
      .filter((part) => part !== "")
      .join(META_SEPARATOR),
    metaBy: directorsLine(card, labels.language),
  };
}

function distinctValues(values: string[]): string[] {
  return [...new Set(values)];
}

/** Language, captions and country, in that order. Audio description and sign
 * language never get a row, because Cinema carries neither in v1. */
export function toFactViews(
  detail: CinemaTitleDetail,
  labels: CinemaLabelContext,
): FilmFactView[] {
  const { t, language } = labels;
  const spokenLanguages = detail.spokenLanguages.map((code) =>
    languageName(code, language),
  );
  const captionLabels = distinctValues(
    detail.captionTracks.map((track) => track.label),
  );
  const countryNames = detail.countries.map((code) =>
    countryName(code, language),
  );
  return [
    {
      labelKey: "cinema:film.facts.language",
      value:
        spokenLanguages.length === 0
          ? t("cinema:live.film.factNotListed")
          : spokenLanguages.join(META_SEPARATOR),
      isOk: false,
    },
    {
      labelKey: "cinema:film.facts.captions",
      value:
        captionLabels.length === 0
          ? t("cinema:live.film.factNoCaptions")
          : captionLabels.join(META_SEPARATOR),
      isOk: captionLabels.length > 0,
    },
    {
      labelKey: "cinema:live.film.factCountry",
      value:
        countryNames.length === 0
          ? t("cinema:live.film.factNotListed")
          : countryNames.join(META_SEPARATOR),
      isOk: false,
    },
  ];
}

/** Why a related film sits beside this one: the same format, else a shared mood. */
export function relationReasonOf(
  detail: CinemaTitleDetail,
  card: CinemaTitleCard,
  labels: CinemaLabelContext,
): string | undefined {
  const { t } = labels;
  if (card.format !== null && card.format === detail.format) {
    return t("cinema:film.relation.sameForm", {
      format: t(FORMAT_LABEL_KEYS[card.format]),
    });
  }
  const sharedMood = card.moods.find((mood) => detail.moods.includes(mood));
  if (sharedMood !== undefined) {
    return t("cinema:live.film.relation.sharedMood", {
      mood: t(MOOD_LABEL_KEYS[sharedMood]),
    });
  }
  return undefined;
}

function creditsByPosition(credits: CinemaCredit[]): CinemaCredit[] {
  return [...credits].sort((first, second) => first.position - second.position);
}

function rolesByPersonaId(
  credits: CinemaCredit[],
): Map<string, CinemaCreditRole[]> {
  const rolesByPersona = new Map<string, CinemaCreditRole[]>();
  for (const credit of credits) {
    if (credit.persona === null) continue;
    const roles = rolesByPersona.get(credit.persona.id) ?? [];
    roles.push(credit.role);
    rolesByPersona.set(credit.persona.id, roles);
  }
  return rolesByPersona;
}

const TONE_BY_TINT: Partial<Record<ImageSlotTint, FilmCrewView["tone"]>> = {
  coral: "coral",
  jade: "jade",
};

function toCreditView(
  credit: CinemaCredit,
  rolesByPersona: Map<string, CinemaCreditRole[]>,
  t: TFunction,
): FilmCreditView {
  const name = credit.persona?.name ?? credit.displayName;
  const roleLabel = t(CREDIT_ROLE_LABEL_KEYS[credit.role]);
  return {
    key: credit.id,
    creditId: credit.id,
    initials: initialsOf(name),
    tone: TONE_BY_TINT[tintForId(credit.id)] ?? "",
    name,
    nameHref: credit.persona
      ? personaLinkFor(
          credit.persona,
          rolesByPersona.get(credit.persona.id) ?? [credit.role],
        )
      : null,
    role: roleLabel,
    // Identity tags of other people never appear; a linked persona gets the
    // member tag and every other credit gets none.
    tags: credit.persona
      ? [{ label: t("cinema:live.film.memberTag"), isMember: true }]
      : [],
    displayName: credit.displayName,
    roleLabel,
    isMine: credit.isMine,
    myIdentityTags: credit.myIdentityTags,
  };
}

function toNoteView(note: CinemaContentNote, t: TFunction): ContentNoteView {
  let timeLabel: string | null = null;
  if (note.startSeconds !== null && note.endSeconds !== null) {
    timeLabel = t("cinema:live.film.noteRange", {
      start: formatTimecode(note.startSeconds),
      end: formatTimecode(note.endSeconds),
    });
  } else if (note.startSeconds !== null) {
    timeLabel = t("cinema:live.film.noteFrom", {
      start: formatTimecode(note.startSeconds),
    });
  }
  return {
    key: note.id,
    topic: note.topic,
    detail: note.detail,
    timeLabel,
  };
}

function toRelatedView(
  detail: CinemaTitleDetail,
  card: CinemaTitleCard,
  labels: CinemaLabelContext,
): RelatedFilmView {
  const reason = relationReasonOf(detail, card, labels);
  return {
    key: card.id,
    to: cinemaFilmPath(card.slug),
    ...(card.coverImageUrl === null ? {} : { image: card.coverImageUrl }),
    tint: tintForId(card.id),
    eyebrow: eyebrowOf(card, labels.t),
    title: { pre: card.title },
    meta: metaLineOf(card, labels),
    ...(reason === undefined ? {} : { reason }),
  };
}

export function toFilmDetailView(
  detail: CinemaTitleDetail,
  labels: CinemaLabelContext,
): FilmDetailView {
  const { t, language } = labels;
  const orderedCredits = creditsByPosition(detail.credits);
  const rolesByPersona = rolesByPersonaId(orderedCredits);
  const durationLabel = formatDurationLabel(detail.durationSeconds, t);
  const leadCredit = orderedCredits.find(
    (credit) =>
      credit.persona !== null &&
      (credit.role === "director" || credit.role === "co_director"),
  );
  const heroDetail = [
    countriesLine(detail.countries, language),
    durationLabel ?? "",
  ]
    .filter((part) => part !== "")
    .join(META_SEPARATOR);

  return {
    id: detail.id,
    slug: detail.slug,
    title: detail.title,
    watchHref: cinemaFilmWatchPath(detail.slug),
    isResumable:
      detail.myProgress !== null &&
      !detail.myProgress.finished &&
      detail.myProgress.positionSeconds > 0,
    durationLabel,
    hero: {
      kicker: {
        items: [
          formatLabelOf(detail, t),
          ...(detail.year === null ? [] : [String(detail.year)]),
        ],
      },
      title: { pre: detail.title },
      meta: {
        people: detail.directors.map((director) => ({
          name: director.persona?.name ?? director.name,
          href: director.persona
            ? personaLinkFor(
                director.persona,
                rolesByPersona.get(director.persona.id) ?? ["director"],
              )
            : null,
        })),
        detail: heroDetail,
      },
      facts: toFactViews(detail, labels),
    },
    synopsis: splitParagraphs(detail.description),
    statement: splitParagraphs(detail.directorStatement),
    credits: orderedCredits.map((credit) =>
      toCreditView(credit, rolesByPersona, t),
    ),
    notes: [...detail.contentNotes]
      .sort((first, second) => first.position - second.position)
      .map((note) => toNoteView(note, t)),
    hasPhotosensitivityWarning: detail.hasPhotosensitivityWarning,
    collections: detail.collections.map((collection) => ({
      key: collection.id,
      to: cinemaCollectionPath(collection.slug),
      title: collection.title,
      curatorLine: listNames(
        collection.curators.map((curator) => curator.persona.name),
        language,
      ),
    })),
    leadFilmmaker: leadCredit?.persona
      ? {
          name: leadCredit.persona.name,
          href: cinemaFilmmakerPath(leadCredit.persona.handle),
          avatarUrl: leadCredit.persona.avatarUrl,
        }
      : null,
    related: detail.related.map((card) => toRelatedView(detail, card, labels)),
    saveInput: saveInputOf(detail, labels, detail.description),
  };
}

import { createElement, Fragment, type ReactNode } from "react";
import { personaPath, routes } from "../../../app/routeMap";
import type { ImageSlotTint } from "../../../shared/components/ui/ImageSlot";
import type {
  CinemaCollection,
  CinemaCollectionCard,
  CinemaContinueItem,
  CinemaCreditRole,
  CinemaCurator,
  CinemaFilmmaker,
  CinemaIdentityTag,
  CinemaMyCredit,
  CinemaOpenCall,
  CinemaPersonaRef,
  CinemaSubmissionMine,
  CinemaSubmissionStatus,
  CinemaTitleCard,
} from "./cinema.types";
import {
  CINEMA_FILMMAKER_PERSONA_KIND,
  CINEMA_HUB_TIMEZONE,
} from "./cinema.types";
import {
  CREDIT_ROLE_LABEL_KEYS,
  FORMAT_LABEL_KEYS,
  IDENTITY_TAG_LABEL_KEYS,
  KIND_LABEL_KEYS,
  MOOD_LABEL_KEYS,
  OPEN_CALL_TYPE_LABEL_KEYS,
  SUBMISSION_STATUS_LABEL_KEYS,
  formatDurationLabel,
  initialsOf,
  listNames,
  splitDisplayName,
  tintForId,
} from "../cinemaLabels";
import {
  cinemaCollectionPath,
  cinemaCuratorPath,
  cinemaFilmmakerPath,
  cinemaFilmPath,
  cinemaFilmWatchPath,
  cinemaSubmitPath,
} from "../cinemaPaths";
import type { FilmSaveInput } from "../live/film/useFilmSave";
import type {
  CollectionCurator,
  CollectionDetail,
  CollectionFilm,
} from "../cinemaCollection.data";
import type { Collection } from "../cinemaCollections.data";
import type {
  CuratorCollection,
  CuratorProfile,
  CuratorProgramme,
} from "../cinemaCurator.data";
import type { Filmmaker, FilmographyEntry } from "../cinemaFilmmaker.data";
import type { Commission } from "../openCalls.data";
import type { ContinueView, MakerView } from "../CinemaShortsShelves";
import {
  directorsLine,
  splitParagraphs,
  toFilmCardView,
  type CinemaLabelContext,
} from "./cinema.adapters";

const SECONDS_PER_MINUTE = 60;
const MILLISECONDS_PER_DAY = 86_400_000;
const CLOSING_SOON_DAYS = 7;
const PERCENT_MAX = 100;
const SEPARATOR = "\u00a0· ";

function twoDigits(position: number): string {
  return String(position).padStart(2, "0");
}

function joinNonEmpty(parts: (string | null | undefined)[]): string {
  return parts.filter((part): part is string => !!part).join(SEPARATOR);
}

function filmCountLabel(count: number, labels: CinemaLabelContext): string {
  return labels.t("cinema:live.common.filmCount", { count });
}

/** A week start ("2026-11-30") or any ISO date read as a calendar day, so the
 * viewer's timezone never shifts it. An unreadable date comes back as given. */
function calendarDayLabel(isoDate: string, labels: CinemaLabelContext): string {
  const date = new Date(`${isoDate.slice(0, 10)}T00:00:00Z`);
  if (Number.isNaN(date.getTime())) return isoDate;
  return labels.fmt.date(date, {
    day: "numeric",
    month: "long",
    timeZone: "UTC",
  });
}

/** A moment shown as a day in the hub timezone; unreadable input is given back. */
function momentDayLabel(
  isoMoment: string,
  labels: CinemaLabelContext,
  options: Intl.DateTimeFormatOptions,
): string {
  const date = new Date(isoMoment);
  if (Number.isNaN(date.getTime())) return isoMoment;
  return labels.fmt.date(date, { ...options, timeZone: CINEMA_HUB_TIMEZONE });
}

/** Paragraphs as <p> nodes, for a body that sits in a block container. */
function paragraphNodes(paragraphs: string[]): ReactNode {
  return createElement(
    Fragment,
    null,
    paragraphs.map((text, index) => createElement("p", { key: index }, text)),
  );
}

/** Paragraphs as inline text with line breaks, for a body that sits inside a
 * <p> already. */
function inlineParagraphs(paragraphs: string[]): ReactNode {
  return createElement(
    Fragment,
    null,
    paragraphs.flatMap((text, index) =>
      index === 0
        ? [text]
        : [
            createElement("br", { key: `first-break-${index}` }),
            createElement("br", { key: `second-break-${index}` }),
            text,
          ],
    ),
  );
}

/** Only a persona of the filmmaker kind has a Cinema filmmaker page; every
 * other persona links to its public persona page. */
function personaHrefByKind(persona: CinemaPersonaRef): string {
  return persona.kind === CINEMA_FILMMAKER_PERSONA_KIND
    ? cinemaFilmmakerPath(persona.handle)
    : personaPath(persona.handle);
}

function toneOf(id: string): "coral" | "jade" | "plum" {
  const tint = tintForId(id);
  if (tint === "jade") return "jade";
  if (tint === "plum") return "plum";
  return "coral";
}

function formatLabelOf(
  card: Pick<CinemaTitleCard, "format" | "kind">,
  labels: CinemaLabelContext,
): string {
  return labels.t(
    card.format ? FORMAT_LABEL_KEYS[card.format] : KIND_LABEL_KEYS[card.kind],
  );
}

function collectionTagOf(
  card: Pick<CinemaCollectionCard, "isShortsShelf">,
  labels: CinemaLabelContext,
): string {
  return labels.t(
    card.isShortsShelf
      ? "cinema:live.collections.shelfTag"
      : "cinema:live.collections.tag",
  );
}

// ── Collections ─────────────────────────────────────────────────────────────

export function toCollectionCardView(
  card: CinemaCollectionCard,
  index: number,
  labels: CinemaLabelContext,
): Collection {
  const curatorNames = card.curators.map((entry) => entry.persona.name);
  const filmCountText = filmCountLabel(card.titleCount, labels);
  return {
    slug: card.slug,
    num: twoDigits(index + 1),
    tag: collectionTagOf(card, labels),
    titlePre: card.title,
    titleEm: "",
    titlePost: "",
    desc: card.tagline ?? "",
    curator: listNames(curatorNames, labels.language),
    curatorInitials: initialsOf(curatorNames[0] ?? ""),
    stats: [filmCountText],
    footLeft: filmCountText,
    footRight: "",
    filmCount: card.titleCount,
    filters: [],
    posters: card.coverImageUrl ? [card.coverImageUrl] : [],
    href: cinemaCollectionPath(card.slug),
  };
}

function toCollectionCurators(
  collection: CinemaCollection,
  labels: CinemaLabelContext,
): CollectionCurator[] {
  return collection.curators.map((entry) => ({
    initials: initialsOf(entry.persona.name),
    name: entry.persona.name,
    role: labels.t(
      entry.role === "lead"
        ? "cinema:live.collection.role.lead"
        : "cinema:live.collection.role.coCurator",
    ),
    href: cinemaCuratorPath(entry.persona.handle),
  }));
}

function toCollectionFilm(
  entry: CinemaCollection["entries"][number],
  index: number,
  labels: CinemaLabelContext,
): CollectionFilm {
  const card = entry.title;
  const cardView = toFilmCardView(card, labels);
  return {
    num: twoDigits(index + 1),
    tint: cardView.tint,
    image: card.coverImageUrl ?? undefined,
    kicker: formatLabelOf(card, labels),
    kind: joinNonEmpty([
      card.year === null ? null : String(card.year),
      cardView.durationLabel,
    ]),
    titlePre: card.title,
    meta: directorsLine(card, labels.language),
    why: entry.whyNote ?? "",
    who: entry.whyCurator?.name ?? "",
    tags: cardView.captionTags,
    free: true,
    primary: true,
    watchTo: cinemaFilmWatchPath(card.slug),
    filmTo: cinemaFilmPath(card.slug),
  };
}

export function toCollectionDetail(
  collection: CinemaCollection,
  labels: CinemaLabelContext,
): CollectionDetail {
  const { t, fmt, language } = labels;
  const entries = [...collection.entries].sort(
    (first, second) => first.position - second.position,
  );
  const totalSeconds = entries.reduce(
    (sum, entry) => sum + (entry.title.durationSeconds ?? 0),
    0,
  );
  const runtimeLabel = formatDurationLabel(totalSeconds, t);
  const filmCountText = fmt.number(entries.length);
  const curatorsLine = listNames(
    collection.curators.map((entry) => entry.persona.name),
    language,
  );
  const paragraphs = splitParagraphs(collection.essay);
  const stats: CollectionDetail["stats"] = [
    { k: t("cinema:live.collection.stat.films"), v: filmCountText },
  ];
  const details: CollectionDetail["details"] = [
    { k: t("cinema:live.collection.details.curators"), v: curatorsLine },
    { k: t("cinema:live.collection.details.films"), v: filmCountText },
  ];
  if (runtimeLabel) {
    stats.push({
      k: t("cinema:live.collection.stat.runtime"),
      v: runtimeLabel,
    });
    details.push({
      k: t("cinema:live.collection.details.runtime"),
      v: runtimeLabel,
    });
  }
  return {
    crumbTitle: collection.title,
    tagLine: collection.tagline ?? collectionTagOf(collection, labels),
    titlePre: collection.title,
    stats,
    curators: toCollectionCurators(collection, labels),
    essayIntro: paragraphs[0] ?? "",
    essayBody: paragraphs.slice(1),
    details,
    detailsNote: "",
    films: entries.map((entry, index) =>
      toCollectionFilm(entry, index, labels),
    ),
    totalFilms: entries.length,
    progressNote: "",
    related: [],
  };
}

// ── Filmmakers and curators ─────────────────────────────────────────────────

function personaLinks(
  handle: string,
  labels: CinemaLabelContext,
): { label: string; to: string }[] {
  return [
    {
      label: labels.t("cinema:live.people.personaPageCta"),
      to: personaPath(handle),
    },
  ];
}

function toFilmographyEntry(
  entry: CinemaFilmmaker["filmography"][number],
  labels: CinemaLabelContext,
): FilmographyEntry {
  const card = entry.title;
  const roleLabels = entry.roles.map((role: CinemaCreditRole) =>
    labels.t(CREDIT_ROLE_LABEL_KEYS[role]),
  );
  return {
    href: cinemaFilmPath(card.slug),
    image: card.coverImageUrl ?? undefined,
    tint: tintForId(card.id),
    eyebrow: roleLabels.join(SEPARATOR),
    titlePre: card.title,
    meta: joinNonEmpty([
      card.year === null ? null : String(card.year),
      formatDurationLabel(card.durationSeconds, labels.t),
    ]),
  };
}

export function toFilmmakerProfile(
  dto: CinemaFilmmaker,
  labels: CinemaLabelContext,
): Filmmaker {
  const { persona } = dto;
  const nameParts = splitDisplayName(persona.name);
  return {
    slug: persona.handle,
    portrait: persona.avatarUrl ?? undefined,
    kicker: [{ label: labels.t("cinema:live.people.kindFilmmaker") }],
    namePre: nameParts.pre,
    nameEm: nameParts.em,
    bio: inlineParagraphs(splitParagraphs(persona.bio)),
    filmography: dto.filmography.map((entry) =>
      toFilmographyEntry(entry, labels),
    ),
    links: personaLinks(persona.handle, labels),
  };
}

function toCuratorProgramme(
  pick: CinemaCurator["picks"][number],
  labels: CinemaLabelContext,
): CuratorProgramme {
  const card = pick.title;
  return {
    week: labels.t("cinema:live.people.weekOf", {
      date: calendarDayLabel(pick.weekStartsOn, labels),
    }),
    poster: card.coverImageUrl ?? undefined,
    posterTint: tintForId(card.id),
    eyebrow: formatLabelOf(card, labels),
    titlePre: card.title,
    meta: joinNonEmpty([
      directorsLine(card, labels.language),
      card.year === null ? null : String(card.year),
      formatDurationLabel(card.durationSeconds, labels.t),
    ]),
    note: pick.note ?? "",
    to: cinemaFilmPath(card.slug),
  };
}

function toCuratorCollection(
  card: CinemaCollectionCard,
  personaId: string,
  labels: CinemaLabelContext,
): CuratorCollection {
  const ownEntry = card.curators.find(
    (entry) => entry.persona.id === personaId,
  );
  return {
    eyebrow: collectionTagOf(card, labels),
    titlePre: card.title,
    foot: filmCountLabel(card.titleCount, labels),
    status: labels.t(
      ownEntry?.role === "lead"
        ? "cinema:live.collection.role.lead"
        : "cinema:live.collection.role.coCurator",
    ),
    statusKind: "active",
    to: cinemaCollectionPath(card.slug),
  };
}

export function toCuratorProfile(
  dto: CinemaCurator,
  labels: CinemaLabelContext,
): CuratorProfile {
  const { persona } = dto;
  const nameParts = splitDisplayName(persona.name);
  const leadCollection =
    dto.collections.find((card) =>
      card.curators.some(
        (entry) => entry.persona.id === persona.id && entry.role === "lead",
      ),
    ) ?? dto.collections[0];
  return {
    slug: persona.handle,
    portrait: persona.avatarUrl ?? undefined,
    initials: initialsOf(persona.name),
    tone: toneOf(persona.id),
    kicker: [{ label: labels.t("cinema:live.people.kindCurator") }],
    namePre: nameParts.pre,
    nameEm: nameParts.em,
    bio: inlineParagraphs(splitParagraphs(persona.bio)),
    focus: [],
    programmes: dto.picks.map((pick) => toCuratorProgramme(pick, labels)),
    collections: dto.collections.map((card) =>
      toCuratorCollection(card, persona.id, labels),
    ),
    leadCollectionTo: leadCollection
      ? cinemaCollectionPath(leadCollection.slug)
      : routes.cinemaCollections,
    outroSub: "",
    links: personaLinks(persona.handle, labels),
  };
}

// ── Made here ───────────────────────────────────────────────────────────────

export interface ShortCardView {
  id: string;
  slug: string;
  filmHref: string;
  watchHref: string;
  title: string;
  eyebrow: string;
  makerLine: string;
  tint: ImageSlotTint;
  coverUrl?: string;
  runtimeLabel: string | null;
  captionBadge: string | null;
  moodLabels: string[];
  saveInput: FilmSaveInput;
}

export function toShortCardView(
  card: CinemaTitleCard,
  labels: CinemaLabelContext,
): ShortCardView {
  const cardView = toFilmCardView(card, labels);
  return {
    id: card.id,
    slug: card.slug,
    filmHref: cardView.filmHref,
    watchHref: cardView.watchHref,
    title: card.title,
    eyebrow: cardView.eyebrow,
    makerLine: directorsLine(card, labels.language),
    tint: cardView.tint,
    coverUrl: cardView.coverUrl,
    runtimeLabel: cardView.durationLabel,
    captionBadge:
      card.captionLanguages.length > 0
        ? labels.t("cinema:shorts.card.ccBadge")
        : null,
    moodLabels: card.moods.map((mood) => labels.t(MOOD_LABEL_KEYS[mood])),
    saveInput: cardView.saveInput,
  };
}

function continuePercentOf(item: CinemaContinueItem): number {
  const durationSeconds = item.title.durationSeconds;
  if (durationSeconds === null || durationSeconds <= 0) return 0;
  const percent = Math.round((item.positionSeconds / durationSeconds) * 100);
  return Math.min(PERCENT_MAX, Math.max(0, percent));
}

export function toContinueViews(
  items: CinemaContinueItem[],
  labels: CinemaLabelContext,
): ContinueView[] {
  return items.map((item) => {
    const { title } = item;
    const durationSeconds = title.durationSeconds;
    const hasDuration = durationSeconds !== null && durationSeconds > 0;
    const minutesLeft = hasDuration
      ? Math.max(
          1,
          Math.ceil(
            Math.max(0, durationSeconds - item.positionSeconds) /
              SECONDS_PER_MINUTE,
          ),
        )
      : null;
    return {
      key: title.id,
      to: cinemaFilmWatchPath(title.slug),
      tint: tintForId(title.id),
      image: title.coverImageUrl ?? undefined,
      title: { pre: title.title },
      percent: continuePercentOf(item),
      leftLabel:
        minutesLeft === null
          ? ""
          : labels.t("cinema:live.common.minutesLeft", {
              count: minutesLeft,
            }),
    };
  });
}

export function toMakerViews(personas: CinemaPersonaRef[]): MakerView[] {
  return personas.map((persona) => ({
    key: persona.id,
    to: personaHrefByKind(persona),
    initials: initialsOf(persona.name),
    tint: tintForId(persona.id),
    avatarUrl: persona.avatarUrl ?? undefined,
    name: persona.name,
    role: "",
  }));
}

// ── Open calls ──────────────────────────────────────────────────────────────

export function toOpenCallCardView(
  call: CinemaOpenCall,
  labels: CinemaLabelContext,
  now: Date,
): Commission {
  const { t } = labels;
  const deadlineTime = new Date(call.deadlineAt).getTime();
  const millisecondsLeft = deadlineTime - now.getTime();
  const isClosingSoon =
    call.isOpen && millisecondsLeft <= CLOSING_SOON_DAYS * MILLISECONDS_PER_DAY;
  const statusLabelKey = !call.isOpen
    ? "cinema:live.openCalls.closed"
    : isClosingSoon
      ? "cinema:live.openCalls.closingSoon"
      : "cinema:live.openCalls.open";
  const deadlineLabel = momentDayLabel(call.deadlineAt, labels, {
    dateStyle: "long",
  });
  const remaining = call.isOpen
    ? t("cinema:live.openCalls.daysLeft", {
        count: Math.max(1, Math.ceil(millisecondsLeft / MILLISECONDS_PER_DAY)),
      })
    : t("cinema:live.openCalls.closedOn", { date: deadlineLabel });
  return {
    id: call.id,
    type: t(OPEN_CALL_TYPE_LABEL_KEYS[call.callType]),
    status: !call.isOpen ? "closed" : isClosingSoon ? "closing" : "open",
    statusLabel: t(statusLabelKey),
    titlePre: call.title,
    titleEm: "",
    body: paragraphNodes(splitParagraphs(call.brief)),
    details: call.details.map((detail) => ({
      k: detail.label,
      v: detail.value,
    })),
    deadline: deadlineLabel,
    remaining,
    applyTo: call.isOpen ? cinemaSubmitPath(call.slug) : null,
    closedLabel: t("cinema:live.openCalls.closed"),
    isBriefDownloadShown: false,
  };
}

// ── My submissions and my credits ───────────────────────────────────────────

export interface SubmissionRowView {
  id: string;
  title: string;
  statusLabel: string;
  statusTone: "open" | "accepted" | "declined" | "withdrawn";
  formatLabel: string;
  posterUrl?: string;
  callTitle: string | null;
  callHref: string | null;
  personaName: string | null;
  createdLabel: string;
  decidedLabel: string | null;
  decisionNote: string | null;
  isWithdrawable: boolean;
  isAccepted: boolean;
}

const SUBMISSION_TONES: Record<
  CinemaSubmissionStatus,
  SubmissionRowView["statusTone"]
> = {
  received: "open",
  in_review: "open",
  accepted: "accepted",
  declined: "declined",
  withdrawn: "withdrawn",
};

const WITHDRAWABLE_STATUSES: readonly CinemaSubmissionStatus[] = [
  "received",
  "in_review",
  "accepted",
];

export function toSubmissionRowView(
  submission: CinemaSubmissionMine,
  labels: CinemaLabelContext,
): SubmissionRowView {
  const { t } = labels;
  return {
    id: submission.id,
    title: submission.title,
    statusLabel: t(SUBMISSION_STATUS_LABEL_KEYS[submission.status]),
    statusTone: SUBMISSION_TONES[submission.status],
    formatLabel: t(FORMAT_LABEL_KEYS[submission.format]),
    posterUrl: submission.posterUrl ?? undefined,
    callTitle: submission.openCall?.title ?? null,
    callHref: submission.openCall ? routes.cinemaOpenCalls : null,
    personaName: submission.persona?.name ?? null,
    createdLabel: labels.fmt.date(new Date(submission.createdAt)),
    decidedLabel: submission.decidedAt
      ? labels.fmt.date(new Date(submission.decidedAt))
      : null,
    decisionNote: submission.decisionNote,
    isWithdrawable: WITHDRAWABLE_STATUSES.includes(submission.status),
    isAccepted: submission.status === "accepted",
  };
}

export interface MyCreditRowView {
  creditId: string;
  filmTitle: string;
  filmHref: string | null;
  isFilmVisible: boolean;
  roleLabel: string;
  displayName: string;
  personaName: string;
  personaHref: string;
  identityTags: CinemaIdentityTag[];
  identityTagLabels: string[];
}

export function toMyCreditRowView(
  credit: CinemaMyCredit,
  labels: CinemaLabelContext,
): MyCreditRowView {
  const { t } = labels;
  return {
    creditId: credit.id,
    filmTitle: credit.title.title,
    filmHref: credit.title.isVisible ? cinemaFilmPath(credit.title.slug) : null,
    isFilmVisible: credit.title.isVisible,
    roleLabel: t(CREDIT_ROLE_LABEL_KEYS[credit.role]),
    displayName: credit.displayName,
    personaName: credit.persona.name,
    personaHref: personaHrefByKind(credit.persona),
    identityTags: credit.identityTags,
    identityTagLabels: credit.identityTags.map((tag) =>
      t(IDENTITY_TAG_LABEL_KEYS[tag]),
    ),
  };
}

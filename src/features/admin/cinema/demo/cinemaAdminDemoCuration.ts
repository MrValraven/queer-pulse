import type {
  AdminCinemaCollection,
  AdminCinemaOpenCall,
  AdminCinemaProgrammeWeek,
  CinemaCollectionBody,
  CinemaOpenCallBody,
  CinemaPersonaRef,
  ReorderCinemaCollectionsBody,
  ReplaceCinemaCollectionCuratorsBody,
  ReplaceCinemaCollectionTitlesBody,
  SaveCinemaProgrammeWeekBody,
} from "../../../cinema/api/cinema.types";
import { adminCinemaTitleRowOf } from "./cinemaAdminTitles.data";
import {
  deepCopy,
  demoLisbonToday,
  demoNotFound,
  demoNow,
  demoRefuse,
  demoShiftDate,
  demoSlugOf,
  getCinemaAdminDemoState,
  isDemoMonday,
  isDemoTitleVisible,
  nextDemoId,
  uniqueDemoSlug,
  type CinemaAdminDemoState,
} from "./cinemaAdminDemoStore";

// Demo twins of the live calls in cinemaAdminCuration.api.ts.

const PROGRAMME_WINDOW_DAYS = 84;
const DEFAULT_OPEN_CALL_LEAD_DAYS = 30;

const nowIso = () => new Date(demoNow()).toISOString();

/** The slug a write keeps: the requested one when free, else a derived one. */
function slugFor(
  rows: { id: string; slug: string }[],
  requestedSlug: string | undefined,
  fallbackTitle: string,
  ownId: string | null,
): string {
  if (requestedSlug !== undefined) {
    const isTaken = rows.some(
      (row) => row.slug === requestedSlug && row.id !== ownId,
    );
    if (isTaken) demoRefuse(409, "cinema_slug_taken");
    return requestedSlug;
  }
  return uniqueDemoSlug(
    demoSlugOf(fallbackTitle),
    rows.map((row) => row.slug),
  );
}

// Collections

function findCollection(
  state: CinemaAdminDemoState,
  collectionId: string,
): AdminCinemaCollection {
  const collection = state.collections.find((row) => row.id === collectionId);
  return collection ?? demoNotFound("cinema_collection_not_found");
}

function sortedCollections(
  state: CinemaAdminDemoState,
): AdminCinemaCollection[] {
  return deepCopy(
    [...state.collections].sort(
      (left, right) => left.position - right.position,
    ),
  );
}

function stamped(collection: AdminCinemaCollection): AdminCinemaCollection {
  collection.updatedAt = nowIso();
  return deepCopy(collection);
}

export function demoGetAdminCinemaCollections(): AdminCinemaCollection[] {
  return sortedCollections(getCinemaAdminDemoState());
}

export function demoCreateAdminCinemaCollection(
  body: CinemaCollectionBody,
): AdminCinemaCollection {
  const state = getCinemaAdminDemoState();
  const title = body.title ?? "Untitled collection";
  const collection: AdminCinemaCollection = {
    id: nextDemoId(state, "collection"),
    slug: slugFor(state.collections, body.slug, title, null),
    title,
    tagline: body.tagline ?? null,
    essay: body.essay ?? null,
    coverImageUrl: body.coverImageUrl ?? null,
    status: "draft",
    isShortsShelf: body.isShortsShelf ?? false,
    position: state.collections.length,
    publishedAt: null,
    curators: [],
    entries: [],
    updatedAt: nowIso(),
  };
  state.collections.push(collection);
  return deepCopy(collection);
}

export function demoUpdateAdminCinemaCollection(
  collectionId: string,
  body: CinemaCollectionBody,
): AdminCinemaCollection {
  const state = getCinemaAdminDemoState();
  const collection = findCollection(state, collectionId);
  if (body.slug !== undefined) {
    collection.slug = slugFor(state.collections, body.slug, "", collectionId);
  }
  const changes = Object.fromEntries(
    Object.entries({ ...body, slug: undefined }).filter(
      ([, value]) => value !== undefined,
    ),
  );
  Object.assign(collection, changes);
  return stamped(collection);
}

export function demoReplaceAdminCinemaCollectionTitles(
  collectionId: string,
  body: ReplaceCinemaCollectionTitlesBody,
): AdminCinemaCollection {
  const state = getCinemaAdminDemoState();
  const collection = findCollection(state, collectionId);
  collection.entries = body.entries.map((entry, position) => {
    const title =
      state.titles.find((row) => row.id === entry.titleId) ??
      demoNotFound("cinema_title_not_found");
    const whyCurator = entry.whyCuratorPersonaId
      ? (collection.curators.find(
          (curator) => curator.persona.id === entry.whyCuratorPersonaId,
        )?.persona ?? demoRefuse(422, "cinema_why_curator_not_curating"))
      : null;
    return {
      title: adminCinemaTitleRowOf(title),
      position,
      whyNote: entry.whyNote ?? null,
      whyCurator,
    };
  });
  return stamped(collection);
}

function curatorPersona(
  state: CinemaAdminDemoState,
  personaId: string,
): CinemaPersonaRef {
  const persona = state.personas.find((row) => row.id === personaId);
  if (!persona) return demoRefuse(422, "cinema_persona_not_linkable");
  if (persona.kind !== "curator") {
    return demoRefuse(422, "cinema_curator_persona_kind");
  }
  return persona;
}

export function demoReplaceAdminCinemaCollectionCurators(
  collectionId: string,
  body: ReplaceCinemaCollectionCuratorsBody,
): AdminCinemaCollection {
  const state = getCinemaAdminDemoState();
  const collection = findCollection(state, collectionId);
  collection.curators = body.curators.map((curator) => ({
    persona: curatorPersona(state, curator.personaId),
    role: curator.role,
  }));
  const curatorIds = new Set(
    collection.curators.map((curator) => curator.persona.id),
  );
  // A why note credited to someone who stopped curating loses its credit.
  for (const entry of collection.entries) {
    if (entry.whyCurator && !curatorIds.has(entry.whyCurator.id)) {
      entry.whyCurator = null;
    }
  }
  return stamped(collection);
}

export function demoReorderAdminCinemaCollections(
  body: ReorderCinemaCollectionsBody,
): AdminCinemaCollection[] {
  const state = getCinemaAdminDemoState();
  const currentIds = state.collections.map((row) => row.id).sort();
  const requestedIds = [...body.collectionIds].sort();
  const isSameSet =
    currentIds.length === requestedIds.length &&
    currentIds.every(
      (collectionId, index) => collectionId === requestedIds[index],
    );
  if (!isSameSet) demoRefuse(409, "cinema_collection_order_mismatch");
  body.collectionIds.forEach((collectionId, position) => {
    findCollection(state, collectionId).position = position;
  });
  return sortedCollections(state);
}

export function demoPublishAdminCinemaCollection(
  collectionId: string,
): AdminCinemaCollection {
  const state = getCinemaAdminDemoState();
  const collection = findCollection(state, collectionId);
  const hasVisibleTitle = collection.entries.some((entry) => {
    const title = state.titles.find((row) => row.id === entry.title.id);
    return title !== undefined && isDemoTitleVisible(title);
  });
  if (!hasVisibleTitle) demoRefuse(409, "cinema_collection_publish_empty");
  collection.status = "published";
  collection.publishedAt ??= nowIso();
  return stamped(collection);
}

export function demoUnpublishAdminCinemaCollection(
  collectionId: string,
): AdminCinemaCollection {
  const collection = findCollection(getCinemaAdminDemoState(), collectionId);
  collection.status = "draft";
  collection.publishedAt = null;
  return stamped(collection);
}

export function demoDeleteAdminCinemaCollection(collectionId: string): void {
  const state = getCinemaAdminDemoState();
  const collection = findCollection(state, collectionId);
  if (collection.status !== "draft") {
    demoRefuse(409, "cinema_collection_not_draft");
  }
  state.collections = state.collections
    .filter((row) => row.id !== collectionId)
    .sort((left, right) => left.position - right.position)
    .map((row, position) => ({ ...row, position }));
}

// Programme

const byWeekDescending = (
  left: AdminCinemaProgrammeWeek,
  right: AdminCinemaProgrammeWeek,
) => right.weekStartsOn.localeCompare(left.weekStartsOn);

/** With no `before`: every future week plus the 12 weeks up to today. With a
 *  date: the 12 weeks before it. The wire differs here: the live call keeps
 *  returning every future week alongside the older ones when `before` is set,
 *  while the demo leaves them out because the console already holds them. */
export function demoGetAdminCinemaProgramme(
  before: string | null,
): AdminCinemaProgrammeWeek[] {
  const state = getCinemaAdminDemoState();
  const today = demoLisbonToday();
  const upperBound = before ?? demoShiftDate(today, 1);
  const lowerBound = demoShiftDate(upperBound, -PROGRAMME_WINDOW_DAYS);
  return deepCopy(
    state.programme
      .filter((week) => {
        const isFuture = before === null && week.weekStartsOn > today;
        const isInWindow =
          week.weekStartsOn >= lowerBound && week.weekStartsOn < upperBound;
        return isFuture || isInWindow;
      })
      .sort(byWeekDescending),
  );
}

export function demoSaveAdminCinemaProgrammeWeek(
  weekStartsOn: string,
  body: SaveCinemaProgrammeWeekBody,
): AdminCinemaProgrammeWeek {
  const state = getCinemaAdminDemoState();
  if (!isDemoMonday(weekStartsOn)) {
    demoRefuse(422, "cinema_programme_week_not_monday");
  }
  const picks = body.picks.map((pick, position) => {
    const title =
      state.titles.find((row) => row.id === pick.titleId) ??
      demoNotFound("cinema_title_not_found");
    if (!isDemoTitleVisible(title)) {
      demoRefuse(422, "cinema_programme_title_not_visible");
    }
    return {
      title: adminCinemaTitleRowOf(title),
      position,
      note: pick.note ?? null,
      curator: pick.curatorPersonaId
        ? curatorPersona(state, pick.curatorPersonaId)
        : null,
    };
  });
  const week: AdminCinemaProgrammeWeek = {
    weekStartsOn,
    picks,
    isCurrent: false,
  };
  state.programme = [
    ...state.programme.filter((row) => row.weekStartsOn !== weekStartsOn),
    week,
  ].sort(byWeekDescending);
  // Re-read so `isCurrent` reflects today's hub week.
  const saved = getCinemaAdminDemoState().programme.find(
    (row) => row.weekStartsOn === weekStartsOn,
  );
  return deepCopy(saved ?? week);
}

export function demoDeleteAdminCinemaProgrammeWeek(weekStartsOn: string): void {
  const state = getCinemaAdminDemoState();
  const hasWeek = state.programme.some(
    (week) => week.weekStartsOn === weekStartsOn && week.picks.length > 0,
  );
  if (!hasWeek) demoNotFound("cinema_programme_week_not_found");
  state.programme = state.programme.filter(
    (week) => week.weekStartsOn !== weekStartsOn,
  );
}

// Open calls

function findOpenCall(
  state: CinemaAdminDemoState,
  openCallId: string,
): AdminCinemaOpenCall {
  const openCall = state.openCalls.find((row) => row.id === openCallId);
  return openCall ?? demoNotFound("cinema_open_call_not_found");
}

function stampedCall(openCall: AdminCinemaOpenCall): AdminCinemaOpenCall {
  openCall.updatedAt = nowIso();
  openCall.isOpen = Date.parse(openCall.deadlineAt) > demoNow();
  return deepCopy(openCall);
}

export function demoGetAdminCinemaOpenCalls(): AdminCinemaOpenCall[] {
  return deepCopy(
    [...getCinemaAdminDemoState().openCalls].sort((left, right) =>
      right.deadlineAt.localeCompare(left.deadlineAt),
    ),
  );
}

export function demoCreateAdminCinemaOpenCall(
  body: CinemaOpenCallBody,
): AdminCinemaOpenCall {
  const state = getCinemaAdminDemoState();
  const title = body.title ?? "Untitled open call";
  const defaultDeadline = new Date(
    demoNow() + DEFAULT_OPEN_CALL_LEAD_DAYS * 86_400_000,
  ).toISOString();
  const openCall: AdminCinemaOpenCall = {
    id: nextDemoId(state, "open-call"),
    slug: slugFor(state.openCalls, body.slug, title, null),
    title,
    callType: body.callType ?? "programme",
    brief: body.brief ?? "",
    details: body.details ?? [],
    deadlineAt: body.deadlineAt ?? defaultDeadline,
    status: "draft",
    isOpen: true,
    publishedAt: null,
    submissionCount: 0,
    updatedAt: nowIso(),
  };
  state.openCalls.push(openCall);
  return stampedCall(openCall);
}

export function demoUpdateAdminCinemaOpenCall(
  openCallId: string,
  body: CinemaOpenCallBody,
): AdminCinemaOpenCall {
  const state = getCinemaAdminDemoState();
  const openCall = findOpenCall(state, openCallId);
  if (body.slug !== undefined) {
    openCall.slug = slugFor(state.openCalls, body.slug, "", openCallId);
  }
  const changes = Object.fromEntries(
    Object.entries({ ...body, slug: undefined }).filter(
      ([, value]) => value !== undefined,
    ),
  );
  Object.assign(openCall, deepCopy(changes));
  return stampedCall(openCall);
}

export function demoPublishAdminCinemaOpenCall(
  openCallId: string,
): AdminCinemaOpenCall {
  const openCall = findOpenCall(getCinemaAdminDemoState(), openCallId);
  if (Date.parse(openCall.deadlineAt) <= demoNow()) {
    demoRefuse(409, "cinema_open_call_deadline_past");
  }
  openCall.status = "published";
  openCall.publishedAt ??= nowIso();
  return stampedCall(openCall);
}

export function demoUnpublishAdminCinemaOpenCall(
  openCallId: string,
): AdminCinemaOpenCall {
  const openCall = findOpenCall(getCinemaAdminDemoState(), openCallId);
  openCall.status = "draft";
  openCall.publishedAt = null;
  return stampedCall(openCall);
}

export function demoDeleteAdminCinemaOpenCall(openCallId: string): void {
  const state = getCinemaAdminDemoState();
  const openCall = findOpenCall(state, openCallId);
  if (openCall.status !== "draft") {
    demoRefuse(409, "cinema_open_call_not_draft");
  }
  state.openCalls = state.openCalls.filter((row) => row.id !== openCallId);
}

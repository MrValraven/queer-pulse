import {
  CINEMA_LIMITS,
  type AdminCinemaCounts,
  type AdminCinemaCredit,
  type AdminCinemaTitle,
  type AdminCinemaTitleRow,
  type AdminCinemaTitlesQuery,
  type CinemaAdminTitleFilter,
  type CinemaCreditBody,
  type CinemaMuxUpload,
  type CinemaPersonaRef,
  type CinemaPlaybackSession,
  type CinemaTakedownBody,
  type CreateCinemaCaptionTrackBody,
  type CreateCinemaTitleBody,
  type Paginated,
  type ReorderCinemaCreditsBody,
  type ReplaceCinemaCaptionFileBody,
  type ReplaceCinemaContentNotesBody,
  type UpdateCinemaCaptionTrackBody,
  type UpdateCinemaTitleBody,
} from "../../../cinema/api/cinema.types";
import {
  adminCinemaTitleRowOf,
  DEMO_CINEMA_STAFF_REF,
} from "./cinemaAdminTitles.data";
import {
  deepCopy,
  demoNotFound,
  demoNow,
  demoRefuse,
  demoSlugOf,
  getCinemaAdminDemoState,
  nextDemoId,
  uniqueDemoSlug,
  type CinemaAdminDemoState,
} from "./cinemaAdminDemoStore";

// Demo twins of the live calls in cinemaAdminTitles.api.ts: same parameters,
// same results, synchronous, and every write goes through the shared store.

const PREVIEW_LIFETIME_MS = 3_600_000;

const nowIso = () => new Date(demoNow()).toISOString();

function findTitle(
  state: CinemaAdminDemoState,
  titleId: string,
): AdminCinemaTitle {
  const title = state.titles.find((row) => row.id === titleId);
  return title ?? demoNotFound("cinema_title_not_found");
}

function touch(title: AdminCinemaTitle): AdminCinemaTitle {
  title.updatedAt = nowIso();
  return title;
}

function assertSlugFree(
  state: CinemaAdminDemoState,
  slug: string,
  ownTitleId: string | null,
): void {
  const isTaken = state.titles.some(
    (title) => title.slug === slug && title.id !== ownTitleId,
  );
  if (isTaken) demoRefuse(409, "cinema_slug_taken");
}

// Counts and list

const TITLE_FILTERS: Record<
  CinemaAdminTitleFilter,
  (title: AdminCinemaTitle) => boolean
> = {
  all: () => true,
  draft: (title) =>
    title.removedAt === null &&
    (title.status === "draft" || title.status === "awaiting_upload"),
  processing: (title) => title.status === "processing",
  ready: (title) => title.status === "ready" && title.removedAt === null,
  failed: (title) => title.status === "failed",
  published: (title) => title.publishedAt !== null && title.removedAt === null,
  removed: (title) => title.removedAt !== null,
};

export function demoGetAdminCinemaCounts(): AdminCinemaCounts {
  const state = getCinemaAdminDemoState();
  return {
    submissionsReceived: state.submissions.filter(
      (submission) => submission.status === "received",
    ).length,
    accessRequests: state.accessRequests.length,
  };
}

function matchesSearch(title: AdminCinemaTitle, search: string): boolean {
  if (search.length === 0) return true;
  const haystacks = [
    title.title,
    title.slug,
    ...title.credits.map((credit) => credit.displayName),
  ];
  return haystacks.some((text) => text.toLowerCase().includes(search));
}

export function demoGetAdminCinemaTitles(
  query: AdminCinemaTitlesQuery,
): Paginated<AdminCinemaTitleRow> {
  const state = getCinemaAdminDemoState();
  const search = query.q.trim().toLowerCase();
  const matching = state.titles
    .filter(TITLE_FILTERS[query.filter])
    .filter((title) => matchesSearch(title, search))
    .sort((left, right) => right.updatedAt.localeCompare(left.updatedAt));
  const pageSize = CINEMA_LIMITS.adminTitlesPageSize;
  const startIndex = (query.page - 1) * pageSize;
  return {
    items: matching
      .slice(startIndex, startIndex + pageSize)
      .map(adminCinemaTitleRowOf),
    total: matching.length,
    page: query.page,
    pageSize,
  };
}

export function demoGetAdminCinemaTitle(titleId: string): AdminCinemaTitle {
  return deepCopy(findTitle(getCinemaAdminDemoState(), titleId));
}

// Create, update, delete

export function demoCreateAdminCinemaTitle(
  body: CreateCinemaTitleBody,
): AdminCinemaTitle {
  const state = getCinemaAdminDemoState();
  const takenSlugs = state.titles.map((title) => title.slug);
  if (body.slug !== undefined) assertSlugFree(state, body.slug, null);
  const timestamp = nowIso();
  const title: AdminCinemaTitle = {
    id: nextDemoId(state, "title"),
    slug: body.slug ?? uniqueDemoSlug(demoSlugOf(body.title), takenSlugs),
    kind: body.kind,
    title: body.title,
    format: body.format ?? null,
    status: "draft",
    coverImageUrl: body.coverImageUrl ?? null,
    durationSeconds: null,
    publishedAt: null,
    removedAt: null,
    viewCount: 0,
    updatedAt: timestamp,
    description: body.description ?? null,
    directorStatement: null,
    year: null,
    countries: [],
    spokenLanguages: [],
    moods: [],
    hasPhotosensitivityWarning: false,
    errorMessage: null,
    hasPendingReplacement: false,
    removedReasonCode: null,
    removedNote: null,
    removedBy: null,
    credits: [],
    contentNotes: [],
    captionTracks: [],
    sourceSubmissionId: null,
    createdAt: timestamp,
  };
  state.titles.push(title);
  return deepCopy(title);
}

export function demoUpdateAdminCinemaTitle(
  titleId: string,
  body: UpdateCinemaTitleBody,
): AdminCinemaTitle {
  const state = getCinemaAdminDemoState();
  const title = findTitle(state, titleId);
  if (body.slug !== undefined) assertSlugFree(state, body.slug, titleId);
  const changes = Object.fromEntries(
    Object.entries(body).filter(([, value]) => value !== undefined),
  );
  Object.assign(title, deepCopy(changes));
  return deepCopy(touch(title));
}

export function demoDeleteAdminCinemaTitle(titleId: string): void {
  const state = getCinemaAdminDemoState();
  findTitle(state, titleId);
  state.titles = state.titles.filter((title) => title.id !== titleId);
  state.ingestStartedAt.delete(titleId);
  // A submission keeps its record but no longer points at the deleted film.
  for (const submission of state.submissions) {
    if (submission.createdTitle?.id === titleId) submission.createdTitle = null;
  }
  for (const collection of state.collections) {
    collection.entries = collection.entries
      .filter((entry) => entry.title.id !== titleId)
      .map((entry, position) => ({ ...entry, position }));
  }
  state.programme = state.programme
    .map((week) => ({
      ...week,
      picks: week.picks
        .filter((pick) => pick.title.id !== titleId)
        .map((pick, position) => ({ ...pick, position })),
    }))
    .filter((week) => week.picks.length > 0);
}

// Credits

function personaOrRefuse(
  state: CinemaAdminDemoState,
  personaId: string,
): CinemaPersonaRef {
  const persona = state.personas.find((row) => row.id === personaId);
  return persona ?? demoRefuse(422, "cinema_persona_not_linkable");
}

function findCredit(
  state: CinemaAdminDemoState,
  creditId: string,
): { title: AdminCinemaTitle; credit: AdminCinemaCredit } {
  for (const title of state.titles) {
    const credit = title.credits.find((row) => row.id === creditId);
    if (credit) return { title, credit };
  }
  return demoNotFound("cinema_credit_not_found");
}

export function demoAddAdminCinemaCredit(
  titleId: string,
  body: CinemaCreditBody,
): AdminCinemaTitle {
  const state = getCinemaAdminDemoState();
  const title = findTitle(state, titleId);
  if (title.credits.length >= CINEMA_LIMITS.creditsMax) {
    demoRefuse(409, "cinema_credit_limit");
  }
  const persona = body.personaId
    ? personaOrRefuse(state, body.personaId)
    : null;
  title.credits.push({
    id: nextDemoId(state, "credit"),
    role: body.role,
    displayName: body.displayName,
    persona,
    isPersonaLinkable: persona !== null,
    position: title.credits.length,
    identityTags: [],
  });
  return deepCopy(touch(title));
}

export function demoUpdateAdminCinemaCredit(
  creditId: string,
  body: Partial<CinemaCreditBody>,
): AdminCinemaTitle {
  const state = getCinemaAdminDemoState();
  const { title, credit } = findCredit(state, creditId);
  if (body.role !== undefined) credit.role = body.role;
  if (body.displayName !== undefined) credit.displayName = body.displayName;
  if (body.personaId !== undefined && body.personaId !== credit.persona?.id) {
    // A new persona on a credit clears the tags its old persona declared.
    const persona = body.personaId
      ? personaOrRefuse(state, body.personaId)
      : null;
    credit.persona = persona;
    credit.isPersonaLinkable = persona !== null;
    credit.identityTags = [];
  }
  return deepCopy(touch(title));
}

export function demoRemoveAdminCinemaCredit(
  creditId: string,
): AdminCinemaTitle {
  const state = getCinemaAdminDemoState();
  const { title } = findCredit(state, creditId);
  title.credits = title.credits
    .filter((credit) => credit.id !== creditId)
    .map((credit, position) => ({ ...credit, position }));
  return deepCopy(touch(title));
}

export function demoReorderAdminCinemaCredits(
  titleId: string,
  body: ReorderCinemaCreditsBody,
): AdminCinemaTitle {
  const title = findTitle(getCinemaAdminDemoState(), titleId);
  const currentIds = title.credits.map((credit) => credit.id).sort();
  const requestedIds = [...body.creditIds].sort();
  const isSameSet =
    currentIds.length === requestedIds.length &&
    currentIds.every((creditId, index) => creditId === requestedIds[index]);
  if (!isSameSet) demoRefuse(409, "cinema_credit_order_mismatch");
  title.credits = body.creditIds.flatMap((creditId, position) => {
    const credit = title.credits.find((row) => row.id === creditId);
    return credit ? [{ ...credit, position }] : [];
  });
  return deepCopy(touch(title));
}

export function demoReplaceAdminCinemaContentNotes(
  titleId: string,
  body: ReplaceCinemaContentNotesBody,
): AdminCinemaTitle {
  const state = getCinemaAdminDemoState();
  const title = findTitle(state, titleId);
  if (body.notes.length > CINEMA_LIMITS.contentNotesMax) {
    demoRefuse(409, "cinema_content_note_limit");
  }
  title.contentNotes = body.notes.map((note, position) => ({
    id: nextDemoId(state, "note"),
    topic: note.topic,
    detail: note.detail,
    startSeconds: note.startSeconds,
    endSeconds: note.endSeconds,
    position,
  }));
  return deepCopy(touch(title));
}

// Caption tracks. A new or replaced file reads `pending`, then `ready` after
// DEMO_CAPTION_MS (the store settles it on the next read).

function findTrack(state: CinemaAdminDemoState, trackId: string) {
  for (const title of state.titles) {
    const track = title.captionTracks.find((row) => row.id === trackId);
    if (track) return { title, track };
  }
  return demoNotFound("cinema_caption_track_not_found");
}

function assertTrackFree(
  title: AdminCinemaTitle,
  language: string,
  isClosedCaptions: boolean,
  ownTrackId: string | null,
): void {
  const isTaken = title.captionTracks.some(
    (track) =>
      track.id !== ownTrackId &&
      track.language === language &&
      track.isClosedCaptions === isClosedCaptions,
  );
  if (isTaken) demoRefuse(409, "cinema_caption_track_exists");
}

export function demoAddAdminCinemaCaptionTrack(
  titleId: string,
  body: CreateCinemaCaptionTrackBody,
): AdminCinemaTitle {
  const state = getCinemaAdminDemoState();
  const title = findTitle(state, titleId);
  if (title.captionTracks.length >= CINEMA_LIMITS.captionTracksMax) {
    demoRefuse(409, "cinema_caption_track_limit");
  }
  assertTrackFree(title, body.language, body.isClosedCaptions, null);
  const trackId = nextDemoId(state, "track");
  title.captionTracks.push({
    id: trackId,
    language: body.language,
    label: body.label,
    isClosedCaptions: body.isClosedCaptions,
    status: "pending",
    errorMessage: null,
    updatedAt: nowIso(),
  });
  state.captionStartedAt.set(trackId, demoNow());
  return deepCopy(touch(title));
}

export function demoUpdateAdminCinemaCaptionTrack(
  trackId: string,
  body: UpdateCinemaCaptionTrackBody,
): AdminCinemaTitle {
  const { title, track } = findTrack(getCinemaAdminDemoState(), trackId);
  const isClosedCaptions = body.isClosedCaptions ?? track.isClosedCaptions;
  assertTrackFree(title, track.language, isClosedCaptions, trackId);
  track.label = body.label ?? track.label;
  track.isClosedCaptions = isClosedCaptions;
  track.updatedAt = nowIso();
  return deepCopy(touch(title));
}

export function demoReplaceAdminCinemaCaptionFile(
  trackId: string,
  body: ReplaceCinemaCaptionFileBody,
): AdminCinemaTitle {
  void body;
  const state = getCinemaAdminDemoState();
  const { title, track } = findTrack(state, trackId);
  track.status = "pending";
  track.errorMessage = null;
  track.updatedAt = nowIso();
  state.captionStartedAt.set(trackId, demoNow());
  return deepCopy(touch(title));
}

export function demoRemoveAdminCinemaCaptionTrack(
  trackId: string,
): AdminCinemaTitle {
  const state = getCinemaAdminDemoState();
  const { title } = findTrack(state, trackId);
  title.captionTracks = title.captionTracks.filter(
    (track) => track.id !== trackId,
  );
  state.captionStartedAt.delete(trackId);
  return deepCopy(touch(title));
}

// Upload and ingest

export function demoCreateAdminCinemaMuxUpload(
  titleId: string,
): CinemaMuxUpload {
  const title = findTitle(getCinemaAdminDemoState(), titleId);
  if (title.status === "processing" || title.hasPendingReplacement) {
    demoRefuse(409, "cinema_upload_already_processing");
  }
  if (title.status === "draft" || title.status === "failed") {
    title.status = "awaiting_upload";
    title.errorMessage = null;
  }
  touch(title);
  return {
    uploadId: `demo-upload-${titleId}`,
    uploadUrl: `https://example.org/demo-upload/${encodeURIComponent(titleId)}`,
  };
}

/** The demo has no Mux webhook, so the upload dialog calls this once its
 *  bytes are "sent": the film reads `processing`, then `ready` after
 *  DEMO_INGEST_MS. A ready film keeps playing while its replacement ingests. */
export function demoMarkAdminCinemaUploadReceived(titleId: string): void {
  const state = getCinemaAdminDemoState();
  const title = findTitle(state, titleId);
  if (title.status === "ready") {
    title.hasPendingReplacement = true;
  } else {
    title.status = "processing";
    title.errorMessage = null;
  }
  state.ingestStartedAt.set(titleId, demoNow());
  touch(title);
}

export function demoRefreshAdminCinemaTitle(titleId: string): AdminCinemaTitle {
  return demoGetAdminCinemaTitle(titleId);
}

export function demoCreateAdminCinemaPreview(
  titleId: string,
): CinemaPlaybackSession {
  const title = findTitle(getCinemaAdminDemoState(), titleId);
  // A taken down film has no staff preview until it is restored (SEC-127).
  if (title.removedAt !== null) demoRefuse(409, "cinema_title_removed");
  if (title.status !== "ready") {
    demoRefuse(409, "cinema_title_no_playable_asset");
  }
  return {
    hlsUrl: "",
    posterUrl: title.coverImageUrl ?? "",
    storyboardUrl: "",
    expiresAt: new Date(demoNow() + PREVIEW_LIFETIME_MS).toISOString(),
    resumePositionSeconds: 0,
    durationSeconds: title.durationSeconds,
    captionTracks: title.captionTracks
      .filter((track) => track.status === "ready")
      .map((track) => ({
        id: track.id,
        language: track.language,
        label: track.label,
        isClosedCaptions: track.isClosedCaptions,
      })),
    isPreview: true,
  };
}

// Publish state

export function demoPublishAdminCinemaTitle(titleId: string): AdminCinemaTitle {
  const title = findTitle(getCinemaAdminDemoState(), titleId);
  if (title.removedAt !== null) demoRefuse(409, "cinema_title_removed");
  if (title.status !== "ready") demoRefuse(409, "cinema_publish_not_ready");
  if (title.format === null) demoRefuse(409, "cinema_publish_missing_format");
  title.publishedAt ??= nowIso();
  return deepCopy(touch(title));
}

export function demoUnpublishAdminCinemaTitle(
  titleId: string,
): AdminCinemaTitle {
  const title = findTitle(getCinemaAdminDemoState(), titleId);
  title.publishedAt = null;
  return deepCopy(touch(title));
}

export function demoTakeDownAdminCinemaTitle(
  titleId: string,
  body: CinemaTakedownBody,
): AdminCinemaTitle {
  const title = findTitle(getCinemaAdminDemoState(), titleId);
  if (title.removedAt !== null) demoRefuse(409, "cinema_title_already_removed");
  title.removedAt = nowIso();
  title.removedReasonCode = body.reasonCode;
  title.removedNote = body.note ?? null;
  title.removedBy = DEMO_CINEMA_STAFF_REF;
  return deepCopy(touch(title));
}

export function demoRestoreAdminCinemaTitle(titleId: string): AdminCinemaTitle {
  const title = findTitle(getCinemaAdminDemoState(), titleId);
  if (title.removedAt === null) demoRefuse(409, "cinema_title_not_removed");
  if (title.removedReasonCode === "filmmaker_withdrawn") {
    demoRefuse(409, "cinema_restore_filmmaker_withdrawn");
  }
  title.removedAt = null;
  title.removedReasonCode = null;
  title.removedNote = null;
  title.removedBy = null;
  return deepCopy(touch(title));
}

// Personas

export function demoSearchAdminCinemaPersonas(
  q: string,
  kind: string | null,
): CinemaPersonaRef[] {
  const state = getCinemaAdminDemoState();
  const search = q.trim().toLowerCase();
  return deepCopy(
    state.personas
      .filter((persona) => kind === null || persona.kind === kind)
      .filter(
        (persona) =>
          persona.name.toLowerCase().includes(search) ||
          persona.handle.includes(search),
      )
      .slice(0, CINEMA_LIMITS.personaSearchMax),
  );
}

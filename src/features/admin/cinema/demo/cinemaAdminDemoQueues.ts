import {
  CINEMA_LIMITS,
  CINEMA_SUBMISSION_OPEN_STATUSES,
  type AcceptCinemaSubmissionBody,
  type AdminCinemaAccessRequest,
  type AdminCinemaAccessRequestPage,
  type AdminCinemaSubmission,
  type AdminCinemaSubmissionRow,
  type AdminCinemaSubmissionsQuery,
  type AdminCinemaTitle,
  type CinemaAccessGrant,
  type DeclineCinemaSubmissionBody,
  type Paginated,
  type SetCinemaSubmissionStatusBody,
} from "../../../cinema/api/cinema.types";
import { DEMO_CINEMA_STAFF_REF } from "./cinemaAdminTitles.data";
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

// Demo twins of the live calls in cinemaAdminSubmissions.api.ts and
// cinemaAdminAccess.api.ts.

const nowIso = () => new Date(demoNow()).toISOString();

// Submissions

function findSubmission(
  state: CinemaAdminDemoState,
  submissionId: string,
): AdminCinemaSubmission {
  const submission = state.submissions.find((row) => row.id === submissionId);
  return submission ?? demoNotFound("cinema_submission_not_found");
}

function assertOpen(submission: AdminCinemaSubmission): void {
  const isOpen = (
    CINEMA_SUBMISSION_OPEN_STATUSES as readonly string[]
  ).includes(submission.status);
  if (!isOpen) demoRefuse(409, "cinema_submission_not_open");
}

function submissionRowOf(
  submission: AdminCinemaSubmission,
): AdminCinemaSubmissionRow {
  return {
    id: submission.id,
    status: submission.status,
    title: submission.title,
    directorName: submission.directorName,
    format: submission.format,
    submitter: submission.submitter,
    openCall: submission.openCall,
    createdAt: submission.createdAt,
    decidedAt: submission.decidedAt,
  };
}

/** Open statuses read oldest first so the longest wait is on top; the rest
 *  (and "every status") read newest first. */
export function demoGetAdminCinemaSubmissions(
  query: AdminCinemaSubmissionsQuery,
): Paginated<AdminCinemaSubmissionRow> {
  const state = getCinemaAdminDemoState();
  const isOpenQuery =
    query.status !== null &&
    (CINEMA_SUBMISSION_OPEN_STATUSES as readonly string[]).includes(
      query.status,
    );
  const matching = state.submissions
    .filter((row) => query.status === null || row.status === query.status)
    .sort((left, right) =>
      isOpenQuery
        ? left.createdAt.localeCompare(right.createdAt)
        : right.createdAt.localeCompare(left.createdAt),
    );
  const pageSize = CINEMA_LIMITS.adminSubmissionsPageSize;
  const startIndex = (query.page - 1) * pageSize;
  return {
    items: matching
      .slice(startIndex, startIndex + pageSize)
      .map(submissionRowOf),
    total: matching.length,
    page: query.page,
    pageSize,
  };
}

export function demoGetAdminCinemaSubmission(
  submissionId: string,
): AdminCinemaSubmission {
  return deepCopy(findSubmission(getCinemaAdminDemoState(), submissionId));
}

export function demoSetAdminCinemaSubmissionStatus(
  submissionId: string,
  body: SetCinemaSubmissionStatusBody,
): AdminCinemaSubmission {
  const submission = findSubmission(getCinemaAdminDemoState(), submissionId);
  assertOpen(submission);
  submission.status = body.status;
  return deepCopy(submission);
}

/** The draft an accepted submission creates: title, year, format, synopsis,
 *  statement, country, language, content notes and one director credit. */
function draftTitleFrom(
  state: CinemaAdminDemoState,
  submission: AdminCinemaSubmission,
  kind: AdminCinemaTitle["kind"],
): AdminCinemaTitle {
  const timestamp = nowIso();
  const linkedPersona =
    state.personas.find((persona) => persona.id === submission.persona?.id) ??
    null;
  return {
    id: nextDemoId(state, "title"),
    slug: uniqueDemoSlug(
      demoSlugOf(submission.title),
      state.titles.map((title) => title.slug),
    ),
    kind,
    title: submission.title,
    format: submission.format,
    status: "draft",
    coverImageUrl: submission.posterUrl,
    durationSeconds: null,
    publishedAt: null,
    removedAt: null,
    viewCount: 0,
    updatedAt: timestamp,
    description: submission.synopsis,
    directorStatement: submission.statement,
    year: submission.year,
    countries: submission.country ? [submission.country] : [],
    spokenLanguages: submission.language ? [submission.language] : [],
    moods: [],
    hasPhotosensitivityWarning: false,
    errorMessage: null,
    hasPendingReplacement: false,
    removedReasonCode: null,
    removedNote: null,
    removedBy: null,
    credits: [
      {
        id: nextDemoId(state, "credit"),
        role: "director",
        displayName: submission.directorName,
        persona: linkedPersona,
        isPersonaLinkable: linkedPersona !== null,
        position: 0,
        identityTags: [],
      },
    ],
    contentNotes: submission.contentNotes.map((note, position) => ({
      id: nextDemoId(state, "note"),
      ...note,
      position,
    })),
    captionTracks: [],
    sourceSubmissionId: submission.id,
    createdAt: timestamp,
  };
}

export function demoAcceptAdminCinemaSubmission(
  submissionId: string,
  body: AcceptCinemaSubmissionBody,
): AdminCinemaSubmission {
  const state = getCinemaAdminDemoState();
  const submission = findSubmission(state, submissionId);
  assertOpen(submission);
  if (body.createDraftTitle) {
    const draft = draftTitleFrom(state, submission, body.kind ?? "film");
    state.titles.push(draft);
    submission.createdTitle = {
      id: draft.id,
      slug: draft.slug,
      title: draft.title,
    };
  }
  submission.status = "accepted";
  submission.decidedAt = nowIso();
  submission.decidedBy = DEMO_CINEMA_STAFF_REF;
  submission.decisionNote = body.decisionNote ?? null;
  return deepCopy(submission);
}

export function demoDeclineAdminCinemaSubmission(
  submissionId: string,
  body: DeclineCinemaSubmissionBody,
): AdminCinemaSubmission {
  const submission = findSubmission(getCinemaAdminDemoState(), submissionId);
  assertOpen(submission);
  submission.status = "declined";
  submission.decidedAt = nowIso();
  submission.decidedBy = DEMO_CINEMA_STAFF_REF;
  submission.decisionNote = body.decisionNote;
  return deepCopy(submission);
}

// Member access and the Waiting queue

function grantTo(
  state: CinemaAdminDemoState,
  memberId: string,
): CinemaAccessGrant {
  const existing = state.memberGrants[memberId];
  if (existing) return existing;
  const grant: CinemaAccessGrant = {
    userId: memberId,
    grantedAt: nowIso(),
    grantedBy: DEMO_CINEMA_STAFF_REF,
  };
  state.memberGrants[memberId] = grant;
  // A grant deletes the member's pending request.
  state.accessRequests = state.accessRequests.filter(
    (request) => request.member.id !== memberId,
  );
  return grant;
}

export function demoGetAdminMemberCinemaAccess(
  memberId: string,
): CinemaAccessGrant | null {
  const grant = getCinemaAdminDemoState().memberGrants[memberId];
  return grant ? deepCopy(grant) : null;
}

export function demoGrantAdminMemberCinemaAccess(
  memberId: string,
): CinemaAccessGrant {
  return deepCopy(grantTo(getCinemaAdminDemoState(), memberId));
}

export function demoRevokeAdminMemberCinemaAccess(memberId: string): void {
  delete getCinemaAdminDemoState().memberGrants[memberId];
}

/** One page of the Waiting list, oldest first. The cursor is a keyset
 *  (`requestedAt|id` of the last row the reader holds), so a row removed in the
 *  session, even the cursor row itself, never shifts or repeats the next page. */
export function demoGetAdminCinemaAccessRequests(
  cursor: string | null,
): AdminCinemaAccessRequestPage {
  const { accessRequests } = getCinemaAdminDemoState();
  const cursorOf = (request: AdminCinemaAccessRequest) =>
    `${request.requestedAt}|${request.id}`;
  const remaining = cursor
    ? accessRequests.filter((request) => cursorOf(request) > cursor)
    : accessRequests;
  const items = remaining.slice(0, CINEMA_LIMITS.waitingPageSize);
  const lastItem = items[items.length - 1];
  const hasMore = items.length < remaining.length;
  return {
    items: deepCopy(items),
    nextCursor: hasMore && lastItem ? cursorOf(lastItem) : null,
    totalCount: accessRequests.length,
  };
}

export function demoGrantAdminCinemaAccessRequest(
  requestId: string,
): CinemaAccessGrant {
  const state = getCinemaAdminDemoState();
  const request = state.accessRequests.find((row) => row.id === requestId);
  if (!request) return demoNotFound("cinema_access_request_not_found");
  return deepCopy(grantTo(state, request.member.id));
}

/** Quiet and idempotent: the member hears nothing, a missing row is fine. */
export function demoDismissAdminCinemaAccessRequest(requestId: string): void {
  const state = getCinemaAdminDemoState();
  state.accessRequests = state.accessRequests.filter(
    (request) => request.id !== requestId,
  );
}

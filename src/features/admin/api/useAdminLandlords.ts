import { foldForSearch } from "../../../shared/lib/foldForSearch";
import {
  ADMIN_LANDLORDS_DEMO,
  ADMIN_LANDLORD_INTRO_REQUESTS_DEMO,
} from "../adminLandlords.data";
import { adminQueue } from "../queue/adminQueue";
import {
  getAdminIntroRequests,
  getAdminLandlords,
  removeAdminLandlord,
  setAdminLandlordStatus,
  triageAdminIntroRequest,
  type AdminLandlordDTO,
  type LandlordIntroFilter,
  type LandlordIntroRequestDTO,
  type LandlordStatus,
  type LandlordStatusFilter,
} from "./adminLandlords.api";

export const ADMIN_LANDLORDS_KEY = "admin-landlords";
export const ADMIN_LANDLORD_INTROS_KEY = "admin-landlord-intro-requests";

interface LandlordQueueFilter {
  status: LandlordStatusFilter;
  search: string;
}

interface IntroRequestQueueFilter {
  status: LandlordIntroFilter;
}

/** The moderator's reason trimmed, or null when they gave none. */
function decisionReasonOf(reason: string | undefined): string | null {
  return reason?.trim() ? reason.trim() : null;
}

/**
 * The landlord directory, paginated, newest first. Tabs are `status`.
 *
 * Demo mode filters the colocated fixture the way the backend filters the real
 * table and never touches the network: this is a moderator-only endpoint that
 * 403s otherwise, and the fixture is fabricated data that must never surface as
 * platform truth. Live mode calls `GET /admin/landlords?status&hood&q&page`.
 * The search narrows the demo rows only; a decided row leaves a tab by its
 * status alone, since the live search matches more than the name.
 */
export const landlordQueue = adminQueue<AdminLandlordDTO, LandlordQueueFilter>({
  keyPrefix: ADMIN_LANDLORDS_KEY,
  filterFields: ["status", "search"],
  // The key holds what the staff member typed: a failure reports "[private]".
  isKeyPrivate: true,
  fetchPage: ({ filter, pageParam, signal }) =>
    getAdminLandlords(
      {
        page: pageParam,
        status: filter.status === "all" ? undefined : filter.status,
        q: filter.search.trim() || undefined,
      },
      signal,
    ),
  demoRows: ({ search }) => {
    const needle = foldForSearch(search.trim());
    return ADMIN_LANDLORDS_DEMO.filter(
      (landlord) => !needle || foldForSearch(landlord.name).includes(needle),
    );
  },
  matchesFilter: (landlord, { status }) =>
    status === "all" || landlord.status === status,
});

/** Introduction requests, newest first. Same dual-mode contract. */
export const landlordIntroQueue = adminQueue<
  LandlordIntroRequestDTO,
  IntroRequestQueueFilter
>({
  keyPrefix: ADMIN_LANDLORD_INTROS_KEY,
  filterFields: ["status"],
  fetchPage: ({ filter, pageParam, signal }) =>
    getAdminIntroRequests(
      {
        page: pageParam,
        status: filter.status === "all" ? undefined : filter.status,
      },
      signal,
    ),
  demoRows: () => ADMIN_LANDLORD_INTRO_REQUESTS_DEMO,
  matchesFilter: (request, { status }) =>
    status === "all" || request.status === status,
});

/** The landlord directory for one status tab and search. */
export function useAdminLandlords(
  filter: LandlordStatusFilter,
  search: string,
) {
  const { query, rows, total } = landlordQueue.useList({
    status: filter,
    search,
  });
  return { ...query, landlords: rows, total };
}

/** One status tab of introduction requests. */
export function useAdminLandlordIntroRequests(filter: LandlordIntroFilter) {
  const { query, rows, total } = landlordIntroQueue.useList({
    status: filter,
  });
  return { ...query, requests: rows, total };
}

export interface SetLandlordStatusVars {
  landlord: AdminLandlordDTO;
  status: LandlordStatus;
  reason?: string;
}

/**
 * Publish a suggested entry, or hold it back.
 *
 * The row is patched in place across every cached tab in BOTH modes (the
 * optimistic patch is demo mode's only source of truth) and then dropped from
 * any tab whose filter it no longer matches, so the "waiting" tab shrinks as
 * the moderator works. Live mode refetches to pick up the server's ordering.
 * The console toasts failures locally.
 */
export function useSetAdminLandlordStatus() {
  return landlordQueue.useDecision<SetLandlordStatusVars>({
    live: ({ landlord, status, reason }) =>
      setAdminLandlordStatus(landlord.id, { status, reason }),
    logLabel: "admin.landlord.setStatus",
    logContext: ({ landlord, status }) => ({ id: landlord.id, status }),
    rowChange: {
      kind: "optimisticRow",
      row: ({ landlord, status, reason }) => ({
        ...landlord,
        status,
        decidedAt: new Date().toISOString(),
        decisionReason: decisionReasonOf(reason),
      }),
    },
  });
}

export interface RemoveLandlordVars {
  landlord: AdminLandlordDTO;
  reason: string;
}

/** Delete a directory entry, telling whoever suggested it why. */
export function useRemoveAdminLandlord() {
  return landlordQueue.useDecision<RemoveLandlordVars, void>({
    live: ({ landlord, reason }) => removeAdminLandlord(landlord.id, reason),
    logLabel: "admin.landlord.remove",
    logContext: ({ landlord }) => ({ id: landlord.id }),
    rowChange: {
      kind: "optimisticRemoval",
      rowId: ({ landlord }) => landlord.id,
    },
  });
}

export interface TriageIntroRequestVars {
  request: LandlordIntroRequestDTO;
  action: "accepted" | "declined";
  reason?: string;
}

function decidedIntroRequest({
  request,
  action,
  reason,
}: TriageIntroRequestVars): LandlordIntroRequestDTO {
  return {
    ...request,
    status: action,
    decidedAt: new Date().toISOString(),
    decisionReason: decisionReasonOf(reason),
  };
}

/** Answer an introduction request, and tell the member who asked. */
export function useTriageAdminIntroRequest() {
  return landlordIntroQueue.useDecision<
    TriageIntroRequestVars,
    LandlordIntroRequestDTO
  >({
    live: ({ request, action, reason }) =>
      triageAdminIntroRequest(request.id, { action, reason }),
    demoResult: decidedIntroRequest,
    logLabel: "admin.landlordIntro.triage",
    logContext: ({ request, action }) => ({ id: request.id, action }),
    rowChange: { kind: "optimisticRow", row: decidedIntroRequest },
  });
}

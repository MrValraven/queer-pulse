import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useDemoMode } from "../../../app/providers/DemoModeProvider";
import { ApiError } from "../../../shared/api/client";
import type { AmbassadorFocusArea } from "../../../shared/ambassadors/ambassadorFocusAreas.data";
import { useDemoAwareMutation } from "../api/demoAwareMutation";
import { adminQueue } from "../queue/adminQueue";
import {
  getAdminAmbassadorHistory,
  getAdminAmbassadors,
  getAmbassadorCircle,
  grantAmbassador,
  revokeAmbassador,
  takeAmbassadorCircleStaffSeat,
  updateAmbassadorFocus,
  type AdminAmbassadorCircleDTO,
  type AdminAmbassadorDTO,
  type AdminAmbassadorStatus,
} from "./adminAmbassadors.api";
import {
  ADMIN_AMBASSADOR_CIRCLE_DEMO,
  ADMIN_AMBASSADORS_DEMO,
  AMBASSADOR_CIRCLE_SLUG_DEMO,
} from "./adminAmbassadors.data";

export const ADMIN_AMBASSADORS_KEY = "admin-ambassadors";
export const ADMIN_AMBASSADOR_CIRCLE_KEY = "admin-ambassador-circle";
/** `useAmbassadorMap`'s root: the tag everywhere else reads it, so a grant or
 *  revoke refreshes it here instead of waiting out its hour-long staleTime. */
const PLATFORM_AMBASSADORS_KEY = "platform-ambassadors";

/** Demo mode's writable copy of the fixture, so a grant, a focus change or a
 *  revoke survives the refetch that follows it for the rest of the visit. */
let demoRows: AdminAmbassadorDTO[] = [...ADMIN_AMBASSADORS_DEMO];
let demoCircle: AdminAmbassadorCircleDTO = { ...ADMIN_AMBASSADOR_CIRCLE_DEMO };

function statusOf(row: AdminAmbassadorDTO): AdminAmbassadorStatus {
  return row.revokedAt ? "past" : "active";
}

type GrantDateField = "grantedAt" | "revokedAt";

/** Newest first by `field`, the order the backend pages in. ISO timestamps
 *  sort as strings. */
function compareNewestFirst(
  left: AdminAmbassadorDTO,
  right: AdminAmbassadorDTO,
  field: GrantDateField,
): number {
  return (right[field] ?? "").localeCompare(left[field] ?? "");
}

function newestFirst(
  rows: AdminAmbassadorDTO[],
  field: GrantDateField,
): AdminAmbassadorDTO[] {
  return [...rows].sort((left, right) =>
    compareNewestFirst(left, right, field),
  );
}

/** The other caches a decision refreshes beside the queue: the circle panel
 *  and the platform-wide tag map. */
function ambassadorSideKeys() {
  return [[ADMIN_AMBASSADOR_CIRCLE_KEY], [PLATFORM_AMBASSADORS_KEY]];
}

/**
 * The grants queue, one tab per status, keyed
 * `["admin-ambassadors", status, demoMode]` (status ahead of the mode). Live
 * mode calls `GET /admin/ambassadors?status&page`; demo mode answers the
 * writable fixture as a single page. A decided row leaves the tab it no longer
 * matches and joins the top of the first page of a tab that now admits it and
 * did not hold it yet.
 */
export const ambassadorQueue = adminQueue<
  AdminAmbassadorDTO,
  { status: AdminAmbassadorStatus }
>({
  keyPrefix: ADMIN_AMBASSADORS_KEY,
  filterFields: ["status"],
  keyLayout: "filterThenDemoMode",
  fetchPage: ({ filter, pageParam, signal }) =>
    getAdminAmbassadors(filter.status, pageParam, signal),
  // Read at fetch time: the decisions below rewrite `demoRows`.
  demoRows: () => demoRows,
  demoOrder: (first, second, { status }) =>
    compareNewestFirst(
      first,
      second,
      status === "past" ? "revokedAt" : "grantedAt",
    ),
  matchesFilter: (row, { status }) => statusOf(row) === status,
  rowsEnteringFilter: "prependToFirstPage",
});

/**
 * One tab of grants, paginated, newest first (active by grant date, past by
 * revoke date). Live mode calls `GET /admin/ambassadors?status&page`; demo
 * mode answers the writable fixture as a single page.
 */
export function useAdminAmbassadors(status: AdminAmbassadorStatus) {
  const { query, rows, total } = ambassadorQueue.useList({ status });
  return { ...query, rows, total };
}

/**
 * Every grant one member has held, active and revoked, newest first, for the
 * History drawer. Idle until a member is picked (`userId` null).
 */
export function useAdminAmbassadorHistory(userId: string | null) {
  const { demoMode } = useDemoMode();
  return useQuery<AdminAmbassadorDTO[]>({
    queryKey: [ADMIN_AMBASSADORS_KEY, "history", userId, demoMode],
    enabled: userId !== null,
    queryFn: ({ signal }) =>
      demoMode
        ? newestFirst(
            demoRows.filter((row) => row.member.userId === userId),
            "grantedAt",
          )
        : getAdminAmbassadorHistory(userId ?? "", signal),
  });
}

export function useAdminAmbassadorCircle() {
  const { demoMode } = useDemoMode();
  return useQuery<AdminAmbassadorCircleDTO>({
    queryKey: [ADMIN_AMBASSADOR_CIRCLE_KEY, demoMode],
    queryFn: () => (demoMode ? { ...demoCircle } : getAmbassadorCircle()),
  });
}

/** The member picked in the grant panel. Demo mode needs the name and avatar
 *  to build the row the server would otherwise send back. */
export interface GrantAmbassadorVariables {
  member: { slug: string; name: string; avatarUrl?: string };
  focusArea: AmbassadorFocusArea;
  reason: string;
}

function demoGrant({
  member,
  focusArea,
  reason,
}: GrantAmbassadorVariables): AdminAmbassadorDTO {
  const isAlreadyActive = demoRows.some(
    (row) => row.member.slug === member.slug && !row.revokedAt,
  );
  if (isAlreadyActive) {
    throw new ApiError(409, "Already an ambassador", {
      code: "ambassador_already_active",
    });
  }
  const [firstName = member.name, ...lastNames] = member.name.split(" ");
  // A re-grant keeps the member's id, so their History lists both grants.
  const earlierGrant = demoRows.find(
    (existing) => existing.member.slug === member.slug,
  );
  const row: AdminAmbassadorDTO = {
    id: `demo-ambassador-${member.slug}-${Date.now()}`,
    member: {
      userId: earlierGrant?.member.userId ?? `demo-user-${member.slug}`,
      slug: member.slug,
      firstName,
      lastName: lastNames.join(" "),
      avatarUrl: member.avatarUrl ?? null,
    },
    focusArea,
    grantedAt: new Date().toISOString(),
    grantedBy: null,
    grantReason: reason,
    revokedAt: null,
    revokedBy: null,
    revokeReason: null,
    isTagVisible: true,
    inviteQuotaOverride: null,
  };
  demoRows = [row, ...demoRows];
  demoCircle = { ...demoCircle, memberCount: demoCircle.memberCount + 1 };
  return row;
}

/**
 * Grant waits for the server, then puts the new row at the top of the first
 * page of Active, in `onSuccess`, and refreshes the queue, the circle and the
 * tag map in both modes.
 */
export function useGrantAmbassador() {
  return ambassadorQueue.useDecision<
    GrantAmbassadorVariables,
    AdminAmbassadorDTO
  >({
    demoResult: demoGrant,
    live: ({ member, focusArea, reason }) =>
      grantAmbassador({ memberSlug: member.slug, focusArea, reason }),
    logLabel: "admin.ambassador.grant",
    logContext: ({ member, focusArea }) => ({ slug: member.slug, focusArea }),
    rowChange: { kind: "resultRow", row: (granted) => granted },
    invalidateWhen: "successInBothModes",
    alsoInvalidate: ambassadorSideKeys,
  });
}

/**
 * A focus change waits for the server, then replaces the row where a cached
 * tab already holds it (a tab missing the row is left alone), and refreshes
 * the queue, the circle and the tag map in both modes.
 */
export function useChangeAmbassadorFocus() {
  const ambassadorCache = ambassadorQueue.useCache();
  return ambassadorQueue.useDecision<
    { row: AdminAmbassadorDTO; focusArea: AmbassadorFocusArea },
    AdminAmbassadorDTO
  >({
    demoResult: ({ row, focusArea }) => {
      const updated = { ...row, focusArea };
      demoRows = demoRows.map((existing) =>
        existing.id === row.id ? updated : existing,
      );
      return updated;
    },
    live: ({ row, focusArea }) => updateAmbassadorFocus(row.id, focusArea),
    logLabel: "admin.ambassador.focus",
    logContext: ({ row, focusArea }) => ({ id: row.id, focusArea }),
    onSuccess: (updated) => {
      ambassadorCache.updateRow(updated.id, () => updated);
    },
    invalidateWhen: "successInBothModes",
    alsoInvalidate: ambassadorSideKeys,
  });
}

/**
 * Revoke waits for the server and then moves the row from Active to the top
 * of the first page of Past in the cache, in `onSuccess`. The row unmounts at
 * that moment, which is why the page hosts the confirm modal and moves focus
 * to its heading afterwards.
 */
export function useRevokeAmbassador() {
  return ambassadorQueue.useDecision<
    { row: AdminAmbassadorDTO; reason: string },
    AdminAmbassadorDTO
  >({
    demoResult: ({ row, reason }) => {
      const revoked: AdminAmbassadorDTO = {
        ...row,
        revokedAt: new Date().toISOString(),
        revokeReason: reason,
      };
      demoRows = demoRows.map((existing) =>
        existing.id === row.id ? revoked : existing,
      );
      demoCircle = {
        ...demoCircle,
        memberCount: Math.max(0, demoCircle.memberCount - 1),
      };
      return revoked;
    },
    live: ({ row, reason }) => revokeAmbassador(row.id, reason),
    logLabel: "admin.ambassador.revoke",
    logContext: ({ row }) => ({ id: row.id }),
    rowChange: { kind: "resultRow", row: (revoked) => revoked },
    invalidateWhen: "successInBothModes",
    alsoInvalidate: ambassadorSideKeys,
  });
}

export function useTakeAmbassadorCircleStaffSeat() {
  const { demoMode } = useDemoMode();
  const queryClient = useQueryClient();
  return useDemoAwareMutation<{ slug: string }, Error, void>({
    demoMode,
    meta: { silentError: true },
    // The seat founds the circle when nothing has yet, as the backend does.
    demoResult: () => {
      demoCircle = {
        ...demoCircle,
        isFounded: true,
        slug: AMBASSADOR_CIRCLE_SLUG_DEMO,
        isViewerMember: true,
        memberCount: demoCircle.memberCount + 1,
      };
      return { slug: AMBASSADOR_CIRCLE_SLUG_DEMO };
    },
    live: () => takeAmbassadorCircleStaffSeat(),
    logLabel: "admin.ambassador.staffSeat",
    onSuccess: () => {
      queryClient.setQueriesData<AdminAmbassadorCircleDTO>(
        { queryKey: [ADMIN_AMBASSADOR_CIRCLE_KEY] },
        (circle) => (circle ? { ...circle, isViewerMember: true } : circle),
      );
      void queryClient.invalidateQueries({
        queryKey: [ADMIN_AMBASSADOR_CIRCLE_KEY],
      });
    },
  });
}

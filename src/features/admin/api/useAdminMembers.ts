import { useMemo, useState } from "react";
import {
  keepPreviousData,
  useInfiniteQuery,
  useQuery,
  useQueryClient,
  type InfiniteData,
  type QueryClient,
  type QueryKey,
} from "@tanstack/react-query";
import { useDemoMode } from "../../../app/providers/DemoModeProvider";
import { useDemoAwareMutation } from "./demoAwareMutation";
import { useDebouncedValue } from "../../../shared/hooks/useDebouncedValue";
import { useFormat } from "../../../shared/i18n/format";
import { useTranslation } from "../../../shared/i18n/useTranslation";
import { foldForSearch } from "../../../shared/lib/foldForSearch";
import {
  ACTIVE_MEMBER_COUNT,
  cardForFlagged,
  demoSignInIdentity,
  detailFor,
  FLAGGED,
  MEMBERS,
  type AdminMember,
  type FlaggedMember,
  type MemberDetail,
} from "../adminMembers.data";
import type { StaffRoleId } from "../staffRoles.registry";
import {
  ADMIN_STAFF_ROSTER_ROWS_DEMO,
  cardForStaffRosterRow,
} from "../adminStaffRoster.data";
import {
  inStaffRegistryOrder,
  type AdminStaffRosterRowDTO,
} from "./adminStaffRoster.api";
import { ADMIN_STAFF_ROSTER_ROWS_KEY } from "./useAdminStaffRoster";
import { useStaffActionErrorToast } from "../useStaffActionErrorToast";
import {
  cardDtoToMember,
  detailDtoToMember,
  detailDtoToMemberCard,
  flaggedDtoToMember,
} from "./adminMembers.adapters";
import {
  citeMember,
  getAdminFlagged,
  getAdminMember,
  getAdminMemberSignInEmail,
  getAdminMembers,
  getMemberRestriction,
  grantStaffRole,
  liftMemberRestriction,
  liftUserSuspension,
  patchAdminMemberRole,
  restrictMember,
  revokeStaffRole,
  verifyMember,
  type AdminMemberRoleDTO,
  type AdminStaffRolesDTO,
  type CitedMemberDTO,
  type LiftRestrictionInput,
  type LiftSuspensionInput,
  type MemberRestrictionDTO,
  type MemberRole,
  type MemberSort,
  type RestrictedMemberDTO,
  type RestrictMemberInput,
  type VerifiedMemberDTO,
} from "./adminMembers.api";

interface AdminMembersPageVM {
  items: AdminMember[];
  total: number;
  page: number;
  pageSize: number;
}

/** How long the name search waits after the last keystroke before asking
 *  the server again. */
const ADMIN_MEMBERS_SEARCH_DEBOUNCE_MS = 300;

/** Name/pronoun match used for demo mode and for the brief typing window
 *  before the server answers. Folds case and accents on both sides, so "joao"
 *  keeps "João" on screen while typing. The server's haystack is wider
 *  (first_name, last_name, slug, pronouns), so a row that matches only by its
 *  handle can drop out while typing and come back once the server answers. */
function matchesMemberSearch(member: AdminMember, search: string) {
  const foldedSearch = foldForSearch(search);
  return (
    foldForSearch(member.name).includes(foldedSearch) ||
    foldForSearch(member.pronoun).includes(foldedSearch)
  );
}

/** The demo roster's stand-in for the server's `sort`: names compare in the
 *  active language, join dates compare as timestamps, and a row without a
 *  join date goes last in either date order. */
function compareMembersBySort(sort: MemberSort, language: string) {
  return (firstMember: AdminMember, secondMember: AdminMember) => {
    if (sort === "name" || sort === "name_desc") {
      const nameOrder = firstMember.name.localeCompare(
        secondMember.name,
        language,
      );
      return sort === "name" ? nameOrder : -nameOrder;
    }
    const firstJoinedAt = Date.parse(firstMember.joinedAt ?? "");
    const secondJoinedAt = Date.parse(secondMember.joinedAt ?? "");
    const isFirstUndated = Number.isNaN(firstJoinedAt);
    const isSecondUndated = Number.isNaN(secondJoinedAt);
    if (isFirstUndated || isSecondUndated) {
      return Number(isFirstUndated) - Number(isSecondUndated);
    }
    return sort === "newest"
      ? secondJoinedAt - firstJoinedAt
      : firstJoinedAt - secondJoinedAt;
  };
}

/**
 * Admin member directory grid, paginated. Demo mode returns the whole
 * `MEMBERS` fixture as a single synthetic page whose `pageSize` is set to
 * `ACTIVE_MEMBER_COUNT` (the vanity total shown in the header) rather than to
 * `MEMBERS.length` — that makes `page * pageSize === total` after page 1, so
 * `getNextPageParam` returns `undefined` and demo mode never issues a page-2
 * fetch, while the header still reads the platform's real 8,412 total. Live
 * mode calls `GET /admin/members` and adapts each card DTO through
 * `cardDtoToMember`, stopping once `page * pageSize` reaches the server's
 * real `total`.
 *
 * `search` is matched on the server (`q`), across the whole directory, so a
 * member on a page nobody has loaded yet is still found. It is debounced and
 * sits in the query key; `keepPreviousData` holds the previous answer on
 * screen while the next one loads. During that gap (`isSearchPending`),
 * `visibleMembers` narrows the held rows by name so typing feels instant.
 * Once the server answers, its rows render as-is: filtering them again on the
 * client would hide accent-folded and handle matches the server found.
 *
 * `total` is the directory size for the current status filter, and stays put
 * while a search is active, since the header counts the whole directory. It is
 * refreshed from the next unsearched answer.
 *
 * `sort` is applied on the server too, so every loaded page follows one order.
 * Demo mode orders the fixture rows with {@link compareMembersBySort}.
 *
 * `language` sits in the query key (not just `fmt`/`t` in the closure)
 * because `cardDtoToMember` resolves catalog keys and locale-formats
 * dates/relative-times through them — a language switch must re-map the
 * already-fetched DTOs, not just re-render stale English strings.
 */
export function useAdminMembers(
  filter: "all" | "verified" | "new",
  search = "",
  sort: MemberSort = "name",
) {
  const { demoMode } = useDemoMode();
  const { t, language } = useTranslation();
  const fmt = useFormat();
  const trimmedSearch = search.trim();
  const debouncedSearch = useDebouncedValue(
    trimmedSearch,
    ADMIN_MEMBERS_SEARCH_DEBOUNCE_MS,
  );
  const query = useInfiniteQuery<AdminMembersPageVM>({
    // `debouncedSearch` goes last: `staffRolesQueryMatchesMode` reads
    // `demoMode` from position 1 of this key.
    queryKey: [
      "admin-members",
      demoMode,
      filter,
      language,
      sort,
      debouncedSearch,
    ],
    initialPageParam: 1,
    placeholderData: keepPreviousData,
    queryFn: async ({ pageParam }) => {
      if (demoMode) {
        const filteredMembers = MEMBERS.filter(
          (member) =>
            (filter === "verified"
              ? member.verified
              : filter === "new"
                ? member.newThisWeek
                : true) && matchesMemberSearch(member, debouncedSearch),
        ).sort(compareMembersBySort(sort, language));
        // pageSize === ACTIVE_MEMBER_COUNT so getNextPageParam yields
        // undefined (no page 2 in demo) while the header still shows the
        // 8,412 vanity total.
        return {
          items: filteredMembers,
          total: ACTIVE_MEMBER_COUNT,
          page: 1,
          pageSize: ACTIVE_MEMBER_COUNT,
        };
      }
      const listDto = await getAdminMembers({
        page: pageParam as number,
        filter,
        q: debouncedSearch || undefined,
        sort,
      });
      return {
        items: listDto.items.map((cardDto) => cardDtoToMember(cardDto, t, fmt)),
        total: listDto.total,
        page: listDto.page,
        pageSize: listDto.pageSize,
      };
    },
    getNextPageParam: (lastPage) =>
      lastPage.page * lastPage.pageSize < lastPage.total
        ? lastPage.page + 1
        : undefined,
  });
  const members = useMemo(
    () => query.data?.pages.flatMap((page) => page.items) ?? [],
    [query.data],
  );
  const isSearchPending =
    trimmedSearch !== debouncedSearch || query.isPlaceholderData;
  const visibleMembers = useMemo(() => {
    if (!isSearchPending || !trimmedSearch) return members;
    return members.filter((member) =>
      matchesMemberSearch(member, trimmedSearch),
    );
  }, [members, isSearchPending, trimmedSearch]);

  // Adjusted during render, like the drawer id in `AdminMembersPage`: only an
  // unsearched, settled answer counts the directory.
  const answeredTotal = query.data?.pages[0]?.total ?? 0;
  const [total, setTotal] = useState(answeredTotal);
  const isDirectoryAnswer =
    debouncedSearch === "" && !query.isPlaceholderData && !!query.data;
  if (isDirectoryAnswer && answeredTotal !== total) setTotal(answeredTotal);

  return { ...query, members, visibleMembers, isSearchPending, total };
}

/**
 * The flagged-members queue. Demo mode returns the colocated `FLAGGED`
 * fixture and never hits the network — this is an admin-only endpoint that
 * 403s for anyone else, and the fixture is fabricated data that must not
 * appear as platform truth unless the operator explicitly turned "Populate
 * platform" on.
 */
export function useAdminFlagged() {
  const { demoMode } = useDemoMode();
  const { t, language } = useTranslation();
  const fmt = useFormat();
  return useQuery<FlaggedMember[]>({
    queryKey: ["admin-members", "flagged", demoMode, language],
    initialData: demoMode ? FLAGGED : undefined,
    queryFn: async () => {
      if (demoMode) return FLAGGED;
      const flaggedDtos = await getAdminFlagged();
      return flaggedDtos.map((flaggedDto) =>
        flaggedDtoToMember(flaggedDto, t, fmt),
      );
    },
  });
}

/**
 * One member's drawer detail. `member` is nullable because the grid renders
 * with no row selected; `enabled` keeps the query from firing until a row is
 * opened.
 */
export function useAdminMember(member: AdminMember | null) {
  const { demoMode } = useDemoMode();
  const { t, language } = useTranslation();
  const fmt = useFormat();
  return useQuery<MemberDetail | undefined>({
    queryKey: [
      "admin-members",
      "detail",
      member?.id ?? null,
      demoMode,
      language,
    ],
    enabled: member !== null,
    initialData: demoMode && member ? detailFor(member) : undefined,
    // Demo never goes stale, so the drawer's cache writes (an invite pause)
    // last for the session; after the 30s default a re-run of `detailFor`
    // would drop them. Mirrors `useMemberStudioAccess`. Spread so live keeps
    // the default: passing `staleTime: undefined` would override it.
    ...(demoMode ? { staleTime: Number.POSITIVE_INFINITY } : {}),
    queryFn: async () => {
      if (demoMode) {
        return member ? detailFor(member) : undefined;
      }
      if (member === null) return undefined;
      return detailDtoToMember(await getAdminMember(member.id), t, fmt);
    },
  });
}

/**
 * One member's full sign-in address, fetched only once an admin asks for it.
 *
 * `isRequested` is the whole design. The backend writes a `mod_audit_logs` row
 * naming the admin on every call, so this query must stay disabled until the
 * Reveal button is pressed: firing it on drawer open would put an admin's name
 * against a read they never chose to make, and would turn browsing the roster
 * into a trail of PII lookups. For the same reason there is no prefetch, and
 * `staleTime: Infinity` keeps a revealed address from silently re-fetching (and
 * re-logging) while the drawer sits open.
 *
 * The masked form the drawer shows by default is NOT this query — it rides
 * along on the member detail (`MemberDetail.signInEmailMasked`) and costs
 * nothing.
 *
 * The app-wide one-retry-on-transient-failure policy is left in place. A lost
 * response can therefore leave two audit rows behind one press, which is the
 * truthful record (the server did serve the address twice) and a better trade
 * than making the admin press Retry for every dropped connection.
 */
export function useMemberSignInEmail(
  member: AdminMember | null,
  isRequested: boolean,
) {
  const { demoMode } = useDemoMode();
  return useQuery<string>({
    queryKey: ["admin-members", "sign-in-email", member?.id ?? null, demoMode],
    enabled: isRequested && member !== null,
    staleTime: Infinity,
    queryFn: async () => {
      if (member === null) throw new Error("No member selected");
      // Demo mode reveals the same fake address the masked value was derived
      // from, and writes no audit row because there is no backend to write one.
      if (demoMode) return demoSignInIdentity(member).email;
      const revealed = await getAdminMemberSignInEmail(member.id);
      return revealed.email;
    },
  });
}

/**
 * The demo `AdminMember` card behind one id. The staff roster rows answer
 * first, by their own `staff-<slug>` id, which no other fixture uses: the
 * demo slug `ines` names Inês Martins in `MEMBERS`, so the staff page's Inês
 * Tavares carries a distinct id. The members roster fixture answers next; a
 * flagged-only member (the queue lists people the roster fixture never
 * carries) is synthesized from their own `FLAGGED` entry by
 * {@link cardForFlagged}. Flagged fixtures use the handle without its "@" as
 * both id and slug, so a row that passes either resolves.
 */
function demoMemberCard(memberId: string): AdminMember | undefined {
  const staffRosterRow = ADMIN_STAFF_ROSTER_ROWS_DEMO.find(
    (row) => row.id === memberId,
  );
  if (staffRosterRow) return cardForStaffRosterRow(staffRosterRow);
  const rosterMember = MEMBERS.find((member) => member.id === memberId);
  if (rosterMember) return rosterMember;
  const flaggedMember = FLAGGED.find(
    (member) => member.id === memberId || member.slug === memberId,
  );
  return flaggedMember ? cardForFlagged(flaggedMember) : undefined;
}

/**
 * One member's `AdminMember` card, fetched by id rather than read off the
 * loaded roster. This is what the flagged queue needs to open the drawer,
 * since a flagged member is usually not on the roster page held in memory.
 *
 * Live mode maps `GET /admin/members/:id` through `detailDtoToMemberCard`
 * (the detail response carries every card field). Demo mode resolves from the
 * colocated fixtures instead and never hits the network, the same way
 * `useAdminFlagged` does. `memberId` is nullable because nothing is selected
 * until a row is opened; `enabled` keeps the query from firing until then.
 */
export function useAdminMemberCard(memberId: string | null) {
  const { demoMode } = useDemoMode();
  const { t, language } = useTranslation();
  const fmt = useFormat();
  return useQuery<AdminMember | undefined>({
    queryKey: ["admin-members", "card", memberId, demoMode, language],
    enabled: memberId !== null,
    initialData:
      demoMode && memberId !== null ? demoMemberCard(memberId) : undefined,
    queryFn: async () => {
      if (memberId === null) return undefined;
      if (demoMode) return demoMemberCard(memberId);
      return detailDtoToMemberCard(await getAdminMember(memberId), t, fmt);
    },
  });
}

/**
 * Grant or revoke `moderator` / `admin` on one member.
 *
 * Demo mode never touches the network — it resolves a synthetic success DTO so
 * the operator can see the flow without mutating fixtures (the roster's demo
 * data is regenerated on every render from `MEMBERS`, so there is nothing to
 * persist). Live mode calls `PATCH /admin/members/:id/role`, where the backend
 * enforces every guardrail (no self-change, no house account, never the last
 * admin) and answers 403/409 with a specific reason. This hook owns the error
 * toast (`useStaffActionErrorToast`): `PROMOTION_TARGET_RESTRICTED` (SEC-146)
 * reads as its own line, anything else keeps the backend's reason, so failures
 * are never silent and never faked into success.
 *
 * On success both the roster (`useAdminMembers`) and the open drawer
 * (`useAdminMember`) are invalidated via the shared `["admin-members"]` key
 * prefix, so the new role shows everywhere without a manual patch.
 */
export function useUpdateMemberRole() {
  const { demoMode } = useDemoMode();
  const queryClient = useQueryClient();
  const { t } = useTranslation();
  const showStaffActionError = useStaffActionErrorToast();
  return useDemoAwareMutation<
    AdminMemberRoleDTO,
    unknown,
    { memberId: string; slug: string; role: MemberRole; isSystem: boolean }
  >({
    demoMode,
    demoLatencyMs: 0,
    mutationKey: ["admin-members", "update-role"],
    meta: { silentError: true },
    onLiveError: (error) =>
      showStaffActionError(t("admin:members.role.failedToast"), error),
    demoResult: ({ memberId, slug, role, isSystem }) => ({
      id: memberId,
      slug,
      role,
      isSystem,
    }),
    live: ({ memberId, role }) => patchAdminMemberRole(memberId, role),
    // The staff page's demo rows live in the cache, so demo mode moves the
    // tier there directly.
    onSuccess: (_data, { memberId, role }) => {
      if (!demoMode) return;
      patchDemoStaffRosterRow(queryClient, memberId, (row) => ({
        ...row,
        platformRole: role,
      }));
    },
    // Demo mode holds its roster in fixtures, not the cache — invalidating would
    // refetch nothing and needlessly churn. Live mode re-reads both the roster
    // and the drawer detail off the same key prefix.
    onLiveSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ["admin-members"] });
    },
    onLiveSettled: () => {
      void queryClient.invalidateQueries({
        queryKey: [ADMIN_STAFF_ROSTER_ROWS_KEY],
      });
    },
  });
}

/**
 * Lift a member's active suspension (reinstate them).
 *
 * Demo mode never touches the network — it resolves synthetically so the
 * operator can walk the flow without mutating fixtures. Live mode calls
 * `PATCH /mod/users/:userId/suspension` (liftSuspension); the backend enforces
 * the guardrails and answers 403 with a specific reason, surfaced by the global
 * mutation-error toast. The input carries the reason code and note the route
 * requires. On success live mode invalidates the shared
 * `["admin-members"]` prefix so the drawer re-reads the member as reinstated,
 * and refetches the staff roster on settle so `/admin/staff` drops the
 * suspended chip. Demo mode marks the cached staff roster row active.
 */
export function useLiftSuspension() {
  const { demoMode } = useDemoMode();
  const queryClient = useQueryClient();
  return useDemoAwareMutation<
    void,
    unknown,
    { memberId: string; input: LiftSuspensionInput }
  >({
    demoMode,
    demoLatencyMs: 0,
    mutationKey: ["admin-members", "lift-suspension"],
    demoResult: () => undefined,
    live: async ({ memberId, input }) => {
      await liftUserSuspension(memberId, input);
    },
    onSuccess: (_data, { memberId }) => {
      if (!demoMode) return;
      patchDemoStaffRosterRow(queryClient, memberId, (row) => ({
        ...row,
        status: "active",
      }));
    },
    onLiveSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ["admin-members"] });
    },
    onLiveSettled: () => {
      void queryClient.invalidateQueries({
        queryKey: [ADMIN_STAFF_ROSTER_ROWS_KEY],
      });
    },
  });
}

/**
 * A member's live scoped restriction, so the drawer only offers a lift when
 * there is one in force.
 *
 * `restricted` is not carried on any other admin DTO, so this is its own small
 * read. Demo mode answers "not restricted" without touching the network: the
 * fixtures model suspension, not the scoped restriction, and inventing one
 * would put a control in the demo that maps to nothing.
 */
export function useMemberRestriction(memberId: string) {
  const { demoMode } = useDemoMode();
  return useQuery<MemberRestrictionDTO>({
    queryKey: ["admin-members", "restriction", memberId],
    queryFn: () => getMemberRestriction(memberId),
    enabled: !demoMode && Boolean(memberId),
    initialData: demoMode
      ? { id: memberId, restricted: false, restrictedUntil: null }
      : undefined,
  });
}

/**
 * Lift a member's scoped restriction (TS-09) — the way back out of a `restrict`
 * that did not exist before.
 *
 * Demo mode resolves synthetically. Live mode calls
 * `PATCH /admin/members/:id/restriction`, which is idempotent and tells the
 * member. On success the shared `["admin-members"]` prefix is invalidated, so
 * both this member's restriction read and the roster re-read.
 */
export function useLiftRestriction() {
  const { demoMode } = useDemoMode();
  const queryClient = useQueryClient();
  const { t } = useTranslation();
  const showStaffActionError = useStaffActionErrorToast();
  return useDemoAwareMutation<
    MemberRestrictionDTO,
    unknown,
    { memberId: string; input: LiftRestrictionInput }
  >({
    demoMode,
    demoLatencyMs: 0,
    mutationKey: ["admin-members", "lift-restriction"],
    // SEC-146: `RESTRICTION_LIFT_SELF` names its own cause.
    meta: { silentError: true },
    onLiveError: (error) =>
      showStaffActionError(
        t("admin:members.restriction.liftFailedToast"),
        error,
      ),
    demoResult: ({ memberId }) => ({
      id: memberId,
      restricted: false,
      restrictedUntil: null,
    }),
    live: ({ memberId, input }) => liftMemberRestriction(memberId, input),
    onLiveSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ["admin-members"] });
    },
  });
}

/**
 * Verify a member from the drawer.
 *
 * Demo mode never touches the network — it resolves a synthetic success DTO so
 * the operator can see the flow without mutating fixtures (the roster's demo
 * data is regenerated from `MEMBERS` on every render, so there's nothing to
 * persist). Live mode calls `POST /admin/members/:id/verify` (idempotent) and,
 * on success, invalidates the shared `["admin-members"]` prefix so the roster
 * row and the open drawer both re-read the member as verified. Each caller owns
 * the error toast (`meta.silentError`), so `MEMBER_VERIFY_SELF` (SEC-146)
 * reads as its own line; failures are never faked into success.
 */
export function useVerifyMember() {
  const { demoMode } = useDemoMode();
  const queryClient = useQueryClient();
  return useDemoAwareMutation<
    VerifiedMemberDTO,
    unknown,
    { memberId: string; slug: string }
  >({
    demoMode,
    demoLatencyMs: 0,
    mutationKey: ["admin-members", "verify"],
    meta: { silentError: true },
    demoResult: ({ memberId, slug }) => ({
      id: memberId,
      slug,
      verified: true,
      verifiedAt: new Date().toISOString(),
    }),
    live: ({ memberId }) => verifyMember(memberId),
    onLiveSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ["admin-members"] });
    },
  });
}

/**
 * Restrict a member (platform-wide) from the drawer's Restrict modal.
 *
 * Demo mode resolves synthetically. Live mode calls
 * `POST /admin/members/:id/restrict` — a `duration` (`"7d"`/`"24h"`/`"30d"`)
 * makes it a time-boxed suspension; omitting it makes it a permanent ban. The
 * backend enforces the guardrails (not yourself, not a staff/house account) and
 * 403/404s otherwise, surfaced by the global mutation-error toast. On success
 * both the roster and the open drawer re-read off the shared `["admin-members"]`
 * key prefix so the member shows as limited/suspended everywhere, and the staff
 * roster refetches on settle. Demo mode marks the cached staff roster row
 * suspended.
 */
export function useRestrictMember() {
  const { demoMode } = useDemoMode();
  const queryClient = useQueryClient();
  return useDemoAwareMutation<
    RestrictedMemberDTO,
    unknown,
    { memberId: string; input: RestrictMemberInput }
  >({
    demoMode,
    demoLatencyMs: 0,
    mutationKey: ["admin-members", "restrict"],
    demoResult: ({ memberId, input }) => ({
      id: memberId,
      status: "suspended",
      suspendedUntil: input.duration ? new Date().toISOString() : null,
    }),
    live: ({ memberId, input }) => restrictMember(memberId, input),
    onSuccess: (_data, { memberId }) => {
      if (!demoMode) return;
      patchDemoStaffRosterRow(queryClient, memberId, (row) => ({
        ...row,
        status: "suspended",
      }));
    },
    onLiveSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ["admin-members"] });
    },
    onLiveSettled: () => {
      void queryClient.invalidateQueries({
        queryKey: [ADMIN_STAFF_ROSTER_ROWS_KEY],
      });
    },
  });
}

/**
 * Cite evidence against a member (ADM-9) — the trust network graph
 * inspector's real "Cite" action, replacing the old button that fired a
 * success toast and did nothing. Demo mode resolves synthetically. Live mode
 * calls `POST /admin/members/:id/cite`; on success both the roster and the
 * open drawer re-read off the shared `["admin-members"]` key prefix, so the
 * new entry shows up in the member's moderation timeline right away.
 */
export function useCiteMember() {
  const { demoMode } = useDemoMode();
  const queryClient = useQueryClient();
  return useDemoAwareMutation<
    CitedMemberDTO,
    unknown,
    { memberId: string; slug: string; note: string }
  >({
    demoMode,
    demoLatencyMs: 0,
    mutationKey: ["admin-members", "cite"],
    demoResult: ({ memberId, slug, note }) => ({
      id: memberId,
      slug,
      note,
      citedAt: new Date().toISOString(),
    }),
    live: ({ memberId, note }) => citeMember(memberId, note),
    onLiveSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ["admin-members"] });
    },
  });
}

/* ── Staff roles (additive, on top of `role`) ────────────────────────────── */

type StaffRolesSnapshot = Array<[QueryKey, unknown]>;

/**
 * Does `queryKey` (an `["admin-members", …]` query) belong to `demoMode`?
 * `demoMode` sits at a different position depending on the query's own
 * shape. Position 1 for the roster (`["admin-members", demoMode, filter,
 * language, sort, debouncedSearch]`, built in `useAdminMembers`); position 3
 * for the drawer detail (`["admin-members", "detail", memberId, demoMode,
 * language]`) and for a single member card (`["admin-members", "card",
 * memberId, demoMode, language]`); position 2 for the flagged queue
 * (`["admin-members", "flagged", demoMode, language]`). So this reads the
 * slot each shape uses. Keys holding no staff roles (the sign-in email and
 * the restriction reads) never match: their position 1 is a string.
 */
function staffRolesQueryMatchesMode(
  queryKey: QueryKey,
  demoMode: boolean,
): boolean {
  if (queryKey[1] === "detail" || queryKey[1] === "card") {
    return queryKey[3] === demoMode;
  }
  if (queryKey[1] === "flagged") return queryKey[2] === demoMode;
  return queryKey[1] === demoMode;
}

/**
 * Optimistically add/remove one staff role on member `memberId`'s cached
 * `staffRoles`, across every currently-cached `["admin-members"]` query for
 * the CURRENT `demoMode` this session has touched: the roster's
 * `useInfiniteQuery` pages (`items[]`), the open drawer's detail query
 * (`["admin-members", "detail", memberId, …]`) AND a single fetched member
 * card (`["admin-members", "card", memberId, …]`). Scoped to `demoMode` (via
 * {@link staffRolesQueryMatchesMode}) the same way `useAdminListings.ts`'s
 * `snapshotAdminListingsQueries`/`patchListingInCache` scope to
 * `[ADMIN_LISTINGS_KEY, demoMode]` — otherwise a demo-mode grant/revoke could
 * cancel an in-flight live fetch or rewrite/roll back the OTHER mode's
 * cached entries (they share the bare `["admin-members"]` prefix but
 * `demoMode` sits at a different position per query shape here, so a single
 * `[..., demoMode]` prefix can't cover both — hence the predicate). Cancels
 * in-flight `["admin-members"]` queries for this mode first (so a resolving
 * fetch can't stomp the optimistic patch), then returns a snapshot of every
 * query touched — the mutation's `onMutate` context — for
 * {@link restoreStaffRolesSnapshot} to roll back to on `onError`.
 *
 * The flagged-members query (`["admin-members", "flagged", …]`) is skipped:
 * `FlaggedMember` carries no `staffRoles`. Telling the shapes apart reads
 * position 1 of the key (`"detail"` / `"card"` / `"flagged"` vs. the roster's
 * `demoMode` boolean) rather than inspecting the cached value's shape,
 * mirroring `patchListingInCache`'s reliance on its own query key.
 */
export async function patchStaffRolesInCache(
  queryClient: QueryClient,
  demoMode: boolean,
  memberId: string,
  updater: (current: StaffRoleId[]) => StaffRoleId[],
): Promise<StaffRolesSnapshot> {
  const modeFilter = {
    queryKey: ["admin-members"] as QueryKey,
    predicate: (query: { queryKey: QueryKey }) =>
      staffRolesQueryMatchesMode(query.queryKey, demoMode),
  };
  await queryClient.cancelQueries(modeFilter);
  const previousQueries = queryClient.getQueriesData(
    modeFilter,
  ) as StaffRolesSnapshot;

  for (const [queryKey, currentData] of previousQueries) {
    if (!currentData) continue;

    if (queryKey[1] === "detail") {
      if (queryKey[2] !== memberId) continue;
      const detail = currentData as MemberDetail;
      queryClient.setQueryData(queryKey, {
        ...detail,
        staffRoles: updater(detail.staffRoles),
      });
      continue;
    }

    // A single member card (`useAdminMemberCard`) — what the flagged queue
    // opens its drawer on, so its head/footer follow the same toggle the
    // roster row would.
    if (queryKey[1] === "card") {
      if (queryKey[2] !== memberId) continue;
      const card = currentData as AdminMember;
      queryClient.setQueryData(queryKey, {
        ...card,
        staffRoles: updater(card.staffRoles),
      });
      continue;
    }

    if (queryKey[1] === "flagged") continue;

    const rosterData = currentData as InfiniteData<AdminMembersPageVM>;
    if (!rosterData.pages) continue;
    let memberWasFound = false;
    const patchedPages = rosterData.pages.map((page) => ({
      ...page,
      items: page.items.map((item) => {
        if (item.id !== memberId) return item;
        memberWasFound = true;
        return { ...item, staffRoles: updater(item.staffRoles) };
      }),
    }));
    if (memberWasFound) {
      queryClient.setQueryData(queryKey, {
        ...rosterData,
        pages: patchedPages,
      });
    }
  }

  return previousQueries;
}

/** True for a row the live staff roster leaves out: an ordinary member who
 *  holds no grant is not staff, so the server drops them. */
function isOffStaffRosterRow(row: AdminStaffRosterRowDTO): boolean {
  return row.platformRole === "member" && row.grants.length === 0;
}

/**
 * Demo mode only: rewrite one person's row in the cached staff roster
 * (`useAdminStaffRosterRows`), so `/admin/staff` follows a grant, revoke,
 * tier change or suspension made from the drawer it opens. Live mode refetches
 * that roster on settle. Matches on `row.id` alone, since a demo slug can name
 * someone else in `MEMBERS`.
 *
 * A row the patch leaves as an ungranted member is dropped, the way the live
 * refetch drops it. A person dropped earlier in the session comes back from
 * their fixture row (as the grantless member they were when dropped) once a
 * grant or a staff tier puts them on the roster again. Returns the
 * pre-patch rows in the snapshot shape {@link restoreStaffRolesSnapshot} rolls
 * back, or an empty snapshot when nothing changed.
 */
function patchDemoStaffRosterRow(
  queryClient: QueryClient,
  memberId: string,
  updater: (row: AdminStaffRosterRowDTO) => AdminStaffRosterRowDTO,
): StaffRolesSnapshot {
  const queryKey: QueryKey = [ADMIN_STAFF_ROSTER_ROWS_KEY, true];
  const currentRows =
    queryClient.getQueryData<AdminStaffRosterRowDTO[]>(queryKey);
  if (!currentRows) return [];
  const cachedRow = currentRows.find((row) => row.id === memberId);
  const fixtureRow = ADMIN_STAFF_ROSTER_ROWS_DEMO.find(
    (row) => row.id === memberId,
  );
  const baseRow: AdminStaffRosterRowDTO | undefined =
    cachedRow ??
    (fixtureRow && { ...fixtureRow, platformRole: "member", grants: [] });
  if (!baseRow) return [];
  const patchedRow = updater(baseRow);
  const isPatchedRowListed = !isOffStaffRosterRow(patchedRow);
  if (!cachedRow && !isPatchedRowListed) return [];

  const otherRows = currentRows.filter((row) => row.id !== memberId);
  const fixtureOrder = ADMIN_STAFF_ROSTER_ROWS_DEMO.map((row) => row.id);
  const nextRows = isPatchedRowListed
    ? [...otherRows, patchedRow].sort(
        (firstRow, secondRow) =>
          fixtureOrder.indexOf(firstRow.id) -
          fixtureOrder.indexOf(secondRow.id),
      )
    : otherRows;
  queryClient.setQueryData(queryKey, nextRows);
  return [[queryKey, currentRows]];
}

/** Restore a snapshot taken by {@link patchStaffRolesInCache}, e.g. after a
 *  failed grant/revoke mutation. */
export function restoreStaffRolesSnapshot(
  queryClient: QueryClient,
  snapshot: StaffRolesSnapshot | undefined,
) {
  if (!snapshot) return;
  for (const [queryKey, data] of snapshot) {
    queryClient.setQueryData(queryKey, data);
  }
}

interface StaffRoleMutationVars {
  memberId: string;
  slug: string;
  role: StaffRoleId;
  isSystem: boolean;
  /** The admin's own words for why, recorded on the audit row (PRD-288).
   *  `AdminMemberStaffRoles` collects it in the confirmation before either
   *  mutation is fired, so it is never empty on the wire. */
  reason: string;
}

/**
 * Grant one additive staff role (e.g. `magazine_editor`) to a member —
 * functional capabilities that sit on top of `role`, not tiers above it (see
 * `staffRoles.registry.ts`). Unlike `useUpdateMemberRole`'s single-value tier
 * swap, this optimistically patches `onMutate` (both the roster row and the
 * open drawer detail via {@link patchStaffRolesInCache}) and rolls back in
 * `onError`, so the drawer's toggle flips instantly rather than waiting on a
 * round-trip.
 *
 * Demo mode never touches the network — the optimistic patch IS its source of
 * truth (the roster's demo data is regenerated from fixtures on every render,
 * so there's nothing else to persist); `demoResult` stays shape-correct
 * anyway per `useDemoAwareMutation`'s contract. Live mode calls
 * `POST /admin/members/:id/staff-roles` and reconciles both caches via
 * `invalidateQueries` on success.
 */
export function useGrantStaffRole() {
  const { demoMode } = useDemoMode();
  const queryClient = useQueryClient();
  const { t } = useTranslation();
  const showStaffActionError = useStaffActionErrorToast();
  return useDemoAwareMutation<
    AdminStaffRolesDTO,
    unknown,
    StaffRoleMutationVars,
    StaffRolesSnapshot
  >({
    demoMode,
    demoLatencyMs: 0,
    mutationKey: ["admin-members", "grant-staff-role"],
    // SEC-146: `PROMOTION_TARGET_RESTRICTED` names its own cause.
    meta: { silentError: true },
    onLiveError: (error) =>
      showStaffActionError(t("admin:staffRoles.grantFailedToast"), error),
    demoResult: ({ memberId, slug, role }) => ({
      userId: memberId,
      slug,
      staffRoles: [role],
    }),
    live: ({ memberId, role, reason }) =>
      grantStaffRole(memberId, role, reason),
    onMutate: async ({ memberId, role }) => [
      ...(await patchStaffRolesInCache(
        queryClient,
        demoMode,
        memberId,
        (current) => (current.includes(role) ? current : [...current, role]),
      )),
      ...(demoMode
        ? patchDemoStaffRosterRow(queryClient, memberId, (row) =>
            row.grants.some((grant) => grant.role === role)
              ? row
              : {
                  ...row,
                  grants: inStaffRegistryOrder([
                    ...row.grants,
                    { role, grantedAt: new Date().toISOString() },
                  ]),
                },
          )
        : []),
    ],
    onError: (_error, _vars, context) =>
      restoreStaffRolesSnapshot(queryClient, context),
    onLiveSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ["admin-members"] });
    },
    onLiveSettled: () => {
      void queryClient.invalidateQueries({
        queryKey: [ADMIN_STAFF_ROSTER_ROWS_KEY],
      });
    },
  });
}

/**
 * Revoke one additive staff role from a member — the mirror of
 * {@link useGrantStaffRole}: optimistically filters the role out of the
 * cached `staffRoles`, rolled back on error, `DELETE
 * /admin/members/:id/staff-roles/:role` in live mode.
 */
export function useRevokeStaffRole() {
  const { demoMode } = useDemoMode();
  const queryClient = useQueryClient();
  return useDemoAwareMutation<
    AdminStaffRolesDTO,
    unknown,
    StaffRoleMutationVars,
    StaffRolesSnapshot
  >({
    demoMode,
    demoLatencyMs: 0,
    mutationKey: ["admin-members", "revoke-staff-role"],
    demoResult: ({ memberId, slug }) => ({
      userId: memberId,
      slug,
      staffRoles: [],
    }),
    live: ({ memberId, role, reason }) =>
      revokeStaffRole(memberId, role, reason),
    onMutate: async ({ memberId, role }) => [
      ...(await patchStaffRolesInCache(
        queryClient,
        demoMode,
        memberId,
        (current) => current.filter((heldRole) => heldRole !== role),
      )),
      ...(demoMode
        ? patchDemoStaffRosterRow(queryClient, memberId, (row) => ({
            ...row,
            grants: row.grants.filter((grant) => grant.role !== role),
          }))
        : []),
    ],
    onError: (_error, _vars, context) =>
      restoreStaffRolesSnapshot(queryClient, context),
    onLiveSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ["admin-members"] });
    },
    onLiveSettled: () => {
      void queryClient.invalidateQueries({
        queryKey: [ADMIN_STAFF_ROSTER_ROWS_KEY],
      });
    },
  });
}

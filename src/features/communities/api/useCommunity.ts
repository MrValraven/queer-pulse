import { isValidElement, useMemo, type ReactNode } from "react";
import { useQuery } from "@tanstack/react-query";
import { ApiError } from "../../../shared/api/client";
import { useDemoMode } from "../../../app/providers/DemoModeProvider";
import { useTranslation } from "../../../shared/i18n/useTranslation";
import { useCommunityMembership } from "../../../app/providers/useCommunityMembership";
import { useCommunityEdits } from "../../../app/providers/useCommunityEdits";
import {
  getCommunity,
  type CommunitySetupChecklistDTO,
  type JoinRequestStatus,
  type RosterRole,
  type UpdateCommunityDto,
} from "./communities.api";
import {
  detailDtoToCommunity,
  detailDtoToDetail,
  detailDtoToLiving,
  dtoToEditable,
  applyCommunityOverride,
  applyDetailOverride,
  applyLivingOverride,
  type EditableCommunityFields,
} from "./communities.adapters";
import { useAllCommunities, useCreatedDetail } from "../useAllCommunities";
import type { CommunityDetail } from "../communityDetails";
import { getCommunityDetail } from "../communityDetail.lookup";
import { getLiving } from "../livingCommunities.data";
import { withKindCopy } from "../communityKindCopy";
import { localizeDemoCommunity } from "../memberCountLabel";
import { DEMO_SPACE_DETAILS, findDemoSpace } from "../spaces.data";
import type { Community } from "../../homepage/data/types";
import type { LivingCommunity } from "../community.model";
import { useCreatedCommunities } from "../startCommunity/createdCommunities.store";
import { useDemoSharedPosts } from "../demoSharedPosts";
import { demoSetupChecklistFor } from "../communitySetupChecklist.demo";

export interface CommunityResult {
  community: Community | null;
  detail: CommunityDetail | null;
  /** Enriched hub data (roster/posts filled by their own hooks) or undefined
   *  for non-flagship communities (→ the lighter fallback tabs). */
  living: LivingCommunity | undefined;
  myRole: RosterRole | null;
  /** True when the viewer holds their own roster row here. `myRole` is the
   *  effective role, which a parent's staff also carry into a space they
   *  never joined, so the Join/Leave CTA reads this instead. */
  isRosterMember: boolean;
  myJoinRequestStatus: JoinRequestStatus | null;
  /**
   * When this viewer's standing invitation was sent (PRD-140), or null. Only
   * ever non-null for a NON-member who holds a pending invitation: a member is
   * already in, so their invitation is spent whatever the table still holds.
   * It is what lets the hero offer "Accept invitation" instead of a join
   * request, and it is the only reason a `private` community's detail reaches
   * a non-member at all. Always null in demo mode, which has no invitation
   * record.
   */
  invitedAt: string | null;
  /** The current owner/mod-editable fields, seeded from the live DTO or (in
   *  demo) the mock view-models merged with any session edit override. */
  editable: EditableCommunityFields | null;
  /** The founder setup checklist facts, for the staff of a top-level
   *  community only, else null. Live reads the detail's `setupChecklist`;
   *  demo builds them from the fixtures (`communitySetupChecklist.demo.ts`). */
  setupChecklist: CommunitySetupChecklistDTO | null;
  /** True when the community doesn't exist or is private + hidden (→ 404 path). */
  notFound: boolean;
  /**
   * True when this community exists, is not `public`, and the viewer is not on
   * its roster. The detail is withheld whole (the server answers 403 with
   * `code: 'COMMUNITY_MEMBERS_ONLY'`), so every other field here stays empty
   * and the page redirects to the gate card instead of rendering a hub.
   *
   * Distinct from `notFound` on purpose: a gated community is one the viewer
   * may be told about and may sometimes ask to join, where a not-found one is
   * either absent or a private community whose existence is the secret.
   */
  gated: boolean;
  isLoading: boolean;
  /** True when the (live) fetch failed for a non-404 reason — the page shows a
   *  retryable error state instead of an eternal skeleton (P1-14). Never true in
   *  demo mode. */
  isError: boolean;
  /** Re-run the live query — wired to the error state's "Try again" action. */
  refetch: () => void;
}

const NOOP = () => {};

const EMPTY: CommunityResult = {
  community: null,
  detail: null,
  living: undefined,
  myRole: null,
  isRosterMember: false,
  myJoinRequestStatus: null,
  invitedAt: null,
  editable: null,
  setupChecklist: null,
  notFound: false,
  gated: false,
  isLoading: false,
  isError: false,
  refetch: NOOP,
};

/**
 * The plain words inside a mock `about` paragraph. The flagship fixtures write
 * their paragraphs as JSX fragments, so reading only string entries left the
 * demo purpose empty and the edit form refused to save anything at all.
 */
function plainTextOf(node: ReactNode): string {
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(plainTextOf).join("");
  if (isValidElement<{ children?: ReactNode }>(node)) {
    return plainTextOf(node.props.children);
  }
  return "";
}

/**
 * Assemble the demo `EditableCommunityFields` from the mock view-models
 * (the same graceful-default approach the adapters use for live data), then
 * layer the session edit override (if any) on top field-by-field.
 */
function demoEditableFields(
  community: Community,
  detail: CommunityDetail,
  living: LivingCommunity | undefined,
  override: UpdateCommunityDto | undefined,
): EditableCommunityFields {
  const base: EditableCommunityFields = {
    name: community.name,
    tagline: community.description,
    type: community.type,
    whoFor: typeof detail.whoFor[0] === "string" ? detail.whoFor[0] : "",
    // The first about paragraph is the purpose the community shows, whether
    // the fixture wrote it as a string or as a JSX fragment.
    purpose: plainTextOf(detail.about[0]).replace(/\s+/g, " ").trim(),
    accessTier:
      living?.accessTier ??
      community.accessTier ??
      (community.privateBadge ? "private" : "public"),
    rosterVisible: true,
    features: ["discussion"],
    rules: living?.rules ?? [],
    // The demo mock view-models carry no cover image; the edit form starts empty
    // and an override can set one (demo covers are held in the session store).
    coverImageUrl: "",
    // The mock view-model's own curated tags (see `communities.ts`'s `tags`
    // entries), overridden below once a session edit picks new ones.
    tags: community.tags ?? [],
    // The demo registry carries neither a community avatar nor a welcome
    // greeting, so both start empty here and an override can set either (demo
    // edits live in the session store, exactly like the cover above).
    avatarImageUrl: "",
    welcomeMessage: "",
    // The demo fixtures name no book, so this starts empty too unless a
    // detail view-model carries one.
    nowReading: detail.nowReading ?? "",
  };
  if (!override) return base;
  return {
    name: override.name ?? base.name,
    tagline: override.tagline ?? base.tagline,
    type: override.type ?? base.type,
    whoFor: override.whoFor ?? base.whoFor,
    purpose: override.purpose ?? base.purpose,
    accessTier: override.accessTier ?? base.accessTier,
    rosterVisible: override.rosterVisible ?? base.rosterVisible,
    features: override.features ?? base.features,
    rules: override.rules ?? base.rules,
    coverImageUrl: override.coverImageUrl ?? base.coverImageUrl,
    tags: override.tags ?? base.tags,
    avatarImageUrl: override.avatarImageUrl ?? base.avatarImageUrl,
    welcomeMessage: override.welcomeMessage ?? base.welcomeMessage,
    // An explicit null is a cleared book, so it reads as an empty field.
    nowReading:
      override.nowReading !== undefined
        ? (override.nowReading ?? "")
        : base.nowReading,
  };
}

/**
 * Community detail source. Demo assembles the view-models synchronously from
 * the mock registries + the session membership provider (byte-for-byte today's
 * behaviour, and reactive to created communities / join state). Live calls
 * GET /communities/:slug; a 404 (private + hidden, or missing) becomes the
 * not-found path rather than a thrown error.
 */
export function useCommunity(slug: string | undefined): CommunityResult {
  const { demoMode } = useDemoMode();
  // `language` is in the live query key because the DTO→view-model adapters
  // resolve catalog keys (member counts, "Founded 2025", the organiser role,
  // the TBA gathering card) — a language switch has to re-map the cached DTO,
  // not just re-render strings that were composed in the old language.
  const { t, language } = useTranslation();
  const all = useAllCommunities();
  const createdDetail = useCreatedDetail(slug);
  const { roleIn, hasRequested } = useCommunityMembership();
  const { overrideFor } = useCommunityEdits();
  const { created } = useCreatedCommunities();
  const sharedPosts = useDemoSharedPosts(demoMode ? slug : undefined);

  const demoResult = useMemo<CommunityResult>(() => {
    // A demo space (subcommunity) is kept out of the Discover registry, so
    // its card and detail come from the spaces fixtures instead. Its living
    // entry (with `parent` and `inheritedRules`) comes from `getLiving` below
    // like every other flagship's.
    const foundDemoSpace = demoMode ? findDemoSpace(slug) : undefined;
    const demoSpace = foundDemoSpace
      ? localizeDemoCommunity(foundDemoSpace, t)
      : undefined;
    const community = all.find((c) => c.slug === slug) ?? demoSpace ?? null;
    const detail =
      (slug ? getCommunityDetail(slug) : undefined) ??
      createdDetail ??
      (demoSpace?.slug ? DEMO_SPACE_DETAILS[demoSpace.slug] : undefined) ??
      null;
    if (!community || !detail) return { ...EMPTY, notFound: true };
    const baseLiving = getLiving(slug);
    const override = slug ? overrideFor(slug) : undefined;
    const viewerRole = slug ? roleIn(slug) : null;
    const editable = demoEditableFields(
      community,
      detail,
      baseLiving,
      override,
    );
    const setupChecklist = demoSetupChecklistFor({
      role: viewerRole,
      isSpace: Boolean(foundDemoSpace) || baseLiving?.parent != null,
      living: baseLiving,
      foundingStewardCount:
        created.find((createdCommunity) => createdCommunity.slug === slug)
          ?.stewards.length ?? null,
      sharedPostCount: sharedPosts.length,
      override,
    });
    return {
      community: override
        ? applyCommunityOverride(community, override, t)
        : community,
      detail: override ? applyDetailOverride(detail, override) : detail,
      living: override ? applyLivingOverride(baseLiving, override) : baseLiving,
      myRole: viewerRole,
      // The demo store holds only real roster rows, so a role is a row.
      isRosterMember: viewerRole != null,
      myJoinRequestStatus: slug && hasRequested(slug) ? "pending" : null,
      // The demo membership store holds memberships and pending requests and
      // nothing else, so the prototype has no invitation to report.
      invitedAt: null,
      editable,
      setupChecklist,
      notFound: false,
      // Demo mode has no server to refuse anything, so it never gates. A later
      // task computes the demo gate elsewhere.
      gated: false,
      isLoading: false,
      isError: false,
      refetch: NOOP,
    };
  }, [
    all,
    createdDetail,
    demoMode,
    slug,
    roleIn,
    hasRequested,
    overrideFor,
    created,
    sharedPosts,
    t,
  ]);

  const query = useQuery<CommunityResult>({
    queryKey: ["community", slug, language],
    enabled: !demoMode && Boolean(slug),
    queryFn: async () => {
      try {
        const dto = await getCommunity(slug!);
        return {
          community: detailDtoToCommunity(
            dto,
            withKindCopy(t, dto.kind ?? "community"),
          ),
          detail: detailDtoToDetail(
            dto,
            withKindCopy(t, dto.kind ?? "community"),
          ),
          living: detailDtoToLiving(dto),
          myRole: dto.myRole,
          // An older backend sends no `isRosterMember`; `myRole` is the best
          // reading it has.
          isRosterMember: dto.isRosterMember ?? dto.myRole != null,
          myJoinRequestStatus: dto.myJoinRequestStatus,
          invitedAt: dto.invitedAt ?? null,
          editable: dtoToEditable(dto),
          // Absent unless the viewer is staff of a top-level community.
          setupChecklist: dto.setupChecklist ?? null,
          notFound: false,
          gated: false,
          isLoading: false,
          isError: false,
          refetch: NOOP,
        };
      } catch (e) {
        // Resolved into data rather than rethrown, so `query.isError` stays
        // reserved for real failures and the page keeps its retryable error
        // state for those. The code, not the status: a bare 403 on this route
        // is a genuine permission failure and must still surface as one.
        if (
          e instanceof ApiError &&
          e.status === 403 &&
          (e.data as { code?: string } | undefined)?.code ===
            "COMMUNITY_MEMBERS_ONLY"
        ) {
          return { ...EMPTY, gated: true };
        }
        if (e instanceof ApiError && e.status === 404) {
          return { ...EMPTY, notFound: true };
        }
        throw e;
      }
    },
  });

  if (demoMode) return demoResult;
  const base = query.data ?? { ...EMPTY, isLoading: query.isLoading };
  // Inject the live error signal + retry at the boundary (the cached `data`
  // literal carries the no-op defaults; a non-404 failure surfaces here).
  return {
    ...base,
    isError: query.isError,
    refetch: () => void query.refetch(),
  };
}

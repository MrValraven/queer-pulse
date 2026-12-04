import { isValidElement, type ReactNode } from "react";
import type { CommunityEditsContextValue } from "../../../../app/providers/useCommunityEdits";
import type { CommunityMembershipContextValue } from "../../../../app/providers/useCommunityMembership";
import { ApiError, apiGet } from "../../../../shared/api/client";
import type { TFunction } from "../../../../shared/i18n/types";
import type { Community } from "../../../homepage/data/types";
import type { CommunityResource, LivingCommunity } from "../../community.model";
import { getCommunityDetail } from "../../communityDetail.lookup";
import type { CommunityDetail } from "../../communityDetails";
import { withKindCopy } from "../../communityKindCopy";
import { demoSetupChecklistFor } from "../../communitySetupChecklist.demo";
import {
  demoGivingFor,
  demoGivingFromBody,
} from "../../giving/communityGiving.data";
import { getLiving } from "../../livingCommunities.data";
import { localizeDemoCommunity } from "../../memberCountLabel";
import {
  appendDemoSpace,
  DEMO_SPACE_DETAILS,
  findDemoSpace,
} from "../../spaces.data";
import type { CreatedCommunity } from "../../startCommunity/startCommunity.data";
import {
  buildCreatedDetail,
  buildDemoCommunities,
} from "../../useAllCommunities";
import {
  applyCommunityOverride,
  applyDetailOverride,
  applyLivingOverride,
  cardDtoToCommunity,
  detailDtoToCommunity,
  detailDtoToDetail,
  detailDtoToLiving,
  dtoToEditable,
  type EditableCommunityFields,
} from "../communities.adapters";
import {
  archiveCommunity as requestArchiveCommunity,
  createCommunity as requestCreateCommunity,
  createSubcommunity as requestCreateSubcommunity,
  freezeCommunity as requestFreezeCommunity,
  getCommunity,
  suggestCommunityTag as requestSuggestCommunityTag,
  unfreezeCommunity as requestUnfreezeCommunity,
  updateCommunity,
  type CommunityDetailDTO,
  type CommunitySetupChecklistDTO,
  type CreateCommunityDto,
  type CreateSubcommunityBody,
  type JoinRequestStatus,
  type RosterRole,
  type SuggestCommunityTagDto,
  type UpdateCommunityDto,
} from "../communities.api";
import {
  getCommunityGiving,
  putCommunityGiving,
  type CommunityGivingDTO,
  type UpdateCommunityGivingBody,
} from "../communityGiving.api";
import {
  getCommunityInsightsWithTrend,
  INSIGHTS_TREND_WEEKS,
  type CommunityInsightsTrendDTO,
  type CommunityTrendPointDTO,
} from "../communityInsightsTrend.api";
import {
  acceptCommunityRules as requestAcceptCommunityRules,
  getCommunityPreferences,
  markCommunityWelcomeSeen as requestMarkCommunityWelcomeSeen,
  setCommunityNotificationLevel as requestSetCommunityNotificationLevel,
  type CommunityNotificationLevel,
  type CommunityPreferencesDTO,
} from "../communityPreferences.api";
import {
  createCommunityResource as requestCreateCommunityResource,
  deleteCommunityResource as requestDeleteCommunityResource,
  getCommunityResources,
  reorderCommunityResources as requestReorderCommunityResources,
  updateCommunityResource as requestUpdateCommunityResource,
  type CommunityResourceDTO,
  type CreateCommunityResourceDto,
  type UpdateCommunityResourceDto,
} from "../communityResources.api";
import type { CommunitySourceEnv } from "../communitySource";
import {
  createSpaceRequest as requestCreateSpaceRequest,
  getLatestSpaceRequest,
  withdrawSpaceRequest as requestWithdrawSpaceRequest,
  type CreateSpaceRequestBody,
  type SpaceRequestDTO,
} from "../communitySpaceRequests.api";
import {
  getCommunityTagRequests,
  type CommunityTagRequestsResponseDTO,
} from "../communityTagRequests.api";
import { demoAccessTierOf } from "./directory";

export interface CommunityResult {
  community: Community | null;
  detail: CommunityDetail | null;
  /** Enriched hub data (roster/posts filled by their own hooks) or undefined
   *  for non-flagship communities (→ the lighter fallback tabs). */
  living: LivingCommunity | undefined;
  myRole: RosterRole | null;
  /** True when the viewer holds their own roster row here. `myRole` is the
   *  effective role, which a parent's staff also carry into a space they
   *  never joined, so the Join/Leave CTA reads this field. */
  isRosterMember: boolean;
  myJoinRequestStatus: JoinRequestStatus | null;
  /**
   * When this viewer's standing invitation was sent (PRD-140), or null. Only
   * ever non-null for a NON-member who holds a pending invitation: a member is
   * already in, so their invitation is spent whatever the table still holds.
   * It is what lets the hero offer "Accept invitation" where it would offer a
   * join request, and it is the only reason a `private` community's detail
   * reaches a non-member at all. Always null in demo mode, which has no
   * invitation record.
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
   * and the page redirects to the gate card and renders no hub.
   *
   * Distinct from `notFound` on purpose: a gated community is one the viewer
   * may be told about and may sometimes ask to join, where a not-found one is
   * either absent or a private community whose existence is the secret.
   */
  gated: boolean;
  isLoading: boolean;
  /** True when the (live) fetch failed for a non-404 reason: the page shows a
   *  retryable error state and never an eternal skeleton (P1-14). Never true
   *  in demo mode. */
  isError: boolean;
  /** Re-run the live query, wired to the error state's "Try again" action. */
  refetch: () => void;
}

/** The refetch a cached or demo result carries; `useCommunity` swaps in the
 *  live query's own refetch at the boundary. */
export const NOOP = () => {};

/** A result with nothing in it, which `notFound`, `gated` and the loading
 *  state each spread and mark. */
export const EMPTY: CommunityResult = {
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

/** Why the pause happened.
 *  - `manual`: a moderator paused the community deliberately. No report
 *    exists, so the copy must not mention one.
 *  - `emergency_report`: a single severe report tripped an immediate pause.
 *  - `report_pileup`: enough reports arrived at once to trip a pause.
 *  - `parent_frozen`: a space (subcommunity), paused because its parent
 *    community is paused. The space's own staff has nothing to review here;
 *    only the parent's staff can lift it. */
export type CommunityFrozenReason =
  "manual" | "emergency_report" | "report_pileup" | "parent_frozen";

export interface CommunityFreezeDetail {
  /** ISO timestamp the pause started, when the backend reports one. */
  frozenAt: string | null;
  frozenReason: CommunityFrozenReason | null;
  /** The moderator's short PUBLIC note about the pause, when one was left. */
  frozenNote: string | null;
}

/** The pause facts the banner reads when it knows nothing: its neutral
 *  "paused" wording. */
export const NO_FREEZE_DETAIL: CommunityFreezeDetail = {
  frozenAt: null,
  frozenReason: null,
  frozenNote: null,
};

/** The three pause columns of the detail DTO. Every field is optional: a
 *  backend that has not widened `CommunityDetailDTO` answers without them. */
interface FrozenDetailResponse {
  frozenAt?: string | null;
  frozenReason?: CommunityFrozenReason | null;
  frozenNote?: string | null;
}

/** One shelf row as the About tab renders it: the demo fixture shape
 *  (`CommunityResource`) plus the live row's id, so the editor has something
 *  to address. `id` is absent for a demo fixture, which is exactly why the
 *  editor is live-only. */
export interface ShelfResource extends CommunityResource {
  id?: string;
}

/** A community's resource shelf as the About tab reads it. */
export interface CommunityResourceShelf {
  resources: ShelfResource[];
  /** How many rows the shelf may hold: the server's ceiling in live, null in
   *  demo, where nothing can be added anyway. */
  maxResources: number | null;
}

/** The platform default a member starts on: the important thing stays loud,
 *  ordinary chatter does not. Mirrors the backend column default, so the
 *  control never shows a level the server would disagree with while the first
 *  read is still in flight. */
export const DEFAULT_NOTIFICATION_LEVEL: CommunityNotificationLevel =
  "announcements";

/** The detail page's slice of the communities port: one community's hub. */
export interface CommunityDetailPort {
  /**
   * One community's detail as the hub reads it. Live calls
   * GET /communities/:slug, resolves a members-only 403 into `gated` and a
   * 404 into `notFound`, and rejects on any other failure. Demo resolves the
   * snapshot.
   */
  readonly readCommunity: (
    slug: string,
    signal?: AbortSignal,
  ) => Promise<CommunityResult>;
  /**
   * The detail answered synchronously in render, or undefined when the
   * adapter has to fetch it (live). Demo answers every slug, an unknown or
   * missing one as `notFound`, and returns the same object for the same slug
   * for as long as the adapter lives.
   */
  readonly communitySnapshot: (
    slug: string | undefined,
  ) => CommunityResult | undefined;

  /**
   * Why a community is paused, and since when. Live reads the three pause
   * columns off GET /communities/:slug, with null for any the backend leaves
   * out. Demo resolves the snapshot.
   */
  readonly readCommunityFreezeDetail: (
    slug: string,
  ) => Promise<CommunityFreezeDetail>;
  /** The pause facts answered in render, or undefined when the adapter has to
   *  fetch them (live). Demo has no pause record, so it answers the neutral
   *  empty facts for every slug. */
  readonly communityFreezeDetailSnapshot: (
    slug: string | undefined,
  ) => CommunityFreezeDetail | undefined;

  /**
   * The owner and moderator aggregate stats with their two 12-week series.
   * Live calls GET /communities/:slug/insights. Demo resolves the snapshot.
   */
  readonly readCommunityInsights: (
    slug: string,
  ) => Promise<CommunityInsightsTrendDTO>;
  /** The stats answered in render, or undefined when the adapter has to fetch
   *  them (live). Demo derives them from the flagship fixtures (all zero for
   *  any other slug) and returns the same object for the same slug. */
  readonly communityInsightsSnapshot: (
    slug: string | undefined,
  ) => CommunityInsightsTrendDTO | undefined;

  /**
   * The viewer's own notification level and welcome and rules state. Live
   * calls GET /communities/:slug/preferences. Demo resolves the snapshot.
   */
  readonly readCommunityPreferences: (
    slug: string,
  ) => Promise<CommunityPreferencesDTO>;
  /** The preferences answered in render, or undefined when the adapter has to
   *  fetch them (live). Demo answers the platform default level with no
   *  pending welcome and no rules to accept again. */
  readonly communityPreferencesSnapshot: (
    slug: string | undefined,
  ) => CommunityPreferencesDTO | undefined;
  /** Sets the member's own level. Live calls PATCH
   *  /communities/:slug/preferences; demo resolves with no request and the
   *  picker keeps its own local selection. */
  readonly setCommunityNotificationLevel: (
    slug: string,
    notificationLevel: CommunityNotificationLevel,
  ) => Promise<void>;
  /** Stamps the welcome as read. Live calls POST
   *  /communities/:slug/welcome-seen; demo resolves with no request. */
  readonly markCommunityWelcomeSeen: (slug: string) => Promise<void>;
  /** Records the member's read of the rules at one version. Live calls POST
   *  /communities/:slug/rules-acceptance; demo resolves with no request. */
  readonly acceptCommunityRules: (
    slug: string,
    acceptedRulesVersion: number,
  ) => Promise<void>;

  /**
   * The resource shelf, with each live row mapped to the shelf shape. Live
   * calls GET /communities/:slug/resources. Demo resolves the snapshot.
   */
  readonly readCommunityResources: (
    slug: string,
  ) => Promise<CommunityResourceShelf>;
  /** The shelf answered in render, or undefined when the adapter has to fetch
   *  it (live). Demo answers the flagship's fixture shelf with no ceiling, an
   *  empty shelf for any other slug, and the same object for the same slug. */
  readonly communityResourcesSnapshot: (
    slug: string | undefined,
  ) => CommunityResourceShelf | undefined;
  /** Appends a row to the shelf. Live calls POST
   *  /communities/:slug/resources; demo resolves with no request. */
  readonly createCommunityResource: (
    slug: string,
    dto: CreateCommunityResourceDto,
  ) => Promise<void>;
  /** Edits one row in place. Live calls PATCH
   *  /communities/:slug/resources/:id; demo resolves with no request. */
  readonly updateCommunityResource: (
    slug: string,
    resourceId: string,
    dto: UpdateCommunityResourceDto,
  ) => Promise<void>;
  /** Takes one row off the shelf. Live calls DELETE
   *  /communities/:slug/resources/:id; demo resolves with no request. */
  readonly deleteCommunityResource: (
    slug: string,
    resourceId: string,
  ) => Promise<void>;
  /** Sets the whole shelf's order in one call. Live calls PATCH
   *  /communities/:slug/resources/order; demo resolves with no request. */
  readonly reorderCommunityResources: (
    slug: string,
    resourceIds: string[],
  ) => Promise<void>;

  /**
   * The community's support section. Live calls GET
   * /communities/:slug/giving. Demo resolves the snapshot, null for a
   * community with no section.
   */
  readonly readCommunityGiving: (
    slug: string,
  ) => Promise<CommunityGivingDTO | null>;
  /** The support section answered in render, or undefined when the adapter
   *  has to fetch it (live). Demo answers the section saved this session, then
   *  the seeded fixture, then null; a missing slug answers null. */
  readonly communityGivingSnapshot: (
    slug: string | undefined,
  ) => CommunityGivingDTO | null | undefined;
  /**
   * Replaces the whole support section. Live calls PUT
   * /communities/:slug/giving and answers the stored section. Demo answers
   * the body shaped like the server's answer and keeps it in the session
   * edits store, which the demo snapshot reads back.
   */
  readonly saveCommunityGiving: (
    slug: string,
    body: UpdateCommunityGivingBody,
  ) => Promise<CommunityGivingDTO>;

  /** The community's most recent space request, or null when it never asked.
   *  Live calls GET /communities/:slug/space-requests/latest. Demo answers the
   *  request filed this session, kept until reload. */
  readonly readLatestSpaceRequest: (
    slug: string,
  ) => Promise<SpaceRequestDTO | null>;
  /** Files a space request. Live calls POST
   *  /communities/:slug/space-requests; demo waits a short beat and keeps an
   *  open request for the slug. */
  readonly createSpaceRequest: (
    slug: string,
    body: CreateSpaceRequestBody,
  ) => Promise<SpaceRequestDTO>;
  /** Withdraws the open space request. Live calls DELETE
   *  /communities/:slug/space-requests/open; demo waits a short beat and
   *  marks the kept request withdrawn (null when there was none). */
  readonly withdrawSpaceRequest: (
    slug: string,
  ) => Promise<SpaceRequestDTO | null>;

  /** This community's own tag suggestions, newest first. Live calls GET
   *  /communities/:slug/tag-requests. The demo registry holds none, so demo
   *  answers an empty log. */
  readonly readCommunityTagRequests: (
    slug: string,
  ) => Promise<CommunityTagRequestsResponseDTO>;

  /**
   * The staff "Dismiss checklist" action. Live calls PATCH /communities/:slug
   * with `{ setupChecklistDismissed: true }` and answers the updated detail.
   * Demo writes the same patch into the session edits store, which the demo
   * detail reads back, and answers null.
   */
  readonly dismissSetupChecklist: (
    slug: string,
  ) => Promise<CommunityDetailDTO | null>;

  /**
   * Founds a space under `parentSlug` and answers its detail. Live calls POST
   * /communities/:parentSlug/subcommunities. Demo appends the space to the
   * session's spaces fixtures, makes the founder its owner in the membership
   * store, and answers a built detail.
   */
  readonly createSubcommunity: (
    parentSlug: string,
    body: CreateSubcommunityBody,
  ) => Promise<CommunityDetailDTO>;

  /**
   * The Start a Community wizard's submit. Live calls POST /communities and
   * answers the created detail, so the page can open `/community/:slug`.
   * Demo answers null and the wizard keeps its own create flow.
   */
  readonly createCommunity: (
    dto: CreateCommunityDto,
  ) => Promise<CommunityDetailDTO | null>;
  /**
   * Whether a handle is provably someone else's, for the founding wizard's
   * handle field. Live calls GET /communities/:handle: a 200 is proof and
   * answers true, and any refusal answers false, since a 404 can hide a
   * private community. Demo has no directory to ask and answers false.
   */
  readonly readHandleTaken: (handle: string) => Promise<boolean>;
  /**
   * The owner and moderator edit of the community's info. Live calls PATCH
   * /communities/:slug and answers the updated detail. Demo writes the patch
   * into the session edits store, which the demo detail reads back, and
   * answers null.
   */
  readonly updateCommunity: (
    slug: string,
    dto: UpdateCommunityDto,
  ) => Promise<CommunityDetailDTO | null>;
  /** The owner's archive from the danger zone. Live calls POST
   *  /communities/:slug/archive and answers the archived detail; demo
   *  answers null and the caller shows its own toast. */
  readonly archiveCommunity: (
    slug: string,
  ) => Promise<CommunityDetailDTO | null>;
  /** Lifts a pause from the frozen banner. Live calls POST
   *  /communities/:slug/unfreeze and answers the detail; demo answers null
   *  and the banner keeps its own lifted state. */
  readonly unfreezeCommunity: (
    slug: string,
  ) => Promise<CommunityDetailDTO | null>;
  /** Pauses the community ahead of a moderation review. Live calls POST
   *  /communities/:slug/freeze and answers the detail; demo answers null and
   *  the caller shows its own toast. */
  readonly freezeCommunity: (
    slug: string,
  ) => Promise<CommunityDetailDTO | null>;
  /** Suggests a new tag for the community. Live calls POST
   *  /communities/:slug/tag-requests; demo waits a short beat so the modal
   *  shows its sending state, and resolves with no request. */
  readonly suggestCommunityTag: (
    slug: string,
    dto: SuggestCommunityTagDto,
  ) => Promise<void>;
}

/** How long the demo tag suggestion takes, so the modal's sending state
 *  shows for a moment as it does live. */
const DEMO_TAG_SUGGESTION_LATENCY_MS = 400;

const dtoToShelfResource = (dto: CommunityResourceDTO): ShelfResource => ({
  id: dto.id,
  title: dto.title,
  href: dto.url,
  kind: dto.kind,
  ...(dto.note ? { note: dto.note } : {}),
});

/** Live adapter: the detail comes from the API and is mapped to the view
 *  models here, so `t` resolves the catalog keys the adapters carry. */
export function httpCommunityDetail(
  env: CommunitySourceEnv,
): CommunityDetailPort {
  return {
    readCommunity: async (slug) => {
      const { t } = env;
      try {
        const dto = await getCommunity(slug);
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
      } catch (caughtError) {
        // Resolved into data and kept out of the thrown path, so
        // `query.isError` stays reserved for real failures and the page keeps
        // its retryable error state for those. The code decides, and the
        // status alone does not: a bare 403 on this route is a genuine
        // permission failure and must still surface as one.
        if (
          caughtError instanceof ApiError &&
          caughtError.status === 403 &&
          (caughtError.data as { code?: string } | undefined)?.code ===
            "COMMUNITY_MEMBERS_ONLY"
        ) {
          return { ...EMPTY, gated: true };
        }
        if (caughtError instanceof ApiError && caughtError.status === 404) {
          return { ...EMPTY, notFound: true };
        }
        throw caughtError;
      }
    },
    communitySnapshot: () => undefined,

    // Its own narrow request: `readCommunity` maps the detail DTO straight
    // into view models and drops these three columns.
    readCommunityFreezeDetail: async (slug) => {
      const response = await apiGet<FrozenDetailResponse>(
        `/communities/${slug}`,
      );
      return {
        frozenAt: response.frozenAt ?? null,
        frozenReason: response.frozenReason ?? null,
        frozenNote: response.frozenNote ?? null,
      };
    },
    communityFreezeDetailSnapshot: () => undefined,

    readCommunityInsights: (slug) => getCommunityInsightsWithTrend(slug),
    communityInsightsSnapshot: () => undefined,

    readCommunityPreferences: (slug) => getCommunityPreferences(slug),
    communityPreferencesSnapshot: () => undefined,
    setCommunityNotificationLevel: async (slug, notificationLevel) => {
      await requestSetCommunityNotificationLevel(slug, notificationLevel);
    },
    markCommunityWelcomeSeen: async (slug) => {
      await requestMarkCommunityWelcomeSeen(slug);
    },
    acceptCommunityRules: async (slug, acceptedRulesVersion) => {
      await requestAcceptCommunityRules(slug, acceptedRulesVersion);
    },

    readCommunityResources: async (slug) => {
      const shelf = await getCommunityResources(slug);
      return {
        resources: shelf.resources.map(dtoToShelfResource),
        maxResources: shelf.maxResources,
      };
    },
    communityResourcesSnapshot: () => undefined,
    createCommunityResource: async (slug, dto) => {
      await requestCreateCommunityResource(slug, dto);
    },
    updateCommunityResource: async (slug, resourceId, dto) => {
      await requestUpdateCommunityResource(slug, resourceId, dto);
    },
    deleteCommunityResource: async (slug, resourceId) => {
      await requestDeleteCommunityResource(slug, resourceId);
    },
    reorderCommunityResources: async (slug, resourceIds) => {
      await requestReorderCommunityResources(slug, resourceIds);
    },

    readCommunityGiving: (slug) => getCommunityGiving(slug),
    communityGivingSnapshot: () => undefined,
    saveCommunityGiving: (slug, body) => putCommunityGiving(slug, body),

    readLatestSpaceRequest: async (slug) =>
      (await getLatestSpaceRequest(slug)).request,
    createSpaceRequest: (slug, body) => requestCreateSpaceRequest(slug, body),
    withdrawSpaceRequest: (slug) => requestWithdrawSpaceRequest(slug),

    readCommunityTagRequests: (slug) => getCommunityTagRequests(slug),

    dismissSetupChecklist: (slug) =>
      updateCommunity(slug, { setupChecklistDismissed: true }),

    createSubcommunity: (parentSlug, body) =>
      requestCreateSubcommunity(parentSlug, body),

    createCommunity: (dto) => requestCreateCommunity(dto),
    readHandleTaken: async (handle) => {
      try {
        await getCommunity(handle);
        return true;
      } catch {
        // A 404 can hide a private community, and a 401, 403 or 500 tells us
        // nothing about the handle, so every refusal stays silent.
        return false;
      }
    },
    updateCommunity: (slug, dto) => updateCommunity(slug, dto),
    archiveCommunity: (slug) => requestArchiveCommunity(slug),
    unfreezeCommunity: (slug) => requestUnfreezeCommunity(slug),
    freezeCommunity: (slug) => requestFreezeCommunity(slug),
    suggestCommunityTag: async (slug, dto) => {
      await requestSuggestCommunityTag(slug, dto);
    },
  };
}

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
    accessTier: demoAccessTierOf(community, living),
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

/** The synthesized detail for a community founded this session, or
 *  undefined when none has the slug. */
function createdDetailFor(
  created: readonly CreatedCommunity[],
  slug: string | undefined,
  translate: TFunction,
): CommunityDetail | undefined {
  const found = created.find((community) => community.slug === slug);
  return found ? buildCreatedDetail(found, translate) : undefined;
}

/**
 * The demo detail for one slug, assembled from the mock registries and the
 * session stores in `env.session` (memberships, edits, founded communities,
 * shared posts).
 */
function assembleDemoCommunity(
  env: CommunitySourceEnv,
  slug: string | undefined,
  demoCommunities: readonly Community[],
): CommunityResult {
  const { t, session } = env;
  // A demo space (subcommunity) is kept out of the Discover registry, so
  // its card and detail come from the spaces fixtures. Its living entry
  // (with `parent` and `inheritedRules`) comes from `getLiving` below like
  // every other flagship's.
  const foundDemoSpace = findDemoSpace(slug);
  const demoSpace = foundDemoSpace
    ? localizeDemoCommunity(foundDemoSpace, t)
    : undefined;
  const community =
    demoCommunities.find((candidate) => candidate.slug === slug) ??
    demoSpace ??
    null;
  const detail =
    (slug ? getCommunityDetail(slug) : undefined) ??
    createdDetailFor(session.created, slug, t) ??
    (demoSpace?.slug ? DEMO_SPACE_DETAILS[demoSpace.slug] : undefined) ??
    null;
  if (!community || !detail) return { ...EMPTY, notFound: true };
  const baseLiving = getLiving(slug);
  const override = slug ? session.edits?.overrideFor(slug) : undefined;
  const viewerRole = slug ? (session.membership?.roleIn(slug) ?? null) : null;
  const hasPendingRequest = slug
    ? (session.membership?.hasRequested(slug) ?? false)
    : false;
  const sharedPostCount = slug
    ? (session.sharedPostsBySlug[slug]?.length ?? 0)
    : 0;
  const editable = demoEditableFields(community, detail, baseLiving, override);
  const setupChecklist = demoSetupChecklistFor({
    role: viewerRole,
    isSpace: Boolean(foundDemoSpace) || baseLiving?.parent != null,
    living: baseLiving,
    foundingStewardCount:
      session.created.find((createdCommunity) => createdCommunity.slug === slug)
        ?.stewards.length ?? null,
    sharedPostCount,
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
    myJoinRequestStatus: hasPendingRequest ? "pending" : null,
    // The demo membership store holds memberships and pending requests and
    // nothing else, so the prototype has no invitation to report.
    invitedAt: null,
    editable,
    setupChecklist,
    notFound: false,
    // Demo mode has no server to refuse anything, so this read never gates.
    // The detail page computes the demo gate (`isGateComputedInBrowser`).
    gated: false,
    isLoading: false,
    isError: false,
    refetch: NOOP,
  };
}

const MILLISECONDS_PER_WEEK = 7 * 24 * 60 * 60 * 1000;

/** The Monday (UTC) of each of the last `weekCount` ISO weeks, oldest first,
 *  as the plain `YYYY-MM-DD` dates the live endpoint answers with. */
function recentWeekStarts(weekCount: number): string[] {
  const now = new Date();
  const todayUtc = Date.UTC(
    now.getUTCFullYear(),
    now.getUTCMonth(),
    now.getUTCDate(),
  );
  const daysSinceMonday = (new Date(todayUtc).getUTCDay() + 6) % 7;
  const thisMonday = todayUtc - daysSinceMonday * 24 * 60 * 60 * 1000;
  return Array.from({ length: weekCount }, (_, index) =>
    new Date(thisMonday - (weekCount - 1 - index) * MILLISECONDS_PER_WEEK)
      .toISOString()
      .slice(0, 10),
  );
}

/**
 * A stable 12-week shape for the demo mock, seeded off the slug so it does not
 * reshuffle on every render. Anchored on the weekly number the flagship mock
 * already carries (`living.stats`), so no figure is invented, and kept
 * aggregate: a weekly volume, never a named member.
 */
function demoSeries(
  slug: string,
  weeklyAverage: number,
): CommunityTrendPointDTO[] {
  let seed = 0;
  for (let index = 0; index < slug.length; index++) {
    seed = (seed * 31 + slug.charCodeAt(index)) >>> 0;
  }
  const floor = Math.max(0, weeklyAverage - Math.round(weeklyAverage * 0.4));
  return recentWeekStarts(INSIGHTS_TREND_WEEKS).map((weekStart, index) => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    const jitter = (seed % 5) - 2;
    const climb = Math.round(
      (index / (INSIGHTS_TREND_WEEKS - 1)) * weeklyAverage * 0.6,
    );
    return { weekStart, count: Math.max(0, floor + climb + jitter) };
  });
}

/**
 * Demo derivation, composed entirely from fields the flagship mock community
 * already carries. `living.moments`' `"joined"` entries stand in for a growth
 * trend (a real signal already in the mock), `living.stats` already tracks
 * weekly activity, and the two 12-week series are shaped from those same
 * weekly numbers. A non-flagship demo community (no `living` entry) has
 * nothing to derive from, so every count is 0 and both series are flat, the
 * same "nothing to show yet" outcome a brand-new live community would have.
 */
function demoInsights(slug: string | undefined): CommunityInsightsTrendDTO {
  const living = getLiving(slug);
  if (!living) {
    const flat = recentWeekStarts(INSIGHTS_TREND_WEEKS).map((weekStart) => ({
      weekStart,
      count: 0,
    }));
    return {
      memberCount: 0,
      newMembersThisWeek: 0,
      newMembersThisMonth: 0,
      postCount: 0,
      postsThisWeek: 0,
      activeMemberCount7d: 0,
      newMembersByWeek: flat,
      postsByWeek: flat,
    };
  }
  const newlyJoined = living.moments.filter(
    (moment) => moment.kind === "joined",
  ).length;
  return {
    memberCount: living.stats.members,
    newMembersThisWeek: newlyJoined,
    newMembersThisMonth: newlyJoined,
    postCount: living.pinned.length + living.pulse.length,
    postsThisWeek: living.stats.postsThisWeek,
    activeMemberCount7d: living.stats.activeThisWeek,
    newMembersByWeek: demoSeries(`${slug ?? ""}-members`, newlyJoined),
    postsByWeek: demoSeries(`${slug ?? ""}-posts`, living.stats.postsThisWeek),
  };
}

/** The demo preferences: the platform default level, no pending welcome and
 *  no rules to accept again, the values the prototype pages always showed. */
function demoPreferences(slug: string | undefined): CommunityPreferencesDTO {
  return {
    communitySlug: slug ?? "",
    notificationLevel: DEFAULT_NOTIFICATION_LEVEL,
    welcomeMessage: null,
    shouldShowWelcome: false,
    welcomeSeenAt: null,
    rulesVersion: 1,
    rulesAcceptedVersion: null,
    shouldReacceptRules: false,
  };
}

/** The pause a demo space request write waits, so the button shows its
 *  pending state for a beat. */
const DEMO_SPACE_REQUEST_LATENCY_MS = 400;

/** Demo mode has no backend, so a space request filed this session lives
 *  here until reload, keyed by community slug. It sits at module level so a
 *  rebuilt adapter still finds it. */
const demoSpaceRequestsBySlug = new Map<string, SpaceRequestDTO | null>();

function waitForDemoSpaceRequestLatency(): Promise<void> {
  return new Promise((resolve) => {
    setTimeout(resolve, DEMO_SPACE_REQUEST_LATENCY_MS);
  });
}

/**
 * Build the detail a demo-founded space resolves with: the body the founder
 * sent, the parent as its ref, the founder as owner of an otherwise empty
 * roster. Nothing here reaches the network.
 */
function buildDemoSpaceDetail(
  body: CreateSubcommunityBody,
  parent: Community | undefined,
  parentSlug: string,
): CommunityDetailDTO {
  return {
    slug: body.handle,
    name: body.name,
    type: parent?.type ?? "social",
    tagline: body.tagline,
    accessTier: body.accessTier,
    ref: "QP-C-DEMO",
    memberCount: 1,
    activeThisWeek: 1,
    postsThisWeek: 0,
    myRole: "owner",
    coverImageUrl: body.coverImageUrl ?? null,
    avatarImageUrl: body.avatarImageUrl ?? null,
    tags: parent?.tags ?? [],
    purpose: body.purpose,
    whoFor: body.whoFor ?? "",
    rosterVisible: true,
    features: ["discussion", "events", "library", "roster"],
    rules: body.rules,
    owner: null,
    createdAt: new Date().toISOString(),
    myJoinRequestStatus: null,
    parent: {
      slug: parentSlug,
      name: parent?.name ?? parentSlug,
      avatarImageUrl: parent?.avatarImageUrl ?? null,
      isMember: true,
    },
    inheritedRules: null,
    allowsSubcommunities: false,
    subcommunityCount: 0,
    isRosterMember: true,
  };
}

/** The session edits store a demo read or write needs. The prototype mounts
 *  CommunityEditsProvider around every page, so a missing one is a wiring
 *  fault and fails loudly with the provider's name. */
function requireDemoEdits(env: CommunitySourceEnv): CommunityEditsContextValue {
  const { edits } = env.session;
  if (!edits) {
    throw new Error(
      "The demo communities source needs CommunityEditsProvider: no session edits store is mounted",
    );
  }
  return edits;
}

/** The session membership store a demo write needs, under the same rule as
 *  `requireDemoEdits`. */
function requireDemoMembership(
  env: CommunitySourceEnv,
): CommunityMembershipContextValue {
  const { membership } = env.session;
  if (!membership) {
    throw new Error(
      "The demo communities source needs CommunityMembershipProvider: no session membership store is mounted",
    );
  }
  return membership;
}

/**
 * Demo adapter: every detail is assembled synchronously from the fixtures
 * and the session, with no request. Snapshots are memoised per adapter
 * instance, and the seam builds a new adapter whenever a session store
 * changes, so a render reads a stable object until the data under it moves.
 */
export function demoCommunityDetail(
  env: CommunitySourceEnv,
): CommunityDetailPort {
  const snapshotsBySlug = new Map<string | undefined, CommunityResult>();
  let demoCommunities: readonly Community[] | undefined;

  function communitySnapshot(slug: string | undefined): CommunityResult {
    const cachedSnapshot = snapshotsBySlug.get(slug);
    if (cachedSnapshot) return cachedSnapshot;
    demoCommunities ??= buildDemoCommunities(
      env.session.created,
      env.session.edits?.overrides ?? {},
      env.t,
    );
    const snapshot = assembleDemoCommunity(env, slug, demoCommunities);
    snapshotsBySlug.set(slug, snapshot);
    return snapshot;
  }

  const insightsBySlug = new Map<
    string | undefined,
    CommunityInsightsTrendDTO
  >();
  function communityInsightsSnapshot(
    slug: string | undefined,
  ): CommunityInsightsTrendDTO {
    const cachedInsights = insightsBySlug.get(slug);
    if (cachedInsights) return cachedInsights;
    const insights = demoInsights(slug);
    insightsBySlug.set(slug, insights);
    return insights;
  }

  const preferencesBySlug = new Map<
    string | undefined,
    CommunityPreferencesDTO
  >();
  function communityPreferencesSnapshot(
    slug: string | undefined,
  ): CommunityPreferencesDTO {
    const cachedPreferences = preferencesBySlug.get(slug);
    if (cachedPreferences) return cachedPreferences;
    const preferences = demoPreferences(slug);
    preferencesBySlug.set(slug, preferences);
    return preferences;
  }

  const shelvesBySlug = new Map<string | undefined, CommunityResourceShelf>();
  function communityResourcesSnapshot(
    slug: string | undefined,
  ): CommunityResourceShelf {
    const cachedShelf = shelvesBySlug.get(slug);
    if (cachedShelf) return cachedShelf;
    const shelf: CommunityResourceShelf = {
      resources: getLiving(slug)?.resources ?? [],
      maxResources: null,
    };
    shelvesBySlug.set(slug, shelf);
    return shelf;
  }

  // The saved section and the seeded fixture are both stable objects, so
  // this answers the same reference until a save replaces it.
  function communityGivingSnapshot(
    slug: string | undefined,
  ): CommunityGivingDTO | null {
    if (!slug) return null;
    return requireDemoEdits(env).givingOverrideFor(slug) ?? demoGivingFor(slug);
  }

  return {
    readCommunity: (slug) => Promise.resolve(communitySnapshot(slug)),
    communitySnapshot,

    readCommunityFreezeDetail: () => Promise.resolve(NO_FREEZE_DETAIL),
    communityFreezeDetailSnapshot: () => NO_FREEZE_DETAIL,

    readCommunityInsights: (slug) =>
      Promise.resolve(communityInsightsSnapshot(slug)),
    communityInsightsSnapshot,

    readCommunityPreferences: (slug) =>
      Promise.resolve(communityPreferencesSnapshot(slug)),
    communityPreferencesSnapshot,
    setCommunityNotificationLevel: () => Promise.resolve(),
    markCommunityWelcomeSeen: () => Promise.resolve(),
    acceptCommunityRules: () => Promise.resolve(),

    readCommunityResources: (slug) =>
      Promise.resolve(communityResourcesSnapshot(slug)),
    communityResourcesSnapshot,
    createCommunityResource: () => Promise.resolve(),
    updateCommunityResource: () => Promise.resolve(),
    deleteCommunityResource: () => Promise.resolve(),
    reorderCommunityResources: () => Promise.resolve(),

    readCommunityGiving: (slug) =>
      Promise.resolve(communityGivingSnapshot(slug)),
    communityGivingSnapshot,
    // The executor runs at call time, so the store updates where the old
    // write did, and a missing provider becomes a rejection.
    saveCommunityGiving: (slug, body) =>
      new Promise((resolve) => {
        const saved = demoGivingFromBody(body, new Date().toISOString());
        requireDemoEdits(env).applyGivingOverride(slug, saved);
        resolve(saved);
      }),

    readLatestSpaceRequest: (slug) =>
      Promise.resolve(demoSpaceRequestsBySlug.get(slug) ?? null),
    createSpaceRequest: async (slug, body) => {
      await waitForDemoSpaceRequestLatency();
      const request: SpaceRequestDTO = {
        id: `demo-space-request-${Date.now()}`,
        status: "open",
        note: body.note ?? null,
        createdAt: new Date().toISOString(),
        decidedAt: null,
        declineReason: null,
        requestedBy: null,
      };
      demoSpaceRequestsBySlug.set(slug, request);
      return request;
    },
    withdrawSpaceRequest: async (slug) => {
      await waitForDemoSpaceRequestLatency();
      const current = demoSpaceRequestsBySlug.get(slug) ?? null;
      const withdrawn = current
        ? {
            ...current,
            status: "withdrawn" as const,
            decidedAt: new Date().toISOString(),
          }
        : null;
      demoSpaceRequestsBySlug.set(slug, withdrawn);
      return withdrawn;
    },

    readCommunityTagRequests: () => Promise.resolve({ items: [] }),

    dismissSetupChecklist: (slug) =>
      new Promise((resolve) => {
        requireDemoEdits(env).applyOverride(slug, {
          setupChecklistDismissed: true,
        });
        resolve(null);
      }),

    createSubcommunity: (parentSlug, body) =>
      new Promise((resolve) => {
        const { createOwned } = requireDemoMembership(env);
        const parent = buildDemoCommunities(
          env.session.created,
          env.session.edits?.overrides ?? {},
          env.t,
        ).find((community) => community.slug === parentSlug);
        const detail = buildDemoSpaceDetail(body, parent, parentSlug);
        appendDemoSpace(
          parentSlug,
          {
            ...cardDtoToCommunity(detail, env.t),
            isMember: true,
            memberCount: detail.memberCount,
          },
          detail.whoFor,
        );
        createOwned(detail.slug);
        resolve(detail);
      }),

    createCommunity: () => Promise.resolve(null),
    readHandleTaken: () => Promise.resolve(false),
    // The executor runs at call time, so the override lands where the old
    // write applied it, and a missing provider becomes a rejection.
    updateCommunity: (slug, dto) =>
      new Promise((resolve) => {
        requireDemoEdits(env).applyOverride(slug, dto);
        resolve(null);
      }),
    archiveCommunity: () => Promise.resolve(null),
    unfreezeCommunity: () => Promise.resolve(null),
    freezeCommunity: () => Promise.resolve(null),
    suggestCommunityTag: () =>
      new Promise<void>((resolve) => {
        setTimeout(resolve, DEMO_TAG_SUGGESTION_LATENCY_MS);
      }),
  };
}

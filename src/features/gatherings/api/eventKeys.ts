import { isDemoScope, type SourceScope } from "../../../shared/api/sourceScope";
import type { GuestPreviewRole } from "../guestPreview/guestPreview";
import { eventKeySegment, type EventApiTarget } from "./eventApiTarget";
import type {
  EventBrowseFilters,
  EventFilter,
  EventWhenWindows,
} from "./events.api";

/**
 * Per-domain react-query key factory for the events domain.
 *
 * `demoMode` sits **LAST** among the identifying parts of every key (audit
 * P1-10 recommendation), so a bare root prefix (`["event"]`, `["events"]` or `["attendees"]`) invalidates every
 * variant regardless of demo/live, and the read site (where the query is
 * defined) and the write site (where a mutation invalidates) can never drift out
 * of position. The previous bug was invalidating `["event", slug]`, which put an
 * identifier where the query held `demoMode`, so it matched nothing and edits /
 * cancels / RSVPs / cohost changes never refreshed the UI.
 *
 * The one thing that may follow `demoMode` is the `"musicAdmin"` segment a
 * music admin read adds (`eventKeySegment`), so it never shares a cache entry
 * with the member read of the same slug. A member key has no such segment and
 * ends at `demoMode`.
 *
 * Use `.detail` / `.list` / `.attendees` where a query is DEFINED; use the
 * `*Root` prefixes to INVALIDATE every matching query after a mutation.
 */
export const eventKeys = {
  /** Prefix matching every single-event detail query (any slug, any mode). */
  detailRoot: ["event"] as const,
  detail: (
    param: string | undefined,
    demoMode: boolean,
    apiTarget?: EventApiTarget,
  ) => ["event", param, demoMode, ...eventKeySegment(apiTarget)] as const,
  /**
   * A host's guest preview (`?viewAs=`). Its own root on purpose: an RSVP
   * patch or invalidation aimed at the host's real detail (`detailRoot`)
   * reaches no preview, and a preview never stands in for the real one.
   */
  detailPreviewRoot: ["event-preview"] as const,
  detailPreview: (
    param: string | undefined,
    viewAs: GuestPreviewRole,
    demoMode: boolean,
  ) => ["event-preview", param, viewAs, demoMode] as const,

  /** Prefix matching every events-list query (any filter, any mode). */
  listRoot: ["events"] as const,
  /**
   * The browse filters (LOC-17) are part of the key because they change WHICH
   * rows the server returns: a change has to start a fresh infinite query
   * rather than append a differently-filtered page 2 onto pages fetched under
   * the old filter. An unfiltered call produces the same key it always did.
   *
   * `includeHidden` (the create wizard's clash notes, the mention picker)
   * asks for the upcoming list with the member's hidden communities left in.
   * It lands in the key only when true, so every default key is unchanged.
   *
   * `facetWindows` (the browse board, which draws availability counts) asks
   * for the page envelope with `facets`. It gets its own key segment, with
   * the date windows the counts were taken over, so a cached bare list from
   * the hub never stands in for a read that has to carry counts.
   */
  list: (
    filter: EventFilter | undefined,
    demoMode: boolean,
    browse?: EventBrowseFilters,
    includeHidden?: boolean,
    facetWindows?: EventWhenWindows,
  ) =>
    [
      "events",
      filter,
      demoMode,
      ...(browse && Object.values(browse).some(Boolean) ? [browse] : []),
      ...(includeHidden ? ["includeHidden"] : []),
      ...(facetWindows ? ["facets", facetWindows] : []),
    ] as const,
  /**
   * The events a member hosts or co-hosts, for their profile's Events section
   * (`useProfileEvents`). It sits under `["events"]` so every mutation that
   * refreshes the event lists refreshes it too. `"byMember"` holds the filter
   * position, so the `["events", "upcoming"]` patches never reach it.
   */
  byMember: (slug: string, demoMode: boolean) =>
    ["events", "byMember", slug, demoMode] as const,

  /**
   * The member's hidden event communities. These keys sit outside
   * `["events"]` on purpose (the lesson recorded in `useFeedMutes.ts`): hiding
   * a community invalidates the whole events tree, and a hidden list living
   * under that prefix would be refetched by its own mutation. In demo mode that
   * refetch resolves the empty seed and silently undoes the hide.
   */
  hiddenCommunitiesRoot: ["hidden-event-communities"] as const,
  hiddenCommunities: (demoMode: boolean) =>
    ["hidden-event-communities", demoMode] as const,

  /** Prefix of `useMoreFromHost`'s key, so a hide can refresh it. */
  moreFromHostRoot: ["more-from-host"] as const,
  moreFromHost: (hostSlug: string, excludeSlug: string, demoMode: boolean) =>
    ["more-from-host", hostSlug, excludeSlug, demoMode] as const,
  /** The @mention picker's events (`useEventMentionOptions`). */
  mentionOptions: (demoMode: boolean) =>
    ["event-mention-options", demoMode] as const,
  /** The batch template picker. It sits under `["events"]` so every
   *  mutation that refreshes the event lists refreshes it too. */
  batchTemplates: (demoMode: boolean) =>
    ["events", "batchTemplates", demoMode] as const,
  /** `useHomepageGatherings`'s literal key, so a hide can refresh it. */
  homepageGatheringsRoot: ["homepage-gatherings"] as const,

  /** Prefix matching every announcements query (any slug, any mode). */
  announcementsRoot: ["event-announcements"] as const,
  announcements: (
    slug: string | undefined,
    demoMode: boolean,
    apiTarget?: EventApiTarget,
  ) =>
    [
      "event-announcements",
      slug,
      demoMode,
      ...eventKeySegment(apiTarget),
    ] as const,

  /** Prefix matching every event-bans query (any slug, any mode). */
  bansRoot: ["event-bans"] as const,
  bans: (
    slug: string | undefined,
    demoMode: boolean,
    apiTarget?: EventApiTarget,
  ) => ["event-bans", slug, demoMode, ...eventKeySegment(apiTarget)] as const,

  /** Prefix matching every attendees query (any slug, any mode). */
  attendeesRoot: ["attendees"] as const,
  attendees: (
    slug: string | undefined,
    demoMode: boolean,
    apiTarget?: EventApiTarget,
  ) => ["attendees", slug, demoMode, ...eventKeySegment(apiTarget)] as const,

  /** Prefix matching every event-lineup query (any slug, any mode). */
  lineupRoot: ["event-lineup"] as const,
  lineup: (
    slug: string | undefined,
    demoMode: boolean,
    apiTarget?: EventApiTarget,
  ) => ["event-lineup", slug, demoMode, ...eventKeySegment(apiTarget)] as const,
  /** The lineup as a guest preview reads it. Its own root, as above. */
  lineupPreviewRoot: ["event-lineup-preview"] as const,
  lineupPreview: (
    slug: string | undefined,
    viewAs: GuestPreviewRole,
    demoMode: boolean,
  ) => ["event-lineup-preview", slug, viewAs, demoMode] as const,
  /** Prefix matching every lineup-invite query (any id, any mode). */
  lineupInviteRoot: ["lineup-invite"] as const,
  lineupInvite: (id: string | undefined, demoMode: boolean) =>
    ["lineup-invite", id, demoMode] as const,

  /** Prefix matching every cohost-invite query (any id, any mode). */
  cohostInviteRoot: ["cohost-invite"] as const,
  cohostInvite: (id: string | undefined, demoMode: boolean) =>
    ["cohost-invite", id, demoMode] as const,

  /** Prefix matching every "my RSVP details" query (any slug, any mode). */
  rsvpDetailsRoot: ["rsvp-details"] as const,
  rsvpDetails: (slug: string | undefined, demoMode: boolean) =>
    ["rsvp-details", slug, demoMode] as const,

  /** Prefix matching every "invites I sent from my RSVP" query. */
  rsvpInvitesRoot: ["event-rsvp-invites"] as const,
  rsvpInvites: (slug: string | undefined, demoMode: boolean) =>
    ["event-rsvp-invites", slug, demoMode] as const,

  /** Prefix matching every organiser "invite requests" query. */
  inviteRequestsRoot: ["event-invite-requests"] as const,
  inviteRequests: (
    slug: string | undefined,
    demoMode: boolean,
    apiTarget?: EventApiTarget,
  ) =>
    [
      "event-invite-requests",
      slug,
      demoMode,
      ...eventKeySegment(apiTarget),
    ] as const,
};

/**
 * `eventKeys` with the mode slot filled from a source scope, for hooks that
 * read through `useEventSource`. Every array matches the one `eventKeys`
 * builds for the same mode byte for byte, so a key written here and an
 * invalidation written outside the seam still meet. The roots are copied as
 * they are.
 */
export function eventKeysFor(scope: SourceScope) {
  const demoMode = isDemoScope(scope);
  return {
    detailRoot: eventKeys.detailRoot,
    detail: (param: string | undefined, apiTarget?: EventApiTarget) =>
      eventKeys.detail(param, demoMode, apiTarget),
    detailPreviewRoot: eventKeys.detailPreviewRoot,
    detailPreview: (param: string | undefined, viewAs: GuestPreviewRole) =>
      eventKeys.detailPreview(param, viewAs, demoMode),

    listRoot: eventKeys.listRoot,
    list: (
      filter: EventFilter | undefined,
      browse?: EventBrowseFilters,
      includeHidden?: boolean,
      facetWindows?: EventWhenWindows,
    ) => eventKeys.list(filter, demoMode, browse, includeHidden, facetWindows),
    byMember: (slug: string) => eventKeys.byMember(slug, demoMode),

    hiddenCommunitiesRoot: eventKeys.hiddenCommunitiesRoot,
    hiddenCommunities: () => eventKeys.hiddenCommunities(demoMode),

    moreFromHostRoot: eventKeys.moreFromHostRoot,
    moreFromHost: (hostSlug: string, excludeSlug: string) =>
      eventKeys.moreFromHost(hostSlug, excludeSlug, demoMode),
    mentionOptions: () => eventKeys.mentionOptions(demoMode),
    batchTemplates: () => eventKeys.batchTemplates(demoMode),
    homepageGatheringsRoot: eventKeys.homepageGatheringsRoot,

    announcementsRoot: eventKeys.announcementsRoot,
    announcements: (slug: string | undefined, apiTarget?: EventApiTarget) =>
      eventKeys.announcements(slug, demoMode, apiTarget),

    bansRoot: eventKeys.bansRoot,
    bans: (slug: string | undefined, apiTarget?: EventApiTarget) =>
      eventKeys.bans(slug, demoMode, apiTarget),

    attendeesRoot: eventKeys.attendeesRoot,
    attendees: (slug: string | undefined, apiTarget?: EventApiTarget) =>
      eventKeys.attendees(slug, demoMode, apiTarget),

    lineupRoot: eventKeys.lineupRoot,
    lineup: (slug: string | undefined, apiTarget?: EventApiTarget) =>
      eventKeys.lineup(slug, demoMode, apiTarget),
    lineupPreviewRoot: eventKeys.lineupPreviewRoot,
    lineupPreview: (slug: string | undefined, viewAs: GuestPreviewRole) =>
      eventKeys.lineupPreview(slug, viewAs, demoMode),
    lineupInviteRoot: eventKeys.lineupInviteRoot,
    lineupInvite: (id: string | undefined) =>
      eventKeys.lineupInvite(id, demoMode),

    cohostInviteRoot: eventKeys.cohostInviteRoot,
    cohostInvite: (id: string | undefined) =>
      eventKeys.cohostInvite(id, demoMode),

    rsvpDetailsRoot: eventKeys.rsvpDetailsRoot,
    rsvpDetails: (slug: string | undefined) =>
      eventKeys.rsvpDetails(slug, demoMode),

    rsvpInvitesRoot: eventKeys.rsvpInvitesRoot,
    rsvpInvites: (slug: string | undefined) =>
      eventKeys.rsvpInvites(slug, demoMode),

    inviteRequestsRoot: eventKeys.inviteRequestsRoot,
    inviteRequests: (slug: string | undefined, apiTarget?: EventApiTarget) =>
      eventKeys.inviteRequests(slug, demoMode, apiTarget),
  } satisfies Record<keyof typeof eventKeys, unknown>;
}

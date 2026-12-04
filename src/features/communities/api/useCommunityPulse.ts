import { useFormat } from "../../../shared/i18n/format";
import { useTranslation } from "../../../shared/i18n/useTranslation";
import type { CommunityEvent } from "../community.model";
import {
  pulseEventToCommunityEvent,
  pulseOpportunityToCard,
  pulseThreadToCard,
  type CommunityPulseOpportunity,
  type CommunityPulseThread,
} from "./communities.adapters";
import type { CommunityPulseDTO } from "./communities.api";
import { communityKeysFor } from "./communityQueryKeys";
import { useCommunityRead } from "./useCommunityRead";
import { useCommunitySource } from "./useCommunitySource";

export interface CommunityPulseResult {
  /** Upcoming events filed to this community — populates the Events tab in
   *  live mode. Always `[]` in demo mode; the Events tab keeps reading the
   *  mock `nextEventFromGathering`-derived `living.events` there instead
   *  (see `useCommunityDetailState`) — that's correct and intentional. */
  events: CommunityEvent[];
  /** Recent discussion threads filed to this community — the sidebar's
   *  "Recent discussions" card. A wholly new surface with no demo mock
   *  equivalent, so always `[]` in demo mode. */
  threads: CommunityPulseThread[];
  /** Open volunteer opportunities filed to this community — the sidebar's
   *  "Open opportunities" card. Same demo caveat as `threads`. */
  opportunities: CommunityPulseOpportunity[];
  isLoading: boolean;
  isError: boolean;
  refetch: () => void;
}

const NOOP = () => {};
const EMPTY: CommunityPulseResult = {
  events: [],
  threads: [],
  opportunities: [],
  isLoading: false,
  isError: false,
  refetch: NOOP,
};

/**
 * A community's own "pulse": upcoming events, recent discussion threads, and
 * open volunteer opportunities filed to it (`GET /communities/:slug/pulse`,
 * any roster member — see `CommunityPulseController`). Feeds two surfaces off
 * one shared query rather than doubling the network call: the Events tab
 * (`events`, threaded through `useCommunityDetailState`) and the sidebar's
 * "From this community" cards (`threads`/`opportunities`, threaded through
 * `CommunitySidebar`).
 *
 * `options.enabled` should be `false` for a non-member (the endpoint 403s
 * otherwise). Read through the communities port (`source/posts.ts`): the demo
 * snapshot answers null, since the underlying "things attached to a
 * community" concept has no mock registry to read from, and the hook hands
 * back its one `EMPTY` object then.
 */
export function useCommunityPulse(
  slug: string | undefined,
  options: { enabled?: boolean } = {},
): CommunityPulseResult {
  const { enabled = true } = options;
  const source = useCommunitySource();
  const { t } = useTranslation();
  const fmt = useFormat();
  const read = useCommunityRead<CommunityPulseDTO | null>({
    queryKey: communityKeysFor(source.scope).pulse(slug),
    snapshot: source.pulseSnapshot(slug),
    // `enabled` holds the slug back, so the read only runs with one.
    read: () => source.readPulse(slug!),
    enabled: enabled && Boolean(slug),
  });

  const pulse = read.data;
  // Null: the adapter keeps no pulse for this community (demo).
  if (pulse === null) return EMPTY;
  if (!pulse) {
    return { ...EMPTY, isLoading: read.isLoading, isError: read.isError };
  }

  const onlineLabel = t("gatherings:spots.online");
  return {
    events: pulse.upcomingEvents.map((event) =>
      pulseEventToCommunityEvent(
        event,
        fmt,
        t,
        // A hidden count (null) reads as "open to all", exactly like zero.
        event.goingCount !== null && event.goingCount > 0
          ? t("gatherings:spots.going", { count: event.goingCount })
          : t("gatherings:spots.openToAll"),
        onlineLabel,
      ),
    ),
    threads: pulse.recentThreads.map((thread) => pulseThreadToCard(thread, t)),
    opportunities: pulse.openOpportunities.map(pulseOpportunityToCard),
    isLoading: false,
    isError: false,
    refetch: read.refetch,
  };
}

import { DEMO_GATHERING_SLUGS, gatheringRecapPath } from "../../data";
import {
  CANCELLATION_REASON,
  CANCELLED_HOURS_AGO,
  RESCHEDULE_DATE,
} from "../../gatheringCancelled.data";
import {
  ALL_CHIP_KEY,
  CHIPS,
  CONTRIBUTORS,
  PHOTOS_CONSENTED_COUNT,
  PHOTOS_DEK,
  PHOTOS_DEK_EMPHASIS,
  PHOTOS_DEK_SUFFIX,
  PHOTOS_EVENT_DATE,
  PHOTOS_EVENT_TITLE,
  PHOTOS_EXTRA_ATTENDEE_COUNT,
  PHOTOS_HOST_MEMBER,
  PHOTOS_HOST_ORG,
  PHOTOS_NEXT_EVENT_DATE,
  PHOTOS_PHOTOGRAPHER,
  PHOTOS_TOTAL_COUNT,
  PHOTOS_VENUE,
  PICS,
  type Pic,
} from "../../gatheringPhotos.data";
import {
  RECAP_ATTENDED_COUNT,
  RECAP_EVENT_DATE,
  RECAP_EVENT_SUBTITLE,
  RECAP_EVENT_TITLE,
  RECAP_VENUE,
} from "../../gatheringRecap.data";
import {
  INITIAL_COHOSTS,
  hostDtoToCandidate,
  type CohostCandidate,
} from "../../manageCohosts.data";
import type { EventSourceEnv } from "../eventSource";
import type { EventHostDTO } from "../events.api";

/** The static cancelled-event story: why, how long ago, and the new date. */
export interface CancelledPrototype {
  reason: string;
  cancelledHoursAgo: number;
  rescheduleDate: Date;
}

/** The static recap's header: the event, its date and venue, the head count. */
export interface RecapPrototype {
  title: string;
  subtitle: string;
  date: Date;
  venue: string;
  attendedCount: number;
}

/** One photographer credit under the static album. */
export interface PhotoAlbumContributor {
  initials: string;
  background: string;
  color: string;
  name: string;
  count: number;
}

/** Everything the static photo album shows: its header, filter chips, tiles
 *  and credits, and the recap it links back to. */
export interface PhotoAlbumPrototype {
  recapPath: string;
  allChipKey: string;
  chips: string[];
  totalCount: number;
  consentedCount: number;
  extraAttendeeCount: number;
  eventDate: Date;
  nextEventDate: Date;
  eventTitle: string;
  venue: string;
  hostMember: string;
  hostOrg: string;
  photographer: string;
  dek: string;
  dekEmphasis: string;
  dekSuffix: string;
  pics: Pic[];
  contributors: PhotoAlbumContributor[];
}

/**
 * What the event's own pages show before or beside a read: the static
 * cancelled, recap and photo album stories, and the co-host list the manage
 * page starts from. A story answers null where the page reads the real event
 * off its slug.
 */
export interface EventPagesPort {
  /** The cancelled page's static story, or null to show the real event. */
  readonly cancelledPrototype: () => CancelledPrototype | null;
  /** The recap page's static write-up header, or null to show the real
   *  event with its live photo album. */
  readonly recapPrototype: () => RecapPrototype | null;
  /** The photo album page's static album, or null to show the real event's
   *  photos. */
  readonly photoAlbumPrototype: () => PhotoAlbumPrototype | null;
  /** The co-host list the manage page starts from. `cohosts` is the
   *  detail's accepted co-hosts, `cohostRoleLabel` the role line each row
   *  shows. */
  readonly cohostSeed: (
    cohosts: EventHostDTO[] | undefined,
    cohostRoleLabel: string,
  ) => CohostCandidate[];
}

/**
 * Live: no static story, so every page reads the real event, and the
 * co-host list is the roster the detail already carries (no second request).
 */
export function httpEventPages(_env: EventSourceEnv): EventPagesPort {
  return {
    cancelledPrototype: () => null,
    recapPrototype: () => null,
    photoAlbumPrototype: () => null,
    cohostSeed: (cohosts, cohostRoleLabel) =>
      (cohosts ?? []).map((dto, index) =>
        hostDtoToCandidate(dto, index, cohostRoleLabel),
      ),
  };
}

/**
 * Demo: each page keeps the full static prototype it always showed, and the
 * manage page starts from the mock co-hosts.
 */
export function demoEventPages(_env: EventSourceEnv): EventPagesPort {
  return {
    cancelledPrototype: () => ({
      reason: CANCELLATION_REASON,
      cancelledHoursAgo: CANCELLED_HOURS_AGO,
      rescheduleDate: RESCHEDULE_DATE,
    }),
    recapPrototype: () => ({
      title: RECAP_EVENT_TITLE,
      subtitle: RECAP_EVENT_SUBTITLE,
      date: RECAP_EVENT_DATE,
      venue: RECAP_VENUE,
      attendedCount: RECAP_ATTENDED_COUNT,
    }),
    photoAlbumPrototype: () => ({
      recapPath: gatheringRecapPath(DEMO_GATHERING_SLUGS.photos),
      allChipKey: ALL_CHIP_KEY,
      chips: CHIPS,
      totalCount: PHOTOS_TOTAL_COUNT,
      consentedCount: PHOTOS_CONSENTED_COUNT,
      extraAttendeeCount: PHOTOS_EXTRA_ATTENDEE_COUNT,
      eventDate: PHOTOS_EVENT_DATE,
      nextEventDate: PHOTOS_NEXT_EVENT_DATE,
      eventTitle: PHOTOS_EVENT_TITLE,
      venue: PHOTOS_VENUE,
      hostMember: PHOTOS_HOST_MEMBER,
      hostOrg: PHOTOS_HOST_ORG,
      photographer: PHOTOS_PHOTOGRAPHER,
      dek: PHOTOS_DEK,
      dekEmphasis: PHOTOS_DEK_EMPHASIS,
      dekSuffix: PHOTOS_DEK_SUFFIX,
      pics: PICS,
      contributors: CONTRIBUTORS,
    }),
    cohostSeed: () => INITIAL_COHOSTS,
  };
}

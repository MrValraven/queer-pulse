import type { AvatarTint } from "../../../../shared/components/ui";
import { initialsFromParts } from "../../../../shared/lib/initials";
import { memberProfiles } from "../../../members/data/memberProfiles";
import {
  gatheringDetails,
  gatheringHasEnded,
  resolveGathering,
  type GatheringDetail,
} from "../../data";
import { gatheringSlugFromParam } from "../../gatheringPaths";
import type { GuestPreviewRole } from "../../guestPreview/guestPreview";
import { HOUSE_MUSIC_DEMO_SLUGS } from "../../houseMusicEvents.data";
import type { EventApiTarget } from "../eventApiTarget";
import type { EventSourceEnv } from "../eventSource";
import { detailToGathering } from "../events.adapters";
import { getEvent } from "../events.api";

/**
 * The single event page: its detail, a host's guest preview of it, and the
 * "more events" rail under it. `param` is always the raw route param, either
 * our own `<slug>-<shortId>` or the bare slug backend-built links carry.
 */
export interface EventDetailPort {
  /** Whether a detail read may run for this param at all. */
  readonly canReadDetail: (param: string | undefined) => boolean;
  readonly readDetail: (
    param: string | undefined,
    apiTarget?: EventApiTarget,
  ) => Promise<GatheringDetail>;
  /** Whether a host's guest preview may be read for this param. */
  readonly canReadGuestPreview: (param: string | undefined) => boolean;
  readonly readGuestPreview: (
    param: string | undefined,
    viewAs: GuestPreviewRole,
  ) => Promise<GatheringDetail>;
  /** Other upcoming events to suggest under this one. */
  readonly moreEvents: (current: GatheringDetail) => GatheringDetail[];
  /** The member host's avatar block in the page sidebar, or null when the
   *  event has no member host to show. */
  readonly hostCard: (gathering: GatheringDetail) => EventHostCard | null;
  /**
   * Whether the admin music console may open an event for this param as
   * hosted by QueerPulse. The server decides that on the live side (an event
   * QueerPulse does not host answers 404), so live always says yes. Demo
   * resolves any param to some registry entry, so only the house music
   * events count.
   */
  readonly isOpenableInMusicAdmin: (param: string | undefined) => boolean;
}

/** The slugs demo mode can open in the music admin console: the four house
 *  music events. */
const HOUSE_MUSIC_SLUGS: ReadonlySet<string> = new Set(
  Object.values(HOUSE_MUSIC_DEMO_SLUGS),
);

/** The host fields the sidebar avatar block renders. */
export interface EventHostCard {
  slug: string;
  first: string;
  last: string;
  initials: string;
  tint: AvatarTint;
  photo?: string;
  role: string;
}

function hasSlug(param: string | undefined): boolean {
  return gatheringSlugFromParam(param ?? "") !== "";
}

/**
 * Live: GET /events/:slug (or the music admin mirror), mapped to the view
 * model. `ApiError` passes through untouched, so a 404 still reads as "not
 * found" on the page.
 */
export function httpEventDetail(env: EventSourceEnv): EventDetailPort {
  return {
    // Never fetch without a slug: `GET /events/` is matched by the list
    // handler (Express routing ignores the trailing slash), which answers 200
    // with an events page. The adapter would read that as a detail DTO and
    // produce `new Date(undefined)`, crashing the page on the first date
    // format.
    canReadDetail: hasSlug,
    readDetail: async (param, apiTarget) => {
      const slug = gatheringSlugFromParam(param ?? "");
      const dto = await getEvent(slug, undefined, apiTarget);
      return detailToGathering(dto, env.t);
    },
    canReadGuestPreview: hasSlug,
    readGuestPreview: async (param, viewAs) => {
      const slug = gatheringSlugFromParam(param ?? "");
      const dto = await getEvent(slug, viewAs);
      return detailToGathering(dto, env.t);
    },
    // Live has no list endpoint for this rail yet, so it stays empty. It must
    // never read the mock registry: that leaked demo events into production.
    moreEvents: () => [],
    // Built from the host fields the detail DTO carries alone, so a real event
    // never borrows a demo persona whose slug happens to match the registry.
    hostCard: (gathering) => {
      if (
        !gathering.hostSlug ||
        (!gathering.hostFirst && !gathering.hostLast)
      ) {
        return null;
      }
      return {
        slug: gathering.hostSlug,
        first: gathering.hostFirst ?? "",
        last: gathering.hostLast ?? "",
        initials: initialsFromParts(
          gathering.hostFirst ?? "",
          gathering.hostLast ?? "",
        ),
        tint: "plum",
        photo: gathering.hostAvatarUrl ?? undefined,
        role: "",
      };
    },
    isOpenableInMusicAdmin: () => true,
  };
}

/**
 * Demo: answers from the mock `gatheringDetails` registry. An unknown or
 * missing param resolves to the default demo event, as it always has. No
 * simulated pause: this read also feeds chat link cards, the quiz show and
 * the admin music pages, which have always answered at once in demo.
 */
export function demoEventDetail(_env: EventSourceEnv): EventDetailPort {
  return {
    canReadDetail: () => true,
    readDetail: (param) => Promise.resolve(resolveGathering(param)),
    // A demo event has no organiser, so nobody previews one as a guest.
    canReadGuestPreview: () => false,
    readGuestPreview: (param) => Promise.resolve(resolveGathering(param)),
    // A cancelled or finished event is no suggestion, so the rail leaves it
    // out.
    moreEvents: (current) =>
      Object.values(gatheringDetails).filter(
        (other) =>
          other.slug !== current.slug &&
          other.cancelled !== true &&
          !gatheringHasEnded(other),
      ),
    // The demo persona behind the mock `hostSlug`, from the member registry.
    hostCard: (gathering) => {
      const member = gathering.hostSlug
        ? memberProfiles[gathering.hostSlug]
        : undefined;
      if (!member) return null;
      return {
        slug: member.slug,
        first: member.first,
        last: member.last,
        initials: member.initials,
        tint: member.tint,
        photo: member.photo,
        role: member.role,
      };
    },
    isOpenableInMusicAdmin: (param) =>
      HOUSE_MUSIC_SLUGS.has(gatheringSlugFromParam(param ?? "")),
  };
}

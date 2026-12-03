import type { Formatters } from "../../../../shared/i18n/format";
import {
  geocodeAddress,
  type ResolvedMapLink,
} from "../../../marketing/listBusiness/api/listings.api";
import {
  sendMessage,
  startConversation,
} from "../../../messages/api/messages.api";
import type { GuestPreviewRole } from "../../guestPreview/guestPreview";
import { SPACES, type HostSpace } from "../../hostPage.data";
import type { EventApiTarget } from "../eventApiTarget";
import {
  getEventBatchTemplate,
  type EventBatchTemplateDTO,
} from "../eventBatch.api";
import { demoEventLineup } from "../eventLineup.mock";
import { demoEventPhotos } from "../eventPhotos.mock";
import type { EventSourceEnv } from "../eventSource";
import {
  attachEventPhoto,
  changeLineupRole,
  createEventAnnouncement,
  getEventAnnouncements,
  getEventLineup,
  getEventPhotos,
  inviteToLineup,
  leaveLineup,
  removeEventPhoto,
  removeFromLineup,
  type EventAnnouncementDTO,
  type EventLineupDTO,
  type EventPhotoDTO,
} from "../events.api";
import { spaceDtoToHostSpace } from "../hostSpaces.adapters";
import { getPartnerSpaces } from "../hostSpaces.api";

/**
 * What an event shows beyond its detail: the lineup and its edits, the photo
 * album, the host announcements, the "tell someone where I'm going" message,
 * the host page's partner spaces, the Where panel's geocoded pin, the move
 * off a renamed slug, and the month batch's template. A write that sends
 * nothing answers undefined.
 */
export interface EventContentPort {
  /** Whether the lineup may be read for this slug. `hasActiveSession` is an
   *  active member session, which the live route sits behind. */
  readonly canReadLineup: (
    slug: string | undefined,
    hasActiveSession: boolean,
  ) => boolean;
  /** The lineup, as a guest gets it when `viewAs` is set. */
  readonly readLineup: (
    slug: string,
    viewAs: GuestPreviewRole | undefined,
    apiTarget: EventApiTarget,
  ) => Promise<EventLineupDTO>;
  readonly inviteToLineup: (
    slug: string,
    invitation: { memberSlug: string; role: string },
    apiTarget: EventApiTarget,
  ) => Promise<EventLineupDTO | undefined>;
  readonly changeLineupRole: (
    slug: string,
    memberSlug: string,
    role: string,
    apiTarget: EventApiTarget,
  ) => Promise<EventLineupDTO | undefined>;
  readonly removeFromLineup: (
    slug: string,
    memberSlug: string,
    apiTarget: EventApiTarget,
  ) => Promise<EventLineupDTO | undefined>;
  /** The performer takes themselves off the lineup. */
  readonly leaveLineup: (slug: string) => Promise<{ ok: true } | undefined>;

  /** Whether the album may be read for this slug. */
  readonly canReadPhotos: (slug: string) => boolean;
  readonly readPhotos: (slug: string) => Promise<EventPhotoDTO[]>;
  readonly attachPhoto: (
    slug: string,
    body: { key: string; caption?: string },
  ) => Promise<EventPhotoDTO | undefined>;
  readonly removePhoto: (slug: string, photoId: string) => Promise<void>;

  /** Whether the sent announcements may be read for this slug. Without it
   *  the manage page keeps its own message history. */
  readonly canReadAnnouncements: (slug: string | undefined) => boolean;
  readonly readAnnouncements: (
    slug: string,
    apiTarget: EventApiTarget,
  ) => Promise<EventAnnouncementDTO[]>;
  readonly sendAnnouncement: (
    slug: string,
    body: string,
    apiTarget: EventApiTarget,
  ) => Promise<EventAnnouncementDTO | undefined>;

  /** Sends the plan as a direct message to one connection. */
  readonly sharePlans: (recipientSlug: string, body: string) => Promise<void>;

  /** The partner spaces on hand before any read, or undefined when only the
   *  server can answer. */
  readonly hostSpacesSnapshot: () => HostSpace[] | undefined;
  /** The partner spaces, each note line composed with `formatters`. */
  readonly readHostSpaces: (formatters: Formatters) => Promise<HostSpace[]>;

  /** Whether a street address can be placed on the map. Without it the
   *  Where panel keeps the neighbourhood blob. */
  readonly canGeocodeAddress: () => boolean;
  /** The address's point, or null when nothing can place it. */
  readonly geocodeAddress: (address: string) => Promise<ResolvedMapLink | null>;

  /** Whether an event page opened on an old slug moves to the slug the read
   *  answered with. */
  readonly canFollowRenamedSlug: () => boolean;

  /** Whether every viewer may publish a month of events here, whatever
   *  their early access grants. */
  readonly isEventBatchOpenToEveryone: () => boolean;
  /** What a batch would copy from one of the member's events. */
  readonly readEventBatchTemplate: (
    slug: string,
  ) => Promise<EventBatchTemplateDTO>;
}

/**
 * Live: every read and write calls the API. `ApiError` passes through
 * untouched, so each caller still names the reason a call was refused. The
 * lineup, the album and its uploaders reach the page exactly as the server
 * sends them.
 */
export function httpEventContent(env: EventSourceEnv): EventContentPort {
  return {
    canReadLineup: (slug, hasActiveSession) =>
      Boolean(slug) && hasActiveSession,
    readLineup: (slug, viewAs, apiTarget) =>
      getEventLineup(slug, viewAs, apiTarget),
    inviteToLineup: (slug, invitation, apiTarget) =>
      inviteToLineup(slug, invitation, apiTarget),
    changeLineupRole: (slug, memberSlug, role, apiTarget) =>
      changeLineupRole(slug, memberSlug, role, apiTarget),
    removeFromLineup: (slug, memberSlug, apiTarget) =>
      removeFromLineup(slug, memberSlug, apiTarget),
    leaveLineup: (slug) => leaveLineup(slug),

    // A live album with no slug yet never reads.
    canReadPhotos: (slug) => slug !== "",
    readPhotos: async (slug) => {
      const { photos } = await getEventPhotos(slug);
      return photos;
    },
    attachPhoto: (slug, body) => attachEventPhoto(slug, body),
    removePhoto: async (slug, photoId) => {
      await removeEventPhoto(slug, photoId);
    },

    canReadAnnouncements: (slug) => Boolean(slug),
    readAnnouncements: (slug, apiTarget) =>
      getEventAnnouncements(slug, apiTarget),
    sendAnnouncement: (slug, body, apiTarget) =>
      createEventAnnouncement(slug, body, apiTarget),

    // Opens (or reuses) the DM thread, then posts the text.
    sharePlans: async (recipientSlug, body) => {
      const conversation = await startConversation(recipientSlug);
      await sendMessage(conversation.id, body);
    },

    hostSpacesSnapshot: () => undefined,
    readHostSpaces: async (formatters) => {
      const spaces = await getPartnerSpaces();
      return spaces.map((space) =>
        spaceDtoToHostSpace(space, env.t, formatters),
      );
    },

    canGeocodeAddress: () => true,
    geocodeAddress: (address) => geocodeAddress(address),

    canFollowRenamedSlug: () => true,

    // The server answers a batch only for a viewer holding the grant, until
    // launch.
    isEventBatchOpenToEveryone: () => false,
    readEventBatchTemplate: (slug) => getEventBatchTemplate(slug),
  };
}

/**
 * Demo: nothing goes over the network. The lineup and the album answer from
 * their mocks, and every write resolves undefined so the caller's optimistic
 * cache patch is the only record (see `isServerReconciled`). The demo
 * persona lookups behind the mock lineup stay in this adapter.
 */
export function demoEventContent(_env: EventSourceEnv): EventContentPort {
  return {
    // Demo has no session gate.
    canReadLineup: (slug) => Boolean(slug),
    readLineup: (slug) => Promise.resolve(demoEventLineup(slug)),
    inviteToLineup: () => Promise.resolve(undefined),
    changeLineupRole: () => Promise.resolve(undefined),
    removeFromLineup: () => Promise.resolve(undefined),
    leaveLineup: () => Promise.resolve(undefined),

    canReadPhotos: () => true,
    readPhotos: () => Promise.resolve(demoEventPhotos()),
    attachPhoto: () => Promise.resolve(undefined),
    removePhoto: () => Promise.resolve(),

    // The manage page keeps its own mock message history.
    canReadAnnouncements: () => false,
    readAnnouncements: () => Promise.resolve([]),
    sendAnnouncement: () => Promise.resolve(undefined),

    // The modal keeps its own optimistic confirmation.
    sharePlans: () => Promise.resolve(),

    hostSpacesSnapshot: () => SPACES,
    readHostSpaces: () => Promise.resolve(SPACES),

    canGeocodeAddress: () => false,
    geocodeAddress: () => Promise.resolve(null),

    // Demo resolves any slug to a sample, so the slug it answers with names
    // the sample and is no new address to move to.
    canFollowRenamedSlug: () => false,

    // The demo stand-in answers every batch.
    isEventBatchOpenToEveryone: () => true,
    // The stand-in loads on first use, so the live bundle never carries it.
    readEventBatchTemplate: async (slug) => {
      const { demoEventBatchTemplate } =
        await import("../../addMonth/eventBatchDemo");
      return demoEventBatchTemplate(slug);
    },
  };
}

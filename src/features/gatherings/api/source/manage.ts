import { DEMO_GATHERING_SLUGS } from "../../data";
import { houseDemoMessages } from "../../houseMusicEvents.data";
import { ATTENDEE_COUNT, PREVIOUS_MESSAGES } from "../../manageGathering.data";
import type { ManageGatheringCounts } from "../../manageGatheringState";
import type { EventSourceEnv } from "../eventSource";

/** One message in the history the manage page keeps on its own. */
export interface KeptManageMessage {
  id: string;
  subject: string;
  sentAt: Date;
  preview: string;
  openedCount: number;
}

/** The message history the manage page keeps on its own, and how many
 *  guests its composer writes to. */
export interface KeptMessageHistory {
  /** Sent before the page opened, in the order the tab lists them. */
  messages: KeptManageMessage[];
  /** The guests a message reaches: the total each opened count is out of. */
  recipientCount: number;
}

/**
 * What the manage dashboard shows that the adapter may hold itself: the
 * event it opens on, the numbers around its tabs, and the message history.
 * Each answers undefined when the dashboard reads it from the event's own
 * detail, roster or sent announcements.
 */
export interface EventManagePort {
  /** The event the manage page opens on whatever the link names, seeded from
   *  the static dashboard with no detail behind it. Undefined when the page
   *  manages the event the detail read answers with, once the viewer
   *  organises it. */
  readonly staticDashboardSlug: () => string | undefined;
  /** The header, cancel prompt and overview numbers when the adapter holds
   *  them itself. Undefined when they are counted from the event's detail
   *  and its roster. */
  readonly dashboardCountsSnapshot: () => ManageGatheringCounts | undefined;
  /** The message history the Messages tab keeps on its own for this event.
   *  `isHouseEvent` picks a QueerPulse-hosted event's own history. Undefined
   *  when the tab reads and sends announcements through the server. */
  readonly keptMessageHistory: (
    slug: string,
    isHouseEvent: boolean,
  ) => KeptMessageHistory | undefined;
}

/** Live: the dashboard manages the event the detail read answers with, its
 *  numbers come from that detail and the roster, and its messages are the
 *  server's announcements. */
export function httpEventManage(_env: EventSourceEnv): EventManagePort {
  return {
    staticDashboardSlug: () => undefined,
    dashboardCountsSnapshot: () => undefined,
    keptMessageHistory: () => undefined,
  };
}

/** The demo dashboard's numbers: twelve days to go, the prototype's guest
 *  count, and its overview chips (14 going, 3 on the waitlist, 6 spots
 *  left). The live adapter counts every one of these from the event. */
const DEMO_DASHBOARD_COUNTS: ManageGatheringCounts = {
  daysToGo: 12,
  attendeeCount: ATTENDEE_COUNT,
  overviewStats: {
    status: "counted",
    counts: { going: 14, waitlist: 3, spotsLeft: 6 },
  },
};

/**
 * Demo: the member manage page opens the static Pride Brunch prototype on
 * the demo's managed event, the numbers are the prototype's own, and the
 * Messages tab keeps the prototype composer over a mock history (a house
 * event's names its own venue).
 */
export function demoEventManage(_env: EventSourceEnv): EventManagePort {
  return {
    staticDashboardSlug: () => DEMO_GATHERING_SLUGS.manage,
    dashboardCountsSnapshot: () => DEMO_DASHBOARD_COUNTS,
    keptMessageHistory: (slug, isHouseEvent) => ({
      messages: isHouseEvent ? houseDemoMessages(slug) : PREVIOUS_MESSAGES,
      recipientCount: ATTENDEE_COUNT,
    }),
  };
}

import type {
  EventSource,
  EventSourceCapabilities,
  EventSourceEnv,
} from "./eventSource";
import { demoEventCommands } from "./source/commands";
import { demoEventAttendees } from "./source/attendees";
import { demoEventContent } from "./source/content";
import { demoEventDetail } from "./source/detail";
import { demoEventDoor } from "./source/door";
import { demoEventHidden } from "./source/hidden";
import { demoEventPages } from "./source/pages";
import { demoEventInvites } from "./source/invites";
import { demoEventList } from "./source/list";
import { demoEventManage } from "./source/manage";

const DEMO_EVENT_CAPABILITIES = {
  hasGuestPreview: false,
  hasMeetTheTable: true,
  hasDetailPanels: false,
  hasEventBars: false,
  hasSharePlans: false,
  hasReportablePhotos: false,
  isHiddenListServerKept: false,
  isServerReconciled: false,
  isRosterServerKept: false,
  isRsvpTimingEnforced: false,
  hasMemberCardRegistry: false,
} as const satisfies EventSourceCapabilities;

/** The demo adapter: every area answers from the mock registries. */
export function createDemoEventSource(env: EventSourceEnv): EventSource {
  return {
    scope: "demo",
    capabilities: DEMO_EVENT_CAPABILITIES,
    ...demoEventDetail(env),
    ...demoEventContent(env),
    ...demoEventInvites(env),
    ...demoEventAttendees(env),
    ...demoEventDoor(env),
    ...demoEventCommands(env),
    ...demoEventList(env),
    ...demoEventHidden(env),
    ...demoEventPages(env),
    ...demoEventManage(env),
  } satisfies EventSource;
}

import type {
  EventSource,
  EventSourceCapabilities,
  EventSourceEnv,
} from "./eventSource";
import { httpEventCommands } from "./source/commands";
import { httpEventAttendees } from "./source/attendees";
import { httpEventContent } from "./source/content";
import { httpEventDetail } from "./source/detail";
import { httpEventDoor } from "./source/door";
import { httpEventHidden } from "./source/hidden";
import { httpEventPages } from "./source/pages";
import { httpEventInvites } from "./source/invites";
import { httpEventList } from "./source/list";
import { httpEventManage } from "./source/manage";

const HTTP_EVENT_CAPABILITIES = {
  hasGuestPreview: true,
  hasMeetTheTable: false,
  hasDetailPanels: true,
  hasEventBars: true,
  hasSharePlans: true,
  hasReportablePhotos: true,
  isHiddenListServerKept: true,
  isServerReconciled: true,
  isRosterServerKept: true,
  isRsvpTimingEnforced: true,
  hasMemberCardRegistry: true,
} as const satisfies EventSourceCapabilities;

/** The live adapter: every area calls the API and maps to view models. */
export function createHttpEventSource(env: EventSourceEnv): EventSource {
  return {
    scope: "live",
    capabilities: HTTP_EVENT_CAPABILITIES,
    ...httpEventDetail(env),
    ...httpEventContent(env),
    ...httpEventInvites(env),
    ...httpEventAttendees(env),
    ...httpEventDoor(env),
    ...httpEventCommands(env),
    ...httpEventList(env),
    ...httpEventHidden(env),
    ...httpEventPages(env),
    ...httpEventManage(env),
  } satisfies EventSource;
}

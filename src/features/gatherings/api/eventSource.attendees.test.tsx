import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { act, renderHook, waitFor } from "@testing-library/react";
import type { ReactNode } from "react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { GOING_ATTENDEES, WAITLIST_ATTENDEES } from "../manageGathering.data";
import type {
  EventSource,
  EventSourceCapabilities,
  EventSourceEnv,
} from "./eventSource";
import { eventKeysFor } from "./eventKeys";
import type { AttendeeRow } from "./events.adapters";
import type { CheckInResultDTO } from "./events.api";
import { DEMO_INVITE_REQUESTS } from "./inviteRequests.data";
import { DEMO_RSVP_INVITES } from "./rsvpInvites.data";
import { demoEventAttendees } from "./source/attendees";
import { demoEventDoor } from "./source/door";
import { useAttendees, type AttendeesResult } from "./useAttendees";
import { useCheckIn } from "./useCheckIn";
import { EventSourceProvider } from "./useEventSource";

// The seam still reads both hooks when a provider injects the source.
vi.mock("../../../app/providers/DemoModeProvider", () => ({
  useDemoMode: () => ({ demoMode: false }),
}));
vi.mock("../../../shared/i18n/useTranslation", () => ({
  useTranslation: () => ({
    language: "en",
    setLanguage: () => undefined,
    t: (key: string) => key,
    translateIn: () => undefined,
  }),
}));

const EVENT_SLUG = "supper-club";

function newQueryClient(): QueryClient {
  return new QueryClient({
    defaultOptions: { queries: { retry: false }, mutations: { retry: false } },
  });
}

function envFor(queryClient: QueryClient): EventSourceEnv {
  return { t: (key: string) => key, queryClient };
}

function renderWithSource<Result>(
  source: EventSource,
  queryClient: QueryClient,
  hook: () => Result,
) {
  const wrapper = ({ children }: { children: ReactNode }) => (
    <QueryClientProvider client={queryClient}>
      <EventSourceProvider source={source}>{children}</EventSourceProvider>
    </QueryClientProvider>
  );
  return renderHook(hook, { wrapper });
}

function guestRow(slug: string): AttendeeRow {
  return {
    id: `att-${slug}`,
    slug,
    initials: "AS",
    background: "#eee",
    color: "#333",
    name: "Ari Sousa",
    checkedInAt: null,
  };
}

function rosterWith(going: AttendeeRow[]): AttendeesResult {
  return {
    going,
    waitlist: [],
    goingCount: going.length,
    waitlistCount: 0,
    seatsTaken: going.length,
    checkedInCount: 0,
    goingPage: 1,
    hasMoreGoing: false,
    waitlistPage: 1,
    hasMoreWaitlist: false,
  };
}

afterEach(() => {
  vi.restoreAllMocks();
});

describe("demo attendees adapter", () => {
  it("answers the manage page's own mock rosters", async () => {
    const attendees = demoEventAttendees(envFor(newQueryClient()));

    const roster = await attendees.readAttendees(EVENT_SLUG, "member");

    expect(roster.going.map((row) => row.slug)).toEqual(
      GOING_ATTENDEES.map((attendee) => attendee.id),
    );
    expect(roster.waitlist.map((row) => row.slug)).toEqual(
      WAITLIST_ATTENDEES.map((attendee) => attendee.id),
    );
    expect(roster.goingCount).toBe(GOING_ATTENDEES.length);
    expect(roster.seatsTaken).toBe(GOING_ATTENDEES.length);
    expect(roster.capacity).toBe(20);
    expect(roster.checkedInCount).toBe(0);
    expect(roster.hasMoreGoing).toBe(false);
  });

  it("serves the seeded invites and requests and reads no RSVP details", async () => {
    const attendees = demoEventAttendees(envFor(newQueryClient()));

    await expect(attendees.readRsvpInvites(EVENT_SLUG)).resolves.toBe(
      DEMO_RSVP_INVITES,
    );
    await expect(
      attendees.readInviteRequests(EVENT_SLUG, "member"),
    ).resolves.toBe(DEMO_INVITE_REQUESTS);
    expect(attendees.canReadRsvpDetails(EVENT_SLUG)).toBe(false);
  });

  it("never reads the barred list and writes nothing at the door", async () => {
    const door = demoEventDoor(envFor(newQueryClient()));

    expect(door.canReadBans(EVENT_SLUG)).toBe(false);
    await expect(
      door.checkIn(EVENT_SLUG, { memberSlug: "ari" }, "member"),
    ).resolves.toBeUndefined();
    await expect(
      door.banMember(EVENT_SLUG, "ari", undefined, "member"),
    ).resolves.toBeUndefined();
  });
});

describe("useAttendees through the event source port", () => {
  it("reads the roster through the port under the scope's key", async () => {
    const queryClient = newQueryClient();
    const roster = rosterWith([guestRow("ari")]);
    const attendeesStub: Partial<EventSource> = {
      scope: "live",
      capabilities: {
        isRosterServerKept: true,
      } as EventSourceCapabilities,
      readAttendees: vi.fn(() => Promise.resolve(roster)),
    };
    const source = attendeesStub as EventSource;

    const { result } = renderWithSource(source, queryClient, () =>
      useAttendees(EVENT_SLUG),
    );
    await waitFor(() => expect(result.current.isSuccess).toBe(true));

    expect(source.readAttendees).toHaveBeenCalledWith(EVENT_SLUG, "member");
    expect(result.current.data).toBe(roster);
    expect(
      queryClient.getQueryData(eventKeysFor("live").attendees(EVENT_SLUG)),
    ).toBe(roster);
  });
});

describe("useCheckIn through the event source port", () => {
  it("sends the tap through the port and takes the server's counts", async () => {
    const queryClient = newQueryClient();
    const rosterKey = eventKeysFor("live").attendees(EVENT_SLUG);
    queryClient.setQueryData(rosterKey, rosterWith([guestRow("ari")]));
    const serverAnswer: CheckInResultDTO = {
      attendee: {
        slug: "ari",
        firstName: "Ari",
        lastName: "Sousa",
        status: "going",
        checkedInAt: "2026-08-26T20:00:00Z",
      },
      goingCount: 4,
      seatsTaken: 5,
      waitlistCount: 2,
      checkedInCount: 3,
    };
    const doorStub: Partial<EventSource> = {
      scope: "live",
      capabilities: {
        isServerReconciled: true,
      } as EventSourceCapabilities,
      checkIn: vi.fn(() => Promise.resolve(serverAnswer)),
    };
    const source = doorStub as EventSource;

    const { result } = renderWithSource(source, queryClient, () =>
      useCheckIn(EVENT_SLUG),
    );
    act(() => result.current.mutate({ memberSlug: "ari" }));
    await waitFor(() => expect(result.current.isSuccess).toBe(true));

    expect(source.checkIn).toHaveBeenCalledWith(
      EVENT_SLUG,
      { memberSlug: "ari" },
      "member",
    );
    const cachedRoster = queryClient.getQueryData<AttendeesResult>(rosterKey);
    expect(cachedRoster?.goingCount).toBe(4);
    expect(cachedRoster?.checkedInCount).toBe(3);
    expect(cachedRoster?.going[0]?.checkedInAt).toEqual(
      new Date("2026-08-26T20:00:00Z"),
    );
  });
});

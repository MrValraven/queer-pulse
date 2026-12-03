import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { act, renderHook, waitFor } from "@testing-library/react";
import type { ReactNode } from "react";
import { afterEach, describe, expect, it, vi } from "vitest";
import type { MemberSelectPerson } from "../../../shared/components/ui/MemberSelectList";
import { ATTENDEE_COUNT } from "../manageGathering.data";
import type {
  EventSource,
  EventSourceCapabilities,
  EventSourceEnv,
} from "./eventSource";
import { eventKeys, eventKeysFor } from "./eventKeys";
import * as eventsApi from "./events.api";
import type { RsvpInviteView } from "./memberInvites.adapters";
import { DEMO_RSVP_INVITES } from "./rsvpInvites.data";
import { demoEventCommands, httpEventCommands } from "./source/commands";
import type { AttendeesResult } from "./useAttendees";
import { useRsvp } from "./useEventMutations";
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

const EVENT_SLUG = "pride-picnic";

function newQueryClient(): QueryClient {
  return new QueryClient({
    defaultOptions: { queries: { retry: false }, mutations: { retry: false } },
  });
}

function envFor(queryClient: QueryClient): EventSourceEnv {
  return { t: (key: string) => key, queryClient };
}

function attendeesWithGoing(goingCount: number): AttendeesResult {
  return {
    going: [],
    waitlist: [],
    goingCount,
    waitlistCount: 0,
    seatsTaken: goingCount,
    checkedInCount: 0,
    goingPage: 1,
    hasMoreGoing: false,
    waitlistPage: 1,
    hasMoreWaitlist: false,
  };
}

/** A source holding only what `useRsvp` reads: its scope, the one
 *  capability, and the RSVP write. */
function stubRsvpSource(scope: EventSource["scope"]): EventSource {
  const commandsStub: Partial<EventSource> = {
    scope,
    capabilities: {
      isServerReconciled: scope === "live",
    } as EventSourceCapabilities,
    rsvp: vi.fn<EventSource["rsvp"]>(() =>
      Promise.resolve(scope === "live" ? "going" : null),
    ),
  };
  return commandsStub as EventSource;
}

function renderRsvp(source: EventSource, queryClient: QueryClient) {
  const wrapper = ({ children }: { children: ReactNode }) => (
    <QueryClientProvider client={queryClient}>
      <EventSourceProvider source={source}>{children}</EventSourceProvider>
    </QueryClientProvider>
  );
  return renderHook(() => useRsvp(EVENT_SLUG), { wrapper });
}

afterEach(() => {
  vi.restoreAllMocks();
});

describe("useRsvp through the event source port", () => {
  it("sends the intent through the port and refetches what the server reconciles", async () => {
    const queryClient = newQueryClient();
    const invalidateSpy = vi.spyOn(queryClient, "invalidateQueries");
    const source = stubRsvpSource("live");
    const { result } = renderRsvp(source, queryClient);

    act(() => result.current.mutate("waitlisted"));
    await waitFor(() => expect(result.current.isSuccess).toBe(true));

    expect(source.rsvp).toHaveBeenCalledWith(EVENT_SLUG, "waitlisted");
    expect(result.current.data).toBe("going");
    expect(invalidateSpy).toHaveBeenCalledWith({
      queryKey: eventKeys.attendees(EVENT_SLUG, false),
    });
  });

  it("keeps the optimistic head-count and skips the refetch without a server", async () => {
    const queryClient = newQueryClient();
    const invalidateSpy = vi.spyOn(queryClient, "invalidateQueries");
    const attendeesKey = eventKeysFor("demo").attendees(EVENT_SLUG);
    queryClient.setQueryData(attendeesKey, attendeesWithGoing(3));
    const source = stubRsvpSource("demo");
    const { result } = renderRsvp(source, queryClient);

    act(() => result.current.mutate("going"));
    await waitFor(() => expect(result.current.isSuccess).toBe(true));

    expect(source.rsvp).toHaveBeenCalledWith(EVENT_SLUG, "going");
    expect(result.current.data).toBeNull();
    expect(
      queryClient.getQueryData<AttendeesResult>(attendeesKey)?.goingCount,
    ).toBe(4);
    expect(invalidateSpy).not.toHaveBeenCalled();
  });
});

describe("demo event commands adapter", () => {
  it("answers the canned values the prototype always showed", async () => {
    const commands = demoEventCommands(envFor(newQueryClient()));

    await expect(commands.createEvent({} as never, "member")).resolves.toEqual(
      {},
    );
    await expect(
      commands.updateEvent(EVENT_SLUG, {}, undefined, "member"),
    ).resolves.toEqual({ notifiedCount: ATTENDEE_COUNT });
    await expect(commands.rsvp(EVENT_SLUG, "going")).resolves.toBeNull();
    await expect(
      commands.cancelEvent(EVENT_SLUG, undefined, "member"),
    ).resolves.toBeUndefined();
    await expect(
      commands.updateRsvpDetails(EVENT_SLUG, {}),
    ).resolves.toBeUndefined();
    await expect(
      commands.inviteMembers(EVENT_SLUG, ["ana", "bea"], "member"),
    ).resolves.toEqual({ createdCount: 2, alreadyInvitedCount: 0 });
  });

  it("sends RSVP invites into the cached list and counts the people already on it", async () => {
    const queryClient = newQueryClient();
    const commands = demoEventCommands(envFor(queryClient));
    const alreadyInvited = DEMO_RSVP_INVITES[0]!;
    const people: MemberSelectPerson[] = [
      { slug: alreadyInvited.slug, name: alreadyInvited.name },
      { slug: "noor-haddad", name: "Noor Haddad" },
    ];

    const outcome = await commands.sendRsvpInvites(EVENT_SLUG, people);

    expect(outcome).toEqual({
      sentCount: 1,
      alreadyInvitedCount: 1,
      notInvitableCount: 0,
    });
    const cachedInvites = queryClient.getQueryData<RsvpInviteView[]>(
      eventKeys.rsvpInvites(EVENT_SLUG, true),
    );
    expect(cachedInvites?.map((invite) => invite.slug)).toContain(
      "noor-haddad",
    );
  });

  it("withdraws an invite from the cached list", async () => {
    const queryClient = newQueryClient();
    const commands = demoEventCommands(envFor(queryClient));
    const withdrawnInvite = DEMO_RSVP_INVITES[1]!;

    await commands.withdrawRsvpInvite(EVENT_SLUG, withdrawnInvite.id);

    const cachedInvites = queryClient.getQueryData<RsvpInviteView[]>(
      eventKeys.rsvpInvites(EVENT_SLUG, true),
    );
    expect(cachedInvites?.map((invite) => invite.id)).not.toContain(
      withdrawnInvite.id,
    );
  });
});

describe("live event commands adapter", () => {
  it("sends a waitlist intent as going and answers the server's standing", async () => {
    const rsvpSpy = vi
      .spyOn(eventsApi, "rsvpEvent")
      .mockResolvedValue({ status: "waitlisted" });
    const commands = httpEventCommands(envFor(newQueryClient()));

    await expect(commands.rsvp(EVENT_SLUG, "waitlisted")).resolves.toBe(
      "waitlisted",
    );
    expect(rsvpSpy).toHaveBeenCalledWith(EVENT_SLUG, "going");
  });
});

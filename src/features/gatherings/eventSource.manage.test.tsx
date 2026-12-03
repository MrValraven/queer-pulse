import { QueryClient } from "@tanstack/react-query";
import { describe, expect, it } from "vitest";
import type { EventSourceEnv } from "./api/eventSource";
import { createDemoEventSource } from "./api/eventSource.demo";
import { createHttpEventSource } from "./api/eventSource.http";
import { demoEventManage, httpEventManage } from "./api/source/manage";
import { DEMO_GATHERING_SLUGS } from "./data";
import {
  HOUSE_MUSIC_DEMO_SLUGS,
  houseDemoMessages,
} from "./houseMusicEvents.data";
import { ATTENDEE_COUNT, PREVIOUS_MESSAGES } from "./manageGathering.data";

const env: EventSourceEnv = {
  t: (key: string) => key,
  queryClient: new QueryClient({
    defaultOptions: { queries: { retry: false } },
  }),
};

const clubNightSlug = HOUSE_MUSIC_DEMO_SLUGS.clubNight;

describe("demo manage adapter", () => {
  const manage = demoEventManage(env);

  it("opens the static dashboard on the demo's managed event", () => {
    expect(manage.staticDashboardSlug()).toBe(DEMO_GATHERING_SLUGS.manage);
  });

  it("answers the prototype's own numbers, overview chips included", () => {
    expect(manage.dashboardCountsSnapshot()).toEqual({
      daysToGo: 12,
      attendeeCount: ATTENDEE_COUNT,
      overviewStats: {
        status: "counted",
        counts: { going: 14, waitlist: 3, spotsLeft: 6 },
      },
    });
  });

  it("keeps the member prototype's message history", () => {
    expect(manage.keptMessageHistory("any-event", false)).toEqual({
      messages: PREVIOUS_MESSAGES,
      recipientCount: ATTENDEE_COUNT,
    });
  });

  it("keeps a house event's own history, never the brunch's", () => {
    const history = manage.keptMessageHistory(clubNightSlug, true);
    expect(history?.messages.map((message) => message.id)).toEqual(
      houseDemoMessages(clubNightSlug).map((message) => message.id),
    );
    expect(history?.recipientCount).toBe(ATTENDEE_COUNT);
  });
});

describe("live manage adapter", () => {
  const manage = httpEventManage(env);

  it("manages the event the detail read answers with", () => {
    expect(manage.staticDashboardSlug()).toBeUndefined();
  });

  it("counts the numbers from the detail and the roster", () => {
    expect(manage.dashboardCountsSnapshot()).toBeUndefined();
  });

  it("reads messages from the server's announcements, never a mock", () => {
    expect(manage.keptMessageHistory("any-event", false)).toBeUndefined();
    expect(manage.keptMessageHistory(clubNightSlug, true)).toBeUndefined();
  });
});

describe("composed sources", () => {
  it("the live source offers bars and reaches no mock dashboard", () => {
    const source = createHttpEventSource(env);
    expect(source.capabilities.hasEventBars).toBe(true);
    expect(source.staticDashboardSlug()).toBeUndefined();
    expect(source.dashboardCountsSnapshot()).toBeUndefined();
  });

  it("the demo source hides bars and opens the static dashboard", () => {
    const source = createDemoEventSource(env);
    expect(source.capabilities.hasEventBars).toBe(false);
    expect(source.canReadBans(DEMO_GATHERING_SLUGS.manage)).toBe(false);
    expect(source.staticDashboardSlug()).toBe(DEMO_GATHERING_SLUGS.manage);
  });
});

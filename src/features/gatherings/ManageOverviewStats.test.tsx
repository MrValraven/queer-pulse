import { QueryClient } from "@tanstack/react-query";
import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { TestProviders } from "../../test/TestProviders";
import { ApiError } from "../../shared/api/client";
import type { EventSourceEnv } from "./api/eventSource";
import { demoEventManage } from "./api/source/manage";
import type { AttendeesResult } from "./api/useAttendees";
import type { GatheringDetail } from "./data";
import { OverviewStatChips } from "./ManageOverviewStats";
import {
  manageGatheringCounts,
  type ManageAttendeesRead,
  type OverviewStats,
} from "./manageGatheringState";

/** The demo prototype's trio, which a live host must never read. */
const DEMO_TRIO_DIGITS = ["14", "3", "6"];

const env: EventSourceEnv = {
  t: (key: string) => key,
  queryClient: new QueryClient({
    defaultOptions: { queries: { retry: false } },
  }),
};

/** A live event with a capacity, waiting on nothing but its roster. */
const liveGathering = {
  date: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000),
  capacity: 40,
  externalRsvpUrl: undefined,
  spots: { key: "gatherings:spots.going" },
} as unknown as GatheringDetail;

function attendeesRead(
  overrides: Partial<ManageAttendeesRead> = {},
): ManageAttendeesRead {
  return {
    data: undefined,
    isError: false,
    error: null,
    isFetching: false,
    refetch: vi.fn(() => Promise.resolve()),
    ...overrides,
  };
}

function renderChips(stats: OverviewStats) {
  return render(
    <TestProviders>
      <OverviewStatChips stats={stats} />
    </TestProviders>,
  );
}

function expectNoDemoTrio() {
  for (const digit of DEMO_TRIO_DIGITS) {
    expect(screen.queryByText(digit)).not.toBeInTheDocument();
  }
}

describe("manageGatheringCounts (live)", () => {
  it("waits on the roster with no number of its own", () => {
    const counts = manageGatheringCounts(liveGathering, attendeesRead());
    expect(counts.overviewStats).toEqual({
      status: "loading",
      isUncapped: false,
    });
  });

  it("keeps the roster read's error and its retry", () => {
    const error = new ApiError(503, "Service Unavailable");
    const read = attendeesRead({ isError: true, error, isFetching: true });
    const counts = manageGatheringCounts(liveGathering, read);
    expect(counts.overviewStats).toMatchObject({
      status: "failed",
      error,
      isRetrying: true,
    });
    if (counts.overviewStats.status === "failed") {
      counts.overviewStats.onRetry();
    }
    expect(read.refetch).toHaveBeenCalledTimes(1);
  });

  it("keeps a loaded roster on screen through a failed refetch", () => {
    const roster = {
      goingCount: 9,
      waitlistCount: 2,
      capacity: 12,
      seatsTaken: 10,
    } as AttendeesResult;
    const counts = manageGatheringCounts(
      liveGathering,
      attendeesRead({ data: roster, isError: true, error: new Error("x") }),
    );
    expect(counts.overviewStats).toEqual({
      status: "counted",
      counts: { going: 9, waitlist: 2, spotsLeft: 2 },
    });
  });

  it("holds the days-to-go line until the event is known", () => {
    expect(manageGatheringCounts(null, attendeesRead()).daysToGo).toBeNull();
  });

  it("never reads a spots-left figure as the guest count", () => {
    // 40 seats, 10 going: the detail's spots line holds the 30 left.
    const cappedGathering = {
      ...liveGathering,
      spots: { key: "gatherings:spots.spotsLeft", values: { count: 30 } },
    } as GatheringDetail;
    expect(
      manageGatheringCounts(cappedGathering, attendeesRead()).attendeeCount,
    ).toBeNull();
    expect(
      manageGatheringCounts(
        cappedGathering,
        attendeesRead({ isError: true, error: new Error("offline") }),
      ).attendeeCount,
    ).toBeNull();
  });

  it("takes the guest count from the detail's going line or the roster", () => {
    const uncappedGathering = {
      ...liveGathering,
      capacity: null,
      spots: { key: "gatherings:spots.going", values: { count: 10 } },
    } as GatheringDetail;
    expect(
      manageGatheringCounts(uncappedGathering, attendeesRead()).attendeeCount,
    ).toBe(10);
    const roster = {
      goingCount: 11,
      waitlistCount: 0,
      seatsTaken: 11,
    } as AttendeesResult;
    expect(
      manageGatheringCounts(uncappedGathering, attendeesRead({ data: roster }))
        .attendeeCount,
    ).toBe(11);
  });
});

describe("OverviewStatChips", () => {
  it("shows placeholders and no demo digits while the live roster loads", async () => {
    const { container } = renderChips(
      manageGatheringCounts(liveGathering, attendeesRead()).overviewStats,
    );
    expect(await screen.findByText("Going")).toBeInTheDocument();
    expect(container.querySelector('[aria-busy="true"]')).not.toBeNull();
    expectNoDemoTrio();
  });

  it("names why the counts are missing and retries the read", async () => {
    const read = attendeesRead({
      isError: true,
      error: new ApiError(500, "Internal Server Error"),
    });
    renderChips(manageGatheringCounts(liveGathering, read).overviewStats);
    expect(
      await screen.findByText(
        "Our servers hit an error on our side. Give it a moment and try again.",
      ),
    ).toBeInTheDocument();
    expectNoDemoTrio();
    fireEvent.click(screen.getByRole("button", { name: "Try again" }));
    expect(read.refetch).toHaveBeenCalledTimes(1);
  });

  it("fades the counts in when they land after a failed read", async () => {
    const failed = manageGatheringCounts(
      liveGathering,
      attendeesRead({ isError: true, error: new ApiError(500, "Error") }),
    ).overviewStats;
    const { container, rerender } = renderChips(failed);
    await screen.findByRole("button", { name: "Try again" });
    rerender(
      <TestProviders>
        <OverviewStatChips
          stats={{
            status: "counted",
            counts: { going: 9, waitlist: 2, spotsLeft: 2 },
          }}
        />
      </TestProviders>,
    );
    expect(await screen.findByText("9")).toBeInTheDocument();
    expect(container.querySelector("[class*='fadeIn']")).not.toBeNull();
  });

  it("keeps the demo prototype's 14 going, 3 waitlist and 6 spots left", async () => {
    const snapshot = demoEventManage(env).dashboardCountsSnapshot();
    if (!snapshot) throw new Error("the demo adapter holds its own counts");
    const { container } = renderChips(snapshot.overviewStats);
    expect(await screen.findByText("14")).toBeInTheDocument();
    expect(screen.getByText("3")).toBeInTheDocument();
    expect(screen.getByText("6")).toBeInTheDocument();
    expect(container.querySelector("[class*='fadeIn']")).toBeNull();
  });
});

import { useQueryClient } from "@tanstack/react-query";
import { render, screen } from "@testing-library/react";
import { useMemo, type ComponentType, type ReactNode } from "react";
import { Route, Routes } from "react-router-dom";
import { beforeEach, describe, expect, it, vi, type Mock } from "vitest";
import { ApiError } from "../../../shared/api/client";
import { useTranslation } from "../../../shared/i18n/useTranslation";
import { TestProviders } from "../../../test/TestProviders";
import { createDemoEventSource } from "../../gatherings/api/eventSource.demo";
import { createHttpEventSource } from "../../gatherings/api/eventSource.http";
import { EventSourceProvider } from "../../gatherings/api/useEventSource";
import { HOUSE_MUSIC_DEMO_SLUGS } from "../../gatherings/houseMusicEvents.data";
import { AdminMusicEventPage } from "./AdminMusicEventPage";

const HOUSE_SLUG = "queerpulse-club-night";
const NOT_HOSTED_SLUG = "pride-brunch";

const mocks: {
  apiGet: Mock<(path: string) => Promise<unknown>>;
  /** What the event detail request answers, by admin API path. */
  eventAnswers: Map<string, () => Promise<unknown>>;
} = vi.hoisted(() => ({
  apiGet: vi.fn<(path: string) => Promise<unknown>>(),
  eventAnswers: new Map<string, () => Promise<unknown>>(),
}));

// Only the event detail answers; every other read the providers make stays
// pending, so nothing but the page's own request settles.
vi.mock("../../../shared/api/client", async (importOriginal) => ({
  ...(await importOriginal<typeof import("../../../shared/api/client")>()),
  apiGet: (path: string) => mocks.apiGet(path),
}));

vi.mock("../../../shared/components/layout/AdminShell", () => ({
  AdminShell: ({
    title,
    children,
  }: {
    title: ReactNode;
    children: ReactNode;
  }) => (
    <>
      <div>{title}</div>
      {children}
    </>
  ),
}));

// The dashboard has its own house-scope tests; here it only reports what
// the page handed it and which API scope it runs in, inside the Frame the
// page hands it, as the real dashboard wraps itself.
vi.mock("../../gatherings/ManageGatheringDashboard", async () => {
  const { useEventHostScope } = await import("../../gatherings/eventHostScope");
  return {
    ManageGatheringDashboard: function DashboardProbe({
      gathering,
      slug,
      Frame,
    }: {
      gathering: { title: string } | null;
      slug: string;
      Frame: ComponentType<{ children: ReactNode }>;
    }) {
      const scope = useEventHostScope();
      return (
        <Frame>
          <div
            data-testid="dashboard"
            data-slug={slug}
            data-api={scope.apiTarget}
          >
            {gathering?.title}
          </div>
        </Frame>
      );
    },
  };
});

/** Hands the page the demo or the live events adapter, as the seam would. */
function ChosenEventSource({
  mode,
  children,
}: {
  mode: "demo" | "live";
  children: ReactNode;
}) {
  const { t } = useTranslation();
  const queryClient = useQueryClient();
  const source = useMemo(
    () =>
      mode === "demo"
        ? createDemoEventSource({ t, queryClient })
        : createHttpEventSource({ t, queryClient }),
    [mode, t, queryClient],
  );
  return <EventSourceProvider source={source}>{children}</EventSourceProvider>;
}

function renderEventPage(slug: string, mode: "demo" | "live" = "live") {
  return render(
    <TestProviders initialEntries={[`/admin/music-events/${slug}`]}>
      <ChosenEventSource mode={mode}>
        <Routes>
          <Route
            path="/admin/music-events/:slug"
            element={<AdminMusicEventPage />}
          />
        </Routes>
      </ChosenEventSource>
    </TestProviders>,
  );
}

beforeEach(() => {
  mocks.eventAnswers.clear();
  mocks.apiGet.mockReset();
  mocks.apiGet.mockImplementation((path: string) => {
    const answer = mocks.eventAnswers.get(path);
    return answer ? answer() : new Promise<never>(() => undefined);
  });
});

describe("AdminMusicEventPage", () => {
  it("names an event QueerPulse does not host and offers no Retry", async () => {
    mocks.eventAnswers.set(`/admin/music-events/${NOT_HOSTED_SLUG}`, () =>
      Promise.reject(
        new ApiError(404, "Not found", { code: "music_event_not_found" }),
      ),
    );
    renderEventPage(NOT_HOSTED_SLUG);

    expect(
      await screen.findByRole("heading", {
        name: "This event isn't hosted by QueerPulse",
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: "Back to music events" }),
    ).toHaveAttribute("href", "/admin/music-events");
    expect(
      screen.queryByRole("button", { name: /retry|try again/i }),
    ).not.toBeInTheDocument();
    expect(screen.queryByTestId("dashboard")).not.toBeInTheDocument();
  });

  it("opens the house dashboard for a QueerPulse music event", async () => {
    mocks.eventAnswers.set(`/admin/music-events/${HOUSE_SLUG}`, () =>
      Promise.resolve({
        slug: HOUSE_SLUG,
        title: "QueerPulse Club Night",
        startAt: "2026-11-20T23:00:00.000Z",
        status: "published",
        visibility: "members",
        eventType: "club-night",
        gatheringFamily: "music",
        isOrganizer: true,
      }),
    );
    renderEventPage(HOUSE_SLUG);

    expect(
      await screen.findByRole("link", { name: "Music events" }),
    ).toHaveAttribute("href", "/admin/music-events");
    const dashboard = await screen.findByTestId("dashboard");
    expect(dashboard).toHaveTextContent("QueerPulse Club Night");
    expect(dashboard).toHaveAttribute("data-slug", HOUSE_SLUG);
    expect(dashboard).toHaveAttribute("data-api", "musicAdmin");
  });

  it("demo opens a house music event", async () => {
    renderEventPage(HOUSE_MUSIC_DEMO_SLUGS.clubNight, "demo");

    const dashboard = await screen.findByTestId("dashboard");
    expect(dashboard).toHaveAttribute(
      "data-slug",
      HOUSE_MUSIC_DEMO_SLUGS.clubNight,
    );
    expect(dashboard).toHaveAttribute("data-api", "musicAdmin");
    expect(mocks.apiGet).not.toHaveBeenCalledWith(
      `/admin/music-events/${HOUSE_MUSIC_DEMO_SLUGS.clubNight}`,
    );
  });

  it("demo names an event QueerPulse does not host", async () => {
    renderEventPage(NOT_HOSTED_SLUG, "demo");

    expect(
      await screen.findByRole("heading", {
        name: "This event isn't hosted by QueerPulse",
      }),
    ).toBeInTheDocument();
    expect(screen.queryByTestId("dashboard")).not.toBeInTheDocument();
    expect(mocks.apiGet).not.toHaveBeenCalledWith(
      `/admin/music-events/${NOT_HOSTED_SLUG}`,
    );
  });
});

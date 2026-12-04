import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { renderHook, waitFor } from "@testing-library/react";
import type { ReactNode } from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type {
  AdminCinemaCounts,
  AdminCinemaTitlesQuery,
} from "../../../cinema/api/cinema.types";
import {
  cinemaAdminKeys,
  cinemaAdminKeysFor,
} from "../../api/cinemaAdmin.keys";
import { DEMO_LATENCY_MS } from "../../api/demoAwareMutation";
import { resetCinemaAdminDemoStateForTests } from "../demo/cinemaAdminDemoStore";
import {
  demoGetAdminCinemaTitle,
  demoGetAdminCinemaTitles,
} from "../demo/cinemaAdminDemoTitles";
import { useCinemaAdminCounts } from "../hooks/useCinemaAdminCounts";
import type { CinemaAdminSource } from "./cinemaAdminSource";
import { createDemoCinemaAdminTitlePartsPort } from "./titleParts.demo";
import { createDemoCinemaAdminTitlesPort } from "./titles.demo";
import { createHttpCinemaAdminTitlesPort } from "./titles.http";
import { CinemaAdminWorkspaceProvider } from "./useCinemaAdminWorkspace";

const api = vi.hoisted(() => ({
  getTitle: vi.fn<(titleId: string) => Promise<unknown>>(),
  takeDown: vi.fn<(titleId: string, body: unknown) => Promise<unknown>>(),
  search: vi.fn<(term: string, kind: string | null) => Promise<unknown>>(),
  refresh: vi.fn<(titleId: string) => Promise<unknown>>(),
}));

vi.mock("../../../../app/providers/DemoModeProvider", () => ({
  useDemoMode: () => ({ demoMode: false }),
}));
vi.mock("../../api/cinemaAdminTitles.api", () => ({
  getAdminCinemaTitle: (titleId: string) => api.getTitle(titleId),
  takeDownAdminCinemaTitle: (titleId: string, body: unknown) =>
    api.takeDown(titleId, body),
  searchAdminCinemaPersonas: (term: string, kind: string | null) =>
    api.search(term, kind),
  refreshAdminCinemaTitle: (titleId: string) => api.refresh(titleId),
}));

const THUNDER_ID = "demo-title-a-quiet-kind-of-thunder";
const QUERY: AdminCinemaTitlesQuery = { filter: "all", q: "", page: 1 };

describe("cinemaAdminKeysFor on the films keys", () => {
  it.each([
    ["demo", true],
    ["live", false],
  ] as const)("matches cinemaAdminKeys for the %s scope", (scope, isDemo) => {
    const keys = cinemaAdminKeysFor(scope);
    expect(keys.counts()).toEqual(cinemaAdminKeys.counts(isDemo));
    expect(keys.titlesAll()).toEqual(cinemaAdminKeys.titlesAll(isDemo));
    expect(keys.titles(QUERY)).toEqual(cinemaAdminKeys.titles(isDemo, QUERY));
    expect(keys.title(THUNDER_ID)).toEqual(
      cinemaAdminKeys.title(isDemo, THUNDER_ID),
    );
    expect(keys.personaSearch("mar", "filmmaker")).toEqual(
      cinemaAdminKeys.personaSearch(isDemo, "mar", "filmmaker"),
    );
  });
});

describe("the demo films adapters", () => {
  beforeEach(() => {
    resetCinemaAdminDemoStateForTests();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("answers a read with what the demo store answers", async () => {
    const port = createDemoCinemaAdminTitlesPort();
    await expect(port.readTitles(QUERY)).resolves.toEqual(
      demoGetAdminCinemaTitles(QUERY),
    );
  });

  it("waits the default demo latency before a film write", async () => {
    vi.useFakeTimers();
    const port = createDemoCinemaAdminTitlesPort();
    let hasSettled = false;
    const pending = port.unpublishTitle(THUNDER_ID).finally(() => {
      hasSettled = true;
    });
    await vi.advanceTimersByTimeAsync(DEMO_LATENCY_MS - 1);
    expect(hasSettled).toBe(false);
    await vi.advanceTimersByTimeAsync(1);
    const answer = await pending;
    expect(answer.publishedAt).toBeNull();
    expect(answer).toEqual(demoGetAdminCinemaTitle(THUNDER_ID));
  });

  it("adds a caption track for a stored file without the write pause", async () => {
    vi.useFakeTimers();
    const port = createDemoCinemaAdminTitlePartsPort();
    const answer = await port.addCaptionTrack(THUNDER_ID, {
      language: "es",
      label: "Español",
      isClosedCaptions: false,
      vttKey: "demo-captions/spec.vtt",
    });
    expect(answer.captionTracks.map((track) => track.language)).toContain("es");
  });
});

describe("the HTTP films adapter", () => {
  beforeEach(() => {
    api.getTitle.mockReset();
    api.takeDown.mockReset();
    api.search.mockReset();
    api.refresh.mockReset();
  });

  it("forwards each call to the staff film API", async () => {
    const port = createHttpCinemaAdminTitlesPort();
    const title = { id: "title-1" };
    api.getTitle.mockResolvedValue(title);
    api.takeDown.mockResolvedValue(title);
    api.search.mockResolvedValue([]);
    api.refresh.mockResolvedValue(title);
    await expect(port.readTitle("title-1")).resolves.toBe(title);
    expect(api.getTitle).toHaveBeenCalledWith("title-1");
    await port.takeDownTitle("title-1", { reasonCode: "rights_claim" });
    expect(api.takeDown).toHaveBeenCalledWith("title-1", {
      reasonCode: "rights_claim",
    });
    await port.searchListenablePersonas("mar", null);
    expect(api.search).toHaveBeenCalledWith("mar", null);
    await expect(port.readTitleAfterUpload("title-1")).resolves.toBe(title);
    expect(api.refresh).toHaveBeenCalledWith("title-1");
  });
});

describe("useCinemaAdminCounts through the workspace", () => {
  const COUNTS: AdminCinemaCounts = {
    submissionsReceived: 2,
    accessRequests: 1,
  };

  // The scope stays the same, so one cache entry shows the stale time follow
  // the capability alone.
  function stubSource(isServerKept: boolean): CinemaAdminSource {
    return {
      scope: "live",
      capabilities: { isServerKept, hasStreamingPlayback: isServerKept },
      readTitleCounts: vi.fn(() => Promise.resolve(COUNTS)),
    } as unknown as CinemaAdminSource;
  }

  it("keeps the counts fresh forever, then for 30 seconds once server kept", async () => {
    let currentSource = stubSource(false);
    const client = new QueryClient({
      defaultOptions: { queries: { retry: false } },
    });
    const wrapper = ({ children }: { children: ReactNode }) => (
      <QueryClientProvider client={client}>
        <CinemaAdminWorkspaceProvider source={currentSource}>
          {children}
        </CinemaAdminWorkspaceProvider>
      </QueryClientProvider>
    );
    const { result, rerender } = renderHook(() => useCinemaAdminCounts(), {
      wrapper,
    });
    await waitFor(() => expect(result.current.data).toEqual(COUNTS));
    const staleTimeOfCounts = () =>
      client.getQueryCache().find({ queryKey: cinemaAdminKeys.counts(false) })
        ?.observers[0]?.options.staleTime;
    expect(staleTimeOfCounts()).toBe(Number.POSITIVE_INFINITY);
    currentSource = stubSource(true);
    rerender();
    expect(staleTimeOfCounts()).toBe(30_000);
  });
});

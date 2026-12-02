import { act, renderHook, waitFor } from "@testing-library/react";
import {
  afterAll,
  afterEach,
  beforeAll,
  describe,
  expect,
  it,
  vi,
} from "vitest";
import type { ReactNode } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { http, HttpResponse } from "msw";
import { server } from "../../../test/msw/server";
import { API, API_V1 } from "../../../test/msw/handlers";
import {
  NO_CINEMA_SUBMISSION_VIDEO,
  type CinemaSubmissionMine,
  type CinemaTerms,
  type CreateCinemaSubmissionBody,
} from "./cinema.types";

/**
 * Cinema submissions hooks. Live mode runs through MSW; the demo cases use the
 * default (no API URL) and fail on any request that leaves the page.
 */

beforeAll(() => server.listen({ onUnhandledRequest: "error" }));
afterEach(() => {
  server.resetHandlers();
  vi.unstubAllEnvs();
});
afterAll(() => server.close());

const BODY: CreateCinemaSubmissionBody = {
  title: "Mar de Dentro",
  directorName: "Rita Sá",
  runtimeMinutes: 18,
  format: "documentary",
  synopsis: "Two sisters, one house, one summer.",
  captionAvailability: "have",
  screenerUrl: "https://example.test/screener",
  rightsConfirmed: true,
  termsVersion: "cinema-screening-2026-11",
};

function submissionRow(
  overrides: Partial<CinemaSubmissionMine> = {},
): CinemaSubmissionMine {
  return {
    id: "s1",
    status: "received",
    title: "Mar de Dentro",
    format: "documentary",
    posterUrl: null,
    openCall: null,
    persona: null,
    createdAt: "2026-11-01T10:00:00.000Z",
    decidedAt: null,
    decisionNote: null,
    video: NO_CINEMA_SUBMISSION_VIDEO,
    hasScreenerLink: true,
    ...overrides,
  };
}

function makeClient() {
  return new QueryClient({
    defaultOptions: { queries: { retry: false }, mutations: { retry: false } },
  });
}

async function loadLive(client: QueryClient) {
  vi.resetModules();
  vi.stubEnv("VITE_API_URL", API);
  const hooks = await import("./useCinemaSubmissions");
  const { DemoModeProvider } =
    await import("../../../app/providers/DemoModeProvider");
  const wrapper = ({ children }: { children: ReactNode }) => (
    <QueryClientProvider client={client}>
      <DemoModeProvider>{children}</DemoModeProvider>
    </QueryClientProvider>
  );
  return { hooks, wrapper };
}

describe("cinema submissions hooks (live mode via MSW)", () => {
  it("reads the current terms", async () => {
    const terms: CinemaTerms = {
      version: "cinema-screening-2026-11",
      text: "Terms text",
      effectiveFrom: "2026-11-01T00:00:00.000Z",
    };
    server.use(
      http.get(`${API_V1}/cinema/submissions/terms`, () =>
        HttpResponse.json(terms),
      ),
    );
    const { hooks, wrapper } = await loadLive(makeClient());
    const { result } = renderHook(() => hooks.useCinemaSubmissionTerms(), {
      wrapper,
    });
    await waitFor(() => expect(result.current.data).toEqual(terms));
  });

  it("creating puts the new row on top of the cached list", async () => {
    const client = makeClient();
    const created = submissionRow({ id: "s2", title: "Novo" });
    server.use(
      http.post(`${API_V1}/cinema/submissions`, () =>
        HttpResponse.json(created, { status: 201 }),
      ),
    );
    const { hooks, wrapper } = await loadLive(client);
    client.setQueryData(
      ["cinema", "submissions", "mine", false],
      [submissionRow()],
    );
    const { result } = renderHook(() => hooks.useCreateCinemaSubmission(), {
      wrapper,
    });
    await act(() => result.current.mutateAsync(BODY));
    const cached = client.getQueryData<CinemaSubmissionMine[]>([
      "cinema",
      "submissions",
      "mine",
      false,
    ]);
    expect(cached?.map((row) => row.id)).toEqual(["s2", "s1"]);
  });

  it("withdrawing replaces the row", async () => {
    const client = makeClient();
    server.use(
      http.post(`${API_V1}/cinema/submissions/:id/withdraw`, () =>
        HttpResponse.json(submissionRow({ status: "withdrawn" })),
      ),
    );
    const { hooks, wrapper } = await loadLive(client);
    client.setQueryData(
      ["cinema", "submissions", "mine", false],
      [submissionRow()],
    );
    const { result } = renderHook(() => hooks.useWithdrawCinemaSubmission(), {
      wrapper,
    });
    await act(() => result.current.mutateAsync("s1"));
    const cached = client.getQueryData<CinemaSubmissionMine[]>([
      "cinema",
      "submissions",
      "mine",
      false,
    ]);
    expect(cached?.[0]?.status).toBe("withdrawn");
  });

  it("withdrawing invalidates the home and title caches", async () => {
    const client = makeClient();
    const invalidateSpy = vi.spyOn(client, "invalidateQueries");
    server.use(
      http.post(`${API_V1}/cinema/submissions/:id/withdraw`, () =>
        HttpResponse.json(submissionRow({ status: "withdrawn" })),
      ),
    );
    const { hooks, wrapper } = await loadLive(client);
    const { result } = renderHook(() => hooks.useWithdrawCinemaSubmission(), {
      wrapper,
    });
    await act(() => result.current.mutateAsync("s1"));
    expect(invalidateSpy).toHaveBeenCalledWith({
      queryKey: ["cinema", "home", false],
    });
    expect(invalidateSpy).toHaveBeenCalledWith({
      queryKey: ["cinema", "titles"],
    });
    expect(invalidateSpy).toHaveBeenCalledWith({
      queryKey: ["cinema", "title"],
    });
    expect(invalidateSpy).toHaveBeenCalledWith({
      queryKey: ["cinema", "made-here", false],
    });
  });

  it("saves a screener link and updates the cached row", async () => {
    const client = makeClient();
    let sentBody: unknown = null;
    server.use(
      http.patch(
        `${API_V1}/cinema/submissions/:id/screener`,
        async ({ request }) => {
          sentBody = await request.json();
          return HttpResponse.json(submissionRow({ hasScreenerLink: true }));
        },
      ),
    );
    const { hooks, wrapper } = await loadLive(client);
    client.setQueryData(
      ["cinema", "submissions", "mine", false],
      [submissionRow({ hasScreenerLink: false })],
    );
    const { result } = renderHook(
      () => hooks.useSetCinemaSubmissionScreener(),
      { wrapper },
    );
    await act(() =>
      result.current.mutateAsync({
        submissionId: "s1",
        screenerUrl: "https://example.test/screener",
      }),
    );
    expect(sentBody).toEqual({ screenerUrl: "https://example.test/screener" });
    const cached = client.getQueryData<CinemaSubmissionMine[]>([
      "cinema",
      "submissions",
      "mine",
      false,
    ]);
    expect(cached?.[0]?.hasScreenerLink).toBe(true);
  });

  it("polls the list while a film file is processing", async () => {
    const client = makeClient();
    let readCount = 0;
    server.use(
      http.get(`${API_V1}/cinema/submissions/mine`, () => {
        readCount += 1;
        return HttpResponse.json([
          submissionRow({
            video: { ...NO_CINEMA_SUBMISSION_VIDEO, status: "processing" },
          }),
        ]);
      }),
    );
    const { hooks, wrapper } = await loadLive(client);
    const { result } = renderHook(() => hooks.useMyCinemaSubmissions(), {
      wrapper,
    });
    await waitFor(() => expect(result.current.data).toHaveLength(1));
    const query = client
      .getQueryCache()
      .find({ queryKey: ["cinema", "submissions", "mine", false] });
    const refetchInterval = (
      query?.observers[0]?.options as { refetchInterval?: unknown }
    ).refetchInterval;
    expect(typeof refetchInterval).toBe("function");
    expect((refetchInterval as (current: typeof query) => unknown)(query)).toBe(
      15_000,
    );
    expect(readCount).toBe(1);
  });
});

describe("cinema submissions hooks (demo mode)", () => {
  it("demo submit creates a received row without a request", async () => {
    vi.resetModules();
    vi.stubEnv("VITE_API_URL", "");
    const { useCreateCinemaSubmission } =
      await import("./useCinemaSubmissions");
    const { DemoModeProvider } =
      await import("../../../app/providers/DemoModeProvider");
    const client = makeClient();
    const wrapper = ({ children }: { children: ReactNode }) => (
      <QueryClientProvider client={client}>
        <DemoModeProvider>{children}</DemoModeProvider>
      </QueryClientProvider>
    );
    const { result } = renderHook(() => useCreateCinemaSubmission(), {
      wrapper,
    });
    let row: CinemaSubmissionMine | undefined;
    await act(async () => {
      row = await result.current.mutateAsync(BODY);
    });
    expect(row?.status).toBe("received");
    expect(row?.id.startsWith("demo-")).toBe(true);
    expect(row?.title).toBe("Mar de Dentro");
  });
});

import { renderHook, waitFor } from "@testing-library/react";
import type { ReactNode } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { http, HttpResponse } from "msw";
import {
  afterAll,
  afterEach,
  beforeAll,
  describe,
  expect,
  it,
  vi,
} from "vitest";
import { server } from "../../../test/msw/server";
import { API, API_V1 } from "../../../test/msw/handlers";

/**
 * The Cinema read hooks in LIVE mode through MSW: the encoded path, `demoMode`
 * in the key, no retry on a 404, and (in demo) no network at all.
 */

beforeAll(() => server.listen({ onUnhandledRequest: "error" }));
afterEach(() => {
  server.resetHandlers();
  vi.unstubAllEnvs();
});
afterAll(() => server.close());

async function renderReads(mode: "live" | "demo") {
  vi.resetModules();
  if (mode === "live") vi.stubEnv("VITE_API_URL", API);
  const reads = {
    ...(await import("./useCinemaHome")),
    ...(await import("./useCinemaCollections")),
    ...(await import("./useCinemaPeople")),
    ...(await import("./useCinemaMadeHere")),
    ...(await import("./useCinemaOpenCalls")),
  };
  const fixtures = await import("./cinemaDemo.data");
  const { DemoModeProvider } =
    await import("../../../app/providers/DemoModeProvider");
  const client = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  });
  const wrapper = ({ children }: { children: ReactNode }) => (
    <QueryClientProvider client={client}>
      <DemoModeProvider>{children}</DemoModeProvider>
    </QueryClientProvider>
  );
  return { reads, fixtures, client, wrapper };
}

describe("Cinema read hooks, live", () => {
  it("useCinemaCollection hits the encoded path and keys on demoMode", async () => {
    const { reads, fixtures, client, wrapper } = await renderReads("live");
    const collection = fixtures.demoCollection(
      fixtures.DEMO_CINEMA_COLLECTION_CARDS[0]!.slug,
    )!;
    let requestedPath = "";
    server.use(
      http.get(`${API_V1}/cinema/collections/:slug`, ({ request }) => {
        requestedPath = new URL(request.url).pathname;
        return HttpResponse.json(collection);
      }),
    );
    const { result } = renderHook(() => reads.useCinemaCollection("iberian"), {
      wrapper,
    });
    await waitFor(() => expect(result.current.isSuccess).toBe(true));
    expect(requestedPath.endsWith("/cinema/collections/iberian")).toBe(true);
    expect(
      client
        .getQueryCache()
        .find({ queryKey: ["cinema", "collection", false, "iberian"] }),
    ).toBeDefined();
  });

  it("encodes a slug that needs it", async () => {
    const { reads, wrapper } = await renderReads("live");
    let requestedPath = "";
    server.use(
      http.get(`${API_V1}/cinema/open-calls/:slug`, ({ request }) => {
        requestedPath = new URL(request.url).pathname;
        return HttpResponse.json(
          { statusCode: 404, code: "cinema_open_call_not_found" },
          { status: 404 },
        );
      }),
    );
    renderHook(() => reads.useCinemaOpenCall("a b/c"), { wrapper });
    await waitFor(() => expect(requestedPath).not.toBe(""));
    expect(requestedPath.endsWith("/cinema/open-calls/a%20b%2Fc")).toBe(true);
  });

  it("a 404 is not retried", async () => {
    const { reads, wrapper } = await renderReads("live");
    let calls = 0;
    server.use(
      http.get(`${API_V1}/cinema/collections/:slug`, () => {
        calls += 1;
        return HttpResponse.json(
          { statusCode: 404, code: "cinema_collection_not_found" },
          { status: 404 },
        );
      }),
    );
    const { result } = renderHook(() => reads.useCinemaCollection("gone"), {
      wrapper,
    });
    await waitFor(() => expect(result.current.isError).toBe(true));
    expect(calls).toBe(1);
  });

  it("waits for a slug or handle before it reads", async () => {
    const { reads, wrapper } = await renderReads("live");
    const { result } = renderHook(
      () => ({
        collection: reads.useCinemaCollection(undefined),
        filmmaker: reads.useCinemaFilmmaker(undefined),
        curator: reads.useCinemaCurator(undefined),
        openCall: reads.useCinemaOpenCall(null),
      }),
      { wrapper },
    );
    expect(result.current.collection.fetchStatus).toBe("idle");
    expect(result.current.filmmaker.fetchStatus).toBe("idle");
    expect(result.current.curator.fetchStatus).toBe("idle");
    expect(result.current.openCall.fetchStatus).toBe("idle");
  });
});

describe("Cinema read hooks, demo", () => {
  it("demo reads never touch the network", async () => {
    const { reads, fixtures, wrapper } = await renderReads("demo");
    const { result } = renderHook(
      () => ({
        home: reads.useCinemaHome(),
        collections: reads.useCinemaCollections(),
        madeHere: reads.useCinemaMadeHere(),
        openCalls: reads.useCinemaOpenCalls(),
      }),
      { wrapper },
    );
    await waitFor(() => expect(result.current.home.isSuccess).toBe(true));
    await waitFor(() => expect(result.current.openCalls.isSuccess).toBe(true));
    expect(result.current.home.data).toEqual(fixtures.DEMO_CINEMA_HOME);
    expect(result.current.collections.data).toEqual(
      fixtures.DEMO_CINEMA_COLLECTION_CARDS,
    );
    expect(result.current.madeHere.data).toEqual(
      fixtures.DEMO_CINEMA_MADE_HERE,
    );
    expect(result.current.openCalls.data).toEqual(
      fixtures.DEMO_CINEMA_OPEN_CALLS,
    );
  });

  it("demo answers an unknown slug with the API's own 404 code", async () => {
    const { reads, wrapper } = await renderReads("demo");
    const { result } = renderHook(
      () => ({
        collection: reads.useCinemaCollection("nope"),
        filmmaker: reads.useCinemaFilmmaker("nope"),
        curator: reads.useCinemaCurator("nope"),
        openCall: reads.useCinemaOpenCall("nope"),
      }),
      { wrapper },
    );
    await waitFor(() => expect(result.current.openCall.isError).toBe(true));
    await waitFor(() => expect(result.current.collection.isError).toBe(true));
    const codesOf = (error: unknown) =>
      (error as { data?: { code?: string } }).data?.code;
    expect(codesOf(result.current.collection.error)).toBe(
      "cinema_collection_not_found",
    );
    expect(codesOf(result.current.filmmaker.error)).toBe(
      "cinema_filmmaker_not_found",
    );
    expect(codesOf(result.current.curator.error)).toBe(
      "cinema_curator_not_found",
    );
    expect(codesOf(result.current.openCall.error)).toBe(
      "cinema_open_call_not_found",
    );
  });
});

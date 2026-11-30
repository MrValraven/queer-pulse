import { renderHook, waitFor } from "@testing-library/react";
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

/**
 * LIVE mode through MSW: a film slug the member can no longer see answers 404
 * once and is never retried, so the page reaches its named state at once.
 */

beforeAll(() => server.listen({ onUnhandledRequest: "error" }));
afterEach(() => {
  server.resetHandlers();
  vi.unstubAllEnvs();
});
afterAll(() => server.close());

async function renderLiveFilm(slug: string) {
  vi.resetModules();
  vi.stubEnv("VITE_API_URL", API);
  const { useCinemaFilm } = await import("./useCinemaFilm");
  const { DemoModeProvider } =
    await import("../../../app/providers/DemoModeProvider");
  // The hook's own `retry` option must be what stops the 404 retry loop, so
  // the client leaves retry at a value that would retry if the hook let it.
  const client = new QueryClient({
    defaultOptions: { queries: { retryDelay: 1 } },
  });
  const wrapper = ({ children }: { children: ReactNode }) => (
    <QueryClientProvider client={client}>
      <DemoModeProvider>{children}</DemoModeProvider>
    </QueryClientProvider>
  );
  const rendered = renderHook(() => useCinemaFilm(slug), { wrapper });
  return { client, ...rendered };
}

describe("useCinemaFilm (live mode via MSW)", () => {
  it("useCinemaFilm keys by slug and does not retry a 404", async () => {
    let calls = 0;
    server.use(
      http.get(`${API_V1}/cinema/titles/by-slug/:slug`, () => {
        calls += 1;
        return HttpResponse.json(
          {
            statusCode: 404,
            code: "cinema_title_not_found",
            message: "cinema_title_not_found",
          },
          { status: 404 },
        );
      }),
    );
    const { client, result } = await renderLiveFilm("gone");
    await waitFor(() => expect(result.current.isError).toBe(true));
    expect(calls).toBe(1);
    expect(
      client
        .getQueryCache()
        .find({ queryKey: ["cinema", "title", "slug", false, "gone"] })?.state
        .status,
    ).toBe("error");
  });
});

import { renderHook, waitFor } from "@testing-library/react";
import type { ReactNode } from "react";
import {
  afterAll,
  afterEach,
  beforeAll,
  describe,
  expect,
  it,
  vi,
} from "vitest";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { http, HttpResponse } from "msw";
import { server } from "../../../test/msw/server";
import { API, API_V1 } from "../../../test/msw/handlers";
import type { CinemaTitleCard } from "./cinema.types";
import type { CinemaBrowseQuery } from "./cinemaBrowseQuery";

/** Live mode through MSW: browse pages and the private key. */

beforeAll(() => server.listen({ onUnhandledRequest: "error" }));
afterEach(() => {
  server.resetHandlers();
  vi.unstubAllEnvs();
});
afterAll(() => server.close());

const card = (index: number) =>
  ({
    id: `t${index}`,
    slug: `film-${index}`,
    title: `Film ${index}`,
  }) as CinemaTitleCard;

function serveTitles(total: number): string[] {
  const seenUrls: string[] = [];
  server.use(
    http.get(`${API_V1}/cinema/titles`, ({ request }) => {
      seenUrls.push(request.url);
      const page = Number(new URL(request.url).searchParams.get("page"));
      return HttpResponse.json({
        items: Array.from({ length: 24 }, (_, index) => card(index)),
        total,
        page,
        pageSize: 24,
      });
    }),
  );
  return seenUrls;
}

async function renderBrowse(query: CinemaBrowseQuery) {
  vi.resetModules();
  vi.stubEnv("VITE_API_URL", API);
  const { useCinemaTitlesInfinite } = await import("./useCinemaBrowse");
  const { EMPTY_BROWSE_QUERY } = await import("./cinemaBrowseQuery");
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
  const rendered = renderHook(
    () => useCinemaTitlesInfinite({ ...EMPTY_BROWSE_QUERY, ...query }),
    { wrapper },
  );
  return { ...rendered, client };
}

describe("useCinemaTitlesInfinite (live)", () => {
  it("asks page 2 only when more remain", async () => {
    const seenUrls = serveTitles(30);
    const { result } = await renderBrowse({} as CinemaBrowseQuery);
    await waitFor(() => expect(result.current.hasNextPage).toBe(true));
    await result.current.fetchNextPage();
    await waitFor(() => expect(seenUrls).toHaveLength(2));
    expect(new URL(seenUrls[1] ?? "").searchParams.get("page")).toBe("2");
  });

  it("has no next page when the first page holds everything", async () => {
    serveTitles(24);
    const { result } = await renderBrowse({} as CinemaBrowseQuery);
    await waitFor(() => expect(result.current.isSuccess).toBe(true));
    expect(result.current.hasNextPage).toBe(false);
  });

  it("a key holding q is private", async () => {
    serveTitles(24);
    const { result, client } = await renderBrowse({
      q: "mar",
    } as CinemaBrowseQuery);
    await waitFor(() => expect(result.current.isSuccess).toBe(true));
    const cached = client
      .getQueryCache()
      .find({ queryKey: ["cinema", "titles", false], exact: false });
    expect(cached?.meta?.isPrivateQueryKey).toBe(true);
  });

  it("a key without q is not marked", async () => {
    serveTitles(24);
    const { result, client } = await renderBrowse({} as CinemaBrowseQuery);
    await waitFor(() => expect(result.current.isSuccess).toBe(true));
    const cached = client
      .getQueryCache()
      .find({ queryKey: ["cinema", "titles", false], exact: false });
    expect(cached?.meta?.isPrivateQueryKey).toBeUndefined();
  });
});

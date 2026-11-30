import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { act, renderHook, waitFor } from "@testing-library/react";
import type { ReactNode } from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { cinemaAdminKeys } from "../../api/cinemaAdmin.keys";
import { useCinemaAdminPersonaSearch } from "./useCinemaAdminPersonaSearch";

const mocks = vi.hoisted(() => ({
  search: vi.fn<(q: string, kind: string | null) => Promise<unknown[]>>(),
}));

vi.mock("../../../../app/providers/DemoModeProvider", () => ({
  useDemoMode: () => ({ demoMode: false }),
}));
vi.mock("../../api/cinemaAdminTitles.api", () => ({
  searchAdminCinemaPersonas: (q: string, kind: string | null) =>
    mocks.search(q, kind),
}));

function setup(initialQuery: string) {
  const client = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  });
  const wrapper = ({ children }: { children: ReactNode }) => (
    <QueryClientProvider client={client}>{children}</QueryClientProvider>
  );
  const rendered = renderHook(
    ({ query }: { query: string }) =>
      useCinemaAdminPersonaSearch(query, "filmmaker"),
    { wrapper, initialProps: { query: initialQuery } },
  );
  return { client, ...rendered };
}

describe("useCinemaAdminPersonaSearch", () => {
  beforeEach(() => {
    vi.useFakeTimers({ shouldAdvanceTime: true });
    mocks.search.mockReset();
    mocks.search.mockResolvedValue([]);
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("sends no request for an empty query", async () => {
    setup("   ");
    await act(async () => {
      await vi.advanceTimersByTimeAsync(1000);
    });
    expect(mocks.search).not.toHaveBeenCalled();
  });

  it("sends no request for an 81 character query", async () => {
    setup("a".repeat(81));
    await act(async () => {
      await vi.advanceTimersByTimeAsync(1000);
    });
    expect(mocks.search).not.toHaveBeenCalled();
  });

  it("asks once, 250 ms after the last keystroke, with the trimmed text", async () => {
    const { rerender } = setup("");
    rerender({ query: " mar " });
    await act(async () => {
      await vi.advanceTimersByTimeAsync(200);
    });
    expect(mocks.search).not.toHaveBeenCalled();
    await act(async () => {
      await vi.advanceTimersByTimeAsync(100);
    });
    await waitFor(() => expect(mocks.search).toHaveBeenCalledTimes(1));
    expect(mocks.search).toHaveBeenCalledWith("mar", "filmmaker");
  });

  it("keeps the typed text out of Sentry through a private key", async () => {
    const { client } = setup("mar");
    await act(async () => {
      await vi.advanceTimersByTimeAsync(300);
    });
    await waitFor(() => expect(mocks.search).toHaveBeenCalled());
    const cached = client.getQueryCache().find({
      queryKey: cinemaAdminKeys.personaSearch(false, "mar", "filmmaker"),
    });
    expect(cached?.meta?.isPrivateQueryKey).toBe(true);
    expect(cached?.meta?.silentError).toBe(true);
  });
});

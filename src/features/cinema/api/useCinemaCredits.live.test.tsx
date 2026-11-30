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
import type { CinemaMyCredit } from "./cinema.types";

/** Cinema credit owner hooks in live mode through MSW, plus the demo reads. */

beforeAll(() => server.listen({ onUnhandledRequest: "error" }));
afterEach(() => {
  server.resetHandlers();
  vi.unstubAllEnvs();
});
afterAll(() => server.close());

const CREDITS_KEY = ["cinema", "credits", "mine", false];

function creditRow(overrides: Partial<CinemaMyCredit> = {}): CinemaMyCredit {
  return {
    id: "c1",
    role: "director",
    displayName: "Rita Sá",
    persona: {
      id: "p1",
      handle: "rita-sa",
      name: "Rita Sá",
      kind: "filmmaker",
      avatarUrl: null,
    },
    identityTags: [],
    title: { id: "t1", slug: "mar-de-dentro", title: "Mar", isVisible: true },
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
  const hooks = await import("./useCinemaCredits");
  const { DemoModeProvider } =
    await import("../../../app/providers/DemoModeProvider");
  const wrapper = ({ children }: { children: ReactNode }) => (
    <QueryClientProvider client={client}>
      <DemoModeProvider>{children}</DemoModeProvider>
    </QueryClientProvider>
  );
  return { hooks, wrapper };
}

describe("cinema credit hooks (live mode via MSW)", () => {
  it("reads the member's credits", async () => {
    server.use(
      http.get(`${API_V1}/cinema/credits/mine`, () =>
        HttpResponse.json([creditRow()]),
      ),
    );
    const { hooks, wrapper } = await loadLive(makeClient());
    const { result } = renderHook(() => hooks.useMyCinemaCredits(), {
      wrapper,
    });
    await waitFor(() => expect(result.current.data).toHaveLength(1));
  });

  it("does not read while disabled", async () => {
    const { hooks, wrapper } = await loadLive(makeClient());
    const { result } = renderHook(
      () => hooks.useMyCinemaCredits({ enabled: false }),
      { wrapper },
    );
    expect(result.current.fetchStatus).toBe("idle");
  });

  it("sends unique identity tags", async () => {
    const client = makeClient();
    let sentBody = "";
    server.use(
      http.put(
        `${API_V1}/cinema/credits/:id/identity-tags`,
        async ({ request }) => {
          sentBody = await request.text();
          return HttpResponse.json(
            creditRow({ identityTags: ["queer", "bi"] }),
          );
        },
      ),
    );
    const { hooks, wrapper } = await loadLive(client);
    client.setQueryData(CREDITS_KEY, [creditRow()]);
    const { result } = renderHook(() => hooks.useSetCreditIdentityTags(), {
      wrapper,
    });
    await act(() =>
      result.current.mutateAsync({
        creditId: "c1",
        identityTags: ["queer", "queer", "bi"],
      }),
    );
    expect(JSON.parse(sentBody)).toEqual({ identityTags: ["queer", "bi"] });
    expect(
      client.getQueryData<CinemaMyCredit[]>(CREDITS_KEY)?.[0]?.identityTags,
    ).toEqual(["queer", "bi"]);
  });

  it("setting tags invalidates the title caches", async () => {
    const client = makeClient();
    const invalidateSpy = vi.spyOn(client, "invalidateQueries");
    server.use(
      http.put(`${API_V1}/cinema/credits/:id/identity-tags`, () =>
        HttpResponse.json(creditRow()),
      ),
    );
    const { hooks, wrapper } = await loadLive(client);
    const { result } = renderHook(() => hooks.useSetCreditIdentityTags(), {
      wrapper,
    });
    await act(() =>
      result.current.mutateAsync({ creditId: "c1", identityTags: [] }),
    );
    expect(invalidateSpy).toHaveBeenCalledWith({
      queryKey: ["cinema", "title"],
    });
  });

  it("removing drops the row from my credits", async () => {
    const client = makeClient();
    server.use(
      http.delete(
        `${API_V1}/cinema/credits/:id`,
        () => new HttpResponse(null, { status: 204 }),
      ),
    );
    const { hooks, wrapper } = await loadLive(client);
    client.setQueryData(CREDITS_KEY, [creditRow(), creditRow({ id: "c2" })]);
    const { result } = renderHook(() => hooks.useRemoveMyCredit(), {
      wrapper,
    });
    await act(() => result.current.mutateAsync({ creditId: "c1" }));
    expect(
      client
        .getQueryData<CinemaMyCredit[]>(CREDITS_KEY)
        ?.some((credit) => credit.id === "c1"),
    ).toBe(false);
    expect(client.getQueryData<CinemaMyCredit[]>(CREDITS_KEY)).toHaveLength(1);
  });

  it("removing invalidates the home, filmmaker and title caches", async () => {
    const client = makeClient();
    const invalidateSpy = vi.spyOn(client, "invalidateQueries");
    server.use(
      http.delete(
        `${API_V1}/cinema/credits/:id`,
        () => new HttpResponse(null, { status: 204 }),
      ),
    );
    const { hooks, wrapper } = await loadLive(client);
    const { result } = renderHook(() => hooks.useRemoveMyCredit(), {
      wrapper,
    });
    await act(() => result.current.mutateAsync({ creditId: "c1" }));
    for (const queryKey of [
      ["cinema", "home", false],
      ["cinema", "filmmaker"],
      ["cinema", "titles"],
      ["cinema", "title"],
    ]) {
      expect(invalidateSpy).toHaveBeenCalledWith({ queryKey });
    }
  });
});

describe("cinema credit hooks (demo mode)", () => {
  it("reads the fixture credits without a request", async () => {
    vi.resetModules();
    vi.stubEnv("VITE_API_URL", "");
    const { useMyCinemaCredits } = await import("./useCinemaCredits");
    const { DemoModeProvider } =
      await import("../../../app/providers/DemoModeProvider");
    const client = makeClient();
    const wrapper = ({ children }: { children: ReactNode }) => (
      <QueryClientProvider client={client}>
        <DemoModeProvider>{children}</DemoModeProvider>
      </QueryClientProvider>
    );
    const { result } = renderHook(() => useMyCinemaCredits(), { wrapper });
    await waitFor(() => expect(result.current.data?.length).toBeGreaterThan(0));
  });
});

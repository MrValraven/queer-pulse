import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { renderHook, waitFor } from "@testing-library/react";
import { createElement, type ReactNode } from "react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import type { CinemaPersonaFilms } from "../cinema/api/cinema.types";
import { useCinemaPersonaFilms } from "../cinema/api/useCinemaPersonaFilms";
import { cinemaHostSectionFor, usePersonaCinema } from "./personaCinema";

let demoMode = false;
let hasAccess = true;
const getCinemaPersonaFilms =
  vi.fn<(subprofileId: string) => Promise<CinemaPersonaFilms>>();

vi.mock("../../app/providers/DemoModeProvider", () => ({
  useDemoMode: () => ({ demoMode }),
}));
vi.mock("../cinema/api/useCinemaAccess", () => ({
  useCinemaAccess: () => ({ hasAccess }),
}));
vi.mock("../cinema/api/cinema.api", () => ({
  getCinemaPersonaFilms: (subprofileId: string) =>
    getCinemaPersonaFilms(subprofileId),
}));

function wrapper({ children }: { children: ReactNode }) {
  const client = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  });
  return createElement(QueryClientProvider, { client }, children);
}

beforeEach(() => {
  demoMode = false;
  hasAccess = true;
  getCinemaPersonaFilms.mockReset();
});

describe("cinemaHostSectionFor", () => {
  it("hosts a filmmaker's films in its filmography", () => {
    expect(cinemaHostSectionFor("filmmaker")).toBe("filmography");
    expect(cinemaHostSectionFor("musician")).toBeNull();
  });
});

describe("usePersonaCinema", () => {
  it("makes no request and shows nothing without a grant", async () => {
    hasAccess = false;
    const { result } = renderHook(() => usePersonaCinema({ id: "p1" }), {
      wrapper,
    });
    await new Promise((resolve) => setTimeout(resolve, 30));
    expect(result.current).toEqual({ films: [], filmmakerPagePath: null });
    expect(getCinemaPersonaFilms).not.toHaveBeenCalled();
  });

  it("reads the persona's films once the viewer has a grant", async () => {
    getCinemaPersonaFilms.mockResolvedValue({
      films: [],
      filmmakerPagePath: "/cinema/filmmakers/rita-sa",
    });
    const { result } = renderHook(() => usePersonaCinema({ id: "p1" }), {
      wrapper,
    });
    await waitFor(() =>
      expect(result.current.filmmakerPagePath).toBe(
        "/cinema/filmmakers/rita-sa",
      ),
    );
    expect(getCinemaPersonaFilms).toHaveBeenCalledWith("p1");
  });
});

describe("useCinemaPersonaFilms", () => {
  it("answers from the mock in demo", async () => {
    demoMode = true;
    const { result } = renderHook(
      () => useCinemaPersonaFilms("p1", { isEnabled: true }),
      { wrapper },
    );
    await waitFor(() =>
      expect(result.current.data).toEqual({
        films: [],
        filmmakerPagePath: null,
      }),
    );
    expect(getCinemaPersonaFilms).not.toHaveBeenCalled();
  });

  it("stays idle while it is not enabled", async () => {
    const { result } = renderHook(
      () => useCinemaPersonaFilms("p1", { isEnabled: false }),
      { wrapper },
    );
    await new Promise((resolve) => setTimeout(resolve, 30));
    expect(result.current.fetchStatus).toBe("idle");
    expect(getCinemaPersonaFilms).not.toHaveBeenCalled();
  });
});

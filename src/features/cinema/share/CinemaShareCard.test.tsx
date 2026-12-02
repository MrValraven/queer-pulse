import { QueryClient } from "@tanstack/react-query";
import { fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { ApiError } from "../../../shared/api/client";
import { TestProviders } from "../../../test/TestProviders";
import { DEMO_CINEMA_TITLE_CARDS } from "../api/cinemaDemo.data";
import type { CinemaTitleDetail } from "../api/cinema.types";
import { CinemaShareCard } from "./CinemaShareCard";

const mocks = vi.hoisted(() => {
  // The failed GET /cinema/me read's error; null while the read is fine.
  const accessReadError: unknown = null;
  return {
    demoMode: true,
    hasAccess: true,
    accessReadError,
    retryAccessRead: vi.fn<() => void>(),
    getCinemaTitleBySlug: vi.fn<(slug: string) => Promise<CinemaTitleDetail>>(),
  };
});

vi.mock("../../../shared/i18n/useTranslation", () => ({
  useTranslation: () => ({
    language: "en",
    setLanguage: () => undefined,
    translateIn: () => undefined,
    t: (key: string) => key,
  }),
}));
vi.mock("../../../app/providers/DemoModeProvider", async (importOriginal) => ({
  ...(await importOriginal<
    typeof import("../../../app/providers/DemoModeProvider")
  >()),
  useDemoMode: () => ({ demoMode: mocks.demoMode }),
}));
vi.mock("../api/useCinemaAccess", () => ({
  useCinemaAccess: () => ({
    status: mocks.hasAccess ? "granted" : "denied",
    hasAccess: mocks.hasAccess,
    isPending: false,
    isReadFailed: mocks.accessReadError !== null,
    readError: mocks.accessReadError,
    canManage: false,
  }),
  useCinemaAccessRetry: () => ({
    retry: mocks.retryAccessRead,
    isRetrying: false,
  }),
}));
vi.mock("../api/cinema.api", async (importOriginal) => ({
  ...(await importOriginal<typeof import("../api/cinema.api")>()),
  getCinemaTitleBySlug: (slug: string) => mocks.getCinemaTitleBySlug(slug),
}));

function renderCard(slug: string, url: string, surface: "chat" | "post") {
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  });
  return render(
    <TestProviders queryClient={queryClient}>
      <CinemaShareCard
        target={{ kind: "film", slug }}
        url={url}
        surface={surface}
      />
    </TestProviders>,
  );
}

beforeEach(() => {
  mocks.demoMode = true;
  mocks.hasAccess = true;
  mocks.accessReadError = null;
  mocks.retryAccessRead.mockReset();
  mocks.getCinemaTitleBySlug.mockReset();
});

describe("CinemaShareCard", () => {
  it("shows the teaser with no title, poster or request", async () => {
    mocks.hasAccess = false;
    mocks.demoMode = false;
    renderCard("salt-water", "/cinema/films/salt-water", "post");
    expect(
      await screen.findByText("cinema:share.teaserTitle"),
    ).toBeInTheDocument();
    expect(screen.queryByText(/salt/i)).toBeNull();
    expect(screen.queryByRole("img")).toBeNull();
    expect(mocks.getCinemaTitleBySlug).not.toHaveBeenCalled();
    expect(
      screen.getByRole("link", { name: "cinema:share.requestAccessCta" }),
    ).toHaveAttribute("href", "/cinema");
  });

  it("shows the film with a Watch link for a granted reader", async () => {
    const card = DEMO_CINEMA_TITLE_CARDS[0]!;
    renderCard(card.slug, `/cinema/films/${card.slug}`, "chat");
    expect(await screen.findByText(card.title)).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: "cinema:share.watchCta" }),
    ).toHaveAttribute("href", `/cinema/films/${card.slug}`);
  });

  it("shows the plain link when the film is gone", async () => {
    mocks.demoMode = false;
    mocks.getCinemaTitleBySlug.mockRejectedValue(
      new ApiError(404, "cinema_title_not_found", {
        code: "cinema_title_not_found",
      }),
    );
    const url = "/cinema/films/gone-film";
    renderCard("gone-film", url, "post");
    const link = await screen.findByRole("link", { name: url });
    expect(link).toHaveAttribute("href", url);
    expect(screen.queryByText("cinema:share.watchCta")).toBeNull();
  });

  it("names a failed grant read and retries GET /cinema/me", async () => {
    mocks.hasAccess = false;
    mocks.demoMode = false;
    mocks.accessReadError = new ApiError(503, "Service unavailable", {});
    renderCard("salt-water", "/cinema/films/salt-water", "chat");
    expect(
      await screen.findByText("cinema:share.loadFailed"),
    ).toBeInTheDocument();
    expect(screen.queryByText("cinema:share.teaserTitle")).toBeNull();
    expect(screen.queryByText(/salt/i)).toBeNull();
    expect(mocks.getCinemaTitleBySlug).not.toHaveBeenCalled();
    fireEvent.click(
      screen.getByRole("button", { name: /cinema:share\.retryCta/ }),
    );
    expect(mocks.retryAccessRead).toHaveBeenCalledTimes(1);
    expect(mocks.getCinemaTitleBySlug).not.toHaveBeenCalled();
  });
});

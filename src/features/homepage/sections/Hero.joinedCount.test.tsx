import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { routes } from "../../../app/routeMap";
import { TestProviders } from "../../../test/TestProviders";
import type { LandingFeaturesResult } from "../api/useLandingFeatures";
import { Hero } from "./Hero";

const mockUseLandingFeaturesPublic = vi.fn<() => LandingFeaturesResult>();

vi.mock("../api/useLandingFeatures", () => ({
  useLandingFeaturesPublic: () => mockUseLandingFeaturesPublic(),
}));

const prerender = vi.hoisted(() => ({ isPrerendering: false }));
vi.mock("../../../shared/prerender", () => ({
  isPrerendering: () => prerender.isPrerendering,
}));

// The test harness signs in a demo user, so the session is pinned to signed
// out unless a case signs in.
const session = vi.hoisted(() => ({ loggedIn: false, checking: false }));
vi.mock("../../../app/providers/authContext", async (importOriginal) => {
  const original =
    await importOriginal<typeof import("../../../app/providers/authContext")>();
  return {
    ...original,
    useAuth: () => ({ ...original.useAuth(), ...session }),
  };
});

const OLD_NOTE = "New members join every week, always vouched in.";
const JOIN_LABEL = "Join QueerPulse";
const READ_ABOUT_LABEL = "Read about QueerPulse";
const HERO_REQUEST_PATH = `${routes.requestInvite}?from=homepage_hero`;

function mockJoinedThisMonth(joinedThisMonth: number | null | undefined) {
  mockUseLandingFeaturesPublic.mockReturnValue({
    members: [],
    communities: [],
    changemakers: [],
    gatherings: [],
    stories: [],
    // `undefined` stands in for a response that left the field out entirely.
    joinedThisMonth: joinedThisMonth as number | null,
    isLoading: false,
    isError: false,
    refetch: () => {},
  });
}

function renderHero() {
  return render(<Hero />, { wrapper: TestProviders });
}

describe("Hero joined-this-month note", () => {
  beforeEach(() => {
    mockUseLandingFeaturesPublic.mockReset();
    session.loggedIn = false;
    session.checking = false;
    prerender.isPrerendering = false;
  });

  it("shows the count at 10", async () => {
    mockJoinedThisMonth(10);
    renderHero();

    expect(
      await screen.findByText(
        "10 people joined this month, each one vouched in.",
      ),
    ).toBeInTheDocument();
    expect(screen.queryByText(OLD_NOTE)).not.toBeInTheDocument();
  });

  it("keeps the old note at 9", async () => {
    mockJoinedThisMonth(9);
    renderHero();

    expect(await screen.findByText(OLD_NOTE)).toBeInTheDocument();
    expect(
      screen.queryByText(/people joined this month/),
    ).not.toBeInTheDocument();
  });

  it("keeps the old note when the field is missing", async () => {
    mockJoinedThisMonth(undefined);
    renderHero();

    expect(await screen.findByText(OLD_NOTE)).toBeInTheDocument();
    expect(
      screen.queryByText(/people joined this month/),
    ).not.toBeInTheDocument();
  });

  it("links a confirmed guest to the request page with the hero source", async () => {
    mockJoinedThisMonth(null);
    renderHero();

    expect(
      await screen.findByRole("link", { name: JOIN_LABEL }),
    ).toHaveAttribute("href", HERO_REQUEST_PATH);
  });

  it("shows the same join link while the session is checked", async () => {
    session.checking = true;
    mockJoinedThisMonth(null);
    renderHero();

    expect(
      await screen.findByRole("link", { name: JOIN_LABEL }),
    ).toHaveAttribute("href", HERO_REQUEST_PATH);
  });

  it("bakes the same join link while prerendering", async () => {
    prerender.isPrerendering = true;
    mockJoinedThisMonth(null);
    renderHero();

    expect(
      await screen.findByRole("link", { name: JOIN_LABEL }),
    ).toHaveAttribute("href", HERO_REQUEST_PATH);
  });

  it("points a guest's second button at the manifesto below", async () => {
    mockJoinedThisMonth(null);
    renderHero();

    expect(
      await screen.findByRole("link", { name: READ_ABOUT_LABEL }),
    ).toHaveAttribute("href", "#about");
    expect(
      screen.queryByRole("link", { name: "Explore members" }),
    ).not.toBeInTheDocument();
  });

  it("gives a signed-in member the feed and the directory", async () => {
    session.loggedIn = true;
    mockJoinedThisMonth(null);
    renderHero();

    expect(
      await screen.findByRole("link", { name: "Go to your feed" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: "Explore members" }),
    ).toHaveAttribute("href", routes.members);
    expect(
      screen.queryByRole("link", { name: JOIN_LABEL }),
    ).not.toBeInTheDocument();
    expect(
      screen.queryByRole("link", { name: READ_ABOUT_LABEL }),
    ).not.toBeInTheDocument();
  });
});

import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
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

// The hero shows the inline start only to a confirmed guest, and the test
// harness signs in a demo user, so the session is pinned to signed out.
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

  it("starts the request inline for a confirmed guest", async () => {
    mockJoinedThisMonth(null);
    renderHero();

    expect(
      await screen.findByLabelText("What should we call you?"),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Start my request" }),
    ).toBeInTheDocument();
  });

  it("holds the plain Ask to join button, with no form, while the session is checked", async () => {
    session.checking = true;
    mockJoinedThisMonth(null);
    renderHero();

    expect(
      await screen.findByRole("link", { name: "Ask to join" }),
    ).toBeInTheDocument();
    expect(
      screen.queryByLabelText("What should we call you?"),
    ).not.toBeInTheDocument();
  });

  it("bakes the plain Ask to join link, with no name field, while prerendering", async () => {
    prerender.isPrerendering = true;
    mockJoinedThisMonth(null);
    renderHero();

    expect(
      await screen.findByRole("link", { name: "Ask to join" }),
    ).toBeInTheDocument();
    expect(
      screen.queryByLabelText("What should we call you?"),
    ).not.toBeInTheDocument();
  });

  it("never shows the form to a signed-in member", async () => {
    session.loggedIn = true;
    mockJoinedThisMonth(null);
    renderHero();

    expect(
      await screen.findByRole("link", { name: "Go to your feed" }),
    ).toBeInTheDocument();
    expect(
      screen.queryByLabelText("What should we call you?"),
    ).not.toBeInTheDocument();
  });
});

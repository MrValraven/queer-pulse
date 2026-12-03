import type { ReactNode } from "react";
import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { awaitCatalog } from "../../../test/awaitCatalog";
import { TestProviders } from "../../../test/TestProviders";
import {
  DEMO_CINEMA_HOME,
  DEMO_CINEMA_OPEN_CALLS,
} from "../api/cinemaDemo.data";
import type {
  CinemaCollectionCard,
  CinemaHome,
  CinemaPick,
  CinemaTitleCard,
} from "../api/cinema.types";
import { findMoneyText } from "../testing/moneyText";

const homeState = vi.hoisted(() => ({
  data: null as CinemaHome | null,
}));

vi.mock("../api/useCinemaHome", () => ({
  useCinemaHome: () => ({
    data: homeState.data,
    error: null,
    isPending: false,
    isError: false,
    isRefetching: false,
    refetch: vi.fn(),
  }),
}));

// The shell chrome belongs to its own tests; the money check below is about
// the hub itself.
vi.mock("../CinemaShell", () => ({
  CinemaShell: ({ children }: { children: ReactNode }) => <>{children}</>,
}));

const { LiveCinemaHomePage } = await import("./LiveCinemaHomePage");

const BASE_CARD = DEMO_CINEMA_HOME.newArrivals[0] as CinemaTitleCard;

function cardOf(id: string, title: string): CinemaTitleCard {
  return {
    ...BASE_CARD,
    id,
    slug: id,
    title,
    directors: [],
    countries: [],
    captionLanguages: [],
    moods: [],
    myProgress: null,
  };
}

function pickOf(
  id: string,
  title: string,
  note: string | null,
  position: number,
): CinemaPick {
  return { title: cardOf(id, title), position, note, curator: null };
}

const COLLECTION: CinemaCollectionCard = {
  id: "collection-1",
  slug: "slow-nights",
  title: "Slow nights",
  tagline: "Films for a quiet evening",
  coverImageUrl: null,
  isShortsShelf: false,
  titleCount: 3,
  curators: [],
  publishedAt: "2026-05-02T09:00:00.000Z",
};

const FULL_HOME: CinemaHome = {
  week: { startsOn: "2026-06-08" },
  cover: pickOf("the-light", "The Light Between Us", "A gentle opener", 0),
  picks: [pickOf("harbour", "Harbour Songs", "Chosen for its patience", 1)],
  newArrivals: [cardOf("new-one", "Night Bus")],
  collections: [COLLECTION],
  shorts: [cardOf("tiny-one", "Small Hours")],
  openCalls: [],
  continueWatching: [],
};

const EMPTY_HOME: CinemaHome = {
  week: null,
  cover: null,
  picks: [],
  newArrivals: [],
  collections: [],
  shorts: [],
  openCalls: [],
  continueWatching: [],
};

async function renderHub(home: CinemaHome) {
  homeState.data = home;
  render(
    <TestProviders>
      <LiveCinemaHomePage />
    </TestProviders>,
  );
  await awaitCatalog("cinema");
}

describe("LiveCinemaHomePage", () => {
  it("renders the cover title and a pick note", async () => {
    await renderHub(FULL_HOME);
    expect(
      screen.getByRole("heading", { level: 2, name: "The Light Between Us" }),
    ).toBeInTheDocument();
    expect(screen.getByText("Chosen for its patience")).toBeInTheDocument();
    expect(screen.getByText("Slow nights")).toBeInTheDocument();
    expect(screen.getByText(/^Week of .*June/)).toBeInTheDocument();
  });

  it("links the cover to the watch page and the film page", async () => {
    await renderHub(FULL_HOME);
    expect(
      document.querySelector('a[href="/cinema/films/the-light/watch"]'),
    ).not.toBeNull();
    expect(
      document.querySelector('a[href="/cinema/films/the-light"]'),
    ).not.toBeNull();
  });

  it("shows the no programme text when there is no cover", async () => {
    await renderHub({ ...FULL_HOME, cover: null, week: null });
    expect(
      screen.getByText("This week's programme is being put together"),
    ).toBeInTheDocument();
    expect(screen.getByText("Night Bus")).toBeInTheDocument();
  });

  it("shows the empty state when nothing is up yet", async () => {
    await renderHub(EMPTY_HOME);
    expect(screen.getByText("No films are up yet")).toBeInTheDocument();
    expect(
      screen.queryByText("This week's programme is being put together"),
    ).toBeNull();
  });

  it("renders no money and no membership link", async () => {
    // The demo home lists only its one open call, so the two calls this
    // sentence counts are both demo calls marked open.
    await renderHub({
      ...FULL_HOME,
      openCalls: DEMO_CINEMA_OPEN_CALLS.slice(0, 2).map((call) => ({
        ...call,
        isOpen: true,
      })),
    });
    expect(findMoneyText(document.body.textContent ?? "")).toBeNull();
    expect(document.querySelector('a[href="/cinema/membership"]')).toBeNull();
    expect(
      screen.getByText("2 calls are open for submissions right now."),
    ).toBeInTheDocument();
  });
});

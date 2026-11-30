import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { awaitCatalog } from "../../../test/awaitCatalog";
import { TestProviders } from "../../../test/TestProviders";
import { DEMO_CINEMA_HOME } from "../api/cinemaDemo.data";
import type {
  CinemaCollectionCard,
  CinemaMadeHere,
  CinemaTitleCard,
} from "../api/cinema.types";
import {
  toTitlesSearchParams,
  type CinemaBrowseQuery,
} from "../api/cinemaBrowseQuery";
import { findMoneyText } from "../testing/moneyText";

const madeHereState = vi.hoisted(() => ({
  data: null as CinemaMadeHere | null,
}));
const titlesState = vi.hoisted(() => ({
  items: [] as unknown[],
  queries: [] as unknown[],
  facetKinds: [] as unknown[],
}));

vi.mock("../api/useCinemaMadeHere", () => ({
  useCinemaMadeHere: () => ({
    data: madeHereState.data,
    error: null,
    isPending: false,
    isError: false,
    isRefetching: false,
    refetch: vi.fn(),
  }),
}));

vi.mock("../api/useCinemaBrowse", () => ({
  useCinemaTitlesInfinite: (query: unknown) => {
    titlesState.queries.push(query);
    return {
      data: {
        pages: [
          {
            items: titlesState.items,
            page: 1,
            pageSize: 24,
            total: titlesState.items.length,
          },
        ],
        pageParams: [1],
      },
      error: null,
      isPending: false,
      isError: false,
      isRefetching: false,
      isFetchNextPageError: false,
      isFetchingNextPage: false,
      isPlaceholderData: false,
      hasNextPage: false,
      fetchNextPage: vi.fn(),
      refetch: vi.fn(),
    };
  },
  useCinemaFacets: (kind: unknown) => {
    titlesState.facetKinds.push(kind);
    return { data: undefined };
  },
}));

// The shell chrome belongs to its own tests; the money check below is about
// the Made here page itself.
vi.mock("../CinemaShell", () => ({
  CinemaShell: ({ children }: { children: React.ReactNode }) => <>{children}</>,
}));

const { LiveCinemaMadeHerePage } = await import("./LiveCinemaMadeHerePage");

const BASE_CARD = DEMO_CINEMA_HOME.shorts[0] as CinemaTitleCard;

function shortOf(id: string, title: string): CinemaTitleCard {
  return {
    ...BASE_CARD,
    id,
    slug: id,
    title,
    kind: "short",
    directors: [],
    countries: [],
    captionLanguages: ["en"],
    moods: [],
    myProgress: null,
  };
}

const SHELF_COLLECTION: CinemaCollectionCard = {
  id: "shelf-1",
  slug: "small-hours",
  title: "Small hours",
  tagline: "Shorts for the late shift",
  coverImageUrl: null,
  isShortsShelf: true,
  titleCount: 2,
  curators: [],
  publishedAt: "2026-05-02T09:00:00.000Z",
};

const MADE_HERE: CinemaMadeHere = {
  shelves: [
    {
      collection: SHELF_COLLECTION,
      titles: [
        shortOf("night-bus", "Night Bus"),
        shortOf("laundry", "Laundry"),
      ],
    },
  ],
  makers: [],
  continueWatching: [],
};

async function renderPage(data: CinemaMadeHere) {
  madeHereState.data = data;
  titlesState.items = [shortOf("catalogue-one", "Catalogue One")];
  render(
    <TestProviders>
      <LiveCinemaMadeHerePage />
    </TestProviders>,
  );
  await awaitCatalog("cinema");
}

describe("LiveCinemaMadeHerePage", () => {
  beforeEach(() => {
    titlesState.queries = [];
    titlesState.facetKinds = [];
  });

  it("asks the catalogue for shorts only", async () => {
    await renderPage(MADE_HERE);
    const lastQuery = titlesState.queries.at(-1) as CinemaBrowseQuery;
    expect(lastQuery.kind).toBe("short");
    expect(toTitlesSearchParams(lastQuery, 1, 24).get("kind")).toBe("short");
    expect(titlesState.facetKinds.at(-1)).toBe("short");
  });

  it("renders a shelf with its titles and a link to its collection", async () => {
    await renderPage(MADE_HERE);
    expect(screen.getByText("Small hours")).toBeInTheDocument();
    expect(screen.getByText("Shorts for the late shift")).toBeInTheDocument();
    expect(screen.getByText("Night Bus")).toBeInTheDocument();
    expect(screen.getByText("Laundry")).toBeInTheDocument();
    expect(screen.getByText("Catalogue One")).toBeInTheDocument();
    expect(
      document.querySelector('a[href="/cinema/collections/small-hours"]'),
    ).not.toBeNull();
    expect(
      document.querySelector('a[href="/cinema/films/night-bus"]'),
    ).not.toBeNull();
  });

  it("leaves out a shelf with no visible short", async () => {
    await renderPage({
      ...MADE_HERE,
      shelves: [{ collection: SHELF_COLLECTION, titles: [] }],
    });
    expect(screen.queryByText("Small hours")).toBeNull();
  });

  it("renders no free badge", async () => {
    await renderPage(MADE_HERE);
    expect(document.querySelector('[class*="scFree"]')).toBeNull();
  });

  it("renders no money", async () => {
    await renderPage(MADE_HERE);
    expect(findMoneyText(document.body.textContent ?? "")).toBeNull();
  });
});

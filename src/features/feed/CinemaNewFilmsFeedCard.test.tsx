import { render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { TestProviders } from "../../test/TestProviders";
import type { CinemaTitleCard } from "../cinema/api/cinema.types";
import type { FeedItem } from "./api/feed.api";
import { muteFeedSource } from "./api/feedMutes.api";
import { CinemaNewFilmsFeedCard } from "./CinemaNewFilmsFeedCard";
import { MoreMenu } from "./FeedModeration";

const mocks = vi.hoisted(() => ({
  hasAccess: true,
}));

/** Keys come back as themselves, followed by any values, so a test can read
 *  both which line rendered and what it was given. */
vi.mock("../../shared/i18n/useTranslation", () => ({
  useTranslation: () => ({
    language: "en",
    setLanguage: () => undefined,
    translateIn: () => undefined,
    t: (key: string, values?: Record<string, unknown>) =>
      values ? [key, ...Object.values(values).map(String)].join(" ") : key,
  }),
}));
vi.mock("../../app/providers/DemoModeProvider", async (importOriginal) => ({
  ...(await importOriginal<
    typeof import("../../app/providers/DemoModeProvider")
  >()),
  useDemoMode: () => ({ demoMode: false }),
}));
vi.mock("../cinema/api/useCinemaAccess", async (importOriginal) => ({
  ...(await importOriginal<typeof import("../cinema/api/useCinemaAccess")>()),
  useCinemaAccess: () => ({ hasAccess: mocks.hasAccess }),
}));
vi.mock("./api/feedMutes.api", async (importOriginal) => ({
  ...(await importOriginal<typeof import("./api/feedMutes.api")>()),
  getFeedMutes: vi.fn(() => Promise.resolve([])),
  muteFeedSource: vi.fn(() => Promise.resolve({ muted: true })),
  unmuteFeedSource: vi.fn(() => Promise.resolve({ muted: false })),
}));

function mockCinemaAccess({ hasAccess }: { hasAccess: boolean }) {
  mocks.hasAccess = hasAccess;
}

const CARD_FIXTURE: CinemaTitleCard = {
  id: "title-1",
  slug: "the-light-between-rooms",
  kind: "film",
  title: "The light between rooms",
  format: "documentary",
  year: 2025,
  countries: ["PT"],
  durationSeconds: 5520,
  coverImageUrl: null,
  directors: [],
  captionLanguages: ["en"],
  moods: [],
  publishedAt: "2026-12-02T10:00:00.000Z",
  myProgress: null,
};

const film = (slug: string): CinemaTitleCard => ({
  ...CARD_FIXTURE,
  id: slug,
  slug,
  title: `Film ${slug}`,
});

function cinemaItem(films: CinemaTitleCard[], filmCount: number): FeedItem {
  return {
    id: films[0]?.id ?? "title-0",
    type: "cinema_new_films",
    createdAt: "2026-12-02T10:00:00.000Z",
    title: "",
    summary: "",
    link: "/cinema",
    actor: null,
    source: {
      kind: "cinema",
      id: "00000000-0000-0000-0000-000000000000",
      name: "New on Cinema",
      parentName: null,
    },
    cinemaNewFilms: { day: "2026-12-02", filmCount, films },
  };
}

function renderCard(item: FeedItem) {
  return render(
    <TestProviders>
      <CinemaNewFilmsFeedCard item={item} />
    </TestProviders>,
  );
}

beforeEach(() => {
  mockCinemaAccess({ hasAccess: true });
  vi.mocked(muteFeedSource).mockClear();
});

describe("CinemaNewFilmsFeedCard", () => {
  it("shows one film with a Watch link", () => {
    renderCard(cinemaItem([film("a")], 1));
    expect(screen.getByText("Film a")).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: "feed:cinema.watchCta" }),
    ).toHaveAttribute("href", "/cinema/films/a");
  });

  it("shows the day's count and a link per poster", () => {
    renderCard(cinemaItem([film("a"), film("b"), film("c")], 3));
    expect(screen.getByText("feed:cinema.groupTitle 3")).toBeInTheDocument();
    const posterLinks = screen.getAllByRole("link", {
      name: /^feed:cinema\.posterLink /,
    });
    expect(posterLinks).toHaveLength(3);
    expect(posterLinks[0]).toHaveAttribute("href", "/cinema/films/a");
    expect(
      screen.getByRole("link", { name: "feed:cinema.seeAllCta" }),
    ).toHaveAttribute("href", "/cinema");
  });

  it("renders the single card when a group dropped to one film", () => {
    renderCard(cinemaItem([film("a")], 3));
    expect(
      screen.getByRole("link", { name: "feed:cinema.watchCta" }),
    ).toHaveAttribute("href", "/cinema/films/a");
    expect(screen.queryByText(/feed:cinema\.groupTitle/)).toBeNull();
  });

  it("renders nothing for a member whose grant is gone", () => {
    mockCinemaAccess({ hasAccess: false });
    const { container } = renderCard(cinemaItem([film("a"), film("b")], 2));
    expect(container.querySelector("article")).toBeNull();
    expect(screen.queryByText(/Film a/)).toBeNull();
  });

  it("offers Hide new films and mutes Cinema as a whole", async () => {
    const user = userEvent.setup();
    renderCard(cinemaItem([film("a")], 1));
    await user.click(
      screen.getByRole("button", { name: "feed:moderation.postOptionsAria" }),
    );
    const menu = screen.getByRole("menu");
    // No person stands behind the card, so the menu holds only the mute.
    expect(within(menu).getAllByRole("menuitem")).toHaveLength(1);
    await user.click(
      within(menu).getByRole("menuitem", { name: "feed:cinema.muteCta" }),
    );
    await waitFor(() =>
      expect(muteFeedSource).toHaveBeenCalledWith(
        "cinema",
        "00000000-0000-0000-0000-000000000000",
      ),
    );
  });

  it("keeps every other card's menu label", async () => {
    const user = userEvent.setup();
    render(
      <TestProviders>
        <MoreMenu
          authorName="Rui Cardoso"
          slug="rui-cardoso"
          muteTarget={{
            sourceKind: "community",
            sourceId: "community-1",
            name: "Book lovers",
          }}
        />
      </TestProviders>,
    );
    await user.click(
      screen.getByRole("button", { name: "feed:moderation.postOptionsAria" }),
    );
    expect(
      screen.getByRole("menuitem", { name: "feed:mute.showLess Book lovers" }),
    ).toBeInTheDocument();
    expect(
      screen.queryByRole("menuitem", { name: "feed:cinema.muteCta" }),
    ).toBeNull();
  });
});

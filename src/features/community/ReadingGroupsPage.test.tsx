import { useEffect } from "react";
import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { MotionProvider } from "../../app/providers/MotionProvider";
import { useCommunityMembership } from "../../app/providers/useCommunityMembership";
import { TestProviders } from "../../test/TestProviders";
import { awaitCatalog } from "../../test/awaitCatalog";
import type {
  CommunitiesPage,
  CommunityCardDTO,
} from "../communities/api/communities.api";
import {
  createCommunityRecord,
  resetCreatedCommunities,
} from "../communities/startCommunity/createdCommunities.store";
import {
  emptyDraft,
  ownerStewardFrom,
} from "../communities/startCommunity/useCommunityForm";
import { ReadingGroupsPage } from "./ReadingGroupsPage";

/**
 * Demo by default. The count case flips `modeState.isDemoModeOn` to live,
 * where `getCommunities` and `getMyCommunities` are mocked so nothing
 * reaches the network. The gate modal has its own suite, so here it is a
 * stand-in dialog that names the slug and host kind it was mounted with.
 */

const modeState = vi.hoisted(() => ({ isDemoModeOn: true }));
const getCommunitiesMock = vi.hoisted(() => vi.fn());
const getMyCommunitiesMock = vi.hoisted(() => vi.fn());

vi.mock("../../app/providers/DemoModeProvider", async (importOriginal) => ({
  ...(await importOriginal<object>()),
  useDemoMode: () => ({
    demoMode: modeState.isDemoModeOn,
    setDemoMode: vi.fn(),
  }),
}));
vi.mock("../communities/api/communities.api", async (importOriginal) => ({
  ...(await importOriginal<object>()),
  getCommunities: getCommunitiesMock,
  getMyCommunities: getMyCommunitiesMock,
}));
vi.mock("../communities/CommunityGateModal", () => ({
  CommunityGateModal: ({
    slug,
    hostKind,
  }: {
    slug: string;
    hostKind: string;
  }) => <div role="dialog" aria-label={`Gate ${slug} ${hostKind}`} />,
}));

function bookClubCard(index: number): CommunityCardDTO {
  return {
    slug: `club-${index}`,
    name: `Club ${index}`,
    type: "social",
    tagline: "We read together",
    accessTier: "request",
    ref: `QP-C-${index}`,
    memberCount: 4,
    activeThisWeek: 0,
    postsThisWeek: 0,
    myRole: null,
    coverImageUrl: null,
    kind: "book_club",
  };
}

/** Founds the club as its owner, the way the book club form's demo branch
 *  does, so the demo membership store holds it. */
function OwnedBookClubSeed({ slug }: { slug: string }) {
  const { createOwned } = useCommunityMembership();
  useEffect(() => {
    createOwned(slug);
  }, [createOwned, slug]);
  return null;
}

async function renderPage(url = "/book-clubs", seededSlug?: string) {
  render(
    <TestProviders initialEntries={[url]}>
      <MotionProvider>
        {seededSlug && <OwnedBookClubSeed slug={seededSlug} />}
        <ReadingGroupsPage />
      </MotionProvider>
    </TestProviders>,
  );
  await awaitCatalog("community");
}

describe("ReadingGroupsPage", () => {
  beforeEach(() => {
    modeState.isDemoModeOn = true;
    resetCreatedCommunities();
    getCommunitiesMock.mockReset();
    getMyCommunitiesMock.mockReset();
    getMyCommunitiesMock.mockResolvedValue([]);
  });

  it("shows the start strip where the proposal form was", async () => {
    await renderPage();

    const startLink = await screen.findByRole("link", {
      name: "Start a book club",
    });
    expect(startLink).toHaveAttribute("href", "/book-clubs/new");
    expect(screen.queryByText(/List my group/)).toBeNull();
  });

  it("shows your book clubs above the directory", async () => {
    const record = createCommunityRecord(
      {
        ...emptyDraft(ownerStewardFrom(null)),
        name: "Lisbon Readers",
        handle: "lisbon-readers",
      },
      "me",
      "book_club",
    );
    await renderPage("/book-clubs", record.slug);

    const band = await screen.findByRole("region", {
      name: "Your book clubs",
    });
    const clubLink = await screen.findByRole("link", {
      name: "Lisbon Readers",
    });
    expect(band).toContainElement(clubLink);
    expect(clubLink).toHaveAttribute("href", `/book-club/${record.slug}`);
  });

  it("counts book clubs in the filter bar", async () => {
    modeState.isDemoModeOn = false;
    const page: CommunitiesPage = {
      items: [bookClubCard(1), bookClubCard(2), bookClubCard(3)],
      total: 3,
      page: 1,
      pageSize: 20,
    };
    getCommunitiesMock.mockResolvedValue(page);
    await renderPage();

    // The count is a RollingNumber, whose zero-size copy carries the digit,
    // so the line is matched on the innermost element holding all of it.
    const isCountLine = (element: Element | null) =>
      /^\s*3\s*book clubs\s*$/.test(element?.textContent ?? "");
    expect(
      await screen.findByText(
        (_content, element) =>
          isCountLine(element) &&
          Array.from(element?.children ?? []).every(
            (child) => !isCountLine(child),
          ),
      ),
    ).toBeInTheDocument();
  });

  it("mounts the gate modal from ?gate=", async () => {
    await renderPage("/book-clubs?gate=x");

    expect(
      await screen.findByRole("dialog", { name: "Gate x book_club" }),
    ).toBeInTheDocument();
  });
});

import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { TestProviders } from "../../test/TestProviders";
import type { Thread } from "./forum.data";
import { ThreadStateNotice } from "./ThreadStateNotice";

/**
 * ENG-770 (decision 8): a thread its community's archive holds waits for an
 * unarchive, before and after its own date, so the author reads a held notice
 * that says so and that they can delete it. A thread scheduled in a live
 * community keeps its "goes live {date}" notice.
 */

const DAY_MS = 24 * 60 * 60 * 1000;
const HELD_TITLE = /on hold|unpublished\.heldTitle/i;
const HELD_BODY = /unarchived.*delete|unpublished\.heldBody/i;
const MODERATOR_HELD_BODY = /unarchived|unpublished\.moderatorHeldBody/i;
const SCHEDULED_BODY = /goes live|unpublished\.scheduledBody/i;

function makeThread(overrides: Partial<Thread> = {}): Thread {
  return {
    id: 7,
    slug: "picnic-in-the-park",
    category: "general",
    title: "Picnic in the park",
    excerpt: "",
    author: {
      initials: "RV",
      name: "Rita Valente",
      background: "var(--plum)",
      color: "var(--cream)",
      slug: "rita",
    },
    posted: "2h",
    upvotes: 0,
    comments: 0,
    tags: [],
    body: [],
    replies: [],
    canEditTitle: true,
    isPublished: false,
    reviewState: null,
    ...overrides,
  };
}

function renderNotice(thread: Thread) {
  return render(
    <TestProviders>
      <ThreadStateNotice thread={thread} />
    </TestProviders>,
  );
}

describe("ThreadStateNotice for a thread the archive holds (ENG-770)", () => {
  it.each([
    ["whose time has passed", -2 * DAY_MS],
    ["whose time is still ahead", DAY_MS],
  ])(
    "tells the author a held thread %s that it waits for an unarchive",
    async (_label, offsetMs) => {
      renderNotice(
        makeThread({
          isHeldByArchive: true,
          publishedAt: new Date(Date.now() + offsetMs).toISOString(),
        }),
      );

      expect(await screen.findByText(HELD_TITLE)).toBeInTheDocument();
      expect(screen.getByText(HELD_BODY)).toBeInTheDocument();
      expect(screen.queryByText(SCHEDULED_BODY)).toBeNull();
    },
  );

  it("tells a moderator viewer the thread is held", async () => {
    renderNotice(
      makeThread({
        isHeldByArchive: true,
        canEditTitle: false,
        canLock: true,
        publishedAt: new Date(Date.now() + DAY_MS).toISOString(),
      }),
    );

    expect(await screen.findByText(HELD_TITLE)).toBeInTheDocument();
    expect(screen.getByText(MODERATOR_HELD_BODY)).toBeInTheDocument();
    expect(screen.queryByText(SCHEDULED_BODY)).toBeNull();
  });

  it("keeps the scheduled notice for a thread in a live community", async () => {
    renderNotice(
      makeThread({
        isHeldByArchive: false,
        publishedAt: new Date(Date.now() + DAY_MS).toISOString(),
      }),
    );

    expect(await screen.findByText(SCHEDULED_BODY)).toBeInTheDocument();
    expect(screen.queryByText(HELD_TITLE)).toBeNull();
  });

  it("shows nothing on a published thread", () => {
    const { container } = renderNotice(makeThread({ isPublished: true }));

    expect(container.querySelector('[class*="stateNotice"]')).toBeNull();
  });
});

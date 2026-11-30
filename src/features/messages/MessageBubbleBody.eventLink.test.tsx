import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { TestProviders } from "../../test/TestProviders";
import { gatheringDetails, type GatheringDetail } from "../gatherings/data";
import { gatheringPath } from "../gatherings/gatheringPaths";
import type { ChatMessage } from "./data";
import { MessageBubbleBody } from "./MessageBubbleBody";

// The real `useMessageLinkCard` runs here (demo mode, through TestProviders'
// DemoModeProvider and query client), so the event resolves from the mock
// registry. The OpenGraph hook is spied on to prove an event link skips it.
const useLinkPreview = vi.fn((url: string | null) => {
  void url;
  return { data: undefined, isLoading: false };
});
vi.mock("./api/useLinkPreview", () => ({
  useLinkPreview: (url: string | null) => useLinkPreview(url),
  hasPreviewContent: () => false,
}));

const labelIds = { sender: "s", content: "c", caption: "cap", details: "d" };

/** A demo event by slug; throws so a renamed fixture fails loudly. */
function requireFixture(slug: string): GatheringDetail {
  const fixture = gatheringDetails[slug];
  if (!fixture) throw new Error(`Missing demo gathering fixture: ${slug}`);
  return fixture;
}

function eventUrlFor(path: string): string {
  return `${window.location.origin}${path}`;
}

function renderBubble(text: string) {
  const message: ChatMessage = { id: "m1", from: "them", text, time: "10:00" };
  return render(
    <TestProviders>
      <MessageBubbleBody
        message={message}
        index={0}
        lastIndex={0}
        isSent={false}
        isLast
        senderName="Priya"
        metaStatus={null}
        labelIds={labelIds}
      />
    </TestProviders>,
  );
}

beforeEach(() => useLinkPreview.mockClear());

describe("a message carrying a QueerPulse event link", () => {
  it("renders the event card with the note as its caption", async () => {
    const fixture = requireFixture("supper-club-12");
    const eventUrl = eventUrlFor(gatheringPath(fixture.slug));
    const { container } = renderBubble(`come along\n${eventUrl}`);

    // The place line lives on the card alone.
    expect(await screen.findByText(fixture.hood)).toBeInTheDocument();
    expect(screen.getByText(/come along/)).toBeInTheDocument();
    // The caption swaps the raw URL for an in-app link named after the event.
    expect(container.querySelector(`a[href="${eventUrl}"]`)).toBeNull();
    const eventLinks = container.querySelectorAll(
      `a[href="${gatheringPath(fixture.slug)}"]`,
    );
    expect(eventLinks.length).toBe(2);
    expect(useLinkPreview).not.toHaveBeenCalledWith(eventUrl);
  });

  it("renders the neutral card for an event the reader can't see", async () => {
    const eventUrl = eventUrlFor("/gatherings/no-such-event");
    const { container } = renderBubble(`come along\n${eventUrl}`);

    expect(
      await screen.findByText(
        "You can't open this event. It may be private, or it may have been removed.",
      ),
    ).toBeInTheDocument();
    expect(screen.getByText(/come along/)).toBeInTheDocument();
    // Both links use the in-app path built from the param.
    expect(container.querySelector(`a[href="${eventUrl}"]`)).toBeNull();
    expect(
      container.querySelectorAll('a[href="/gatherings/no-such-event"]').length,
    ).toBe(2);
    // The demo registry's fallback event never shows as the linked one.
    expect(container.querySelector("time")).toBeNull();
    expect(container.querySelector("img")).toBeNull();
  });

  it("hides a link-only message's text once the event settles", async () => {
    const fixture = requireFixture("supper-club-12");
    const eventUrl = eventUrlFor(gatheringPath(fixture.slug));
    const { container } = renderBubble(eventUrl);

    expect(await screen.findByText(fixture.hood)).toBeInTheDocument();
    // The text stays only as the bubble label's hidden source.
    expect(container.querySelector("#c")).toHaveAttribute("hidden");
    expect(container.querySelector(`a[href="${eventUrl}"]`)).toBeNull();
  });
});

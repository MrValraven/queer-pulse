import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { TestProviders } from "../../test/TestProviders";
import type { ChatMessage } from "./data";
import { MessageBubbleBody } from "./MessageBubbleBody";

const useLinkPreview = vi.fn((url: string | null) => {
  void url;
  return { data: undefined, isLoading: false };
});
vi.mock("./api/useLinkPreview", () => ({
  useLinkPreview: (url: string | null) => useLinkPreview(url),
  hasPreviewContent: () => false,
}));
vi.mock("../cinema/share/LazyCinemaShareCard", () => ({
  LazyCinemaShareCard: ({
    target,
    surface,
  }: {
    target: { kind: string; slug: string };
    surface: string;
  }) => <div data-testid="cinema-card">{`${target.kind}:${surface}`}</div>,
}));

const URL = "https://queerpulse.com/cinema/films/salt-water";
const labelIds = { sender: "s", content: "c", caption: "cap", details: "d" };

beforeEach(() => useLinkPreview.mockClear());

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

describe("a message carrying a Cinema film link", () => {
  it("shows the card with the note as caption and no URL", () => {
    renderBubble(`tonight\n${URL}`);
    expect(screen.getByTestId("cinema-card")).toHaveTextContent("film:chat");
    expect(screen.getByText("tonight")).toBeInTheDocument();
    expect(screen.queryByText(/salt-water/)).toBeNull();
    expect(useLinkPreview).not.toHaveBeenCalledWith(URL);
  });

  it("renders the card alone for a link-only share", () => {
    renderBubble(URL);
    expect(screen.getByTestId("cinema-card")).toBeInTheDocument();
    expect(screen.queryByText(/salt-water/)).toBeNull();
  });

  it("keeps a non-film Cinema link as plain text", () => {
    renderBubble("https://queerpulse.com/cinema/browse");
    expect(screen.queryByTestId("cinema-card")).toBeNull();
    expect(screen.getByRole("link")).toBeInTheDocument();
    expect(useLinkPreview).not.toHaveBeenCalledWith(
      "https://queerpulse.com/cinema/browse",
    );
  });
});

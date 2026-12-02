import { renderHook } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { cinemaLinkInQuoteSnippet } from "./internalLinkTargets";
import {
  studioSharePreviewText,
  studioSnippetPreviewText,
} from "./studioSharePreview";
import { useMessageLinkCard } from "./api/useMessageLinkCard";
import { useTextBubbleLinkCard } from "./useTextBubbleLinkCard";

const getLinkPreview = vi.fn((url: string | null) => {
  void url;
  return { data: undefined, isLoading: false };
});
vi.mock("./api/useLinkPreview", () => ({
  useLinkPreview: (url: string | null) => getLinkPreview(url),
  hasPreviewContent: () => false,
}));
vi.mock("../marketing/api/useDirectory", () => ({
  useDirectoryPlace: () => ({ place: undefined, isLoading: false }),
}));
vi.mock("../../app/providers/DemoModeProvider", () => ({
  useDemoMode: () => ({ demoMode: true }),
}));
vi.mock("../gatherings/api/useEvent", () => ({
  useEvent: () => ({ isLoading: false, isError: false, data: undefined }),
}));
vi.mock("../../shared/i18n/useTranslation", () => ({
  useTranslation: () => ({ t: (key: string) => key }),
}));

const FILM_URL = "https://queerpulse.com/cinema/films/salt-water";
const TRACK_URL =
  "https://queerpulse.com/studio/track?id=3f2b8c1e-4d5a-4b6c-8e9f-0a1b2c3d4e5f";

beforeEach(() => getLinkPreview.mockClear());

describe("useMessageLinkCard for Cinema links", () => {
  it("never sends an own Cinema URL to the link preview", () => {
    const browseUrl = "https://queerpulse.com/cinema/browse?q=x";
    const { result } = renderHook(() => useMessageLinkCard(browseUrl));
    expect(getLinkPreview).not.toHaveBeenCalledWith(browseUrl);
    expect(result.current.cinemaTarget).toBeNull();
    expect(result.current.hasContent).toBe(false);
    expect(result.current.isLoading).toBe(false);
  });

  it("hands a film link to the Cinema card", () => {
    const { result } = renderHook(() => useMessageLinkCard(FILM_URL));
    expect(result.current.cinemaTarget).toEqual({
      kind: "film",
      slug: "salt-water",
    });
    expect(result.current.hasContent).toBe(true);
    expect(result.current.isLoading).toBe(false);
    expect(getLinkPreview).not.toHaveBeenCalledWith(FILM_URL);
  });

  it("still unfurls another site", () => {
    renderHook(() => useMessageLinkCard("https://example.com/cinema/films/x"));
    expect(getLinkPreview).toHaveBeenCalledWith(
      "https://example.com/cinema/films/x",
    );
  });
});

describe("useTextBubbleLinkCard for Cinema links", () => {
  function renderBubbleCard(text: string, isPendingConnection = false) {
    return renderHook(() =>
      useTextBubbleLinkCard({ text, isSent: false, isPendingConnection }),
    ).result.current;
  }

  it("lets a Studio link win the card slot", () => {
    const card = renderBubbleCard(`${FILM_URL} and ${TRACK_URL}`);
    expect(card.studioMatch).not.toBeNull();
    expect(card.cinemaMatch).toBeNull();
    expect(card.cardUrl).toBe(TRACK_URL);
  });

  it("matches a film link and drops a link-only text once it settles", () => {
    const card = renderBubbleCard(FILM_URL);
    expect(card.cinemaMatch?.target).toEqual({
      kind: "film",
      slug: "salt-water",
    });
    expect(card.cardUrl).toBe(FILM_URL);
    expect(card.shouldRenderText).toBe(false);
  });

  it("keeps the note's text when the film link has a note", () => {
    expect(renderBubbleCard(`tonight ${FILM_URL}`).shouldRenderText).toBe(true);
  });

  it("gives a stranger's Cinema link its card", () => {
    expect(renderBubbleCard(FILM_URL, true).cardUrl).toBe(FILM_URL);
  });

  it("still withholds a stranger's external link", () => {
    expect(renderBubbleCard("https://example.com/a", true).cardUrl).toBeNull();
  });
});

describe("Cinema links in previews and reply quotes", () => {
  it("reads a Cinema link as its label in previews and reply quotes", () => {
    expect(studioSharePreviewText("tonight /cinema/films/salt-water")).toBe(
      "tonight · Cinema film",
    );
    expect(
      studioSnippetPreviewText(
        "tonight https://queerpulse.com/cinema/films/salt-w",
      ),
    ).toBe("tonight · Cinema film");
    expect(studioSharePreviewText("plain words")).toBe("plain words");
    expect(cinemaLinkInQuoteSnippet("see /cinema/films/salt-water")).toBe(true);
  });

  it("reads a link cut inside /cinema/films/ as the label", () => {
    const cutSnippet = "tonight https://queerpulse.com/cinema/films/";
    expect(cinemaLinkInQuoteSnippet(cutSnippet)).toBe(true);
    expect(studioSnippetPreviewText(cutSnippet)).toBe("tonight · Cinema film");
  });

  it("leaves other text and other origins alone", () => {
    expect(cinemaLinkInQuoteSnippet("see /cinema/browse")).toBe(false);
    expect(
      cinemaLinkInQuoteSnippet("see https://example.com/cinema/films/"),
    ).toBe(false);
    expect(cinemaLinkInQuoteSnippet("no link here")).toBe(false);
    expect(studioSnippetPreviewText("no link here")).toBe("no link here");
  });
});

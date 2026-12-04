import { describe, expect, it } from "vitest";
import { firstLinkIn } from "./api/useForumLinkPreview";
import { forumPostLink } from "./forumPostLink";

const TRACK_ID = "3f0c2a52-8d1e-4c6b-9a57-2b7f1e9d4c10";
const TRACK_URL = `https://queerpulse.com/studio/track?id=${TRACK_ID}`;
const FILM_URL = "https://queerpulse.com/cinema/films/salt-water";

describe("forumPostLink", () => {
  it("turns a Studio link paragraph into the card and drops it from the text", () => {
    const link = forumPostLink(["Diogo you'll want this one", TRACK_URL]);
    expect(link.cardLink).toMatchObject({
      kind: "studio",
      target: { kind: "track", id: TRACK_ID },
    });
    expect(link.visibleText).toBe("Diogo you'll want this one");
    expect(link.previewUrl).toBeNull();
  });

  it("keeps the OpenGraph card for an external link", () => {
    const link = forumPostLink(["gig list https://example.org/gigs"]);
    expect(link.cardLink).toBeNull();
    expect(link.previewUrl).toBe("https://example.org/gigs");
    expect(link.visibleText).toBe("gig list https://example.org/gigs");
  });

  it("shows one card, the Studio one, when a post has both links", () => {
    const link = forumPostLink([
      "gig list https://example.org/gigs",
      `and the song ${TRACK_URL}`,
    ]);
    expect(link.cardLink).toMatchObject({ target: { id: TRACK_ID } });
    expect(link.previewUrl).toBeNull();
  });

  it("keeps a markdown-labelled Studio link in the text", () => {
    const paragraph = `listen to [the track](${TRACK_URL}) tonight`;
    const link = forumPostLink([paragraph]);
    expect(link.visibleText).toBe(paragraph);
    expect(link.cardLink).toMatchObject({ target: { id: TRACK_ID } });
  });

  it("turns a film link paragraph into the film card and drops it from the text", () => {
    const link = forumPostLink(["watch this one", FILM_URL]);
    expect(link.cardLink).toEqual({
      kind: "cinema",
      target: { kind: "film", slug: "salt-water" },
      url: FILM_URL,
    });
    expect(link.visibleText).toBe("watch this one");
    expect(link.previewUrl).toBeNull();
  });

  it("gives the film card over the OpenGraph card", () => {
    const link = forumPostLink([
      "gig list https://example.org/gigs",
      `and the film ${FILM_URL}`,
    ]);
    expect(link.cardLink?.kind).toBe("cinema");
    expect(link.previewUrl).toBeNull();
  });

  it("shows one card, the Studio one, when a post has a Studio and a film link", () => {
    const link = forumPostLink([`watch ${FILM_URL}`, `then hear ${TRACK_URL}`]);
    expect(link.cardLink?.kind).toBe("studio");
    expect(link.visibleText).toContain(FILM_URL);
  });
});

describe("firstLinkIn", () => {
  it("never picks a Studio URL for the link preview", () => {
    expect(firstLinkIn([TRACK_URL])).toBeNull();
    expect(
      firstLinkIn([`song ${TRACK_URL} and gigs https://example.org/gigs.`]),
    ).toBe("https://example.org/gigs");
  });

  it("never picks a film URL for the link preview", () => {
    expect(firstLinkIn([FILM_URL])).toBeNull();
    expect(
      firstLinkIn([`film ${FILM_URL} and gigs https://example.org/gigs`]),
    ).toBe("https://example.org/gigs");
  });

  it("passes over a Studio preview link and an artist page", () => {
    expect(
      firstLinkIn(["https://queerpulse.com/studio/preview/secret-token-123"]),
    ).toBeNull();
    expect(
      firstLinkIn([`https://queerpulse.com/studio/artist?id=${TRACK_ID}`]),
    ).toBeNull();
  });
});

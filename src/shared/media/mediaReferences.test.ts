import { describe, expect, it } from "vitest";
import {
  mediaReferenceHref,
  mediaReferenceLabelKey,
  type MediaReference,
} from "./mediaReferences";

function referenceOf(
  type: MediaReference["type"],
  entityId: string,
): MediaReference {
  return { type, entityId, label: "Quiz", slug: "" };
}

describe("mediaReferenceHref", () => {
  it("links a template question image to its template page", () => {
    expect(
      mediaReferenceHref(referenceOf("quizshow-template-question", "t-1")),
    ).toBe("/admin/quizshow/templates/t-1");
  });

  it("keeps a game question image on the game page", () => {
    expect(
      mediaReferenceHref(referenceOf("quizshow-game-question", "g-1")),
    ).toBe("/play/games/g-1");
  });
});

describe("mediaReferenceHref for community-backed references", () => {
  it("links a book club cover reference under /book-club", () => {
    expect(
      mediaReferenceHref({
        type: "community-cover",
        entityId: "c-1",
        label: "Sapphic Readers",
        slug: "sapphic-readers",
        communityKind: "book_club",
      }),
    ).toBe("/book-club/sapphic-readers");
  });

  it("links a book club card crest under /book-club", () => {
    expect(
      mediaReferenceHref({
        type: "card-crest",
        entityId: "c-1",
        label: "Sapphic Readers",
        slug: "sapphic-readers",
        communityKind: "book_club",
      }),
    ).toBe("/book-club/sapphic-readers");
  });

  it("keeps a slug-only cover reference on /community", () => {
    expect(
      mediaReferenceHref({
        type: "community-cover",
        entityId: "c-1",
        label: "Sapphic Readers",
        slug: "sapphic-readers",
      }),
    ).toBe("/community/sapphic-readers");
  });
});

describe("mediaReferenceLabelKey", () => {
  it("labels it with its own catalog key", () => {
    expect(mediaReferenceLabelKey("quizshow-template-question")).toBe(
      "shared:mediaRef.quizshow-template-question",
    );
  });
});

describe("mediaReferenceHref for Cinema references", () => {
  it("links a film cover to the film page by slug", () => {
    expect(
      mediaReferenceHref({
        type: "cinema-cover",
        entityId: "t-1",
        label: "The light",
        slug: "the-light",
      }),
    ).toBe("/cinema/films/the-light");
  });

  it("links a collection cover to the collection page by slug", () => {
    expect(
      mediaReferenceHref({
        type: "cinema-collection-cover",
        entityId: "c-1",
        label: "Night shifts",
        slug: "night-shifts",
      }),
    ).toBe("/cinema/collections/night-shifts");
  });

  it("sends a submission poster to My submissions", () => {
    expect(
      mediaReferenceHref(referenceOf("cinema-submission-poster", "s-1")),
    ).toBe("/cinema/submit/mine");
  });

  it("shows a caption file as a label with no link", () => {
    expect(mediaReferenceHref(referenceOf("cinema-caption", "t-1"))).toBeNull();
  });

  it("labels the new types with their own catalog keys", () => {
    expect(mediaReferenceLabelKey("cinema-collection-cover")).toBe(
      "shared:mediaRef.cinema-collection-cover",
    );
    expect(mediaReferenceLabelKey("cinema-submission-poster")).toBe(
      "shared:mediaRef.cinema-submission-poster",
    );
    expect(mediaReferenceLabelKey("cinema-caption")).toBe(
      "shared:mediaRef.cinema-caption",
    );
  });
});

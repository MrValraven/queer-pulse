import { describe, expect, it } from "vitest";
import { createFormatters } from "../../../shared/i18n/format";
import type { TFunction } from "../../../shared/i18n/types";
import { buildLiveMentionDays } from "./mentions.adapters";
import type { MentionDTO } from "./mentions.api";

/**
 * Book clubs as their own type. A served mention row carries
 * `communityKind` when its community resolves, so the inbox links a book
 * club mention under `/book-club/` and keeps `/community/` for the rest.
 */
const fmt = createFormatters("en");
const echoT: TFunction = (key: string) => key;

function communityMention(overrides: Partial<MentionDTO>): MentionDTO {
  return {
    id: "7e1c2d3b-4a5f-4b6c-8d7e-9f0a1b2c3d4e",
    createdAt: "2026-11-29T10:30:00.000Z",
    read: false,
    actor: null,
    source: "community",
    entityKind: "member",
    excerpt: "see you there",
    threadSlug: null,
    communitySlug: "queer-reads",
    postId: null,
    eventSlug: null,
    sourceLabel: "Queer Reads",
    ...overrides,
  };
}

function whereToOf(dto: MentionDTO): string | undefined {
  const days = buildLiveMentionDays([dto], echoT, fmt);
  return days[0]?.items[0]?.whereTo;
}

describe("mention rows about a book club", () => {
  it("links a book club mention under /book-club", () => {
    expect(whereToOf(communityMention({ communityKind: "book_club" }))).toBe(
      "/book-club/queer-reads",
    );
    expect(
      whereToOf(
        communityMention({ communityKind: "book_club", postId: "post-1" }),
      ),
    ).toBe("/book-club/queer-reads/post/post-1");
  });

  it("keeps a community mention and a row with no kind under /community", () => {
    expect(whereToOf(communityMention({ communityKind: "community" }))).toBe(
      "/community/queer-reads",
    );
    expect(whereToOf(communityMention({ postId: "post-1" }))).toBe(
      "/community/queer-reads/post/post-1",
    );
  });
});

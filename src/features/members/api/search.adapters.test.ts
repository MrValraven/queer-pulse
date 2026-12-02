import { describe, expect, it } from "vitest";
import { FiBookOpen } from "react-icons/fi";
import {
  localizedResultToSearchItem,
  resultToSearchItem,
} from "./search.adapters";
import type { SearchResultDTO } from "./search.api";

const describeTopicPosts = (totalPosts: number) =>
  `${totalPosts} publicações · com curadoria`;

const topicHit: SearchResultDTO = {
  type: "topic",
  slug: "pride",
  name: "#pride",
  sub: "347 posts",
  postCount: 347,
};

describe("localizedResultToSearchItem (PRD-327)", () => {
  it("phrases a topic hit's subline from its post count", () => {
    const item = localizedResultToSearchItem(describeTopicPosts)(topicHit);

    expect(item.sub).toBe("347 publicações · com curadoria");
    expect(item.kw).toContain("publicações");
  });

  it("keeps the server sub for a topic hit from an older response", () => {
    const { postCount: _postCount, ...olderHit } = topicHit;

    const item = localizedResultToSearchItem(describeTopicPosts)(olderHit);

    expect(item.sub).toBe("347 posts");
  });

  it("maps every other result type as resultToSearchItem does", () => {
    const memberHit: SearchResultDTO = {
      type: "member",
      slug: "ada",
      name: "Ada Lovelace",
      sub: "engineer · Lisbon",
      avatarUrl: "https://example.test/ada.jpg",
    };

    expect(localizedResultToSearchItem(describeTopicPosts)(memberHit)).toEqual(
      resultToSearchItem(memberHit),
    );
  });
});

describe("resultToSearchItem for community rows", () => {
  it("links a book club search hit under /book-club", () => {
    const item = resultToSearchItem({
      type: "community",
      slug: "sapphic-readers",
      name: "Sapphic Readers",
      sub: "Book club",
      kind: "book_club",
    });

    expect(item.href).toBe("/book-club/sapphic-readers");
    expect(item.icon).toBe(FiBookOpen);
  });

  it("links a community hit with no kind under /community", () => {
    const item = resultToSearchItem({
      type: "community",
      slug: "coming-out",
      name: "Coming Out",
      sub: "Support",
    });

    expect(item.href).toBe("/community/coming-out");
    expect(item.icon).toBeUndefined();
  });
});

describe("film hits", () => {
  it("links a film hit to its Cinema page with its poster", () => {
    const item = resultToSearchItem({
      type: "film",
      slug: "salt-water",
      name: "Salt Water",
      sub: "2025, Maria V",
      posterUrl: "https://img/x.jpg",
      year: 2025,
    });

    expect(item.href).toBe("/cinema/films/salt-water");
    expect(item.posterUrl).toBe("https://img/x.jpg");
  });

  it("leaves the poster unset when the film has none", () => {
    const item = resultToSearchItem({
      type: "film",
      slug: "salt-water",
      name: "Salt Water",
      sub: "",
      posterUrl: null,
    });

    expect(item.posterUrl).toBeUndefined();
  });
});

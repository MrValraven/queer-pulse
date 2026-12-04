import { describe, expect, it } from "vitest";
import { CINEMA_SHARE_LABEL_KEY } from "../../../features/cinema/share/cinemaShareLabel";
import { studioShareLabelKey } from "../../../features/studio/share/studioShareLabel";
import {
  findPostLinks,
  isOwnPostLinkUrl,
  postLinkForUrl,
  postLinkLabelKey,
  splitPostLinks,
  splitPostSummaryLinks,
  STUDIO_POST_LINK_KINDS,
  type CinemaPostLink,
  type StudioPostLink,
} from "./postLinkCards";

const RELEASE_ID = "3f0c2a52-8d1e-4c6b-9a57-2b7f1e9d4c10";
const RELEASE_URL = `https://queerpulse.com/studio/album?id=${RELEASE_ID}`;
const RELEASE_PATH = `/studio/album?id=${RELEASE_ID}`;
const FILM_PATH = "/cinema/films/salt-water";

const releaseLink: StudioPostLink = {
  kind: "studio",
  target: { kind: "release", id: RELEASE_ID, startAtSeconds: null },
};

const filmLink: CinemaPostLink = {
  kind: "cinema",
  target: { kind: "film", slug: "salt-water" },
  url: FILM_PATH,
};

const BARE_BOTH_TEXT = `new one ${RELEASE_URL} and ${FILM_PATH} tonight`;
const FILM_FIRST_TEXT = `watch ${FILM_PATH} then hear ${RELEASE_URL}`;
const LABELLED_BOTH_TEXT = `listen to [the EP](${RELEASE_URL}) and [salt](${FILM_PATH})`;

describe("splitPostLinks on a markdown surface", () => {
  it("cards a Studio link and takes it out of the words", () => {
    expect(splitPostLinks(`new one from Coro\n\n${RELEASE_URL}`)).toEqual({
      visibleText: "new one from Coro",
      links: [releaseLink],
    });
  });

  it("keeps a markdown-labelled Studio link whole", () => {
    const text = `listen to [the EP](${RELEASE_URL}) tonight`;
    expect(splitPostLinks(text)).toEqual({
      visibleText: text,
      links: [releaseLink],
    });
  });

  it("cards the film a Share to a community post carries under its note", () => {
    const filmUrl = `https://queerpulse.com${FILM_PATH}`;
    expect(splitPostLinks(`watch this one\n\n${filmUrl}`)).toEqual({
      visibleText: "watch this one",
      links: [{ ...filmLink, url: filmUrl }],
    });
  });

  it("cards a Cinema link and collapses its markdown link to the label", () => {
    expect(splitPostLinks(`our film [salt](${FILM_PATH}) is up`)).toEqual({
      visibleText: "our film salt is up",
      links: [filmLink],
    });
  });

  it("cards both bare links, Studio first, and joins the words", () => {
    expect(splitPostLinks(BARE_BOTH_TEXT)).toEqual({
      visibleText: "new one and tonight",
      links: [releaseLink, filmLink],
    });
  });

  it("puts the Studio card first when the film link comes first in the text", () => {
    expect(splitPostLinks(FILM_FIRST_TEXT)).toEqual({
      visibleText: "watch then hear",
      links: [releaseLink, filmLink],
    });
  });

  it("keeps the Studio markdown link whole and collapses the film one", () => {
    expect(splitPostLinks(LABELLED_BOTH_TEXT)).toEqual({
      visibleText: `listen to [the EP](${RELEASE_URL}) and salt`,
      links: [releaseLink, filmLink],
    });
  });

  it("returns text with no card link as given and no links", () => {
    expect(splitPostLinks("see you Sunday")).toEqual({
      visibleText: "see you Sunday",
      links: [],
    });
  });
});

describe("splitPostLinks on a plain-text surface", () => {
  const plainReading = { isMarkdown: false };

  it("collapses a markdown-labelled Studio link to its label", () => {
    expect(
      splitPostLinks(
        `listen to [the EP](${RELEASE_URL}) tonight`,
        plainReading,
      ),
    ).toEqual({
      visibleText: "listen to the EP tonight",
      links: [releaseLink],
    });
  });

  it("treats a bare Studio link as the markdown surface does", () => {
    const text = `new one from Coro\n\n${RELEASE_URL}`;
    expect(splitPostLinks(text, plainReading)).toEqual(splitPostLinks(text));
  });

  it("collapses a markdown-labelled film link to its label", () => {
    expect(
      splitPostLinks(`our film [salt](${FILM_PATH}) is up`, plainReading),
    ).toEqual({
      visibleText: "our film salt is up",
      links: [filmLink],
    });
  });

  it("cards both bare links, Studio first, and joins the words", () => {
    expect(splitPostLinks(BARE_BOTH_TEXT, plainReading)).toEqual({
      visibleText: "new one and tonight",
      links: [releaseLink, filmLink],
    });
  });

  it("puts the Studio card first when the film link comes first in the text", () => {
    expect(splitPostLinks(FILM_FIRST_TEXT, plainReading)).toEqual({
      visibleText: "watch then hear",
      links: [releaseLink, filmLink],
    });
  });

  it("collapses both markdown-labelled links to their labels", () => {
    expect(splitPostLinks(LABELLED_BOTH_TEXT, plainReading)).toEqual({
      visibleText: "listen to the EP and salt",
      links: [releaseLink, filmLink],
    });
  });

  it("returns text with no card link as given and no links", () => {
    expect(splitPostLinks("see you Sunday", plainReading)).toEqual({
      visibleText: "see you Sunday",
      links: [],
    });
  });
});

describe("splitPostLinks with the Studio kinds only", () => {
  it("leaves a film link in the words with no card", () => {
    expect(
      splitPostLinks(BARE_BOTH_TEXT, { kinds: STUDIO_POST_LINK_KINDS }),
    ).toEqual({
      visibleText: `new one and ${FILM_PATH} tonight`,
      links: [releaseLink],
    });
  });

  it("returns a post with a film link only as given", () => {
    const text = `watch ${FILM_PATH} tonight`;
    expect(splitPostLinks(text, { kinds: STUDIO_POST_LINK_KINDS })).toEqual({
      visibleText: text,
      links: [],
    });
  });
});

describe("splitPostLinks with the firstKindOnly precedence", () => {
  it("gives the Studio link alone when the text holds both", () => {
    expect(
      splitPostLinks(FILM_FIRST_TEXT, { precedence: "firstKindOnly" }),
    ).toEqual({
      visibleText: `watch ${FILM_PATH} then hear`,
      links: [releaseLink],
    });
  });

  it("gives the film link when the text holds no Studio link", () => {
    expect(
      splitPostLinks(`watch ${FILM_PATH} tonight`, {
        precedence: "firstKindOnly",
      }).links,
    ).toEqual([filmLink]);
  });
});

describe("splitPostSummaryLinks", () => {
  it("drops a Studio link the cut ran through and cards the server's path", () => {
    expect(
      splitPostSummaryLinks(
        "Sharing this one https://queerpulse.com/studio/alb…",
        { studio: RELEASE_PATH, cinema: null },
      ),
    ).toEqual({
      visibleText: "Sharing this one…",
      links: [releaseLink],
    });
  });

  it("drops a film link the cut ran through and cards the server's path", () => {
    expect(
      splitPostSummaryLinks("look at /cinema/films/salt-wa…", {
        studio: null,
        cinema: FILM_PATH,
      }),
    ).toEqual({
      visibleText: "look at…",
      links: [filmLink],
    });
  });

  it("keeps the summary as cut when the server names no link", () => {
    const summary = `new one ${RELEASE_URL} and ${FILM_PATH}…`;
    expect(
      splitPostSummaryLinks(summary, { studio: null, cinema: null }),
    ).toEqual({ visibleText: summary, links: [] });
  });

  it("reads the summary itself for an older backend", () => {
    expect(
      splitPostSummaryLinks(BARE_BOTH_TEXT, {
        studio: undefined,
        cinema: undefined,
      }),
    ).toEqual({
      visibleText: "new one and tonight",
      links: [releaseLink, filmLink],
    });
  });
});

describe("findPostLinks", () => {
  it("gives one match per kind, each reading the whole text", () => {
    expect(findPostLinks(BARE_BOTH_TEXT)).toEqual([
      {
        kind: "studio",
        match: { target: releaseLink.target, url: RELEASE_URL },
      },
      {
        kind: "cinema",
        match: {
          target: filmLink.target,
          url: FILM_PATH,
          index: BARE_BOTH_TEXT.indexOf(FILM_PATH),
        },
      },
    ]);
  });

  it("gives the Studio match alone with firstKindOnly, whatever the text order", () => {
    const matches = findPostLinks(FILM_FIRST_TEXT, {
      precedence: "firstKindOnly",
    });
    expect(matches).toHaveLength(1);
    expect(matches[0]?.kind).toBe("studio");
    expect(matches[0]?.match.url).toBe(RELEASE_URL);
  });

  it("gives no match for text with no card link", () => {
    expect(findPostLinks("see you Sunday")).toEqual([]);
  });
});

describe("postLinkForUrl", () => {
  it("reads a Studio release URL as its card", () => {
    expect(postLinkForUrl(RELEASE_URL)).toEqual(releaseLink);
  });

  it("reads a film path as its card with the link as given", () => {
    expect(postLinkForUrl(FILM_PATH)).toEqual(filmLink);
  });

  it("gives no card for another site", () => {
    expect(postLinkForUrl("https://example.com/x")).toBeNull();
  });

  it("gives no card for a film path with the Studio kinds only", () => {
    expect(
      postLinkForUrl(FILM_PATH, { kinds: STUDIO_POST_LINK_KINDS }),
    ).toBeNull();
  });
});

describe("isOwnPostLinkUrl", () => {
  it("is true for an own Studio page with no card", () => {
    expect(
      isOwnPostLinkUrl("https://queerpulse.com/studio/artist?id=abc"),
    ).toBe(true);
  });

  it("is true for an own Cinema page with no card", () => {
    expect(isOwnPostLinkUrl("https://queerpulse.com//Cinema/browse")).toBe(
      true,
    );
    expect(isOwnPostLinkUrl("/cinema")).toBe(true);
  });

  it("is false for another site", () => {
    expect(isOwnPostLinkUrl("https://example.com/studio/artist?id=abc")).toBe(
      false,
    );
    expect(isOwnPostLinkUrl("https://evil.example/cinema/films/x")).toBe(false);
  });
});

describe("postLinkLabelKey", () => {
  it("names a Studio release card with the Studio label key", () => {
    expect(postLinkLabelKey(releaseLink)).toBe(studioShareLabelKey("release"));
  });

  it("names a film card with the Cinema label key", () => {
    expect(postLinkLabelKey(filmLink)).toBe(CINEMA_SHARE_LABEL_KEY);
  });
});

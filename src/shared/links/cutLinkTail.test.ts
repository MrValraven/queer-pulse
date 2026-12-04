import { describe, expect, it } from "vitest";
import { withoutCutLinkTail } from "./cutLinkTail";

const STUDIO_LINK_STARTS = ["https://", "http://", "/studio/"] as const;
const CINEMA_LINK_STARTS = ["https://", "http://", "/cinema/"] as const;

describe("withoutCutLinkTail for Studio links", () => {
  it("drops a Studio link the cut runs through", () => {
    expect(
      withoutCutLinkTail(
        "Sharing this one https://queerpulse.com/studio/alb…",
        STUDIO_LINK_STARTS,
      ),
    ).toBe("Sharing this one…");
  });

  it("drops a link the cut ran through inside its scheme", () => {
    expect(
      withoutCutLinkTail("Sharing this one http…", STUDIO_LINK_STARTS),
    ).toBe("Sharing this one…");
  });

  it("drops a Studio path cut once four characters of it show", () => {
    expect(withoutCutLinkTail("listen /stu…", STUDIO_LINK_STARTS)).toBe(
      "listen…",
    );
  });

  it("keeps a short cut word that only looks like a path", () => {
    expect(withoutCutLinkTail("great /s…", STUDIO_LINK_STARTS)).toBe(
      "great /s…",
    );
  });

  it("keeps the label of a markdown link the cut ran through", () => {
    expect(
      withoutCutLinkTail(
        "listen to [the EP](https://queerpulse.com/stu…",
        STUDIO_LINK_STARTS,
      ),
    ).toBe("listen to the EP…");
    expect(withoutCutLinkTail("listen to [the EP](…", STUDIO_LINK_STARTS)).toBe(
      "listen to the EP…",
    );
  });

  it("splits a cut link from a word it is glued to by a bracket", () => {
    expect(
      withoutCutLinkTail("foo(https://queerpulse.com/stu…", STUDIO_LINK_STARTS),
    ).toBe("foo…");
  });

  it("returns empty words when the cut link was the whole summary", () => {
    expect(
      withoutCutLinkTail("https://queerpulse.com/stu…", STUDIO_LINK_STARTS),
    ).toBe("");
  });

  it("keeps a cut word that starts no link", () => {
    const summary = "A long evening of songs and stori…";
    expect(withoutCutLinkTail(summary, STUDIO_LINK_STARTS)).toBe(summary);
  });

  it("keeps a cut Cinema path, which is another kind's grammar", () => {
    const summary = "look at /cinema/films/salt-wa…";
    expect(withoutCutLinkTail(summary, STUDIO_LINK_STARTS)).toBe(summary);
  });
});

describe("withoutCutLinkTail for Cinema film links", () => {
  it("drops a film path the cut runs through", () => {
    expect(
      withoutCutLinkTail("look at /cinema/films/salt-wa…", CINEMA_LINK_STARTS),
    ).toBe("look at…");
  });

  it("drops a film URL the cut runs through", () => {
    expect(
      withoutCutLinkTail(
        "watch this https://queerpulse.com/cinema/fil…",
        CINEMA_LINK_STARTS,
      ),
    ).toBe("watch this…");
  });

  it("drops a film path cut once four characters of it show", () => {
    expect(withoutCutLinkTail("watch /cin…", CINEMA_LINK_STARTS)).toBe(
      "watch…",
    );
  });

  it("keeps a short cut word that only looks like a path", () => {
    expect(withoutCutLinkTail("great /c…", CINEMA_LINK_STARTS)).toBe(
      "great /c…",
    );
  });

  it("keeps the label of a markdown film link the cut ran through", () => {
    expect(
      withoutCutLinkTail("watch [Salt Water](/cinema/fi…", CINEMA_LINK_STARTS),
    ).toBe("watch Salt Water…");
  });

  it("drops the opener a cut film link sat right after", () => {
    expect(
      withoutCutLinkTail("tonight (/cinema/films/sa…", CINEMA_LINK_STARTS),
    ).toBe("tonight…");
  });

  it("keeps a cut Studio path, which is another kind's grammar", () => {
    const summary = "listen /studio/album?id=3f0c…";
    expect(withoutCutLinkTail(summary, CINEMA_LINK_STARTS)).toBe(summary);
  });
});

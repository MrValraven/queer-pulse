import { describe, expect, it } from "vitest";
import { firstLinkIn as firstThreadLinkIn } from "../api/useForumLinkPreview";
import { firstLinkIn } from "./composeText";

const FILM_URL = "https://queerpulse.com/cinema/films/salt-water";
const TRACK_URL =
  "https://queerpulse.com/studio/track?id=3f0c2a52-8d1e-4c6b-9a57-2b7f1e9d4c10";

describe("firstLinkIn (composer)", () => {
  it("passes over own Studio and film links", () => {
    expect(firstLinkIn(TRACK_URL)).toBeNull();
    expect(firstLinkIn(FILM_URL)).toBeNull();
    expect(
      firstLinkIn(`film ${FILM_URL} and gigs https://example.org/gigs`),
    ).toBe("https://example.org/gigs");
  });

  it("drops the trailing punctuation the thread drops", () => {
    expect(firstLinkIn("gigs at https://example.org/gigs.")).toBe(
      "https://example.org/gigs",
    );
  });

  it("ends a link at a closing bracket or quote, as the thread does", () => {
    expect(firstLinkIn("[gigs](https://example.org/gigs)")).toBe(
      "https://example.org/gigs",
    );
    expect(firstLinkIn('"https://example.org/gigs"')).toBe(
      "https://example.org/gigs",
    );
  });

  it("names the link the published thread unfurls", () => {
    const body = `song ${TRACK_URL}\nand gigs https://example.org/gigs!`;
    expect(firstLinkIn(body)).toBe(firstThreadLinkIn(body.split("\n")));
  });

  it("returns null for a body with no link", () => {
    expect(firstLinkIn("no links here")).toBeNull();
  });
});

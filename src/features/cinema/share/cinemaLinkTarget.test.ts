import { describe, expect, it } from "vitest";
import {
  cinemaLinkPath,
  cinemaShareTargetKey,
  findCinemaLink,
  isOwnCinemaUrl,
  parseCinemaLink,
  textWithoutCinemaLink,
} from "./cinemaLinkTarget";

describe("parseCinemaLink", () => {
  it("parses a root-relative and an own-origin film link", () => {
    expect(parseCinemaLink("/cinema/films/salt-water")).toEqual({
      kind: "film",
      slug: "salt-water",
    });
    expect(
      parseCinemaLink("https://queerpulse.com/cinema/films/salt-water?t=3#x"),
    ).toEqual({ kind: "film", slug: "salt-water" });
  });

  it("reads a watch link as its film", () => {
    expect(
      cinemaLinkPath(parseCinemaLink("/cinema/films/salt-water/watch")!),
    ).toBe("/cinema/films/salt-water");
  });

  it.each([
    "https://evil.example/cinema/films/salt-water",
    "https://user@queerpulse.com/cinema/films/salt-water",
    "/cinema/films/salt-water/",
    "/cinema/films/Salt-Water",
    `/cinema/films/${"a".repeat(81)}`,
    "/cinema/filmmakers/maria",
    "/cinema/browse",
  ])("refuses %s", (url) => {
    expect(parseCinemaLink(url)).toBeNull();
  });

  it("accepts a slug of exactly 80 characters", () => {
    const slug = "a".repeat(80);
    expect(parseCinemaLink(`/cinema/films/${slug}`)).toEqual({
      kind: "film",
      slug,
    });
  });
});

describe("findCinemaLink", () => {
  it("finds a link inside text and trims trailing punctuation", () => {
    const match = findCinemaLink("watch this (/cinema/films/salt-water).");
    expect(match?.url).toBe("/cinema/films/salt-water");
    expect(match?.index).toBe(12);
    expect(
      textWithoutCinemaLink("watch this /cinema/films/salt-water", match!),
    ).toBe("watch this");
  });

  it("skips a plain Cinema link and takes the next film link", () => {
    const match = findCinemaLink(
      "see /cinema/browse then /cinema/films/salt-water",
    );
    expect(match?.target.slug).toBe("salt-water");
  });

  it("ignores a candidate that is not at a boundary", () => {
    expect(findCinemaLink("example.com/cinema/films/salt-water")).toBeNull();
  });

  it("removes the link with the brackets around it", () => {
    const text = "so good (/cinema/films/salt-water) really";
    const match = findCinemaLink(text)!;
    expect(textWithoutCinemaLink(text, match)).toBe("so good really");
  });

  it("returns an empty note when only the link was written", () => {
    const match = findCinemaLink("/cinema/films/salt-water")!;
    expect(textWithoutCinemaLink("/cinema/films/salt-water", match)).toBe("");
  });
});

describe("cinemaShareTargetKey", () => {
  it("names one key per film", () => {
    expect(cinemaShareTargetKey({ kind: "film", slug: "salt-water" })).toBe(
      "film:salt-water",
    );
  });
});

describe("isOwnCinemaUrl", () => {
  it("treats any own-origin cinema path as own", () => {
    expect(isOwnCinemaUrl("https://queerpulse.com//Cinema/browse")).toBe(true);
    expect(isOwnCinemaUrl("/cinema")).toBe(true);
    expect(isOwnCinemaUrl("https://evil.example/cinema/films/x")).toBe(false);
    expect(isOwnCinemaUrl("/studio/track")).toBe(false);
  });
});

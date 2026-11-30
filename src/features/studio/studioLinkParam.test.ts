import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { setDemoModeRuntime } from "../../shared/api/demoModeRuntime";
import {
  STUDIO_LINK_REGISTRY_MAX_ENTRIES,
  buildStudioLinkParam,
  clearRememberedStudioLinkIds,
  isStudioFullId,
  isStudioLinkParamOf,
  parseStudioLinkParam,
  pickStudioLinkCandidate,
  rememberStudioLinkId,
  rememberedStudioLinkId,
  studioLinkCode,
  studioLinkSlug,
} from "./studioLinkParam";

const PLAYLIST_ID = "052f33ca-5900-44a2-aa62-71bb0d7839cf";
const SAME_CODE_PLAYLIST_ID = "052f33ca-0000-4000-8000-000000000001";
const OTHER_PLAYLIST_ID = "9a8b7c6d-5e4f-4a3b-9c2d-1e0f9a8b7c6d";

beforeEach(() => {
  setDemoModeRuntime(false);
  clearRememberedStudioLinkIds();
});
afterEach(() => setDemoModeRuntime(false));

// Shared row for row with the backend's `studio-link-param.spec.ts`
// (queerpulse-backend/src/studio). Change a row here and there together.
const SLUG_ROWS: ReadonlyArray<[string, string]> = [
  ["Late Night Feelings", "late-night-feelings"],
  ["Ação na Cidade dos Santos", "acao-na-cidade-dos-santos"],
  ["  Dyke Bar -- Standards!! ", "dyke-bar-standards"],
  // Two rainbow emoji, built from the code point for the no-emoji rule.
  [String.fromCodePoint(0x1f308).repeat(2), ""],
  ["Ночь", ""],
  ["ﬁnal cut", "final-cut"],
  ["Straße", "stra-e"],
  [
    `${"a".repeat(30)} ${"b".repeat(25)} ${"c".repeat(12)}`,
    `${"a".repeat(30)}-${"b".repeat(25)}`,
  ],
  ["x".repeat(75), "x".repeat(60)],
];

describe("studioLinkSlug", () => {
  it.each(SLUG_ROWS)("slugs %j as %j", (name, slug) =>
    expect(studioLinkSlug(name)).toBe(slug),
  );
});

describe("studioLinkCode", () => {
  it("takes a uuid's first 8 characters, lowercased", () => {
    expect(studioLinkCode("052F33CA-5900-44a2-aa62-71bb0d7839cf")).toBe(
      "052f33ca",
    );
  });

  it("hashes a demo id with FNV-1a", () => {
    expect(studioLinkCode("demo-playlist-dyke-bar-standards")).toBe("7323c572");
    expect(studioLinkCode("demo-release-cidade-dos-santos")).toBe("cda5f879");
    expect(studioLinkCode("demo-track-cidade-dos-santos-01")).toBe("b330f0f5");
  });
});

describe("buildStudioLinkParam", () => {
  it("joins the slug and the code", () => {
    expect(buildStudioLinkParam(PLAYLIST_ID, "Late Night Feelings")).toBe(
      "late-night-feelings-052f33ca",
    );
  });

  it("gives the code alone when the name leaves no slug", () => {
    expect(buildStudioLinkParam(PLAYLIST_ID, "Ночь")).toBe("052f33ca");
    expect(buildStudioLinkParam(PLAYLIST_ID, null)).toBe("052f33ca");
  });
});

describe("parseStudioLinkParam", () => {
  it("reads a slug and a code", () => {
    expect(parseStudioLinkParam("late-night-052f33ca")).toEqual({
      kind: "code",
      code: "052f33ca",
      slug: "late-night",
    });
  });

  it("reads a bare code, lowercased", () => {
    expect(parseStudioLinkParam("052F33CA")).toEqual({
      kind: "code",
      code: "052f33ca",
      slug: "",
    });
  });

  it("reads an uppercase uuid as a lowercase id", () => {
    expect(parseStudioLinkParam(PLAYLIST_ID.toUpperCase())).toEqual({
      kind: "id",
      id: PLAYLIST_ID,
    });
  });

  it("splits at the last hyphen", () => {
    expect(parseStudioLinkParam("mix-deadbeef-052f33ca")).toEqual({
      kind: "code",
      code: "052f33ca",
      slug: "mix-deadbeef",
    });
  });

  it.each([
    "late-night-052f33c",
    "late--night-052f33ca",
    "-052f33ca",
    "liked",
    `${"a".repeat(112)}-052f33ca`,
  ])("refuses %j", (rawParam) => {
    expect(parseStudioLinkParam(rawParam)).toBeNull();
  });

  it("reads a param at the 120-character cap", () => {
    expect(parseStudioLinkParam(`${"a".repeat(111)}-052f33ca`)).toEqual({
      kind: "code",
      code: "052f33ca",
      slug: "a".repeat(111),
    });
  });

  it("reads a demo id as an id only in demo runtime", () => {
    expect(parseStudioLinkParam("demo-track-home-1-01")).toBeNull();
    setDemoModeRuntime(true);
    expect(parseStudioLinkParam("demo-track-home-1-01")).toEqual({
      kind: "id",
      id: "demo-track-home-1-01",
    });
  });
});

describe("isStudioFullId", () => {
  it("is true for a uuid and false for a code param", () => {
    expect(isStudioFullId(PLAYLIST_ID)).toBe(true);
    expect(isStudioFullId("late-night-052f33ca")).toBe(false);
  });

  it("is true for a demo id only in demo runtime", () => {
    expect(isStudioFullId("demo-track-home-1-01")).toBe(false);
    setDemoModeRuntime(true);
    expect(isStudioFullId("demo-track-home-1-01")).toBe(true);
  });
});

describe("isStudioLinkParamOf", () => {
  it("matches a param built from an older name by its code", () => {
    expect(isStudioLinkParamOf("old-name-052f33ca", PLAYLIST_ID)).toBe(true);
  });

  it("matches the id itself", () => {
    expect(isStudioLinkParamOf(PLAYLIST_ID, PLAYLIST_ID)).toBe(true);
  });

  it("refuses another item's code", () => {
    expect(isStudioLinkParamOf("old-name-052f33ca", OTHER_PLAYLIST_ID)).toBe(
      false,
    );
  });
});

describe("pickStudioLinkCandidate", () => {
  const lateNightParam = {
    kind: "code",
    code: "052f33ca",
    slug: "late-night",
  } as const;

  it("finds the one code match", () => {
    expect(
      pickStudioLinkCandidate(lateNightParam, [
        { id: PLAYLIST_ID, name: "Something else" },
        { id: OTHER_PLAYLIST_ID, name: "Late Night" },
      ]),
    ).toEqual({ kind: "found", id: PLAYLIST_ID });
  });

  it("picks the code match whose name gives the slug", () => {
    expect(
      pickStudioLinkCandidate(lateNightParam, [
        { id: PLAYLIST_ID, name: "Morning" },
        { id: SAME_CODE_PLAYLIST_ID, name: "Late Night" },
      ]),
    ).toEqual({ kind: "found", id: SAME_CODE_PLAYLIST_ID });
  });

  it("is ambiguous when no code match gives the slug", () => {
    expect(
      pickStudioLinkCandidate(lateNightParam, [
        { id: PLAYLIST_ID, name: "Morning" },
        { id: SAME_CODE_PLAYLIST_ID, name: "Evening" },
      ]),
    ).toEqual({ kind: "ambiguous" });
  });

  it("is none without a code match", () => {
    expect(
      pickStudioLinkCandidate(lateNightParam, [
        { id: OTHER_PLAYLIST_ID, name: "Late Night" },
      ]),
    ).toEqual({ kind: "none" });
  });
});

describe("the remembered link ids", () => {
  it("reads back a remembered id", () => {
    rememberStudioLinkId("playlist", "late-night-052f33ca", PLAYLIST_ID);
    expect(rememberedStudioLinkId("playlist", "late-night-052f33ca")).toBe(
      PLAYLIST_ID,
    );
    expect(rememberedStudioLinkId("release", "late-night-052f33ca")).toBeNull();
  });

  it("does not resolve a param remembered in demo mode once the runtime is live", () => {
    setDemoModeRuntime(true);
    rememberStudioLinkId("playlist", "late-night-052f33ca", "demo-playlist-1");
    expect(rememberedStudioLinkId("playlist", "late-night-052f33ca")).toBe(
      "demo-playlist-1",
    );
    setDemoModeRuntime(false);
    expect(
      rememberedStudioLinkId("playlist", "late-night-052f33ca"),
    ).toBeNull();
  });

  it("drops the oldest entry past the cap", () => {
    for (
      let entryIndex = 0;
      entryIndex <= STUDIO_LINK_REGISTRY_MAX_ENTRIES;
      entryIndex += 1
    ) {
      rememberStudioLinkId("track", `entry-${entryIndex}`, `id-${entryIndex}`);
    }
    expect(rememberedStudioLinkId("track", "entry-0")).toBeNull();
    expect(rememberedStudioLinkId("track", "entry-1")).toBe("id-1");
    expect(
      rememberedStudioLinkId(
        "track",
        `entry-${STUDIO_LINK_REGISTRY_MAX_ENTRIES}`,
      ),
    ).toBe(`id-${STUDIO_LINK_REGISTRY_MAX_ENTRIES}`);
  });
});

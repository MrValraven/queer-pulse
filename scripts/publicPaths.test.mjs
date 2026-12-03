import { describe, expect, it } from "vitest";
import {
  QUIET_PUBLIC_PATHS,
  PRERENDER_PATHS,
  SHARE_CARD_PATHS,
  isGatedPath,
  isIndexedShareCard,
  assertNoGatedPaths,
  assertShareCardPaths,
} from "./publicPaths.mjs";

describe("publicPaths", () => {
  it("marks known gated paths as gated", () => {
    expect(isGatedPath("/feed")).toBe(true);
    expect(isGatedPath("/messages")).toBe(true);
    expect(isGatedPath("/members/some-person")).toBe(true);
    expect(isGatedPath("/studio/dashboard")).toBe(true);
  });

  it("gates partners and volunteering and keeps them out of the sitemap", () => {
    expect(isGatedPath("/about/partners")).toBe(true);
    expect(isGatedPath("/about/partners/apply")).toBe(true);
    expect(isGatedPath("/about/volunteer")).toBe(true);
    expect(isGatedPath("/about/volunteer/opportunity/food-bank/edit")).toBe(
      true,
    );
    expect(QUIET_PUBLIC_PATHS).not.toContain("/about/partners");
    expect(QUIET_PUBLIC_PATHS).not.toContain("/about/volunteer");
  });

  it("marks the quiet public surface as not gated", () => {
    expect(isGatedPath("/")).toBe(false);
    expect(isGatedPath("/resources/trans-healthcare")).toBe(false);
    expect(isGatedPath("/safety/emergency")).toBe(false);
  });

  it("contains no gated path", () => {
    expect(() => assertNoGatedPaths(QUIET_PUBLIC_PATHS)).not.toThrow();
  });

  it("throws listing every offending path", () => {
    expect(() => assertNoGatedPaths(["/feed", "/", "/messages"])).toThrow(
      /\/feed[\s\S]*\/messages/,
    );
  });

  it("excludes the de-indexed surfaces", () => {
    const deIndexedPrefixes = [
      "/magazine",
      "/cinema",
      "/studio",
      "/activism",
      "/archive",
      "/sustainer",
    ];
    const leaked = QUIET_PUBLIC_PATHS.filter((publicPath) =>
      deIndexedPrefixes.some(
        (prefix) =>
          publicPath === prefix || publicPath.startsWith(`${prefix}/`),
      ),
    );
    // The Studio landing is indexed since 2026-10-28; every /studio/* route
    // stays excluded.
    expect(leaked).toEqual(["/studio"]);
  });

  it("bakes the Studio landing head-only as an indexed share card", () => {
    // /studio is Studio home for a granted member, so its body is never baked.
    expect(PRERENDER_PATHS).not.toContain("/studio");
    expect(SHARE_CARD_PATHS).toEqual(["/studio"]);
    expect(QUIET_PUBLIC_PATHS).toContain("/studio");
    expect(isIndexedShareCard("/studio")).toBe(true);
    expect(() => assertShareCardPaths()).not.toThrow();
    expect(isGatedPath("/studio/dashboard")).toBe(true);
  });

  it("treats a share card outside the sitemap as de-indexed", () => {
    expect(isIndexedShareCard("/studio/about")).toBe(false);
  });

  it("has no duplicates", () => {
    expect(new Set(QUIET_PUBLIC_PATHS).size).toBe(QUIET_PUBLIC_PATHS.length);
  });

  it("lists every path root-relative", () => {
    for (const publicPath of QUIET_PUBLIC_PATHS) {
      expect(publicPath.startsWith("/")).toBe(true);
    }
  });
});

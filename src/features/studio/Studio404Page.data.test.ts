import { describe, expect, it } from "vitest";
import { studioMissingKindOf } from "./Studio404Page.data";

describe("studioMissingKindOf", () => {
  it("names a playlist for a readable playlist link", () => {
    expect(studioMissingKindOf("/studio/playlist/x")).toBe("playlist");
  });

  it("names a release for a readable album link", () => {
    expect(studioMissingKindOf("/studio/album/x")).toBe("release");
  });

  it("names a track for a readable track link", () => {
    expect(studioMissingKindOf("/studio/track/x")).toBe("track");
  });
});

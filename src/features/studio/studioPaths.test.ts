import { beforeEach, describe, expect, it } from "vitest";
import {
  clearRememberedStudioLinkIds,
  rememberedStudioLinkId,
} from "./studioLinkParam";
import {
  STUDIO_PLAYLIST_ROUTE,
  STUDIO_RELEASE_ROUTE,
  STUDIO_TRACK_ROUTE,
  studioItemPath,
  studioPlaylistPath,
  studioReleasePath,
  studioTrackPath,
} from "./studioPaths";

const ITEM_ID = "052f33ca-5900-44a2-aa62-71bb0d7839cf";

beforeEach(() => clearRememberedStudioLinkIds());

describe("readable Studio item paths", () => {
  it("builds a playlist path and remembers its id", () => {
    expect(studioPlaylistPath(ITEM_ID, "Late Night Feelings")).toBe(
      "/studio/playlist/late-night-feelings-052f33ca",
    );
    expect(
      rememberedStudioLinkId("playlist", "late-night-feelings-052f33ca"),
    ).toBe(ITEM_ID);
  });

  it("gives the code alone for a name with nothing left after folding", () => {
    expect(studioReleasePath(ITEM_ID, "Ночь")).toBe("/studio/album/052f33ca");
  });

  it("gives the code alone without a name", () => {
    expect(studioTrackPath(ITEM_ID, null)).toBe("/studio/track/052f33ca");
  });

  it("codes a demo id with its hash", () => {
    expect(
      studioPlaylistPath(
        "demo-playlist-dyke-bar-standards",
        "Dyke bar standards",
      ),
    ).toBe("/studio/playlist/dyke-bar-standards-7323c572");
  });

  it("dispatches by kind", () => {
    expect(studioItemPath("release", ITEM_ID, "Late Night")).toBe(
      "/studio/album/late-night-052f33ca",
    );
    expect(rememberedStudioLinkId("release", "late-night-052f33ca")).toBe(
      ITEM_ID,
    );
  });

  it("names the routes' param", () => {
    expect(STUDIO_PLAYLIST_ROUTE).toBe("/studio/playlist/:linkParam");
    expect(STUDIO_RELEASE_ROUTE).toBe("/studio/album/:linkParam");
    expect(STUDIO_TRACK_ROUTE).toBe("/studio/track/:linkParam");
  });
});

import { describe, expect, it } from "vitest";
import { isGatedPath } from "./authGate";

describe("book club gate", () => {
  it("gates every book club path", () => {
    for (const bookClubPath of [
      "/book-clubs",
      "/book-clubs/new",
      "/book-club/x",
      "/book-club/x/post/p",
    ]) {
      expect(isGatedPath(bookClubPath)).toBe(true);
    }
  });

  it("keeps /reading-groups gated", () => {
    expect(isGatedPath("/reading-groups")).toBe(true);
  });
});

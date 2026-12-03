import { describe, expect, it } from "vitest";
import { blankDraft } from "../listingFormDraft";
import type { PendingListing } from "../listBusiness.data";
import { createDemoOwnerListingsSource } from "./ownerListingsSource.demo";
import {
  composeLiveSubmitted,
  createHttpOwnerListingsSource,
} from "./ownerListingsSource.http";

function listing(ref: string, name: string): PendingListing {
  return {
    ...blankDraft(),
    path: "claim",
    ref,
    status: "review",
    slug: ref.toLowerCase(),
    submittedBy: "member-1",
    name,
  };
}

describe("demo owner listings adapter", () => {
  const source = createDemoOwnerListingsSource();

  it("keeps no server list, so nothing reads one", () => {
    expect(source.scope).toBe("demo");
    expect(source.capabilities.isServerKept).toBe(false);
  });

  it("shows the local pending list as it stands, whatever was withdrawn", () => {
    const first = listing("QPL-1", "First");
    const second = listing("QPL-2", "Second");
    expect(
      source.composeSubmitted({
        local: [first, second],
        withdrawn: new Set(["QPL-1"]),
        serverItems: [],
      }),
    ).toEqual([first, second]);
  });
});

describe("live owner listings adapter", () => {
  it("reads the member's listings from the server", () => {
    const source = createHttpOwnerListingsSource();
    expect(source.scope).toBe("live");
    expect(source.capabilities.isServerKept).toBe(true);
  });

  it("puts optimistic additions first, then the server rows", () => {
    const optimistic = listing("QPL-NEW", "Optimistic");
    const saved = listing("QPL-1", "Saved");
    expect(
      composeLiveSubmitted({
        local: [optimistic],
        withdrawn: new Set(),
        serverItems: [saved],
      }).map((item) => item.ref),
    ).toEqual(["QPL-NEW", "QPL-1"]);
  });

  it("drops what was withdrawn this session", () => {
    const saved = listing("QPL-1", "Saved");
    expect(
      composeLiveSubmitted({
        local: [],
        withdrawn: new Set(["QPL-1"]),
        serverItems: [saved],
      }),
    ).toEqual([]);
  });

  it("lets the server row win over a stale overlay entry for the same ref", () => {
    const stale = listing("QPL-1", "Before the edit");
    const fresh = listing("QPL-1", "After the edit");
    const merged = composeLiveSubmitted({
      local: [stale],
      withdrawn: new Set(),
      serverItems: [fresh],
    });
    expect(merged).toHaveLength(1);
    expect(merged[0]?.name).toBe("After the edit");
  });
});

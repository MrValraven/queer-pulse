import { describe, expect, it } from "vitest";
import { safeSpaceDetailDtoToSpace } from "./safeSpaces.adapters";
import type {
  RemovedSpaceCardDTO,
  RemovedSpaceDetailDTO,
  SafeSpaceCardDTO,
  SafeSpaceDetailDTO,
} from "./safeSpaces.api";

const verifiedCard: SafeSpaceCardDTO = {
  status: "verified",
  slug: "purex",
  cat: "Bar",
  typeLabel: "Bar",
  name: "Purex",
  hood: "Intendente",
  desc: "One of Lisbon's longest-running queer bars.",
  highlights: ["drag-shows"],
  inclusionPractices: ["named-contact"],
  rating: "4.9",
  reviews: 54,
  tier: 1,
};

const removedCard: RemovedSpaceCardDTO = {
  status: "removed",
  slug: "bar-atlas",
  cat: "Bar",
  typeLabel: "Bar",
  name: "Bar Atlas",
  hood: "Santos",
  reason: "Door staff refused entry to a trans member.",
  removedDate: "8 May 2026",
  listedSince: "March 2024",
  flags: 5,
};

const verifiedDetail: SafeSpaceDetailDTO = {
  ...verifiedCard,
  eyebrow: "Bar · Intendente · Lisbon",
  sub: "A long-running queer bar.",
  verifier: "Mod team · 2 visits",
  reVerified: "2 May 2026",
  attributes: ["drag-shows", "dancefloor"],
  promises: [{ title: "Staff intervene, every time.", desc: "..." }],
  vouches: [
    {
      initials: "KL",
      name: "Kai",
      tint: "jade",
      byline: "Member 2 years",
      text: "...",
      when: "Vouched 18 Apr 2026",
    },
  ],
  glance: [{ label: "Type", value: "Bar · Wed–Sun" }],
  address: "R. de São Lázaro 11 · Intendente",
};

const removedDetail: RemovedSpaceDetailDTO = {
  ...removedCard,
  reasonLong: ["In April 2026 a verified member was refused entry."],
  timeline: [{ date: "18 Apr 2026", event: "First incident reported." }],
  whatNow: "Bar Atlas is no longer a verified safe space.",
};

describe("safeSpaceDetailDtoToSpace", () => {
  it("maps a verified detail DTO to a verified AnySpace with the full detail body", () => {
    const result = safeSpaceDetailDtoToSpace(verifiedDetail);
    expect(result.kind).toBe("verified");
    if (result.kind !== "verified") throw new Error("expected verified");
    expect(result.data.slug).toBe("purex");
    expect(result.data.attributes).toEqual(verifiedDetail.attributes);
    expect(result.data.highlights).toEqual(verifiedDetail.highlights);
    expect(result.data.inclusionPractices).toEqual(
      verifiedDetail.inclusionPractices,
    );
    expect(result.data.promises).toEqual(verifiedDetail.promises);
    expect(result.data.vouches).toEqual(verifiedDetail.vouches);
    expect(result.data.glance).toEqual(verifiedDetail.glance);
    expect(result.data.address).toBe(verifiedDetail.address);
    expect(result.data.reviews).toBe("54 reviews");
  });

  it("maps a removed detail DTO to a removed AnySpace with the full detail body", () => {
    const result = safeSpaceDetailDtoToSpace(removedDetail);
    expect(result.kind).toBe("removed");
    if (result.kind !== "removed") throw new Error("expected removed");
    expect(result.data.slug).toBe("bar-atlas");
    expect(result.data.reasonLong).toEqual(removedDetail.reasonLong);
    expect(result.data.timeline).toEqual(removedDetail.timeline);
    expect(result.data.whatNow).toBe(removedDetail.whatNow);
  });
});

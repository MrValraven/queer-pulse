import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { ApiError } from "../../../shared/api/client";
import { FEATURED_PARTNERS_DEMO } from "../forOrganisationsProof.data";
import { ORG_TIERS_DEMO } from "../orgTiers.data";
import { PARTNERS } from "../partnerDetails";
import { MY_PARTNERS_DEMO } from "./myPartners.mock.data";
import { MY_PARTNER_APPLICATIONS_DEMO } from "./partnerApplicationMine.mock.data";
import * as partnerApplicationMineApi from "./partnerApplicationMine.api";
import {
  createDemoPartnershipSource,
  DEMO_APPLICATION_SUBMIT_BEAT_MS,
  DEMO_PARTNER_SAVE_BEAT_MS,
} from "./partnershipSource.demo";
import { createHttpPartnershipSource } from "./partnershipSource.http";
import { cardToPartner } from "./partners.adapters";
import * as partnersApi from "./partners.api";
import type {
  CreatePartnerApplicationDto,
  OwnedPartnerDTO,
  PartnerApplicationDTO,
  PartnerCardDTO,
} from "./partners.api";
import { dtoToOrgTier } from "./orgTiers.adapters";
import * as orgTiersApi from "./orgTiers.api";
import type { OrgTierDTO } from "./orgTiers.api";

vi.mock("./partners.api");
vi.mock("./partnerApplicationMine.api");
vi.mock("./orgTiers.api");

/** Resolves to whether the promise settled once the pending microtasks ran,
 *  without moving any timer. */
async function hasSettled(promise: Promise<unknown>): Promise<boolean> {
  let isSettled = false;
  void promise.then(() => {
    isSettled = true;
  });
  for (let tick = 0; tick < 10; tick += 1) await Promise.resolve();
  return isSettled;
}

const cardDto: PartnerCardDTO = {
  slug: "northside-lgbti-association",
  name: "Northside LGBTI+ Association",
  logo: "NA",
  region: "pt",
  regionLabel: "Portugal",
  city: "Lisbon",
  desc: "An illustrative advocacy and support partner.",
  tags: ["Rights", "Legal"],
  tier: "Operational",
  since: "Illustrative partner",
  featured: true,
  testimonialQuote: null,
  testimonialAuthor: null,
  testimonialRole: null,
};

const tierDto: OrgTierDTO = {
  slug: "partner",
  name: "Partner",
  priceDisplay: "Free",
  pricePeriod: "",
  dek: "For community organisations.",
  bullets: ["Listing"],
  footnote: "",
  ctaType: "propose",
  ctaLabel: "Apply",
  ctaTarget: null,
  featured: false,
};

describe("demo partnership source", () => {
  it("names its scope", () => {
    expect(createDemoPartnershipSource().scope).toBe("demo");
  });

  it("answers the whole registry as one page, whatever page is asked", async () => {
    const source = createDemoPartnershipSource();
    expect(await source.readPartnersPage({ region: "eu" }, 3)).toEqual({
      items: PARTNERS,
      total: PARTNERS.length,
      page: 1,
    });
    expect(partnersApi.getPartners).not.toHaveBeenCalled();
  });

  it("finds a registry partner and answers notFound for an unknown slug", async () => {
    const source = createDemoPartnershipSource();
    const knownPartner = PARTNERS[0]!;
    expect(await source.readPartner(knownPartner.slug)).toEqual({
      partner: knownPartner,
      notFound: false,
    });
    expect(await source.readPartner("no-such-partner")).toEqual({
      partner: undefined,
      notFound: true,
    });
  });

  it("answers each read from its fixture", async () => {
    const source = createDemoPartnershipSource();
    expect(await source.readFeaturedPartners()).toBe(FEATURED_PARTNERS_DEMO);
    expect(await source.readOrgTiers()).toBe(ORG_TIERS_DEMO);
    expect(await source.readMyPartners()).toBe(MY_PARTNERS_DEMO);
    expect(await source.readMyPartnerApplications()).toBe(
      MY_PARTNER_APPLICATIONS_DEMO,
    );
  });

  describe("writes", () => {
    beforeEach(() => {
      vi.useFakeTimers();
    });
    afterEach(() => {
      vi.useRealTimers();
    });

    it("keeps each write's beat and answers null with nothing sent", async () => {
      const source = createDemoPartnershipSource();
      const beats: Array<[() => Promise<unknown>, number]> = [
        [() => source.updateMyPartner("p1", {}), DEMO_PARTNER_SAVE_BEAT_MS],
        [
          () =>
            source.submitPartnerApplication({} as CreatePartnerApplicationDto),
          DEMO_APPLICATION_SUBMIT_BEAT_MS,
        ],
      ];
      for (const [write, delayMs] of beats) {
        const pending = write();
        await vi.advanceTimersByTimeAsync(delayMs - 1);
        expect(await hasSettled(pending)).toBe(false);
        await vi.advanceTimersByTimeAsync(1);
        expect(await pending).toBeNull();
      }
      expect(partnersApi.updateMyPartner).not.toHaveBeenCalled();
      expect(partnersApi.createPartnerApplication).not.toHaveBeenCalled();
    });
  });
});

describe("live partnership source", () => {
  afterEach(() => {
    vi.clearAllMocks();
  });

  it("names its scope", () => {
    expect(createHttpPartnershipSource().scope).toBe("live");
  });

  it("passes the region and page through and adapts each card", async () => {
    vi.mocked(partnersApi.getPartners).mockResolvedValue({
      items: [cardDto],
      total: 21,
      page: 2,
      pageSize: 20,
    });
    const source = createHttpPartnershipSource();
    const page = await source.readPartnersPage({ region: "pt" }, 2);
    expect(partnersApi.getPartners).toHaveBeenCalledWith({
      region: "pt",
      page: 2,
    });
    expect(page).toEqual({
      items: [cardToPartner(cardDto)],
      total: 21,
      page: 2,
    });
  });

  it("asks for the featured partners only", async () => {
    vi.mocked(partnersApi.getPartners).mockResolvedValue({
      items: [cardDto],
      total: 1,
      page: 1,
      pageSize: 20,
    });
    const source = createHttpPartnershipSource();
    expect(await source.readFeaturedPartners()).toEqual([
      cardToPartner(cardDto),
    ]);
    expect(partnersApi.getPartners).toHaveBeenCalledWith({ featured: true });
  });

  it("answers notFound on a 404 and lets every other failure through", async () => {
    const source = createHttpPartnershipSource();
    vi.mocked(partnersApi.getPartner).mockRejectedValueOnce(
      new ApiError(404, "Not found"),
    );
    expect(await source.readPartner("hidden-partner")).toEqual({
      partner: undefined,
      notFound: true,
    });
    expect(partnersApi.getPartner).toHaveBeenCalledWith("hidden-partner");

    const outage = new ApiError(503, "Unavailable");
    vi.mocked(partnersApi.getPartner).mockRejectedValueOnce(outage);
    await expect(source.readPartner("any-partner")).rejects.toBe(outage);
  });

  it("adapts the partnership tiers", async () => {
    vi.mocked(orgTiersApi.getOrgTiers).mockResolvedValue([tierDto]);
    const source = createHttpPartnershipSource();
    expect(await source.readOrgTiers()).toEqual([dtoToOrgTier(tierDto)]);
  });

  it("sends the member's own reads and writes to their endpoints", async () => {
    const owned = [{ id: "p1" }] as OwnedPartnerDTO[];
    const application = { id: "a1" } as PartnerApplicationDTO;
    vi.mocked(partnersApi.getMyPartners).mockResolvedValue(owned);
    vi.mocked(partnersApi.updateMyPartner).mockResolvedValue(owned[0]!);
    vi.mocked(partnersApi.createPartnerApplication).mockResolvedValue(
      application,
    );
    vi.mocked(
      partnerApplicationMineApi.getMyPartnerApplications,
    ).mockResolvedValue([]);
    const source = createHttpPartnershipSource();
    const applicationDto = {
      name: "Northside LGBTI+ Association",
    } as CreatePartnerApplicationDto;

    expect(await source.readMyPartners()).toBe(owned);
    expect(await source.updateMyPartner("p1", {})).toBe(owned[0]);
    expect(await source.submitPartnerApplication(applicationDto)).toBe(
      application,
    );
    expect(await source.readMyPartnerApplications()).toEqual([]);
    expect(partnersApi.updateMyPartner).toHaveBeenCalledWith("p1", {});
    expect(partnersApi.createPartnerApplication).toHaveBeenCalledWith(
      applicationDto,
    );
  });
});

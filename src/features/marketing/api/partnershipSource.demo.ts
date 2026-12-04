import type { PartnershipSource } from "./partnershipSource";

/** The beat the demo profile save takes before it answers. */
export const DEMO_PARTNER_SAVE_BEAT_MS = 500;
/** The beat the demo application submit takes before it answers. */
export const DEMO_APPLICATION_SUBMIT_BEAT_MS = 650;

function wait(delayMs: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, delayMs));
}

/**
 * The demo partnership adapter: every read answers from the prototype's
 * fixtures, loaded on first use so they stay off the live bundle, and every
 * write resolves after a short beat with nothing stored.
 */
export function createDemoPartnershipSource(): PartnershipSource {
  return {
    scope: "demo",

    // The page's own registry as one page: loaded equals total, so no
    // "Load more" ever appears.
    readPartnersPage: async () => {
      const { PARTNERS } = await import("../partnerDetails");
      return { items: PARTNERS, total: PARTNERS.length, page: 1 };
    },
    readPartner: async (slug) => {
      const { getPartner } = await import("../partnerLookup");
      const partner = getPartner(slug);
      return { partner, notFound: !partner };
    },
    readFeaturedPartners: async () => {
      const { FEATURED_PARTNERS_DEMO } =
        await import("../forOrganisationsProof.data");
      return FEATURED_PARTNERS_DEMO;
    },
    readOrgTiers: async () => {
      const { ORG_TIERS_DEMO } = await import("../orgTiers.data");
      return ORG_TIERS_DEMO;
    },

    readMyPartners: async () => {
      const { MY_PARTNERS_DEMO } = await import("./myPartners.mock.data");
      return MY_PARTNERS_DEMO;
    },
    // The editor still runs its full save and success path against the mock.
    updateMyPartner: async () => {
      await wait(DEMO_PARTNER_SAVE_BEAT_MS);
      return null;
    },
    readMyPartnerApplications: async () => {
      const { MY_PARTNER_APPLICATIONS_DEMO } =
        await import("./partnerApplicationMine.mock.data");
      return MY_PARTNER_APPLICATIONS_DEMO;
    },
    submitPartnerApplication: async () => {
      await wait(DEMO_APPLICATION_SUBMIT_BEAT_MS);
      return null;
    },
  };
}

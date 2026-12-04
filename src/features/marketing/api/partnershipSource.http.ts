import { ApiError } from "../../../shared/api/client";
import type { PartnershipSource } from "./partnershipSource";
import { getMyPartnerApplications } from "./partnerApplicationMine.api";
import { cardToPartner, detailToPartner } from "./partners.adapters";
import {
  createPartnerApplication,
  getMyPartners,
  getPartner,
  getPartners,
  updateMyPartner,
} from "./partners.api";
import { dtoToOrgTier } from "./orgTiers.adapters";
import { getOrgTiers } from "./orgTiers.api";

/** The live partnership adapter: every read and write goes to the API and
 *  maps through the partner adapters. It never imports a fixture. */
export function createHttpPartnershipSource(): PartnershipSource {
  return {
    scope: "live",

    readPartnersPage: async (params, page) => {
      const response = await getPartners({ ...params, page });
      return {
        items: response.items.map(cardToPartner),
        total: response.total,
        page: response.page,
      };
    },
    // A 404 means the partner is not approved (partners stay hidden until
    // triaged), so it answers the not-found path. Other statuses propagate.
    readPartner: async (slug) => {
      try {
        const dto = await getPartner(slug);
        return { partner: detailToPartner(dto), notFound: false };
      } catch (error) {
        if (error instanceof ApiError && error.status === 404) {
          return { partner: undefined, notFound: true };
        }
        throw error;
      }
    },
    readFeaturedPartners: async () => {
      const page = await getPartners({ featured: true });
      return page.items.map(cardToPartner);
    },
    readOrgTiers: async () => {
      const dtos = await getOrgTiers();
      return dtos.map(dtoToOrgTier);
    },

    readMyPartners: () => getMyPartners(),
    updateMyPartner: (id, dto) => updateMyPartner(id, dto),
    readMyPartnerApplications: () => getMyPartnerApplications(),
    submitPartnerApplication: (dto) => createPartnerApplication(dto),
  };
}

import { partnerCardToPlace } from "../directoryPartners.adapters";
import {
  getDirectoryPartners,
  type DirectoryPartnerPlace,
} from "../directoryPartners.api";

/** The members-only "Businesses we partner with" row. */
export interface DirectoryPartnersPort {
  /** The showing partners, in order. The live adapter lets an `ApiError`
   *  propagate untouched. */
  partners(signal?: AbortSignal): Promise<DirectoryPartnerPlace[]>;
}

/** Live: `GET /directory/partners` (`ActiveMemberGuard`,
 *  `private, no-store`), adapted. It never reads a fixture. */
export function httpDirectoryPartners(): DirectoryPartnersPort {
  return {
    partners: async (signal) => {
      const cards = await getDirectoryPartners(signal);
      return cards.map(partnerCardToPlace);
    },
  };
}

/** Demo: the shared demo store the admin Partners tab writes to, loaded on
 *  first use so its seed stays off the directory's first paint. */
export function demoDirectoryPartners(): DirectoryPartnersPort {
  return {
    partners: async () => {
      const demoStore = await import("../../directoryPartnersDemoStore");
      return demoStore.demoPublicDirectoryPartners();
    },
  };
}

import { useQuery } from "@tanstack/react-query";
import { useAuth } from "../../../app/providers/authContext";
import { useDemoMode } from "../../../app/providers/DemoModeProvider";
import { getPartners } from "./partners.api";
import { cardToPartner } from "./partners.adapters";
import type { Partner } from "../partnerDetails.types";
import type { PartnerTestimonial } from "../partnerDetails.types";

export interface FeaturedPartnersResult {
  partners: Partner[];
  /** The first featured partner that carries a quote (null when none do). */
  testimonial: PartnerTestimonial | null;
  isLoading: boolean;
  /** True when the featured-partners read failed (DES-22). The rail is proof,
   *  so a caller may choose to render nothing, and it must still be able to tell
   *  "no featured partners" apart from "the read failed". */
  isError: boolean;
  /** Re-run the failed read. */
  refetch: () => void;
}

/** Pick the first featured partner with a testimonial for the quote card. */
function firstTestimonial(partners: Partner[]): PartnerTestimonial | null {
  return partners.find((partner) => partner.testimonial)?.testimonial ?? null;
}

/**
 * Featured partners for the For Organisations proof rail. Demo mode returns
 * the colocated FEATURED_PARTNERS_DEMO; live mode calls GET /partners?featured=true
 * (approved + featured only) and adapts each card. Partners are for signed-in
 * members only in both modes, so a signed-out visitor runs no query and gets
 * an empty rail, which the page leaves out.
 */
export function useFeaturedPartners(): FeaturedPartnersResult {
  const { demoMode } = useDemoMode();
  const { loggedIn } = useAuth();
  const query = useQuery<Partner[]>({
    queryKey: ["featured-partners", demoMode, loggedIn],
    enabled: loggedIn,
    queryFn: async () => {
      if (demoMode) {
        const { FEATURED_PARTNERS_DEMO } =
          await import("../forOrganisationsProof.data");
        return FEATURED_PARTNERS_DEMO;
      }
      const page = await getPartners({ featured: true });
      return page.items.map(cardToPartner);
    },
  });
  const partners = query.data ?? [];
  return {
    partners,
    testimonial: firstTestimonial(partners),
    isLoading: query.isLoading,
    isError: query.isError,
    refetch: () => void query.refetch(),
  };
}

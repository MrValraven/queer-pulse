import { useMutation, useQueryClient } from "@tanstack/react-query";
import { MY_LISTING_CLAIMS_KEY } from "../listBusiness/api/useListingClaims";
import type { ClaimListingInput } from "./directorySource/listingFilings";
import { useDirectorySource } from "./useDirectorySource";

export type { ClaimListingInput } from "./directorySource/listingFilings";

/**
 * "Claim this existing listing": a member who runs a business already
 * listed by someone else (or by no one) asks a moderator to reassign
 * ownership to them (`POST /listings/:ref/claim`). Distinct from
 * `useDisputeListing` (a content-accuracy report) and from the "list your
 * business" wizard (which always creates a brand-new listing). The directory
 * source answers it: the demo adapter never touches the network.
 */
export function useClaimListing(ref: string) {
  const source = useDirectorySource();
  const queryClient = useQueryClient();

  return useMutation<void, Error, ClaimListingInput>({
    // DirectoryClaimModal renders its own error state, so silence the global
    // duplicate toast.
    meta: { silentError: true },
    mutationFn: (input) => source.claimListing(ref, input),
    // So the claim is already on "Claims you've filed" when the claimant
    // follows the link out of the confirmation panel. Only a side that stores
    // the claim has that page to refresh.
    onSuccess: () => {
      if (!source.capabilities.hasFiledClaimsPage) return;
      void queryClient.invalidateQueries({ queryKey: MY_LISTING_CLAIMS_KEY });
    },
  });
}

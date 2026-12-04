import { useMutation } from "@tanstack/react-query";
import type { DisputeListingInput } from "./directorySource/listingFilings";
import { useDirectorySource } from "./useDirectorySource";

export type { DisputeListingInput } from "./directorySource/listingFilings";

/**
 * "Report / dispute a listing": anyone (including the named business itself)
 * contests or claims a directory listing through the SHARED report+moderation
 * pipeline (`POST /listings/:ref/dispute`, a `listing_dispute`-coded report).
 * Modeled exactly on `useSuggestEdit`: there's no local cache shaped like a
 * moderation inbox to patch here, so the demo adapter never touches the
 * network and just resolves success after a short beat, while live POSTs to
 * the endpoint.
 */
export function useDisputeListing(ref: string) {
  const source = useDirectorySource();

  return useMutation<void, Error, DisputeListingInput>({
    // DirectoryDisputeModal renders its own error state, so silence the global
    // duplicate toast.
    meta: { silentError: true },
    mutationFn: (input) => source.disputeListing(ref, input),
  });
}

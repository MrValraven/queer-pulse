import { useMutation } from "@tanstack/react-query";
import type { SuggestEditInput } from "./directorySource/listingFilings";
import { useDirectorySource } from "./useDirectorySource";

export type {
  SuggestEditField,
  SuggestEditInput,
} from "./directorySource/listingFilings";

/**
 * "Suggest an edit" on a directory listing: a non-owner member flags a
 * correction (which field + a note) for the owner to see. There's no local
 * cache shaped like a suggestion inbox to patch (the owner sees these
 * elsewhere, on another page), so the demo adapter never touches the network
 * and just resolves success after a short beat, mirroring
 * `useSuggestLandlord`. Live POSTs to the member-gated endpoint.
 */
export function useSuggestEdit(slug: string) {
  const source = useDirectorySource();

  return useMutation<void, Error, SuggestEditInput>({
    // DirectorySuggestEditModal toasts its own error, so silence the global duplicate.
    meta: { silentError: true },
    mutationFn: (input) => source.suggestEdit(slug, input),
  });
}

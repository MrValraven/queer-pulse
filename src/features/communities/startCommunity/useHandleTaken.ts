import { useQuery } from "@tanstack/react-query";
import { useDebouncedValue } from "../../../shared/hooks";
import { communityKeysFor } from "../api/communityQueryKeys";
import { useCommunitySource } from "../api/useCommunitySource";

/**
 * Best-effort "is this address already someone else's?" check for the wizard's
 * handle field, so a founder finds out on chapter 8 before the submit that
 * ends the whole flow in a generic failure.
 *
 * Deliberately one-sided. A 200 from `GET /communities/:handle` is proof the
 * handle is taken and we say so. Anything else leaves the question open: that
 * endpoint 404s a private community to a non-member, so an "available" claim
 * would be a promise this check cannot keep. Silence there, and the real
 * answer stays with the server's 409 on create (mapped to the same inline
 * field error by `StartCommunityPage`).
 *
 * Only an adapter with `hasHandleTakenProbe` asks; the prototype has no
 * directory to ask, so it never probes.
 */
export function useHandleTaken(handle: string): boolean {
  const source = useCommunitySource();
  // Only ask once they stop typing: the wizard slugifies on every keystroke.
  const debouncedHandle = useDebouncedValue(handle.trim(), 500);
  const query = useQuery({
    queryKey: communityKeysFor(source.scope).handleTaken(debouncedHandle),
    enabled:
      source.capabilities.hasHandleTakenProbe && debouncedHandle.length > 1,
    // A taken handle stays taken; no reason to re-ask while the founder edits
    // around it.
    staleTime: 60_000,
    retry: false,
    queryFn: () => source.readHandleTaken(debouncedHandle),
  });
  return query.data === true;
}

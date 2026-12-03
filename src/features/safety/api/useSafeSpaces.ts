import { useQuery } from "@tanstack/react-query";
import { useDemoMode } from "../../../app/providers/DemoModeProvider";
import { getSpace, type AnySpace } from "../safeSpaces";
import { safeSpaceDetailDtoToSpace } from "./safeSpaces.adapters";
import { getSafeSpace } from "./safeSpaces.api";

export const SAFE_SPACES_KEY = "safeSpaces";

/**
 * A single safe space by slug, read by the admin safe-space modal
 * (`AdminSafeSpaceModal`) to seed its draft from the listing's profile.
 * Demo resolves against the mock registry via `getSpace`; live fetches the
 * members-only `GET /directory/safe-spaces/:slug` (`private, no-store`) and
 * adapts the discriminated verified/removed payload.
 *
 * Returns `{ space, isLoading, isError, error, refetch }` so a caller can tell
 * "still loading", "no safe space by that slug" and "the read failed" apart.
 *
 * The 404 is handed to the CALLER as an `ApiError`, the same shape
 * `useHousingListing`/`HousingListingPage` settled on, rather than being caught
 * here. Catching it and returning `undefined` looked like "resolve to not
 * found", but react-query rejects `undefined` as query data outright (it throws
 * `<queryHash> data is undefined`), so every 404 landed in the query's ERROR
 * state anyway: the failure was retried once and the cache-level handler raised
 * a "Something went wrong" toast that a real 404 is explicitly exempt from.
 * `null` is the value that means "nothing here", and react-query accepts it.
 */
export function useSafeSpace(slug: string | undefined): {
  space: AnySpace | undefined;
  isLoading: boolean;
  /** True when the read failed, a 404 included. Pair it with `error` below to
   *  tell "this slug names no safe space" from an outage: an outage must never
   *  be reported to a member as "this safe space does not exist" (DES-22). */
  isError: boolean;
  /** The raw failure, so a caller can tell a 404 (not found) from an outage
   *  (retryable). Mirrors `HousingListingPage`'s `isNotFound` computation. */
  error: unknown;
  /** Re-runs the failed fetch. */
  refetch: () => void;
} {
  const { demoMode } = useDemoMode();
  const query = useQuery<AnySpace | null>({
    queryKey: [SAFE_SPACES_KEY, "detail", slug, demoMode],
    enabled: slug !== undefined,
    // `null` rather than `undefined` for a demo slug that names nothing:
    // `undefined` reads as "no initial data" and would put the query into a
    // pending state the demo registry can answer synchronously.
    initialData: demoMode ? (getSpace(slug) ?? null) : undefined,
    queryFn: async () => {
      if (demoMode) return getSpace(slug) ?? null;
      if (slug === undefined) return null;
      // A 404 propagates deliberately: the caller reads it off `error` and
      // decides between not-found and retry. See the doc comment above.
      return safeSpaceDetailDtoToSpace(await getSafeSpace(slug));
    },
  });
  return {
    space: query.data ?? undefined,
    isLoading: query.isLoading,
    isError: query.isError,
    error: query.error,
    refetch: () => void query.refetch(),
  };
}

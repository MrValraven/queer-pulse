import { useQuery } from "@tanstack/react-query";
import { scopeOf } from "../../../shared/api/sourceScope";
import type { DirectoryPartnerPlace } from "./directoryPartners.api";
import { DIRECTORY_KEY, directoryKeysFor } from "./directoryQueryKey";
import { useDirectorySource } from "./useDirectorySource";

/** Prefix of every partners query, so an admin mutation can invalidate the
 *  partners row in both modes at once. */
export const DIRECTORY_PARTNERS_QUERY_ROOT = [
  DIRECTORY_KEY,
  "partners",
] as const;

/** The partners row's key for one mode, for callers outside the seam (tests
 *  read the demo entry). The same array `directoryKeysFor(...).partners()`
 *  builds. */
export const directoryPartnersKey = (isDemoMode: boolean) =>
  directoryKeysFor(scopeOf(isDemoMode)).partners();

export interface DirectoryPartnersResult {
  partners: DirectoryPartnerPlace[];
  isLoading: boolean;
  isError: boolean;
}

/** Returned while loading or after a failure: one shared array, so a caller's
 *  memo over `partners` stays stable from render to render. */
const NO_PARTNERS: DirectoryPartnerPlace[] = [];

/**
 * The "Businesses we partner with" row, shown to members only. Live, it reads
 * `GET /directory/partners` (`ActiveMemberGuard`, answered with
 * `Cache-Control: private, no-store`); demo, it reads the shared demo store
 * the admin Partners tab writes to. Both through the directory source
 * (`directorySource/partners.ts`). A failed read stays quiet (`silentError`):
 * the row keeps closed and the directory below carries on.
 */
export function useDirectoryPartners(): DirectoryPartnersResult {
  const source = useDirectorySource();
  const query = useQuery<DirectoryPartnerPlace[]>({
    queryKey: directoryKeysFor(source.scope).partners(),
    meta: { silentError: true },
    queryFn: ({ signal }) => source.partners(signal),
  });
  return {
    partners: query.data ?? NO_PARTNERS,
    isLoading: query.isLoading,
    isError: query.isError,
  };
}

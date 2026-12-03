import { useQuery } from "@tanstack/react-query";
import { isDemoScope } from "../../../shared/api/sourceScope";
import { useFormat } from "../../../shared/i18n/format";
import { useTranslation } from "../../../shared/i18n/useTranslation";
import type { HostSpace } from "../hostPage.data";
import { useEventSource } from "./useEventSource";

const HOST_SPACES_KEY = "host-spaces";

/**
 * Partner venues for the host page's "Partner spaces" card. Demo mode returns
 * the colocated fixture and never hits the network; live mode fetches the
 * `GET /directory/spaces` (members only, `private, no-store`; listings flagged
 * as partner venues) and composes each card's note line via the adapter.
 *
 * `language` sits in the query key because the adapter resolves the "up to N"
 * connector through `t()`/`fmt`, so a language switch must re-map the fetched
 * DTOs so every string is current (mirrors `useAdminCommunities`).
 */
export function useHostSpaces() {
  const source = useEventSource();
  const { language } = useTranslation();
  const fmt = useFormat();
  return useQuery<HostSpace[]>({
    queryKey: [HOST_SPACES_KEY, isDemoScope(source.scope), language],
    initialData: source.hostSpacesSnapshot(),
    queryFn: () => source.readHostSpaces(fmt),
  });
}

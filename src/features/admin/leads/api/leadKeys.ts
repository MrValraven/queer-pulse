import {
  isDemoScope,
  type SourceScope,
} from "../../../../shared/api/sourceScope";
import type { LeadListFilters } from "./leads.types";

/** Every leads query key (contract section 10.2). The mode rides at the
 *  end, since a demo/live switch keeps the query cache. */
export const leadKeys = {
  root: ["admin", "leads"] as const,
  listRoot: ["admin", "leads", "list"] as const,
  list: (filters: LeadListFilters, isDemoMode: boolean) =>
    ["admin", "leads", "list", filters, { demo: isDemoMode }] as const,
  detailRoot: ["admin", "leads", "detail"] as const,
  detail: (leadId: string, isDemoMode: boolean) =>
    ["admin", "leads", "detail", leadId, { demo: isDemoMode }] as const,
  dueCountRoot: ["admin", "leads", "dueCount"] as const,
  dueCount: (isDemoMode: boolean) =>
    ["admin", "leads", "dueCount", { demo: isDemoMode }] as const,
  personaSearchRoot: ["admin", "leads", "personaSearch"] as const,
  personaSearch: (term: string, isDemoMode: boolean) =>
    ["admin", "leads", "personaSearch", term, { demo: isDemoMode }] as const,
  staffSearchRoot: ["admin", "leads", "staffSearch"] as const,
  staffSearch: (term: string, isDemoMode: boolean) =>
    ["admin", "leads", "staffSearch", term, { demo: isDemoMode }] as const,
};

/** The leads keys of one source scope, byte for byte the keys `leadKeys`
 *  builds from the demo flag, so a caller outside the workspace that still
 *  passes the flag matches the same cache entries. The roots carry no
 *  scope: an invalidation by root reaches both modes. */
export function leadKeysFor(scope: SourceScope) {
  const isDemoMode = isDemoScope(scope);
  return {
    root: leadKeys.root,
    listRoot: leadKeys.listRoot,
    list: (filters: LeadListFilters) => leadKeys.list(filters, isDemoMode),
    detailRoot: leadKeys.detailRoot,
    detail: (leadId: string) => leadKeys.detail(leadId, isDemoMode),
    dueCountRoot: leadKeys.dueCountRoot,
    dueCount: () => leadKeys.dueCount(isDemoMode),
    personaSearchRoot: leadKeys.personaSearchRoot,
    personaSearch: (term: string) => leadKeys.personaSearch(term, isDemoMode),
    staffSearchRoot: leadKeys.staffSearchRoot,
    staffSearch: (term: string) => leadKeys.staffSearch(term, isDemoMode),
  };
}

/** The keys a leads hook reads from `useLeadWorkspace()`. */
export type LeadKeys = ReturnType<typeof leadKeysFor>;

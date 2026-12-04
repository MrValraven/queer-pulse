import { adminQueue } from "../queue/adminQueue";
import {
  getAdminResourceSuggestions,
  type AdminResourceSuggestionDTO,
  type ResourceListingCategory,
} from "./adminResourceSuggestions.api";

export type AdminResourceSuggestionCategoryFilter =
  ResourceListingCategory | "all";

interface ResourceSuggestionQueueFilter {
  category: AdminResourceSuggestionCategoryFilter;
}

/**
 * Platform-wide resource-suggestion list for the admin review queue,
 * paginated and optionally filtered by category. Demo mode returns the
 * colocated fixture (filtered client-side) as a single synthetic page and
 * never hits the network. Live mode calls
 * `GET /admin/resource-suggestions?page&category`, stopping once
 * `page * pageSize` reaches the server's real `total`.
 *
 * A decided row stays on every tab that holds it until the next refetch.
 */
export const resourceSuggestionQueue = adminQueue<
  AdminResourceSuggestionDTO,
  ResourceSuggestionQueueFilter
>({
  keyPrefix: "admin-resource-suggestions",
  filterFields: ["category"],
  fetchPage: ({ filter, pageParam }) =>
    getAdminResourceSuggestions({
      page: pageParam,
      category: filter.category === "all" ? undefined : filter.category,
    }),
  demoRows: async () =>
    (await import("../adminResourceSuggestions.data"))
      .ADMIN_RESOURCE_SUGGESTIONS,
  matchesFilter: (suggestion, { category }) =>
    category === "all" || suggestion.category === category,
  shouldDropRowsLeavingFilter: false,
});

/** One category tab of the resource-suggestion queue. */
export function useAdminResourceSuggestions(
  filter: AdminResourceSuggestionCategoryFilter,
) {
  const { query, rows, total } = resourceSuggestionQueue.useList({
    category: filter,
  });
  return { ...query, suggestions: rows, total };
}

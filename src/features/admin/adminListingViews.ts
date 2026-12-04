import { useStaffCapabilities } from "./staffCapabilities/useStaffCapabilities";

/** The views on the directory admin page (`/admin/listings`). */
export type ListingViewTab =
  "queue" | "editSuggestions" | "claims" | "drafts" | "partners";

/** What a Moderator or a `directory_moderator` grant holder can open. */
const REVIEW_VIEWS: readonly ListingViewTab[] = [
  "queue",
  "editSuggestions",
  "claims",
];

/** Unfinished drafts and directory partners are Admin only: their routes are
 *  `@Roles(Admin)`, so nobody else is offered a tab the API refuses. */
const ADMIN_VIEWS: readonly ListingViewTab[] = [
  ...REVIEW_VIEWS,
  "drafts",
  "partners",
];

/** The views the viewer may open; the demo follows the role switcher. */
export function useListingViews(): ListingViewTab[] {
  const { seesAdminListingViews } = useStaffCapabilities();
  return seesAdminListingViews ? [...ADMIN_VIEWS] : [...REVIEW_VIEWS];
}

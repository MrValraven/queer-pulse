import type { SourceScope } from "../../../shared/api/sourceScope";
import type { Formatters } from "../../../shared/i18n/format";
import type { Language } from "../../../shared/i18n/types";
import type { PendingListing } from "../listBusiness/listBusiness.data";
import type { DirectoryAdultPort } from "./directorySource/adult";
import type { DirectoryCatalogPort } from "./directorySource/catalog";
import type { DirectoryDetailPort } from "./directorySource/detail";
import type { DirectoryDetailExtrasPort } from "./directorySource/detailExtras";
import type { DirectoryListingContactPort } from "./directorySource/listingContact";
import type { DirectoryListingFilingsPort } from "./directorySource/listingFilings";
import type { DirectoryPartnersPort } from "./directorySource/partners";
import type { DirectoryPlacesPagePort } from "./directorySource/places";
import type { DirectoryReviewsPort } from "./directorySource/reviews";

/** Who is reading, as far as a directory adapter needs to know. */
export interface DirectorySourceViewer {
  readonly isLoggedIn: boolean;
  /** The viewer's own profile photo (`useAuth().user.profile.avatarUrl`),
   *  shown on a demo submission they made. Absent when signed out. */
  readonly avatarUrl: string | null | undefined;
}

/**
 * Everything an adapter reads from the React tree, gathered once by
 * `useDirectorySource`. Adapters never call hooks. Later areas add fields
 * here (keep each one readonly).
 */
export interface DirectorySourceEnv {
  /** Locale formatters from `useFormat`, for the live DTO mappers. */
  readonly fmt: Formatters;
  readonly language: Language;
  readonly viewer: DirectorySourceViewer;
  /**
   * The submitted listings overlay (`useDirectoryListingsActions().local`).
   * Demo: the whole demo store. Live: session-local optimistic additions,
   * which no live read consults. A getter, so an adapter reads it at call
   * time.
   */
  readonly readSubmittedListings: () => readonly PendingListing[];
}

/** Sync facts about an adapter, named after the behaviour they switch. */
export interface DirectorySourceCapabilities {
  /**
   * True when the detail answer depends on whether the viewer is signed in
   * on this side of the network (demo hides the 18+ fixture from a signed-out
   * viewer), so the detail query key carries the signed-in state and signing
   * in re-reads the page. Live answers false: the request carries the
   * session cookie, live sign-in is a full reload and sign-out clears the
   * cache, so keying on it would only fetch every detail twice on a
   * signed-in hard load (`loggedIn` settles after `/auth/me`).
   */
  readonly isDetailViewerScoped: boolean;
  /**
   * True when the grid's page is filtered in memory, so a filter change
   * answers at once: the grid keeps the previous page on screen while the
   * new one lands (react-query `placeholderData`), and a chip press or a
   * search keystroke never paints a skeleton. Live answers false: a server
   * filter change loads from scratch and shows its skeleton, as it always
   * has.
   */
  readonly isPageFilteredInMemory: boolean;
  /**
   * True when a filed ownership claim is stored where the claims page
   * (`routes.listingClaims`) lists it, so the detail aside's "See the claims
   * you've filed" link and the claim confirmation's track link show. Demo
   * answers false: a demo claim resolves in the browser and is never stored,
   * so that page would answer "you haven't claimed a listing yet".
   */
  readonly hasFiledClaimsPage: boolean;
  /**
   * True when the detail page's staff band offers the admin listing editor
   * link to every directory moderator, because in the demo only a simulated
   * admin holds a directory grant (see `useMyStaffRoles`). Live answers
   * false: the edit route and its PATCH are Admin only, so the link needs the
   * viewer's own admin role.
   */
  readonly isListingEditorOpenToModerators: boolean;
  /**
   * True when a dispute or an ownership claim against a listing resolves in
   * the browser, so the contest menu offers both even for a listing whose
   * detail carried no `ref`. Live answers false: the server addresses a
   * listing by its `ref`, so without one both paths stay hidden.
   */
  readonly isListingFilingLocal: boolean;
  /**
   * True when a write lands on a server whose reads the hook refetches
   * after it: a sent enquiry refreshes the inbox and the contact read, and a
   * review edit or owner reply refreshes the listing detail. Demo answers
   * false: nothing persists, so the hook patches the cached detail itself
   * and refetches nothing.
   */
  readonly isServerReconciled: boolean;
}

/**
 * The directory's one data port. Each area port lives in
 * `directorySource/<area>.ts`; this type is their intersection, so a wave
 * adds an area by adding one `& Directory<Area>Port` here and one spread line
 * in each factory (`directorySource.http.ts`, `directorySource.demo.ts`).
 */
export type DirectorySource = {
  readonly scope: SourceScope;
  readonly capabilities: DirectorySourceCapabilities;
} & DirectoryDetailPort &
  DirectoryDetailExtrasPort &
  DirectoryCatalogPort &
  DirectoryPlacesPagePort &
  DirectoryAdultPort &
  DirectoryPartnersPort &
  DirectoryListingFilingsPort &
  DirectoryListingContactPort &
  DirectoryReviewsPort;

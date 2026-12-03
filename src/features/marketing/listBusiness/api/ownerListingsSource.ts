import type { SourceScope } from "../../../../shared/api/sourceScope";
import type { PendingListing } from "../listBusiness.data";

/** The member's own listings as one read answers them. */
export interface MyListingsResult {
  items: PendingListing[];
  total: number;
}

/** What the account grid has on hand when it composes the submitted list. */
export interface SubmittedListingsInput {
  /** The app-wide overlay (`useDirectoryListingsActions().local`). Demo: the
   *  whole store. Live: optimistic additions the server may not return yet. */
  readonly local: readonly PendingListing[];
  /** Refs withdrawn or deleted this session. */
  readonly withdrawn: ReadonlySet<string>;
  /** Every listing the server returned for the member. Empty in demo. */
  readonly serverItems: readonly PendingListing[];
}

/** Sync facts about an adapter, named after the behaviour they switch. */
export interface OwnerListingsCapabilities {
  /**
   * True when the member's listings live on a server: the account grid reads
   * them (GET /listings/mine, every page) once the viewer is signed in. Demo
   * answers false: the local overlay is the whole store, so no read runs.
   */
  readonly isServerKept: boolean;
}

/**
 * The member's own listings port. `useOwnerListingsSource` picks the adapter
 * once; `useDirectoryListings` reads through it and never asks which one it
 * got.
 */
export interface OwnerListingsSource {
  readonly scope: SourceScope;
  readonly capabilities: OwnerListingsCapabilities;
  /** Every page of the member's own listings. Only called when
   *  `isServerKept` is true. */
  readAll(): Promise<MyListingsResult>;
  /** The list the account grid shows, newest first. */
  composeSubmitted(input: SubmittedListingsInput): PendingListing[];
}

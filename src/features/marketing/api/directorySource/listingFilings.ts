import { apiPost } from "../../../../shared/api/client";

export interface ClaimListingInput {
  /** Free-text note a moderator reads in the claim queue. Optional. */
  note?: string;
  /**
   * Required, and required `true`, mirroring `CreateListingClaimDto` on the
   * backend. Claiming a listing means becoming its owner, and the affirming
   * baseline is the condition of being in the directory at all, so a claim
   * carries the same pledge `AcceptListingOwnerOfferDto` collects from an
   * owner-offer accept. `DirectoryClaimModal` only ever calls this mutation
   * from behind its own ticked checkbox, so this is never sent `false`.
   */
  affirmingBaselineAccepted: true;
}

export interface DisputeListingInput {
  /** Free-text explanation a moderator reads in the queue. Required. */
  reason: string;
  /** Optional reachback for a disputer whose member account isn't obviously
   * the business (e.g. the venue itself contesting a "friendly" tag). */
  contactEmail?: string;
}

/** The 7 fields a member can flag as needing a correction, mirroring the
 *  backend's accepted `field` enum on `POST /directory/:slug/edit-suggestions`. */
export type SuggestEditField =
  | "hours"
  | "address"
  | "phone"
  | "website"
  | "description"
  | "attributes"
  | "other";

export interface SuggestEditInput {
  field: SuggestEditField;
  message: string;
  /**
   * The exact replacement value, when the member happens to know it: the new
   * phone number, the corrected address, the real closing time. Optional on
   * purpose. "The hours are wrong and I do not know what they are now" is a
   * genuinely useful report, so prose alone is always a valid submission.
   *
   * The server validates it against the rules of the real listing column the
   * chosen `field` writes to, and answers a 400 naming the constraint that
   * failed. It also refuses one on the `other` bucket, which maps to no column
   * at all, so the form never offers the input there.
   */
  proposedValue?: string;
}

/**
 * What a member files against a listing for a moderator or its owner to
 * read: an ownership claim, a dispute and a suggested correction. None of
 * them has a cached inbox on the detail page to patch.
 */
export interface DirectoryListingFilingsPort {
  /** `POST /listings/:ref/claim`. */
  readonly claimListing: (
    ref: string,
    input: ClaimListingInput,
  ) => Promise<void>;
  /** `POST /listings/:ref/dispute`. */
  readonly disputeListing: (
    ref: string,
    input: DisputeListingInput,
  ) => Promise<void>;
  /** `POST /directory/:slug/edit-suggestions`. */
  readonly suggestEdit: (
    slug: string,
    input: SuggestEditInput,
  ) => Promise<void>;
}

/** Live: each filing posts to its member-gated endpoint and lets an
 *  `ApiError` propagate untouched. Optional fields stay off the body when
 *  they are empty. */
export function httpDirectoryListingFilings(): DirectoryListingFilingsPort {
  return {
    claimListing: async (ref, input) => {
      await apiPost(`/listings/${ref}/claim`, {
        ...(input.note ? { note: input.note } : {}),
        affirmingBaselineAccepted: input.affirmingBaselineAccepted,
      });
    },
    disputeListing: async (ref, input) => {
      await apiPost(`/listings/${ref}/dispute`, {
        reason: input.reason,
        ...(input.contactEmail ? { contactEmail: input.contactEmail } : {}),
      });
    },
    suggestEdit: async (slug, input) => {
      await apiPost(`/directory/${slug}/edit-suggestions`, input);
    },
  };
}

/** The beat a demo filing takes before it answers, so the modal still shows
 *  its sending state. */
export const DEMO_FILING_BEAT_MS = 500;

function waitForDemoFiling(): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, DEMO_FILING_BEAT_MS));
}

/** Demo: every filing resolves in the browser after a short beat and is
 *  never stored or sent. */
export function demoDirectoryListingFilings(): DirectoryListingFilingsPort {
  return {
    claimListing: () => waitForDemoFiling(),
    disputeListing: () => waitForDemoFiling(),
    suggestEdit: () => waitForDemoFiling(),
  };
}

import {
  getListingContact,
  sendListingEnquiry,
  type ListingContactDTO,
  type ListingEnquirySentDTO,
} from "../listingEnquiries.api";

/** Writing to the business behind a listing: who is reachable, and the
 *  enquiry itself, delivered as a direct message. */
export interface DirectoryListingContactPort {
  /**
   * Whether this member can write to this listing's business. The demo
   * adapter answers from `isDemoOwnerOnPlatform`, the fixture's own flag the
   * page already renders; the live adapter never reads it.
   */
  readonly listingContact: (
    slug: string,
    isDemoOwnerOnPlatform: boolean,
    signal?: AbortSignal,
  ) => Promise<ListingContactDTO>;
  /** Sends one enquiry body. The live adapter lets an `ApiError` propagate
   *  untouched, so the composer can name the refusal. */
  readonly sendListingEnquiry: (
    slug: string,
    body: string,
  ) => Promise<ListingEnquirySentDTO>;
}

/** Live: `GET /directory/:slug/contact` and
 *  `POST /directory/:slug/enquiries`. */
export function httpDirectoryListingContact(): DirectoryListingContactPort {
  return {
    listingContact: (slug, _isDemoOwnerOnPlatform, signal) =>
      getListingContact(slug, signal),
    sendListingEnquiry: (slug, body) => sendListingEnquiry(slug, body),
  };
}

/** The beat a demo enquiry takes before it answers. */
export const DEMO_ENQUIRY_BEAT_MS = 500;

/**
 * Demo: the contact answer is built from the fixture's owner flag, and an
 * enquiry resolves after a short beat with nothing sent. The demo personas
 * never send anything, so nothing counts against them and there is no cap to
 * report.
 */
export function demoDirectoryListingContact(): DirectoryListingContactPort {
  return {
    listingContact: (_slug, isDemoOwnerOnPlatform) =>
      Promise.resolve<ListingContactDTO>({
        canMessageOwner: isDemoOwnerOnPlatform,
        unavailableReason: isDemoOwnerOnPlatform ? null : "unclaimed",
        replyRequiresConnection: true,
        followUpAwaitsReply: true,
        existingConversationId: null,
        hasReachedEnquiryLimit: false,
        enquiryLimitReason: null,
        enquiryLimitClearsAt: null,
      }),
    sendListingEnquiry: async () => {
      await new Promise((resolve) => setTimeout(resolve, DEMO_ENQUIRY_BEAT_MS));
      return {
        conversationId: "",
        enquiryId: "",
        replyRequiresConnection: true,
        followUpAwaitsReply: true,
      };
    },
  };
}

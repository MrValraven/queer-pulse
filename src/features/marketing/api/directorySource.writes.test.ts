import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import * as client from "../../../shared/api/client";
import type { Formatters } from "../../../shared/i18n/format";
import type { Review } from "../directoryPlaces";
import * as directoryApi from "./directory.api";
import type { DirectorySourceEnv } from "./directorySource";
import { createDemoDirectorySource } from "./directorySource.demo";
import { createHttpDirectorySource } from "./directorySource.http";
import { DEMO_ENQUIRY_BEAT_MS } from "./directorySource/listingContact";
import { DEMO_FILING_BEAT_MS } from "./directorySource/listingFilings";
import * as enquiriesApi from "./listingEnquiries.api";

function sourceEnv(): DirectorySourceEnv {
  return {
    fmt: {} as Formatters,
    language: "en",
    viewer: { isLoggedIn: true, avatarUrl: null },
    readSubmittedListings: () => [],
  };
}

const listingRef = "QPL-2026-0007";
const listingSlug = "a-farinha";

/** Resolves to whether the promise settled once the pending microtasks ran,
 *  without moving any timer. */
async function hasSettled(promise: Promise<unknown>): Promise<boolean> {
  let isSettled = false;
  void promise.then(() => {
    isSettled = true;
  });
  for (let tick = 0; tick < 10; tick += 1) await Promise.resolve();
  return isSettled;
}

describe("directory source write capability", () => {
  it("reconciles writes with a server in live only", () => {
    expect(
      createDemoDirectorySource(sourceEnv()).capabilities.isServerReconciled,
    ).toBe(false);
    expect(
      createHttpDirectorySource(sourceEnv()).capabilities.isServerReconciled,
    ).toBe(true);
  });
});

describe("demo directory source writes", () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });
  afterEach(() => {
    vi.useRealTimers();
    vi.restoreAllMocks();
  });

  it("keeps each filing's beat and sends nothing", async () => {
    const postSpy = vi.spyOn(client, "apiPost");
    const source = createDemoDirectorySource(sourceEnv());
    const filings: Array<() => Promise<unknown>> = [
      () =>
        source.claimListing(listingRef, { affirmingBaselineAccepted: true }),
      () => source.disputeListing(listingRef, { reason: "Closed for good" }),
      () =>
        source.suggestEdit(listingSlug, { field: "hours", message: "Shut" }),
    ];
    for (const filing of filings) {
      const pending = filing();
      await vi.advanceTimersByTimeAsync(DEMO_FILING_BEAT_MS - 1);
      expect(await hasSettled(pending)).toBe(false);
      await vi.advanceTimersByTimeAsync(1);
      expect(await hasSettled(pending)).toBe(true);
    }
    expect(postSpy).not.toHaveBeenCalled();
  });

  it("answers the contact read from the fixture's owner flag", async () => {
    const source = createDemoDirectorySource(sourceEnv());
    const reachable = await source.listingContact(listingSlug, true);
    const unclaimed = await source.listingContact(listingSlug, false);
    expect(reachable.canMessageOwner).toBe(true);
    expect(reachable.unavailableReason).toBeNull();
    expect(unclaimed.canMessageOwner).toBe(false);
    expect(unclaimed.unavailableReason).toBe("unclaimed");
    expect(unclaimed.hasReachedEnquiryLimit).toBe(false);
  });

  it("answers an enquiry after its beat with an empty thread", async () => {
    const sendSpy = vi.spyOn(enquiriesApi, "sendListingEnquiry");
    const source = createDemoDirectorySource(sourceEnv());
    const pending = source.sendListingEnquiry(listingSlug, "Open on Sunday?");
    await vi.advanceTimersByTimeAsync(DEMO_ENQUIRY_BEAT_MS);
    expect(await pending).toEqual({
      conversationId: "",
      enquiryId: "",
      replyRequiresConnection: true,
      followUpAwaitsReply: true,
    });
    expect(sendSpy).not.toHaveBeenCalled();
  });

  it("moves the helpful count from the one on screen, never below zero", async () => {
    const source = createDemoDirectorySource(sourceEnv());
    expect(
      await source.reviewHelpful(listingSlug, {
        reviewId: "r1",
        isVoting: true,
        currentHelpful: 2,
      }),
    ).toEqual({ reviewId: "r1", helpful: 3, hasVoted: true });
    expect(
      await source.reviewHelpful(listingSlug, {
        reviewId: "r1",
        isVoting: false,
        currentHelpful: 0,
      }),
    ).toEqual({ reviewId: "r1", helpful: 0, hasVoted: false });
  });

  it("resolves the review edit with no server copy and the reply at once", async () => {
    const source = createDemoDirectorySource(sourceEnv());
    expect(
      await source.editReview(listingSlug, "r1", { stars: 4, text: "Lovely" }),
    ).toBeNull();
    await expect(
      source.replyToReview(listingRef, "r1", "Thank you"),
    ).resolves.toBeUndefined();
  });
});

describe("live directory source writes", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("posts each filing to its endpoint, leaving empty optionals off", async () => {
    const postSpy = vi.spyOn(client, "apiPost").mockResolvedValue(undefined);
    const source = createHttpDirectorySource(sourceEnv());
    await source.claimListing(listingRef, { affirmingBaselineAccepted: true });
    await source.disputeListing(listingRef, {
      reason: "Closed for good",
      contactEmail: "owner@example.com",
    });
    await source.suggestEdit(listingSlug, { field: "phone", message: "New" });
    expect(postSpy).toHaveBeenCalledWith(`/listings/${listingRef}/claim`, {
      affirmingBaselineAccepted: true,
    });
    expect(postSpy).toHaveBeenCalledWith(`/listings/${listingRef}/dispute`, {
      reason: "Closed for good",
      contactEmail: "owner@example.com",
    });
    expect(postSpy).toHaveBeenCalledWith(
      `/directory/${listingSlug}/edit-suggestions`,
      { field: "phone", message: "New" },
    );
  });

  it("reads the contact and sends the enquiry through the enquiries api", async () => {
    const contactSpy = vi
      .spyOn(enquiriesApi, "getListingContact")
      .mockResolvedValue({} as enquiriesApi.ListingContactDTO);
    const sendSpy = vi
      .spyOn(enquiriesApi, "sendListingEnquiry")
      .mockResolvedValue({} as enquiriesApi.ListingEnquirySentDTO);
    const source = createHttpDirectorySource(sourceEnv());
    const controller = new AbortController();
    await source.listingContact(listingSlug, false, controller.signal);
    await source.sendListingEnquiry(listingSlug, "Open on Sunday?");
    expect(contactSpy).toHaveBeenCalledWith(listingSlug, controller.signal);
    expect(sendSpy).toHaveBeenCalledWith(listingSlug, "Open on Sunday?");
  });

  it("casts and clears a helpful vote at their own endpoints", async () => {
    const answer = { reviewId: "r1", helpful: 5, hasVoted: true };
    const voteSpy = vi
      .spyOn(directoryApi, "voteReviewHelpful")
      .mockResolvedValue(answer);
    const clearSpy = vi
      .spyOn(directoryApi, "clearReviewHelpful")
      .mockResolvedValue({ ...answer, helpful: 4, hasVoted: false });
    const source = createHttpDirectorySource(sourceEnv());
    const vote = { reviewId: "r1", currentHelpful: 99 };
    expect(
      await source.reviewHelpful(listingSlug, { ...vote, isVoting: true }),
    ).toEqual(answer);
    await source.reviewHelpful(listingSlug, { ...vote, isVoting: false });
    expect(voteSpy).toHaveBeenCalledWith(listingSlug, "r1");
    expect(clearSpy).toHaveBeenCalledWith(listingSlug, "r1");
  });

  it("answers the server's edited review and patches the owner reply", async () => {
    const serverReview = { id: "r1" } as Review;
    const editSpy = vi
      .spyOn(directoryApi, "editReview")
      .mockResolvedValue(serverReview);
    const patchSpy = vi.spyOn(client, "apiPatch").mockResolvedValue(undefined);
    const source = createHttpDirectorySource(sourceEnv());
    const input = { stars: 4, text: "Lovely" };
    expect(await source.editReview(listingSlug, "r1", input)).toBe(
      serverReview,
    );
    await source.replyToReview(listingRef, "r1", "Thank you");
    expect(editSpy).toHaveBeenCalledWith(listingSlug, "r1", input);
    expect(patchSpy).toHaveBeenCalledWith(
      `/listings/${listingRef}/reviews/r1/reply`,
      { text: "Thank you" },
    );
  });
});

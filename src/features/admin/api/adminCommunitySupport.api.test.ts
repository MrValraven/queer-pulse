import { describe, expect, it } from "vitest";
import { ApiError } from "../../../shared/api/client";
import { isSupportOfferAlreadyWaiting } from "./adminCommunitySupport.api";

describe("isSupportOfferAlreadyWaiting", () => {
  it("reads the waiting offer from its code", () => {
    expect(
      isSupportOfferAlreadyWaiting(
        new ApiError(409, "Already waiting", {
          code: "COMMUNITY_SUPPORT_OFFER_ALREADY_WAITING",
        }),
      ),
    ).toBe(true);
  });

  it("leaves any other 409 to the toast that names its cause", () => {
    expect(
      isSupportOfferAlreadyWaiting(
        new ApiError(409, "Archived", { code: "COMMUNITY_ARCHIVED" }),
      ),
    ).toBe(false);
  });
});

import { describe, expect, it } from "vitest";
import { ApiError } from "../../../shared/api/client";
import {
  isNoSecondSignatoryError,
  NO_SECOND_SIGNATORY_CODE,
} from "./communityBanRatifications.api";

describe("isNoSecondSignatoryError", () => {
  it("is true when the code is present, whatever the message says", () => {
    expect(
      isNoSecondSignatoryError(
        new ApiError(400, "Nobody else can sign this bar", {
          code: NO_SECOND_SIGNATORY_CODE,
        }),
      ),
    ).toBe(true);
  });

  it("is false when the message matches the old sentence but the code is absent", () => {
    expect(
      isNoSecondSignatoryError(
        new ApiError(400, "A permanent bar needs a second signature"),
      ),
    ).toBe(false);
  });

  it("is false when the message matches but the code names another cause", () => {
    expect(
      isNoSecondSignatoryError(
        new ApiError(400, "A permanent bar needs a second signature", {
          code: "COMMUNITY_BAN_RULE_STALE",
        }),
      ),
    ).toBe(false);
  });

  it("is false for an error that is not an ApiError", () => {
    expect(isNoSecondSignatoryError(new TypeError("Failed to fetch"))).toBe(
      false,
    );
  });
});

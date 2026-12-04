import { describe, expect, it } from "vitest";
import { ApiError } from "../../shared/api/client";
import { USE_SHARED_CAUSE } from "../../shared/api/causeErrorKey";
import {
  GOVERNANCE_REFUSAL_KEYS,
  governanceCause,
  governanceErrorText,
} from "./governanceErrors";

const restricted = () =>
  new ApiError(403, "Your account is restricted", {
    code: "ACCOUNT_RESTRICTED",
  });

describe("governanceCause: sentences other domains still send uncoded", () => {
  it("reads the barter routes' uncoded 404 as the gone proposal", () => {
    expect(governanceCause(new ApiError(404, "Proposal not found"))).toEqual({
      key: "governance:error.proposalGone",
    });
  });
});

describe("governanceCause: each catalog code keeps the line its sentence had", () => {
  it.each([
    [400, "GOVERNANCE_VOTING_CLOSED", "governance:error.votingClosed"],
    [400, "GOVERNANCE_VOTING_NOT_OPEN", "governance:error.votingNotOpen"],
    [403, "GOVERNANCE_VOTE_ON_SELF", "governance:error.voteOnSelf"],
    [400, "GOVERNANCE_NOT_GATHERING", "governance:error.notGathering"],
    [400, "GOVERNANCE_COSIGN_WINDOW_CLOSED", "governance:error.windowClosed"],
    [
      403,
      "GOVERNANCE_FOUNDING_SIGNATURE_FIXED",
      "governance:error.founderSignature",
    ],
    [404, "GOVERNANCE_PROPOSAL_NOT_FOUND", "governance:error.proposalGone"],
    [429, "GOVERNANCE_MOTION_CAP_REACHED", "governance:error.motionCap"],
  ])("reads %i %s as %s", (status, code, key) => {
    expect(governanceCause(new ApiError(status, "x", { code }))).toEqual({
      key,
    });
  });

  it.each(Object.entries(GOVERNANCE_REFUSAL_KEYS))(
    "resolves %s through the complete map",
    (code, key) => {
      const expected =
        key === USE_SHARED_CAUSE ? "shared:apiError.reasonInvalid" : key;
      expect(governanceCause(new ApiError(400, "x", { code }))).toEqual({
        key: expected,
      });
    },
  );
});

describe("governanceCause: shared fallbacks", () => {
  it("names a moderation restriction on the guarded routes", () => {
    expect(governanceCause(restricted())).toEqual({
      key: "shared:apiError.accountRestricted",
    });
  });

  it("names an inactive membership", () => {
    expect(
      governanceCause(
        new ApiError(403, "Active membership required", {
          code: "ACTIVE_MEMBERSHIP_REQUIRED",
        }),
      ),
    ).toEqual({ key: "shared:apiError.notActive" });
  });

  it("keeps a plain throttle 429 on the shared rate-limit line", () => {
    expect(
      governanceCause(
        new ApiError(429, "ThrottlerException: Too Many Requests"),
      ),
    ).toEqual({ key: "shared:apiError.reasonRateLimited" });
  });

  it("falls back to the status line for other refusals", () => {
    expect(
      governanceCause(new ApiError(400, "title must be a string")),
    ).toEqual({ key: "shared:apiError.reasonInvalid" });
    expect(governanceCause(new ApiError(401, "Unauthorized"))).toEqual({
      key: "shared:apiError.signedOut",
    });
    expect(governanceCause(new ApiError(500, "boom"))).toEqual({
      key: "shared:apiError.serverFault",
    });
    expect(governanceCause(new ApiError(408, "Request timed out"))).toEqual({
      key: "shared:apiError.timedOut",
    });
  });

  it("names the lost connection for a non-ApiError", () => {
    expect(governanceCause(new TypeError("Failed to fetch"))).toEqual({
      key: "shared:apiError.noConnection",
    });
  });
});

describe("governanceErrorText", () => {
  it("resolves the key through t", () => {
    expect(
      governanceErrorText(
        (key) => `text:${key}`,
        new ApiError(400, "Voting is closed for this proposal", {
          code: "GOVERNANCE_VOTING_CLOSED",
        }),
      ),
    ).toBe("text:governance:error.votingClosed");
  });
});

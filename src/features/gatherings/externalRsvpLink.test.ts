import { describe, expect, it } from "vitest";
import {
  completeExternalRsvpLink,
  externalRsvpLinkHost,
  externalRsvpLinkPayload,
  externalRsvpLinkProblem,
  isValidExternalRsvpLink,
} from "./externalRsvpLink";

describe("externalRsvpLink", () => {
  it("completes a bare domain with https://", () => {
    expect(completeExternalRsvpLink("shotgun.live/e/abc")).toBe(
      "https://shotgun.live/e/abc",
    );
  });

  it("names an http link as not https", () => {
    expect(externalRsvpLinkProblem("http://x.com")).toBe("notHttps");
  });

  it("finds nothing wrong with an empty link", () => {
    expect(externalRsvpLinkProblem("")).toBeNull();
    expect(isValidExternalRsvpLink("")).toBe(true);
  });

  it("reads the host without a leading www.", () => {
    expect(externalRsvpLinkHost("https://www.shotgun.live/e/abc")).toBe(
      "shotgun.live",
    );
  });

  it("sends null for a blank link and the completed link otherwise", () => {
    expect(externalRsvpLinkPayload("   ")).toBeNull();
    expect(externalRsvpLinkPayload(" shotgun.live/e/abc ")).toBe(
      "https://shotgun.live/e/abc",
    );
  });
});

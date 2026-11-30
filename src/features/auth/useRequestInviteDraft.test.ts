import { act, renderHook } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  REQUEST_INVITE_DRAFT_KEY,
  useRequestInviteDraft,
  type RequestInviteDraft,
} from "./useRequestInviteDraft";

const STEP_TWO_DRAFT: RequestInviteDraft = {
  path: "member",
  step: 2,
  first: "Alex",
  city: "Lisbon",
  email: "alex@example.com",
  heardFrom: "A friend",
  socialProfile: "@alex",
  mutual: "member@example.com",
  why: "I want to find my people.",
};

describe("useRequestInviteDraft", () => {
  beforeEach(() => {
    window.sessionStorage.clear();
  });
  afterEach(() => {
    vi.restoreAllMocks();
    window.sessionStorage.clear();
  });

  it("saves and reads a draft", () => {
    const { result } = renderHook(() => useRequestInviteDraft());
    expect(result.current.draft).toBeNull();

    act(() => result.current.saveDraft(STEP_TWO_DRAFT));
    expect(result.current.draft).toEqual(STEP_TWO_DRAFT);

    // A fresh mount (a reload) reads the same draft back from storage.
    const { result: reloaded } = renderHook(() => useRequestInviteDraft());
    expect(reloaded.current.draft).toEqual(STEP_TWO_DRAFT);

    act(() => reloaded.current.clearDraft());
    expect(reloaded.current.draft).toBeNull();
    expect(window.sessionStorage.getItem(REQUEST_INVITE_DRAFT_KEY)).toBeNull();
  });

  it("reads null for malformed JSON", () => {
    window.sessionStorage.setItem(REQUEST_INVITE_DRAFT_KEY, "{not json");
    const { result } = renderHook(() => useRequestInviteDraft());
    expect(result.current.draft).toBeNull();
  });

  it("reads null for a value of the wrong shape", () => {
    window.sessionStorage.setItem(
      REQUEST_INVITE_DRAFT_KEY,
      JSON.stringify({ ...STEP_TWO_DRAFT, step: 4 }),
    );
    const { result } = renderHook(() => useRequestInviteDraft());
    expect(result.current.draft).toBeNull();
  });

  it("reads null when sessionStorage throws", () => {
    vi.spyOn(Storage.prototype, "getItem").mockImplementation(() => {
      throw new Error("storage blocked");
    });
    const { result } = renderHook(() => useRequestInviteDraft());
    expect(result.current.draft).toBeNull();
  });

  it("keeps working when saving throws", () => {
    vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
      throw new Error("storage full");
    });
    const { result } = renderHook(() => useRequestInviteDraft());
    expect(() =>
      act(() => result.current.saveDraft(STEP_TWO_DRAFT)),
    ).not.toThrow();
  });

  it("never stores agreed or is18", () => {
    const { result } = renderHook(() => useRequestInviteDraft());
    const draftWithConsent = {
      ...STEP_TWO_DRAFT,
      agreed: true,
      is18: true,
    } as RequestInviteDraft;

    act(() => result.current.saveDraft(draftWithConsent));

    const storedText =
      window.sessionStorage.getItem(REQUEST_INVITE_DRAFT_KEY) ?? "";
    expect(storedText).not.toContain("agreed");
    expect(storedText).not.toContain("is18");
    const { result: reloaded } = renderHook(() => useRequestInviteDraft());
    expect(reloaded.current.draft).not.toHaveProperty("agreed");
    expect(reloaded.current.draft).not.toHaveProperty("is18");
  });
});

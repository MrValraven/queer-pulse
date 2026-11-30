import { act, renderHook } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import type { PhotoFraming } from "../../shared/contracts/contracts";
import {
  clearOwnPhotoFramingStore,
  recordOwnPhotoFraming,
  restoreOwnPhotoFraming,
} from "./ownPhotoFramingStore";
import { useOwnPhotoFraming } from "./useOwnPhotoFraming";

const PHOTO_URL = "https://api.test/files/avatars/a/b.webp";
const AUTH_FRAMING: PhotoFraming = { focusX: 0.4, focusY: 0.2, zoom: 1.5 };
const SAVED_FRAMING: PhotoFraming = { focusX: 0.7, focusY: 0.6, zoom: 2 };

const session = vi.hoisted(() => {
  const profile: { avatarUrl: string; photoFraming?: unknown } = {
    avatarUrl: "",
  };
  return { isDemo: false, profile };
});

vi.mock("../../app/providers/authContext", () => ({
  useAuth: () => ({ user: { profile: session.profile } }),
}));

vi.mock("../../app/providers/DemoModeProvider", () => ({
  useDemoMode: () => ({ demoMode: session.isDemo }),
}));

beforeEach(() => {
  clearOwnPhotoFramingStore();
  session.isDemo = false;
  session.profile = { avatarUrl: PHOTO_URL, photoFraming: AUTH_FRAMING };
});

describe("useOwnPhotoFraming", () => {
  it("reads the /auth/me framing for the member's own photo", () => {
    const { result } = renderHook(() => useOwnPhotoFraming(PHOTO_URL));
    expect(result.current).toEqual(AUTH_FRAMING);
  });

  it("reads null for the own photo when it was never framed", () => {
    session.profile = { avatarUrl: PHOTO_URL };
    const { result } = renderHook(() => useOwnPhotoFraming(PHOTO_URL));
    expect(result.current).toBeNull();
  });

  it("knows nothing about any other photo", () => {
    const { result } = renderHook(() =>
      useOwnPhotoFraming("https://x/other.png"),
    );
    expect(result.current).toBeUndefined();
  });

  it("prefers a framing saved this session and re-renders on it", () => {
    const { result } = renderHook(() => useOwnPhotoFraming(PHOTO_URL));
    act(() => recordOwnPhotoFraming(PHOTO_URL, SAVED_FRAMING));
    expect(result.current).toEqual(SAVED_FRAMING);
  });

  it("restores the earlier value on rollback", () => {
    const { result } = renderHook(() => useOwnPhotoFraming(PHOTO_URL));
    act(() => recordOwnPhotoFraming(PHOTO_URL, SAVED_FRAMING));
    act(() => restoreOwnPhotoFraming(PHOTO_URL, undefined));
    expect(result.current).toEqual(AUTH_FRAMING);
  });

  it("in demo, reads null until the demo member saves one", () => {
    session.isDemo = true;
    const { result } = renderHook(() => useOwnPhotoFraming(PHOTO_URL));
    expect(result.current).toBeNull();
    act(() => recordOwnPhotoFraming(PHOTO_URL, SAVED_FRAMING));
    expect(result.current).toEqual(SAVED_FRAMING);
  });

  it("in demo, knows nothing about another member's photo", () => {
    session.isDemo = true;
    const { result } = renderHook(() =>
      useOwnPhotoFraming("https://x/other.png"),
    );
    expect(result.current).toBeUndefined();
  });

  it("reads undefined when there is no photo", () => {
    const { result } = renderHook(() => useOwnPhotoFraming(undefined));
    expect(result.current).toBeUndefined();
  });
});

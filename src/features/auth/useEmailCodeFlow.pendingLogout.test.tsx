import { act, renderHook } from "@testing-library/react";
import type { ReactNode } from "react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, describe, expect, it, vi } from "vitest";
import { I18nProvider } from "../../app/providers/I18nProvider";
import {
  isLogoutPending,
  markLogoutPending,
} from "../../shared/api/pendingLogout";
import { useEmailCodeFlow } from "./useEmailCodeFlow";

// SEC-154: a live email-code sign-in clears an older sign-out's pending
// logout before the landing load, so the new session is never logged out.

const mocks = vi.hoisted(() => ({
  completeEmailCodeSignIn: vi.fn(),
  request: vi.fn(),
  verify: vi.fn(),
}));

vi.mock("../../app/providers/DemoModeProvider", () => ({
  useDemoMode: () => ({ demoMode: false }),
}));
vi.mock("../../app/providers/signInPending", async (importOriginal) => ({
  ...(await importOriginal<
    typeof import("../../app/providers/signInPending")
  >()),
  completeEmailCodeSignIn: mocks.completeEmailCodeSignIn,
}));
vi.mock("./api/useEmailCode", () => ({
  useRequestEmailCode: () => ({ mutateAsync: mocks.request, isPending: false }),
  useVerifyEmailCode: () => ({ mutateAsync: mocks.verify, isPending: false }),
}));

// A slim wrapper: the full TestProviders would read the mocked live mode too.
function wrapper({ children }: { children: ReactNode }) {
  return (
    <MemoryRouter initialEntries={["/auth/sign-in"]}>
      <I18nProvider>{children}</I18nProvider>
    </MemoryRouter>
  );
}

afterEach(() => {
  window.localStorage.clear();
});

describe("useEmailCodeFlow and the pending-logout marker", () => {
  it("clears the marker before a live sign-in lands", async () => {
    markLogoutPending();
    mocks.request.mockResolvedValue({
      challengeId: "challenge-1",
      expiresAt: "2026-12-02T10:10:00.000Z",
      resendAvailableAt: "2026-12-02T10:01:00.000Z",
    });
    mocks.verify.mockResolvedValue({ redirectTo: "/feed" });
    const { result } = renderHook(
      () => useEmailCodeFlow({ redirect: "/feed", onDemoSignedIn: vi.fn() }),
      { wrapper },
    );

    act(() => {
      result.current.setEmail("sam@example.com");
    });
    await act(async () => {
      await result.current.requestCode();
    });
    await act(async () => {
      await result.current.verifyCode("123456");
    });

    expect(mocks.completeEmailCodeSignIn).toHaveBeenCalledWith("/feed");
    expect(isLogoutPending()).toBe(false);
  });
});

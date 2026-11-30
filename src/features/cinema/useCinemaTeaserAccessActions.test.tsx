import {
  QueryClient,
  QueryClientProvider,
  useMutation,
} from "@tanstack/react-query";
import { act, renderHook, waitFor } from "@testing-library/react";
import type { ReactNode } from "react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { ApiError } from "../../shared/api/client";
import { useCinemaTeaserAccessActions } from "./useCinemaTeaserAccessActions";

const mocks = vi.hoisted(() => ({
  requestState: { isKnown: true, hasPendingRequest: false },
  request: vi.fn<() => Promise<unknown>>(),
  cancel: vi.fn<() => Promise<void>>(),
}));

vi.mock("../../shared/i18n/useTranslation", () => ({
  useTranslation: () => ({
    language: "en",
    setLanguage: () => undefined,
    translateIn: () => undefined,
    t: (key: string) => key,
  }),
}));
vi.mock("./api/useCinemaAccess", () => ({
  useCinemaAccessRequestState: () => mocks.requestState,
}));
vi.mock("./api/useCinemaAccessRequest", () => ({
  useRequestCinemaAccess: () =>
    useMutation({ mutationFn: () => mocks.request() }),
  useCancelCinemaAccessRequest: () =>
    useMutation({ mutationFn: () => mocks.cancel() }),
}));

function apiErrorWithCode(status: number, code: string | null) {
  return new ApiError(status, "Request refused", code ? { code } : {});
}

function renderActions() {
  const client = new QueryClient({
    defaultOptions: { mutations: { retry: false } },
  });
  const wrapper = ({ children }: { children: ReactNode }) => (
    <QueryClientProvider client={client}>{children}</QueryClientProvider>
  );
  return renderHook(() => useCinemaTeaserAccessActions(), { wrapper });
}

beforeEach(() => {
  mocks.requestState = { isKnown: true, hasPendingRequest: false };
  mocks.request.mockReset();
  mocks.cancel.mockReset();
  mocks.request.mockResolvedValue({ hasPendingRequest: true });
  mocks.cancel.mockResolvedValue(undefined);
});

describe("useCinemaTeaserAccessActions", () => {
  it("reads checking until the access read lands", () => {
    mocks.requestState = { isKnown: false, hasPendingRequest: false };
    const { result } = renderActions();
    expect(result.current.isChecking).toBe(true);
    expect(result.current.isOnList).toBe(false);
    expect(result.current.hasNoRequest).toBe(false);
  });

  it("announces a sent request and moves focus to the on-list line", async () => {
    const { result } = renderActions();
    expect(result.current.hasNoRequest).toBe(true);
    act(() => result.current.sendRequest());
    await waitFor(() =>
      expect(result.current.announcement).toBe(
        "cinema:access.teaser.requestSent",
      ),
    );
    expect(result.current.focusTarget).toBe("onList");
    act(() => result.current.clearFocusTarget());
    expect(result.current.focusTarget).toBeNull();
  });

  it("announces a cancelled request and moves focus back to the request button", async () => {
    mocks.requestState = { isKnown: true, hasPendingRequest: true };
    const { result } = renderActions();
    expect(result.current.isOnList).toBe(true);
    act(() => result.current.cancel());
    await waitFor(() =>
      expect(result.current.announcement).toBe(
        "cinema:access.teaser.requestCancelled",
      ),
    );
    expect(result.current.focusTarget).toBe("request");
  });

  it("names the server's reason under the button", async () => {
    mocks.request.mockRejectedValue(apiErrorWithCode(429, null));
    const { result } = renderActions();
    act(() => result.current.sendRequest());
    await waitFor(() =>
      expect(result.current.requestFailure).toBe(
        "cinema:access.teaser.requestFailed. shared:apiError.reasonRateLimited",
      ),
    );
    expect(result.current.announcement).toBe("");
  });

  it("names the reason a cancel failed", async () => {
    mocks.requestState = { isKnown: true, hasPendingRequest: true };
    mocks.cancel.mockRejectedValue(apiErrorWithCode(429, null));
    const { result } = renderActions();
    act(() => result.current.cancel());
    await waitFor(() =>
      expect(result.current.cancelFailure).toBe(
        "cinema:access.teaser.cancelFailed. shared:apiError.reasonRateLimited",
      ),
    );
  });

  it("shows no failure line when a grant already exists", async () => {
    mocks.request.mockRejectedValue(
      apiErrorWithCode(409, "cinema_access_already_granted"),
    );
    const { result } = renderActions();
    act(() => result.current.sendRequest());
    await waitFor(() => expect(mocks.request).toHaveBeenCalled());
    await act(async () => {
      await Promise.resolve();
    });
    expect(result.current.requestFailure).toBeNull();
  });

  it("shows no failure line when the request already exists", async () => {
    mocks.request.mockRejectedValue(
      apiErrorWithCode(409, "cinema_access_request_exists"),
    );
    const { result } = renderActions();
    act(() => result.current.sendRequest());
    await waitFor(() => expect(mocks.request).toHaveBeenCalled());
    await act(async () => {
      await Promise.resolve();
    });
    expect(result.current.requestFailure).toBeNull();
  });
});

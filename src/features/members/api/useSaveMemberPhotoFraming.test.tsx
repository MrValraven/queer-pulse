import { act, renderHook, waitFor } from "@testing-library/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { beforeEach, describe, expect, it, vi } from "vitest";
import type { ReactNode } from "react";
import { ApiError } from "../../../shared/api/client";
import {
  clearOwnPhotoFramingStore,
  readOwnPhotoFramingOverride,
} from "../ownPhotoFramingStore";
import * as api from "./memberPhotoFraming.api";
import { useSaveMemberPhotoFraming } from "./useSaveMemberPhotoFraming";

const demoFlag = vi.hoisted(() => ({ demoMode: false }));
const refreshAuth = vi.hoisted(() => vi.fn());
const adoptOwnAvatar = vi.hoisted(() => vi.fn());

vi.mock("../../../app/providers/authContext", () => ({
  useAuth: () => ({ refresh: refreshAuth, adoptOwnAvatar }),
}));

vi.mock("../../../app/providers/DemoModeProvider", () => ({
  useDemoMode: () => ({ demoMode: demoFlag.demoMode }),
}));

const photoUrl = "https://api.example.test/files/avatars/user-1/photo.webp";
const requestedFraming = { focusX: 0.2, focusY: 0.7, zoom: 1.5 };
const storedFraming = { focusX: 0.2, focusY: 0.7, zoom: 1.4999 };
const body = { avatarUrl: photoUrl, framing: requestedFraming };

describe("useSaveMemberPhotoFraming", () => {
  let queryClient: QueryClient;

  const wrapper = ({ children }: { children: ReactNode }) => (
    <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
  );

  beforeEach(() => {
    vi.restoreAllMocks();
    refreshAuth.mockReset();
    refreshAuth.mockResolvedValue(undefined);
    adoptOwnAvatar.mockReset();
    demoFlag.demoMode = false;
    clearOwnPhotoFramingStore();
    queryClient = new QueryClient({
      defaultOptions: { queries: { retry: false } },
    });
  });

  it("shows the new framing before the request resolves", async () => {
    vi.spyOn(api, "updateMemberPhotoFraming").mockReturnValue(
      new Promise(() => {}),
    );
    const { result } = renderHook(() => useSaveMemberPhotoFraming(), {
      wrapper,
    });
    act(() => result.current.mutate(body));
    await waitFor(() =>
      expect(readOwnPhotoFramingOverride(photoUrl)).toEqual(requestedFraming),
    );
    expect(result.current.isPending).toBe(true);
  });

  it("keeps the server's normalized framing on success", async () => {
    vi.spyOn(api, "updateMemberPhotoFraming").mockResolvedValue({
      photoFraming: storedFraming,
    });
    const { result } = renderHook(() => useSaveMemberPhotoFraming(), {
      wrapper,
    });
    await act(() => result.current.mutateAsync(body));
    expect(readOwnPhotoFramingOverride(photoUrl)).toEqual(storedFraming);
  });

  it("leaves the signed-in user alone when the save succeeds", async () => {
    vi.spyOn(api, "updateMemberPhotoFraming").mockResolvedValue({
      photoFraming: storedFraming,
    });
    const { result } = renderHook(() => useSaveMemberPhotoFraming(), {
      wrapper,
    });
    await act(() => result.current.mutateAsync(body));
    expect(adoptOwnAvatar).not.toHaveBeenCalled();
    expect(refreshAuth).not.toHaveBeenCalled();
  });

  it("leaves the signed-in user alone when the save fails", async () => {
    vi.spyOn(api, "updateMemberPhotoFraming").mockRejectedValue(
      new ApiError(500, "x"),
    );
    const { result } = renderHook(() => useSaveMemberPhotoFraming(), {
      wrapper,
    });
    await act(async () => {
      await result.current.mutateAsync(body).catch(() => undefined);
    });
    expect(adoptOwnAvatar).not.toHaveBeenCalled();
    expect(refreshAuth).not.toHaveBeenCalled();
  });

  it("restores the earlier framing when the save fails", async () => {
    vi.spyOn(api, "updateMemberPhotoFraming").mockRejectedValue(
      new ApiError(409, "x", {
        message: "x",
        code: "PHOTO_FRAMING_PHOTO_CHANGED",
      }),
    );
    const { result } = renderHook(() => useSaveMemberPhotoFraming(), {
      wrapper,
    });
    await act(async () => {
      await result.current.mutateAsync(body).catch(() => undefined);
    });
    expect(readOwnPhotoFramingOverride(photoUrl)).toBeUndefined();
  });

  it("records the framing and skips the network in demo mode", async () => {
    demoFlag.demoMode = true;
    const save = vi.spyOn(api, "updateMemberPhotoFraming");
    const { result } = renderHook(() => useSaveMemberPhotoFraming(), {
      wrapper,
    });
    await act(() => result.current.mutateAsync(body));
    expect(save).not.toHaveBeenCalled();
    expect(adoptOwnAvatar).not.toHaveBeenCalled();
    expect(refreshAuth).not.toHaveBeenCalled();
    expect(readOwnPhotoFramingOverride(photoUrl)).toEqual(requestedFraming);
  });
});

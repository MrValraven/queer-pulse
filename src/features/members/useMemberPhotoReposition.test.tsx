import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { act, renderHook } from "@testing-library/react";
import type { ReactNode } from "react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { I18nProvider } from "../../app/providers/I18nProvider";
import { ApiError } from "../../shared/api/client";
import type { PhotoFraming } from "../../shared/contracts/contracts";
import { awaitCatalog } from "../../test/awaitCatalog";
import { useMemberPhotoReposition } from "./useMemberPhotoReposition";

const PHOTO_URL = "https://api.test/files/avatars/me/photo.webp";
const OTHER_PHOTO_URL = "https://api.test/files/avatars/me/other.webp";
const SAVED_FRAMING: PhotoFraming = { focusX: 0.5, focusY: 0.3, zoom: 1 };

interface MutateCallbacks {
  onSuccess?: () => void;
  onError?: (error: unknown) => void;
}

const save = vi.hoisted(() => ({
  mutate: vi.fn<(body: unknown, callbacks: MutateCallbacks) => void>(),
  isPending: false,
}));

const own = vi.hoisted(() => ({
  framing: null as PhotoFraming | null | undefined,
}));

const showToast = vi.hoisted(() => vi.fn());

vi.mock("./api/useSaveMemberPhotoFraming", () => ({
  useSaveMemberPhotoFraming: () => save,
}));

vi.mock("./useOwnPhotoFraming", () => ({
  useOwnPhotoFraming: () => own.framing,
}));

vi.mock("../../shared/components/feedback/useToast", () => ({
  useToast: () => ({ showToast }),
}));

function wrapper({ children }: { children: ReactNode }) {
  const queryClient = new QueryClient();
  return (
    <QueryClientProvider client={queryClient}>
      <I18nProvider>{children}</I18nProvider>
    </QueryClientProvider>
  );
}

/** `null` renders with no saved photo. An explicit `undefined` would fall
 *  back to the default parameter and render with PHOTO_URL. */
async function renderReposition(photoUrl: string | null = PHOTO_URL) {
  const view = renderHook(
    (props: { photoUrl: string | undefined }) =>
      useMemberPhotoReposition(props),
    { wrapper, initialProps: { photoUrl: photoUrl ?? undefined } },
  );
  await awaitCatalog("members");
  return view;
}

/** The callbacks the hook handed to the latest `mutate` call. */
function lastMutateCallbacks(): MutateCallbacks {
  const call = save.mutate.mock.calls.at(-1);
  if (!call) throw new Error("mutate was never called");
  return call[1];
}

beforeEach(() => {
  save.mutate.mockReset();
  save.isPending = false;
  own.framing = SAVED_FRAMING;
  showToast.mockReset();
});

describe("useMemberPhotoReposition", () => {
  it("cannot reposition without a saved photo", async () => {
    const { result } = await renderReposition(null);
    expect(result.current.isRepositionAvailable).toBe(false);
    act(() => result.current.startEditing());
    expect(result.current.isEditing).toBe(false);
  });

  it("starts editing from the saved framing and is clean", async () => {
    const { result } = await renderReposition();
    act(() => result.current.startEditing());
    expect(result.current.isEditing).toBe(true);
    expect(result.current.framing).toEqual(SAVED_FRAMING);
    expect(result.current.isDirty).toBe(false);
  });

  it("marks the draft dirty after a change", async () => {
    const { result } = await renderReposition();
    act(() => result.current.startEditing());
    act(() => result.current.setFraming({ focusX: 0.6, focusY: 0.3, zoom: 1 }));
    expect(result.current.isDirty).toBe(true);
    expect(result.current.framing).toEqual({
      focusX: 0.6,
      focusY: 0.3,
      zoom: 1,
    });
  });

  it("sends the framed photo with the rounded framing", async () => {
    const { result } = await renderReposition();
    act(() => result.current.startEditing());
    act(() =>
      result.current.setFraming({ focusX: 0.123456, focusY: 0.3, zoom: 1.5 }),
    );
    act(() => result.current.save());
    expect(save.mutate).toHaveBeenCalledWith(
      {
        avatarUrl: PHOTO_URL,
        framing: { focusX: 0.1235, focusY: 0.3, zoom: 1.5 },
      },
      expect.anything(),
    );
  });

  it("leaves edit mode without a request when nothing moved", async () => {
    const { result } = await renderReposition();
    act(() => result.current.startEditing());
    act(() => result.current.save());
    expect(save.mutate).not.toHaveBeenCalled();
    expect(result.current.isEditing).toBe(false);
  });

  it("keeps edit mode and the draft after a failed save and names the reason", async () => {
    const { result } = await renderReposition();
    const moved: PhotoFraming = { focusX: 0.7, focusY: 0.4, zoom: 2 };
    act(() => result.current.startEditing());
    act(() => result.current.setFraming(moved));
    act(() => result.current.save());
    act(() =>
      lastMutateCallbacks().onError?.(
        new ApiError(409, "Photo changed", {
          code: "PHOTO_FRAMING_PHOTO_CHANGED",
        }),
      ),
    );
    expect(result.current.isEditing).toBe(true);
    expect(result.current.framing).toEqual(moved);
    expect(result.current.error).toEqual({
      reason: "photoChanged",
      status: 409,
    });
  });

  it("confirms a save with a toast and leaves edit mode", async () => {
    const { result } = await renderReposition();
    act(() => result.current.startEditing());
    act(() => result.current.setFraming({ focusX: 0.2, focusY: 0.3, zoom: 1 }));
    act(() => result.current.save());
    act(() => lastMutateCallbacks().onSuccess?.());
    expect(result.current.isEditing).toBe(false);
    expect(showToast).toHaveBeenCalledWith("Photo position saved", "success");
  });

  it("ends edit mode when the photo changes", async () => {
    const { result, rerender } = await renderReposition();
    act(() => result.current.startEditing());
    expect(result.current.isEditing).toBe(true);
    rerender({ photoUrl: OTHER_PHOTO_URL });
    expect(result.current.isEditing).toBe(false);
  });

  it("drops the draft when the photo changes, so picking it again starts clean", async () => {
    const { result, rerender } = await renderReposition();
    act(() => result.current.startEditing());
    act(() => result.current.setFraming({ focusX: 0.8, focusY: 0.6, zoom: 2 }));
    rerender({ photoUrl: OTHER_PHOTO_URL });
    rerender({ photoUrl: PHOTO_URL });
    expect(result.current.isEditing).toBe(false);
    expect(result.current.isDirty).toBe(false);
    expect(result.current.framing).toEqual(SAVED_FRAMING);
  });
});

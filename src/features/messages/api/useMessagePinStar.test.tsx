import { act, renderHook, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { ReactNode } from "react";
import {
  MutationCache,
  QueryClient,
  QueryClientProvider,
} from "@tanstack/react-query";
import { ApiError } from "../../../shared/api/client";
import {
  handleMutationError,
  setQueryErrorToastEmitter,
} from "../../../shared/api/errorHandling";
import type { TFunction } from "../../../shared/i18n/types";
import { DemoActionRefusedError } from "./demoActionGuards";
import { useTogglePin, useToggleStar } from "./useMessagePinStar";

const CONVERSATION_ID = "group-1";
const MESSAGE_ID = "message-1";

/** Returns the key itself (with any params as JSON), so each assertion names
 *  exactly which catalog line the toast resolved. */
const keyT: TFunction = (key, options) =>
  options && Object.keys(options).length > 0
    ? `${key}:${JSON.stringify(options)}`
    : key;

const mocks = vi.hoisted(() => ({
  demoMode: false,
  showToast: vi.fn(),
  pinMessage: vi.fn(),
  unpinMessage: vi.fn(),
  starMessage: vi.fn(),
  unstarMessage: vi.fn(),
  assertDemoActionAllowed: vi.fn(),
}));

vi.mock("../../../app/providers/DemoModeProvider", () => ({
  useDemoMode: () => ({ demoMode: mocks.demoMode }),
}));

vi.mock("../../../shared/components/feedback/useToast", () => ({
  useToast: () => ({ showToast: mocks.showToast }),
}));

vi.mock("../../../shared/i18n/useTranslation", () => ({
  useTranslation: () => ({ t: keyT }),
}));

vi.mock("./messages.api", async (importOriginal) => ({
  ...(await importOriginal<typeof import("./messages.api")>()),
  pinMessage: mocks.pinMessage,
  unpinMessage: mocks.unpinMessage,
  starMessage: mocks.starMessage,
  unstarMessage: mocks.unstarMessage,
}));

vi.mock("./demoActionGuards", async (importOriginal) => ({
  ...(await importOriginal<typeof import("./demoActionGuards")>()),
  assertDemoActionAllowed: mocks.assertDemoActionAllowed,
}));

/** The app-wide mutation-error toast, captured so a test can prove each
 *  failure shows exactly one toast. */
const appWideToast = vi.fn();

function coded(status: number, code: string): ApiError {
  return new ApiError(status, "refused", { code });
}

/** The same cache wiring as `shared/api/queryClient.ts`, so the app-wide
 *  handler runs beside the hook's own `onError`. */
function makeWrapper() {
  const client = new QueryClient({
    defaultOptions: { mutations: { retry: false } },
    mutationCache: new MutationCache({ onError: handleMutationError }),
  });
  return ({ children }: { children: ReactNode }) => (
    <QueryClientProvider client={client}>{children}</QueryClientProvider>
  );
}

beforeEach(() => {
  mocks.demoMode = false;
  mocks.showToast.mockReset();
  mocks.pinMessage.mockReset();
  mocks.unpinMessage.mockReset();
  mocks.starMessage.mockReset();
  mocks.unstarMessage.mockReset();
  mocks.assertDemoActionAllowed.mockReset();
  appWideToast.mockReset();
  setQueryErrorToastEmitter(appWideToast);
});

afterEach(() => {
  setQueryErrorToastEmitter(null);
});

describe("useTogglePin refusals (ENG-760)", () => {
  it("shows the mapped group line when a pin needs the owner or an admin", async () => {
    mocks.pinMessage.mockRejectedValue(coded(403, "GROUP_ROLE_REQUIRED"));
    const { result } = renderHook(() => useTogglePin(CONVERSATION_ID), {
      wrapper: makeWrapper(),
    });
    act(() => result.current.mutate({ messageId: MESSAGE_ID, pinned: false }));
    await waitFor(() => expect(result.current.isError).toBe(true));
    expect(mocks.showToast).toHaveBeenCalledTimes(1);
    expect(mocks.showToast).toHaveBeenCalledWith(
      "messages:group.error.roleRequired",
      "error",
    );
    expect(appWideToast).not.toHaveBeenCalled();
  });

  it("shows the mapped group line when an unpin needs the owner or an admin", async () => {
    mocks.unpinMessage.mockRejectedValue(coded(403, "GROUP_ROLE_REQUIRED"));
    const { result } = renderHook(() => useTogglePin(CONVERSATION_ID), {
      wrapper: makeWrapper(),
    });
    act(() => result.current.mutate({ messageId: MESSAGE_ID, pinned: true }));
    await waitFor(() => expect(result.current.isError).toBe(true));
    expect(mocks.unpinMessage).toHaveBeenCalledWith(
      CONVERSATION_ID,
      MESSAGE_ID,
    );
    expect(mocks.showToast).toHaveBeenCalledWith(
      "messages:group.error.roleRequired",
      "error",
    );
    expect(appWideToast).not.toHaveBeenCalled();
  });

  it("shows the pin cap line when the chat holds the most pins it can", async () => {
    mocks.pinMessage.mockRejectedValue(coded(409, "PIN_LIMIT_REACHED"));
    const { result } = renderHook(() => useTogglePin(CONVERSATION_ID), {
      wrapper: makeWrapper(),
    });
    act(() => result.current.mutate({ messageId: MESSAGE_ID, pinned: false }));
    await waitFor(() => expect(result.current.isError).toBe(true));
    expect(mocks.showToast).toHaveBeenCalledWith(
      "messages:group.error.pinLimitReached",
      "error",
    );
    expect(appWideToast).not.toHaveBeenCalled();
  });

  it("shows the shared cause line for an uncoded refusal", async () => {
    mocks.pinMessage.mockRejectedValue(new ApiError(429, "Too Many Requests"));
    const { result } = renderHook(() => useTogglePin(CONVERSATION_ID), {
      wrapper: makeWrapper(),
    });
    act(() => result.current.mutate({ messageId: MESSAGE_ID, pinned: false }));
    await waitFor(() => expect(result.current.isError).toBe(true));
    expect(mocks.showToast).toHaveBeenCalledTimes(1);
    expect(mocks.showToast).toHaveBeenCalledWith(
      "shared:apiError.reasonRateLimited",
      "error",
    );
    expect(appWideToast).not.toHaveBeenCalled();
  });

  it("names the departure when a member who left the group pins", async () => {
    mocks.pinMessage.mockRejectedValue(coded(403, "GROUP_MEMBERSHIP_ENDED"));
    const { result } = renderHook(() => useTogglePin(CONVERSATION_ID), {
      wrapper: makeWrapper(),
    });
    act(() => result.current.mutate({ messageId: MESSAGE_ID, pinned: false }));
    await waitFor(() => expect(result.current.isError).toBe(true));
    expect(mocks.showToast).toHaveBeenCalledTimes(1);
    expect(mocks.showToast).toHaveBeenCalledWith(
      "messages:group.error.membershipEnded",
      "error",
    );
    expect(appWideToast).not.toHaveBeenCalled();
  });

  it("names the moderation removal when a removed persona's seat pins", async () => {
    mocks.pinMessage.mockRejectedValue(coded(403, "IDENTITY_REMOVED"));
    const { result } = renderHook(() => useTogglePin(CONVERSATION_ID), {
      wrapper: makeWrapper(),
    });
    act(() => result.current.mutate({ messageId: MESSAGE_ID, pinned: false }));
    await waitFor(() => expect(result.current.isError).toBe(true));
    expect(mocks.showToast).toHaveBeenCalledWith(
      "messages:mailbox.claim.error.removed",
      "error",
    );
    expect(appWideToast).not.toHaveBeenCalled();
  });

  it("names the lost team place when an unpin comes from a former staff seat", async () => {
    mocks.unpinMessage.mockRejectedValue(coded(403, "IDENTITY_NOT_STAFF"));
    const { result } = renderHook(() => useTogglePin(CONVERSATION_ID), {
      wrapper: makeWrapper(),
    });
    act(() => result.current.mutate({ messageId: MESSAGE_ID, pinned: true }));
    await waitFor(() => expect(result.current.isError).toBe(true));
    expect(mocks.showToast).toHaveBeenCalledWith(
      "messages:mailbox.actionError.notStaff",
      "error",
    );
    expect(appWideToast).not.toHaveBeenCalled();
  });

  it("keeps the demo refusal on the shared forbidden line", async () => {
    mocks.demoMode = true;
    mocks.assertDemoActionAllowed.mockImplementation(() => {
      throw new DemoActionRefusedError("pin", "notPermitted");
    });
    const { result } = renderHook(() => useTogglePin(CONVERSATION_ID), {
      wrapper: makeWrapper(),
    });
    act(() => result.current.mutate({ messageId: MESSAGE_ID, pinned: false }));
    await waitFor(() => expect(result.current.isError).toBe(true));
    expect(mocks.pinMessage).not.toHaveBeenCalled();
    expect(mocks.showToast).toHaveBeenCalledTimes(1);
    expect(mocks.showToast).toHaveBeenCalledWith(
      "shared:apiError.forbidden",
      "error",
    );
    expect(appWideToast).not.toHaveBeenCalled();
  });
});

describe("useToggleStar refusals (ENG-762)", () => {
  it("names the departure when a member who left the group stars", async () => {
    mocks.starMessage.mockRejectedValue(coded(403, "GROUP_MEMBERSHIP_ENDED"));
    const { result } = renderHook(() => useToggleStar(CONVERSATION_ID), {
      wrapper: makeWrapper(),
    });
    act(() => result.current.mutate({ messageId: MESSAGE_ID, starred: false }));
    await waitFor(() => expect(result.current.isError).toBe(true));
    expect(mocks.showToast).toHaveBeenCalledTimes(1);
    expect(mocks.showToast).toHaveBeenCalledWith(
      "messages:group.error.membershipEnded",
      "error",
    );
    expect(appWideToast).not.toHaveBeenCalled();
  });

  it("shows one shared cause line for an uncoded star refusal", async () => {
    mocks.starMessage.mockRejectedValue(new ApiError(403, "Forbidden"));
    const { result } = renderHook(() => useToggleStar(CONVERSATION_ID), {
      wrapper: makeWrapper(),
    });
    act(() => result.current.mutate({ messageId: MESSAGE_ID, starred: false }));
    await waitFor(() => expect(result.current.isError).toBe(true));
    expect(mocks.showToast).toHaveBeenCalledTimes(1);
    expect(mocks.showToast).toHaveBeenCalledWith(
      "shared:apiError.forbidden",
      "error",
    );
    expect(appWideToast).not.toHaveBeenCalled();
  });

  it("keeps the demo star refusal on the shared forbidden line", async () => {
    mocks.demoMode = true;
    mocks.assertDemoActionAllowed.mockImplementation(() => {
      throw new DemoActionRefusedError("star", "notPermitted");
    });
    const { result } = renderHook(() => useToggleStar(CONVERSATION_ID), {
      wrapper: makeWrapper(),
    });
    act(() => result.current.mutate({ messageId: MESSAGE_ID, starred: false }));
    await waitFor(() => expect(result.current.isError).toBe(true));
    expect(mocks.starMessage).not.toHaveBeenCalled();
    expect(mocks.showToast).toHaveBeenCalledTimes(1);
    expect(mocks.showToast).toHaveBeenCalledWith(
      "shared:apiError.forbidden",
      "error",
    );
  });
});

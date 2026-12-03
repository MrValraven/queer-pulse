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
  setQueryErrorTranslator,
} from "../../../shared/api/errorHandling";
import type { TFunction } from "../../../shared/i18n/types";
import { useToggleFavorite } from "./useConversationPrefs";
import { useMarkRead } from "./useMessageMutations";

/**
 * ENG-768: the messaging writes that leave their error to the app-wide
 * handler (mark read, the chat preferences, send, hide and clear) read a
 * departed mailbox seat's 403 `IDENTITY_NOT_STAFF` as the seat line, in one
 * toast, through `CODED_COPY` in `shared/api/errorHandling.ts`.
 */

const CONVERSATION_ID = "conversation-1";
const NOT_STAFF_KEY = "messages:mailbox.actionError.notStaff";

const keyT: TFunction = (key) => key;

const mocks = vi.hoisted(() => ({
  markConversationRead: vi.fn(),
  updateConversationPrefs: vi.fn(),
  showToast: vi.fn(),
}));

vi.mock("../../../app/providers/DemoModeProvider", () => ({
  useDemoMode: () => ({ demoMode: false }),
}));

vi.mock("../../../shared/components/feedback/useToast", () => ({
  useToast: () => ({ showToast: mocks.showToast }),
}));

vi.mock("../../../shared/i18n/useTranslation", () => ({
  useTranslation: () => ({ t: keyT }),
}));

vi.mock("../../../shared/observability/logger", () => ({
  logError: vi.fn(),
}));

vi.mock("./messages.api", async (importOriginal) => ({
  ...(await importOriginal<typeof import("./messages.api")>()),
  markConversationRead: mocks.markConversationRead,
  updateConversationPrefs: mocks.updateConversationPrefs,
}));

const appWideToast = vi.fn();

const NOT_STAFF_REFUSAL = new ApiError(403, "refused", {
  code: "IDENTITY_NOT_STAFF",
});

/** The same cache wiring as `shared/api/queryClient.ts`. */
function makeWrapper() {
  const client = new QueryClient({
    defaultOptions: { mutations: { retry: false } },
    mutationCache: new MutationCache({ onError: handleMutationError }),
  });
  return ({ children }: { children: ReactNode }) => (
    <QueryClientProvider client={client}>{children}</QueryClientProvider>
  );
}

function expectOneSeatToast() {
  expect(appWideToast).toHaveBeenCalledTimes(1);
  expect(appWideToast).toHaveBeenCalledWith(
    expect.objectContaining({
      detail: expect.stringContaining(NOT_STAFF_KEY) as unknown,
    }),
    "error",
    6000,
  );
  expect(mocks.showToast).not.toHaveBeenCalled();
}

beforeEach(() => {
  mocks.markConversationRead.mockReset();
  mocks.updateConversationPrefs.mockReset();
  mocks.showToast.mockReset();
  appWideToast.mockReset();
  setQueryErrorToastEmitter(appWideToast);
  setQueryErrorTranslator((key) => key);
});

afterEach(() => {
  setQueryErrorToastEmitter(null);
  setQueryErrorTranslator(null);
});

describe("a departed mailbox seat on an app-wide handled write (ENG-768)", () => {
  it("names the seat cause when marking a thread read", async () => {
    mocks.markConversationRead.mockRejectedValue(NOT_STAFF_REFUSAL);
    const { result } = renderHook(() => useMarkRead(), {
      wrapper: makeWrapper(),
    });
    act(() => result.current.mutate(CONVERSATION_ID));
    await waitFor(() => expect(result.current.isError).toBe(true));
    expectOneSeatToast();
  });

  it("names the seat cause when changing a chat preference", async () => {
    mocks.updateConversationPrefs.mockRejectedValue(NOT_STAFF_REFUSAL);
    const { result } = renderHook(() => useToggleFavorite(), {
      wrapper: makeWrapper(),
    });
    act(() =>
      result.current.mutate({
        conversationId: CONVERSATION_ID,
        favorite: false,
      }),
    );
    await waitFor(() => expect(result.current.isError).toBe(true));
    expectOneSeatToast();
  });

  it("keeps an uncoded 403 on the forbidden title", async () => {
    mocks.markConversationRead.mockRejectedValue(
      new ApiError(403, "You are not a participant"),
    );
    const { result } = renderHook(() => useMarkRead(), {
      wrapper: makeWrapper(),
    });
    act(() => result.current.mutate(CONVERSATION_ID));
    await waitFor(() => expect(result.current.isError).toBe(true));
    expect(appWideToast).toHaveBeenCalledTimes(1);
    expect(appWideToast).not.toHaveBeenCalledWith(
      expect.objectContaining({
        detail: expect.stringContaining(NOT_STAFF_KEY) as unknown,
      }),
      "error",
      6000,
    );
  });
});

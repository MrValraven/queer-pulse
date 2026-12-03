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
import { useToggleReaction } from "./useMessageActions";

const CONVERSATION_ID = "group-1";
const MESSAGE_ID = "message-1";

/** Returns the key itself, so each assertion names the catalog line. */
const keyT: TFunction = (key) => key;

const mocks = vi.hoisted(() => ({
  demoMode: false,
  showToast: vi.fn(),
  addMessageReaction: vi.fn(),
  removeMessageReaction: vi.fn(),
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
  addMessageReaction: mocks.addMessageReaction,
  removeMessageReaction: mocks.removeMessageReaction,
}));

/** The app-wide mutation-error toast, captured so a test can prove each
 *  failure shows exactly one toast. */
const appWideToast = vi.fn();

function coded(status: number, code: string): ApiError {
  return new ApiError(status, "refused", { code });
}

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

beforeEach(() => {
  mocks.demoMode = false;
  mocks.showToast.mockReset();
  mocks.addMessageReaction.mockReset();
  mocks.removeMessageReaction.mockReset();
  appWideToast.mockReset();
  setQueryErrorToastEmitter(appWideToast);
});

afterEach(() => {
  setQueryErrorToastEmitter(null);
});

describe("useToggleReaction refusals (ENG-762, ENG-763)", () => {
  it("names the departure when a member who left the group reacts", async () => {
    mocks.addMessageReaction.mockRejectedValue(
      coded(403, "GROUP_MEMBERSHIP_ENDED"),
    );
    const { result } = renderHook(() => useToggleReaction(CONVERSATION_ID), {
      wrapper: makeWrapper(),
    });
    act(() =>
      result.current.mutate({
        messageId: MESSAGE_ID,
        key: "love",
        mine: false,
      }),
    );
    await waitFor(() => expect(result.current.isError).toBe(true));
    expect(mocks.showToast).toHaveBeenCalledTimes(1);
    expect(mocks.showToast).toHaveBeenCalledWith(
      "messages:group.error.membershipEnded",
      "error",
    );
    expect(appWideToast).not.toHaveBeenCalled();
  });

  it("names the moderation removal when a removed persona's seat un-reacts", async () => {
    mocks.removeMessageReaction.mockRejectedValue(
      coded(403, "IDENTITY_REMOVED"),
    );
    const { result } = renderHook(() => useToggleReaction(CONVERSATION_ID), {
      wrapper: makeWrapper(),
    });
    act(() =>
      result.current.mutate({ messageId: MESSAGE_ID, key: "love", mine: true }),
    );
    await waitFor(() => expect(result.current.isError).toBe(true));
    expect(mocks.showToast).toHaveBeenCalledWith(
      "messages:mailbox.claim.error.removed",
      "error",
    );
    expect(appWideToast).not.toHaveBeenCalled();
  });

  it("names the lost team place for a former staff seat", async () => {
    mocks.addMessageReaction.mockRejectedValue(
      coded(403, "IDENTITY_NOT_STAFF"),
    );
    const { result } = renderHook(() => useToggleReaction(CONVERSATION_ID), {
      wrapper: makeWrapper(),
    });
    act(() =>
      result.current.mutate({
        messageId: MESSAGE_ID,
        key: "like",
        mine: false,
      }),
    );
    await waitFor(() => expect(result.current.isError).toBe(true));
    expect(mocks.showToast).toHaveBeenCalledWith(
      "messages:mailbox.actionError.notStaff",
      "error",
    );
  });

  it("reads the shared cause line for an uncoded refusal", async () => {
    mocks.addMessageReaction.mockRejectedValue(
      new ApiError(429, "Too Many Requests"),
    );
    const { result } = renderHook(() => useToggleReaction(CONVERSATION_ID), {
      wrapper: makeWrapper(),
    });
    act(() =>
      result.current.mutate({
        messageId: MESSAGE_ID,
        key: "love",
        mine: false,
      }),
    );
    await waitFor(() => expect(result.current.isError).toBe(true));
    expect(mocks.showToast).toHaveBeenCalledWith(
      "shared:apiError.reasonRateLimited",
      "error",
    );
    expect(appWideToast).not.toHaveBeenCalled();
  });
});

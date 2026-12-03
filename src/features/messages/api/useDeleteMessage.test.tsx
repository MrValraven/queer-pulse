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
import { useDeleteMessage } from "./useMessageActions";

const CONVERSATION_ID = "conversation-1";
const MESSAGE_ID = "message-1";

/** Returns the key itself, so each assertion names the catalog line. */
const keyT: TFunction = (key) => key;

const mocks = vi.hoisted(() => ({
  demoMode: false,
  showToast: vi.fn(),
  deleteMessage: vi.fn(),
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
  deleteMessage: mocks.deleteMessage,
}));

vi.mock("./demoActionGuards", async (importOriginal) => ({
  ...(await importOriginal<typeof import("./demoActionGuards")>()),
  assertDemoActionAllowed: mocks.assertDemoActionAllowed,
}));

/** The app-wide mutation-error toast, captured so a test can prove each
 *  failure shows exactly one toast. */
const appWideToast = vi.fn();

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

async function deleteAndFail() {
  const { result } = renderHook(() => useDeleteMessage(CONVERSATION_ID), {
    wrapper: makeWrapper(),
  });
  act(() => result.current.mutate(MESSAGE_ID));
  await waitFor(() => expect(result.current.isError).toBe(true));
}

beforeEach(() => {
  mocks.demoMode = false;
  mocks.showToast.mockReset();
  mocks.deleteMessage.mockReset();
  mocks.assertDemoActionAllowed.mockReset();
  appWideToast.mockReset();
  setQueryErrorToastEmitter(appWideToast);
});

afterEach(() => {
  setQueryErrorToastEmitter(null);
});

describe("useDeleteMessage refusals", () => {
  it("names a mailbox team the member left for 403 IDENTITY_NOT_STAFF (ENG-768)", async () => {
    mocks.deleteMessage.mockRejectedValue(
      new ApiError(403, "refused", { code: "IDENTITY_NOT_STAFF" }),
    );
    await deleteAndFail();
    expect(mocks.showToast).toHaveBeenCalledTimes(1);
    expect(mocks.showToast).toHaveBeenCalledWith(
      "messages:mailbox.actionError.notStaff",
      "error",
    );
    expect(appWideToast).not.toHaveBeenCalled();
  });

  it("keeps the edit line for someone else's message", async () => {
    mocks.deleteMessage.mockRejectedValue(
      new ApiError(403, "refused", { code: "MESSAGE_EDIT_NOT_AUTHOR" }),
    );
    await deleteAndFail();
    expect(mocks.showToast).toHaveBeenCalledWith(
      "messages:message.edit.error.notAuthor",
      "error",
    );
    expect(appWideToast).not.toHaveBeenCalled();
  });

  it("keeps an uncoded 403 on the shared forbidden line", async () => {
    mocks.deleteMessage.mockRejectedValue(new ApiError(403, "refused"));
    await deleteAndFail();
    expect(mocks.showToast).toHaveBeenCalledWith(
      "shared:apiError.forbidden",
      "error",
    );
    expect(appWideToast).not.toHaveBeenCalled();
  });

  it("names a demo refusal through its demo reason", async () => {
    mocks.demoMode = true;
    mocks.assertDemoActionAllowed.mockImplementation(() => {
      throw new DemoActionRefusedError("delete", "notPermitted");
    });
    await deleteAndFail();
    expect(mocks.deleteMessage).not.toHaveBeenCalled();
    expect(mocks.showToast).toHaveBeenCalledWith(
      "messages:message.edit.error.notAuthor",
      "error",
    );
    expect(appWideToast).not.toHaveBeenCalled();
  });
});

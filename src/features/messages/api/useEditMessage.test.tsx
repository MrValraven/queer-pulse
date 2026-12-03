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
import { useEditMessage } from "./useMessageActions";

const CONVERSATION_ID = "group-1";
const MESSAGE_ID = "message-1";

/** Returns the key itself, so each assertion names the catalog line. */
const keyT: TFunction = (key) => key;

const mocks = vi.hoisted(() => ({
  demoMode: false,
  showToast: vi.fn(),
  editMessage: vi.fn(),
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
  editMessage: mocks.editMessage,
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

async function editAndFail() {
  const { result } = renderHook(() => useEditMessage(CONVERSATION_ID), {
    wrapper: makeWrapper(),
  });
  act(() => result.current.mutate({ messageId: MESSAGE_ID, body: "hello" }));
  await waitFor(() => expect(result.current.isError).toBe(true));
}

beforeEach(() => {
  mocks.demoMode = false;
  mocks.showToast.mockReset();
  mocks.editMessage.mockReset();
  mocks.assertDemoActionAllowed.mockReset();
  appWideToast.mockReset();
  setQueryErrorToastEmitter(appWideToast);
});

afterEach(() => {
  setQueryErrorToastEmitter(null);
});

describe("useEditMessage refusals (ENG-766)", () => {
  it.each([
    ["MESSAGE_EDIT_WINDOW_EXPIRED", "message.edit.error.windowClosed"],
    ["MESSAGE_EDIT_NOT_AUTHOR", "message.edit.error.notAuthor"],
    ["MESSAGE_EDIT_UNAVAILABLE", "message.edit.error.unavailable"],
    ["MESSAGE_KIND_NOT_EDITABLE", "message.edit.error.kindNotEditable"],
    ["SYSTEM_MESSAGE_IMMUTABLE", "message.edit.error.kindNotEditable"],
    ["GROUP_MEMBERSHIP_ENDED", "group.error.membershipEnded"],
    ["IDENTITY_REMOVED", "mailbox.claim.error.removed"],
    ["IDENTITY_NOT_STAFF", "mailbox.actionError.notStaff"],
    [
      "IDENTITY_NOT_IN_CONVERSATION",
      "message.edit.error.mailboxNotInConversation",
    ],
  ])(
    "answers 403 %s with its own line and no app-wide toast",
    async (code, messagesKey) => {
      const expectedKey = `messages:${messagesKey}`;
      mocks.editMessage.mockRejectedValue(coded(403, code));
      await editAndFail();
      expect(mocks.showToast).toHaveBeenCalledTimes(1);
      expect(mocks.showToast).toHaveBeenCalledWith(expectedKey, "error");
      expect(appWideToast).not.toHaveBeenCalled();
    },
  );

  it("names the missing message for a 404", async () => {
    mocks.editMessage.mockRejectedValue(new ApiError(404, "Not Found"));
    await editAndFail();
    expect(mocks.showToast).toHaveBeenCalledWith(
      "messages:message.edit.error.unavailable",
      "error",
    );
    expect(appWideToast).not.toHaveBeenCalled();
  });

  it("reads the shared cause line for an uncoded refusal", async () => {
    mocks.editMessage.mockRejectedValue(new ApiError(429, "Too Many Requests"));
    await editAndFail();
    expect(mocks.showToast).toHaveBeenCalledWith(
      "shared:apiError.reasonRateLimited",
      "error",
    );
    expect(appWideToast).not.toHaveBeenCalled();
  });

  it.each([
    ["editWindowClosed", "message.edit.error.windowClosed"],
    ["notPermitted", "message.edit.error.notAuthor"],
    ["system", "message.edit.error.kindNotEditable"],
  ] as const)(
    "names the demo refusal %s with its own line (ENG-769)",
    async (reason, messagesKey) => {
      mocks.demoMode = true;
      mocks.assertDemoActionAllowed.mockImplementation(() => {
        throw new DemoActionRefusedError("edit", reason);
      });
      await editAndFail();
      expect(mocks.editMessage).not.toHaveBeenCalled();
      expect(mocks.showToast).toHaveBeenCalledTimes(1);
      expect(mocks.showToast).toHaveBeenCalledWith(
        `messages:${messagesKey}`,
        "error",
      );
      expect(appWideToast).not.toHaveBeenCalled();
    },
  );
});

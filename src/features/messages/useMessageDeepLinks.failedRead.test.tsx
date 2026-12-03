import { act, renderHook, waitFor } from "@testing-library/react";
import {
  QueryCache,
  QueryClient,
  QueryClientProvider,
  onlineManager,
} from "@tanstack/react-query";
import type { ReactNode } from "react";
import { MemoryRouter, useLocation } from "react-router-dom";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { ApiError } from "../../shared/api/client";
import {
  handleQueryError,
  setQueryErrorToastEmitter,
  setQueryErrorTranslator,
} from "../../shared/api/errorHandling";
import type { TFunction } from "../../shared/i18n/types";
import {
  DEEP_LINK_READ_ATTEMPTS,
  useMessageDeepLinks,
} from "./useMessageDeepLinks";

/**
 * ENG-771: a live `?c=` deep link whose by-id read fails names the real
 * cause. 403 `IDENTITY_NOT_STAFF` reads the lost-access line, any other 403
 * or 404 reads the unavailable line (both drop `c`/`m`), and a 408, a 5xx or
 * a network fault reads the load-failed line once, keeps `c`/`m` for another
 * read and never adds the app-wide server-error toast.
 */

const SERVER_CONVERSATION_ID = "11111111-1111-1111-1111-111111111111";
const MESSAGE_ID = "22222222-2222-2222-2222-222222222222";

const keyT: TFunction = (key) => key;

const mocks = vi.hoisted(() => ({
  getConversation: vi.fn(),
  conversationToView: vi.fn(),
  showToast: vi.fn(),
}));

vi.mock("../../app/providers/DemoModeProvider", () => ({
  useDemoMode: () => ({ demoMode: false }),
}));

vi.mock("../../shared/components/feedback/useToast", () => ({
  useToast: () => ({ showToast: mocks.showToast }),
}));

vi.mock("../../shared/i18n/useTranslation", () => ({
  useTranslation: () => ({ t: keyT }),
}));

vi.mock("../../shared/observability/logger", () => ({
  logError: vi.fn(),
}));

vi.mock("./api/messages.api", async (importOriginal) => ({
  ...(await importOriginal<typeof import("./api/messages.api")>()),
  getConversation: mocks.getConversation,
}));

vi.mock("./api/messages.adapters", async (importOriginal) => ({
  ...(await importOriginal<typeof import("./api/messages.adapters")>()),
  conversationToView: mocks.conversationToView,
}));

vi.mock("./mailboxes/useActiveMailbox", async (importOriginal) => {
  const profileMailbox = {
    identityId: "5f0c2a4e-1d7b-4c1e-9a52-0b6f3f1c2a01",
    kind: "profile",
  };
  const staffedIdentityIds = new Set<string>();
  const scope = {
    identityId: profileMailbox.identityId,
    isPersonal: true,
    isReadOnly: false,
    staffedIdentityIds,
  };
  const activeMailbox = {
    mailboxes: [profileMailbox],
    active: profileMailbox,
    profileMailbox,
    isPersonal: true,
    isLoading: false,
    isError: false,
    refetch: () => undefined,
    staffedIdentityIds,
    scope,
    selectMailbox: () => undefined,
    switchMailboxKeepingThread: () => undefined,
    reportLostAccess: () => undefined,
  };
  return {
    ...(await importOriginal<typeof import("./mailboxes/useActiveMailbox")>()),
    useActiveMailbox: () => activeMailbox,
  };
});

const appWideToast = vi.fn();

function renderDeepLink() {
  const client = new QueryClient({
    queryCache: new QueryCache({ onError: handleQueryError }),
    defaultOptions: { queries: { retry: false } },
  });
  const openThreadAtMessage = vi.fn();
  const wrapper = ({ children }: { children: ReactNode }) => (
    <QueryClientProvider client={client}>
      <MemoryRouter
        initialEntries={[
          `/messages?c=${SERVER_CONVERSATION_ID}&m=${MESSAGE_ID}&tab=unread`,
        ]}
      >
        {children}
      </MemoryRouter>
    </QueryClientProvider>
  );
  const view = renderHook(
    () => {
      useMessageDeepLinks({
        allThreads: [],
        openThread: vi.fn(),
        openThreadAtMessage,
        startThread: vi.fn(),
      });
      return new URLSearchParams(useLocation().search);
    },
    { wrapper },
  );
  return { ...view, client, openThreadAtMessage };
}

async function expectParamsCleared(result: { current: URLSearchParams }) {
  await waitFor(() => expect(result.current.has("c")).toBe(false));
  expect(result.current.has("m")).toBe(false);
  expect(result.current.get("tab")).toBe("unread");
}

beforeEach(() => {
  mocks.getConversation.mockReset();
  mocks.conversationToView.mockReset();
  mocks.showToast.mockReset();
  appWideToast.mockReset();
  setQueryErrorToastEmitter(appWideToast);
  setQueryErrorTranslator((key) => key);
});

afterEach(() => {
  setQueryErrorToastEmitter(null);
  setQueryErrorTranslator(null);
  onlineManager.setOnline(true);
});

describe("useMessageDeepLinks: a failed deep-link read names its cause (ENG-771)", () => {
  it("reads 403 IDENTITY_NOT_STAFF as lost access and clears c and m", async () => {
    mocks.getConversation.mockRejectedValue(
      new ApiError(403, "Not staff", { code: "IDENTITY_NOT_STAFF" }),
    );
    const { result } = renderDeepLink();

    await expectParamsCleared(result);
    expect(mocks.showToast).toHaveBeenCalledTimes(1);
    expect(mocks.showToast).toHaveBeenCalledWith(
      "messages:mailbox.lostAccess",
      "info",
    );
    expect(appWideToast).not.toHaveBeenCalled();
  });

  it.each([
    ["an uncoded 403", new ApiError(403, "You are not a participant")],
    ["a 404", new ApiError(404, "Conversation not found")],
  ])("reads %s as unavailable and clears c and m", async (_label, refusal) => {
    mocks.getConversation.mockRejectedValue(refusal);
    const { result, openThreadAtMessage } = renderDeepLink();

    await expectParamsCleared(result);
    expect(mocks.showToast).toHaveBeenCalledTimes(1);
    expect(mocks.showToast).toHaveBeenCalledWith(
      "messages:conversation.unavailableTitle",
      "info",
    );
    expect(appWideToast).not.toHaveBeenCalled();
    expect(openThreadAtMessage).not.toHaveBeenCalled();
  });

  it.each([
    ["the client's 408 timeout", new ApiError(408, "Request timed out")],
    ["a 500", new ApiError(500, "Internal server error")],
    ["a 503", new ApiError(503, "Service unavailable")],
    ["a network fault", new TypeError("Failed to fetch")],
  ])(
    "reads %s as transient, keeps c and m, and adds no app-wide toast",
    async (_label, failure) => {
      mocks.getConversation.mockRejectedValue(failure);
      const { result } = renderDeepLink();

      await waitFor(() => expect(mocks.showToast).toHaveBeenCalledTimes(1));
      expect(mocks.showToast).toHaveBeenCalledWith(
        "messages:conversation.loadFailedTitle",
        "error",
      );
      expect(result.current.get("c")).toBe(SERVER_CONVERSATION_ID);
      expect(result.current.get("m")).toBe(MESSAGE_ID);
      expect(appWideToast).not.toHaveBeenCalled();
    },
  );

  it("reads the link again on reconnect and opens it once the read succeeds", async () => {
    mocks.getConversation.mockRejectedValueOnce(
      new ApiError(503, "Service unavailable"),
    );
    const { result, openThreadAtMessage } = renderDeepLink();
    await waitFor(() => expect(mocks.showToast).toHaveBeenCalledTimes(1));
    mocks.getConversation.mockResolvedValue({ id: SERVER_CONVERSATION_ID });
    mocks.conversationToView.mockReturnValue({
      id: SERVER_CONVERSATION_ID,
      mailboxIdentityId: undefined,
    });

    act(() => {
      onlineManager.setOnline(false);
      onlineManager.setOnline(true);
    });

    await waitFor(() =>
      expect(openThreadAtMessage).toHaveBeenCalledWith(
        SERVER_CONVERSATION_ID,
        MESSAGE_ID,
      ),
    );
    expect(mocks.getConversation).toHaveBeenCalledTimes(2);
    expect(mocks.showToast).toHaveBeenCalledTimes(1);
    await waitFor(() => expect(result.current.has("c")).toBe(false));
  });

  it("drops the link after the last transient read, so the hold ends", async () => {
    mocks.getConversation.mockRejectedValue(new TypeError("Failed to fetch"));
    const { result } = renderDeepLink();

    for (let attempt = 1; attempt < DEEP_LINK_READ_ATTEMPTS; attempt += 1) {
      await waitFor(() =>
        expect(mocks.getConversation).toHaveBeenCalledTimes(attempt),
      );
      // Let the failed read settle and arm its retry before reconnecting.
      await act(async () => {
        await Promise.resolve();
      });
      expect(result.current.get("c")).toBe(SERVER_CONVERSATION_ID);
      act(() => {
        onlineManager.setOnline(false);
        onlineManager.setOnline(true);
      });
    }

    await expectParamsCleared(result);
    expect(mocks.getConversation).toHaveBeenCalledTimes(
      DEEP_LINK_READ_ATTEMPTS,
    );
    expect(mocks.showToast).toHaveBeenCalledTimes(1);
    expect(appWideToast).not.toHaveBeenCalled();
  });

  it("keeps the app-wide toast for a 5xx read of the same entry without the deep link", async () => {
    // Control: the cache wiring above does toast a 5xx read, so the
    // transient cases prove the deep link's own `meta.silentError`.
    mocks.getConversation.mockRejectedValue(new ApiError(500, "boom"));
    const { client } = renderDeepLink();
    await waitFor(() => expect(mocks.showToast).toHaveBeenCalledTimes(1));
    appWideToast.mockReset();

    await expect(
      client.fetchQuery({
        queryKey: ["conversation-detail", "control", false],
        queryFn: () => Promise.reject(new ApiError(500, "boom")),
      }),
    ).rejects.toBeInstanceOf(ApiError);
    expect(appWideToast).toHaveBeenCalledTimes(1);
  });
});

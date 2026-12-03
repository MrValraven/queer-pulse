import { renderHook } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import type { ReactNode } from "react";
import { MemoryRouter } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ApiError } from "../../shared/api/client";
import { MAILBOXES_QUERY_KEY_PREFIX } from "../../shared/api/mailboxViewer";
import type { Conversation } from "./data";
import { useRequestedActiveThread } from "./useRequestedActiveThread";

/**
 * ENG-768: the open thread's by-id read refused for a mailbox seat the member
 * left (403 `IDENTITY_NOT_STAFF`) shows the notStaff pane, and reloads the
 * mailbox switcher once, so the lost mailbox drops out of it.
 */

const THREAD_ID = "11111111-1111-1111-1111-111111111111";

interface DetailQueryState {
  data: unknown;
  isPending: boolean;
  isFetching: boolean;
  isError: boolean;
  error: unknown;
  refetch: () => Promise<void>;
}

const detail = vi.hoisted(() => ({
  state: {} as DetailQueryState,
}));

vi.mock("./api/useConversations", () => ({
  useConversationDetail: () => detail.state,
}));

function renderRequestedThread(client: QueryClient) {
  const wrapper = ({ children }: { children: ReactNode }) => (
    <MemoryRouter>
      <QueryClientProvider client={client}>{children}</QueryClientProvider>
    </MemoryRouter>
  );
  return renderHook(
    () =>
      useRequestedActiveThread({
        activeId: THREAD_ID,
        setActiveId: vi.fn(),
        allThreads: [{ id: THREAD_ID, name: "Café Lisboa" } as Conversation],
        isInboxLoading: false,
        mailboxScope: null,
        demoMode: false,
      }),
    { wrapper },
  );
}

beforeEach(() => {
  detail.state = {
    data: undefined,
    isPending: false,
    isFetching: false,
    isError: false,
    error: null,
    refetch: () => Promise.resolve(),
  };
});

describe("useRequestedActiveThread, departed mailbox seat (ENG-768)", () => {
  it("shows the notStaff pane and reloads the mailboxes once", () => {
    detail.state = {
      ...detail.state,
      isError: true,
      error: new ApiError(403, "refused", { code: "IDENTITY_NOT_STAFF" }),
    };
    const client = new QueryClient();
    const invalidate = vi.spyOn(client, "invalidateQueries");
    const { result, rerender } = renderRequestedThread(client);
    expect(result.current.activeThreadStatus).toBe("notStaff");
    expect(result.current.rawActive).toBeNull();
    rerender();
    expect(invalidate).toHaveBeenCalledTimes(1);
    expect(invalidate).toHaveBeenCalledWith({
      queryKey: MAILBOXES_QUERY_KEY_PREFIX,
    });
  });

  it("keeps a listed thread open and the mailboxes alone for an uncoded 403", () => {
    detail.state = {
      ...detail.state,
      isError: true,
      error: new ApiError(403, "You are not a participant"),
    };
    const client = new QueryClient();
    const invalidate = vi.spyOn(client, "invalidateQueries");
    const { result } = renderRequestedThread(client);
    expect(result.current.activeThreadStatus).toBe("ready");
    expect(invalidate).not.toHaveBeenCalled();
  });
});

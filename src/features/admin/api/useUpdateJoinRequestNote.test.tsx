import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { act, renderHook, waitFor } from "@testing-library/react";
import type { ReactNode } from "react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { updateJoinRequestNote } from "../../auth/api/joinRequest.api";
import { resetDemoJoinRequestNotes } from "./joinRequestDemoNotes";
import { useJoinRequests } from "./useJoinRequests";
import { useUpdateJoinRequestNote } from "./useUpdateJoinRequestNote";

/**
 * The staff note on a declined join request. Both modes refetch the queue
 * once a save settles, success or failure; demo keeps the saved note for the
 * session, so that refetch shows it.
 */

const mockDemoMode = vi.hoisted(() => ({ current: true }));
vi.mock("../../../app/providers/DemoModeProvider", () => ({
  useDemoMode: () => ({ demoMode: mockDemoMode.current }),
}));
vi.mock("../../../app/providers/authContext", () => ({
  useAuth: () => ({
    user: {
      id: "demo",
      profile: { firstName: "Tiago", lastName: "Costa" },
    },
  }),
}));
vi.mock("../../../shared/i18n/useTranslation", async (importOriginal) => ({
  ...(await importOriginal<
    typeof import("../../../shared/i18n/useTranslation")
  >()),
  useTranslation: () => ({ t: (key: string) => key, language: "en" }),
}));
vi.mock("../../auth/api/joinRequest.api", async (importOriginal) => ({
  ...(await importOriginal<typeof import("../../auth/api/joinRequest.api")>()),
  updateJoinRequestNote: vi.fn(),
}));

const DECLINED_REQUEST_ID = "jr-sample-declined";

function createWrapper() {
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false }, mutations: { retry: false } },
  });
  function wrapper({ children }: { children: ReactNode }) {
    return (
      <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
    );
  }
  return { queryClient, wrapper };
}

beforeEach(() => {
  vi.clearAllMocks();
  mockDemoMode.current = true;
  resetDemoJoinRequestNotes();
});

describe("useUpdateJoinRequestNote", () => {
  it("refetches the demo queue after a save and keeps the saved note", async () => {
    const { queryClient, wrapper } = createWrapper();
    const invalidate = vi.spyOn(queryClient, "invalidateQueries");
    const { result } = renderHook(
      () => ({
        queue: useJoinRequests("declined"),
        updateNote: useUpdateJoinRequestNote(),
      }),
      { wrapper },
    );
    await waitFor(() => expect(result.current.queue.data).toBeDefined());

    act(() =>
      result.current.updateNote.mutate({
        id: DECLINED_REQUEST_ID,
        note: "  Asked again from the same address  ",
      }),
    );

    await waitFor(() =>
      expect(invalidate).toHaveBeenCalledWith({
        queryKey: ["join-requests"],
      }),
    );
    await waitFor(() =>
      expect(
        result.current.queue.data?.find((row) => row.id === DECLINED_REQUEST_ID)
          ?.internalNote,
      ).toBe("Asked again from the same address"),
    );
    expect(updateJoinRequestNote).not.toHaveBeenCalled();
  });

  it("refetches the live queue when the save is refused", async () => {
    mockDemoMode.current = false;
    vi.mocked(updateJoinRequestNote).mockRejectedValue(
      new Error("request moved on"),
    );
    const { queryClient, wrapper } = createWrapper();
    const invalidate = vi.spyOn(queryClient, "invalidateQueries");
    const { result } = renderHook(() => useUpdateJoinRequestNote(), {
      wrapper,
    });

    act(() =>
      result.current.mutate({ id: DECLINED_REQUEST_ID, note: "A note" }),
    );

    await waitFor(() => expect(result.current.isError).toBe(true));
    expect(invalidate).toHaveBeenCalledWith({ queryKey: ["join-requests"] });
  });
});

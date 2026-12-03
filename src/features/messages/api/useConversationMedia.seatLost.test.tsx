import { renderHook, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import type { ReactNode } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ApiError } from "../../../shared/api/client";
import { useConversationMedia } from "./useConversationMedia";

/**
 * ENG-768: a media shelf refused for a mailbox seat the member left (403
 * `IDENTITY_NOT_STAFF`) reports `isSeatLost`, so the gallery names that cause.
 */

const mocks = vi.hoisted(() => ({ getConversationMedia: vi.fn() }));

vi.mock("../../../app/providers/DemoModeProvider", () => ({
  useDemoMode: () => ({ demoMode: false }),
}));

vi.mock("../useMessageViewer", () => ({
  useMessageViewer: () => ({}),
}));

vi.mock("./conversationMedia.api", async (importOriginal) => ({
  ...(await importOriginal<typeof import("./conversationMedia.api")>()),
  getConversationMedia: mocks.getConversationMedia,
}));

function renderMedia() {
  const client = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  });
  const wrapper = ({ children }: { children: ReactNode }) => (
    <QueryClientProvider client={client}>{children}</QueryClientProvider>
  );
  return renderHook(() => useConversationMedia("conversation-1", "media", []), {
    wrapper,
  });
}

beforeEach(() => {
  mocks.getConversationMedia.mockReset();
});

describe("useConversationMedia, departed mailbox seat (ENG-768)", () => {
  it("reports the seat as lost for 403 IDENTITY_NOT_STAFF", async () => {
    mocks.getConversationMedia.mockRejectedValue(
      new ApiError(403, "refused", { code: "IDENTITY_NOT_STAFF" }),
    );
    const { result } = renderMedia();
    await waitFor(() => expect(result.current.isError).toBe(true));
    expect(result.current.isSeatLost).toBe(true);
  });

  it("keeps any other failure on the general error", async () => {
    mocks.getConversationMedia.mockRejectedValue(new ApiError(500, "boom"));
    const { result } = renderMedia();
    await waitFor(() => expect(result.current.isError).toBe(true));
    expect(result.current.isSeatLost).toBe(false);
  });
});

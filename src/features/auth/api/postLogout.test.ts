import { beforeEach, describe, expect, it, vi } from "vitest";
import { postLogout } from "./auth.api";

// ENG-741: the logout names the session it means to end, beside this
// device's push endpoint (ENG-225); each is omitted when unknown.

const mockClient = vi.hoisted(() => ({
  postUnversionedResult: vi.fn<
    (path: string, options: unknown) => Promise<{ ok: true }>
  >(() => Promise.resolve({ ok: true })),
}));

vi.mock("../../../shared/api/client", async (importOriginal) => ({
  ...(await importOriginal<typeof import("../../../shared/api/client")>()),
  postUnversionedResult: mockClient.postUnversionedResult,
}));

describe("postLogout", () => {
  beforeEach(() => {
    mockClient.postUnversionedResult.mockClear();
  });

  it("sends the push endpoint and the session id when both are known", async () => {
    await postLogout("https://push.example/device-1", "session-1");
    expect(mockClient.postUnversionedResult).toHaveBeenCalledWith(
      "/auth/logout",
      {
        body: {
          pushEndpoint: "https://push.example/device-1",
          sessionId: "session-1",
        },
        keepalive: true,
      },
    );
  });

  it("sends only the session id when the device has no push endpoint", async () => {
    await postLogout(undefined, "session-1");
    expect(mockClient.postUnversionedResult).toHaveBeenCalledWith(
      "/auth/logout",
      { body: { sessionId: "session-1" }, keepalive: true },
    );
  });

  it("sends an empty body when neither is known, as before", async () => {
    await postLogout(undefined, null);
    await postLogout();
    for (const call of mockClient.postUnversionedResult.mock.calls) {
      expect(call).toEqual([
        "/auth/logout",
        { body: undefined, keepalive: true },
      ]);
    }
  });
});

import { beforeEach, describe, expect, it, vi } from "vitest";

const clientMocks = vi.hoisted(() => ({
  postUnversionedResult: vi.fn(),
  refreshSession: vi.fn(),
}));

vi.mock("../../../shared/api/client", async (importOriginal) => {
  const actual =
    await importOriginal<typeof import("../../../shared/api/client")>();
  return {
    ...actual,
    postUnversionedResult: clientMocks.postUnversionedResult,
    refreshSession: clientMocks.refreshSession,
  };
});

import { postLogoutAll } from "./account.api";

describe("postLogoutAll (SEC-155)", () => {
  beforeEach(() => {
    clientMocks.postUnversionedResult.mockReset();
    clientMocks.refreshSession.mockReset();
  });

  it("resolves a confirmed sign-out as ok", async () => {
    clientMocks.postUnversionedResult.mockResolvedValue({ ok: true });

    await expect(postLogoutAll()).resolves.toEqual({ ok: true });
    expect(clientMocks.postUnversionedResult).toHaveBeenCalledTimes(1);
    expect(clientMocks.postUnversionedResult).toHaveBeenCalledWith(
      "/auth/logout-all",
    );
  });

  it("hands back a failed revoke with its code and does not retry it", async () => {
    const failedRevoke = {
      ok: false,
      status: 503,
      code: "SESSIONS_NOT_REVOKED",
    };
    clientMocks.postUnversionedResult.mockResolvedValue(failedRevoke);

    await expect(postLogoutAll()).resolves.toEqual(failedRevoke);
    expect(clientMocks.postUnversionedResult).toHaveBeenCalledTimes(1);
    expect(clientMocks.refreshSession).not.toHaveBeenCalled();
  });

  it("hands back a request that got no answer", async () => {
    clientMocks.postUnversionedResult.mockResolvedValue({
      ok: false,
      status: null,
      code: null,
    });

    await expect(postLogoutAll()).resolves.toEqual({
      ok: false,
      status: null,
      code: null,
    });
    expect(clientMocks.refreshSession).not.toHaveBeenCalled();
  });

  it("retries a 401 once behind a session refresh", async () => {
    clientMocks.postUnversionedResult
      .mockResolvedValueOnce({ ok: false, status: 401, code: null })
      .mockResolvedValueOnce({ ok: true });
    clientMocks.refreshSession.mockResolvedValue(true);

    await expect(postLogoutAll()).resolves.toEqual({ ok: true });
    expect(clientMocks.refreshSession).toHaveBeenCalledTimes(1);
    expect(clientMocks.postUnversionedResult).toHaveBeenCalledTimes(2);
  });

  it("hands back the 401 when the refresh fails too", async () => {
    clientMocks.postUnversionedResult.mockResolvedValue({
      ok: false,
      status: 401,
      code: null,
    });
    clientMocks.refreshSession.mockResolvedValue(false);

    await expect(postLogoutAll()).resolves.toEqual({
      ok: false,
      status: 401,
      code: null,
    });
    expect(clientMocks.postUnversionedResult).toHaveBeenCalledTimes(1);
  });
});

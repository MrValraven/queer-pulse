import { beforeEach, describe, expect, it, vi } from "vitest";

/**
 * `postUnversionedResult` (SEC-154) reports how an unversioned POST ended:
 * `{ ok: true }` on a 2xx, the status and body `code` on a refusal, and
 * `status: null` when nothing answered. A 403 carrying `code: "CSRF_REJECTED"`
 * is retried once with a fresh token, keepalive kept; every other refusal
 * comes straight back. `postUnversioned` stays a boolean wrapper over it.
 *
 * client.ts holds module-level singletons, so every test loads a pristine
 * module through `loadClient()` (same scaffolding as client.test.ts).
 */

type ClientModule = typeof import("./client");

function res(status: number, body: unknown = {}): Response {
  return {
    ok: status >= 200 && status < 300,
    status,
    statusText: "",
    json: () => Promise.resolve(body),
    text: () => Promise.resolve(JSON.stringify(body)),
  } as unknown as Response;
}

function requestUrl(input: string | URL | Request): string {
  if (typeof input === "string") return input;
  if (input instanceof URL) return input.href;
  return input.url;
}

async function loadClient(): Promise<ClientModule> {
  vi.resetModules();
  vi.stubEnv("VITE_API_URL", "http://api.test");
  return import("./client");
}

const LOGOUT_URL = "http://api.test/auth/logout";

/** Stubs `/csrf-token` with an incrementing token and answers each logout
 *  POST from `answers`, in order (a thrown error rejects that fetch). */
function stubLogoutAnswers(
  answers: Array<Response | Error>,
): ReturnType<typeof vi.fn> {
  let csrfCalls = 0;
  let answerIndex = 0;
  const fetchFn = vi.fn((url: string | URL | Request) => {
    if (requestUrl(url).includes("/csrf-token")) {
      csrfCalls += 1;
      return Promise.resolve(res(200, { csrfToken: `tok-${csrfCalls}` }));
    }
    const answer = answers[answerIndex] ?? res(500);
    answerIndex += 1;
    return answer instanceof Error
      ? Promise.reject(answer)
      : Promise.resolve(answer);
  });
  vi.stubGlobal("fetch", fetchFn);
  return fetchFn;
}

function logoutCalls(fetchFn: ReturnType<typeof vi.fn>): RequestInit[] {
  return fetchFn.mock.calls
    .filter((call) => requestUrl(call[0] as string) === LOGOUT_URL)
    .map((call) => call[1] as RequestInit);
}

beforeEach(() => {
  vi.resetModules();
});

describe("postUnversionedResult", () => {
  it("resolves ok on a 2xx", async () => {
    const { postUnversionedResult } = await loadClient();
    stubLogoutAnswers([res(201, { ok: true })]);

    await expect(postUnversionedResult("/auth/logout")).resolves.toEqual({
      ok: true,
    });
  });

  it("reports the status and body code of a refusal without retrying it", async () => {
    const { postUnversionedResult } = await loadClient();
    const fetchFn = stubLogoutAnswers([
      res(503, { code: "SERVICE_UNAVAILABLE" }),
    ]);

    await expect(postUnversionedResult("/auth/logout")).resolves.toEqual({
      ok: false,
      status: 503,
      code: "SERVICE_UNAVAILABLE",
    });
    expect(logoutCalls(fetchFn)).toHaveLength(1);
  });

  it("reports a null code when the error body carries none", async () => {
    const { postUnversionedResult } = await loadClient();
    stubLogoutAnswers([res(500, { message: "Internal server error" })]);

    await expect(postUnversionedResult("/auth/logout")).resolves.toEqual({
      ok: false,
      status: 500,
      code: null,
    });
  });

  it("reports a null status when nothing answered", async () => {
    const { postUnversionedResult } = await loadClient();
    stubLogoutAnswers([new Error("network down"), new Error("network down")]);

    await expect(postUnversionedResult("/auth/logout")).resolves.toEqual({
      ok: false,
      status: null,
      code: null,
    });
  });

  it("evicts the token and retries once on a CSRF_REJECTED 403", async () => {
    const { postUnversionedResult } = await loadClient();
    const fetchFn = stubLogoutAnswers([
      res(403, { code: "CSRF_REJECTED", message: "Invalid CSRF token" }),
      res(201, { ok: true }),
    ]);

    await expect(
      postUnversionedResult("/auth/logout", { keepalive: true }),
    ).resolves.toEqual({ ok: true });
    const calls = logoutCalls(fetchFn);
    expect(calls).toHaveLength(2);
    const firstHeaders = calls[0]?.headers as Record<string, string>;
    const retryHeaders = calls[1]?.headers as Record<string, string>;
    expect(firstHeaders["X-CSRF-Token"]).toBe("tok-1");
    expect(retryHeaders["X-CSRF-Token"]).toBe("tok-2");
    expect(calls[0]?.keepalive).toBe(true);
    expect(calls[1]?.keepalive).toBe(true);
  });

  it("retries a CSRF_REJECTED 403 only once", async () => {
    const { postUnversionedResult } = await loadClient();
    const fetchFn = stubLogoutAnswers([
      res(403, { code: "CSRF_REJECTED" }),
      res(403, { code: "CSRF_REJECTED" }),
      res(201, { ok: true }),
    ]);

    await expect(postUnversionedResult("/auth/logout")).resolves.toEqual({
      ok: false,
      status: 403,
      code: "CSRF_REJECTED",
    });
    expect(logoutCalls(fetchFn)).toHaveLength(2);
  });

  it("does not retry a 403 with another code", async () => {
    const { postUnversionedResult } = await loadClient();
    const fetchFn = stubLogoutAnswers([
      res(403, { code: "ACCOUNT_SUSPENDED" }),
      res(201, { ok: true }),
    ]);

    await expect(postUnversionedResult("/auth/logout")).resolves.toEqual({
      ok: false,
      status: 403,
      code: "ACCOUNT_SUSPENDED",
    });
    expect(logoutCalls(fetchFn)).toHaveLength(1);
  });

  it("falls back to one plain attempt when the engine refuses keepalive", async () => {
    const { postUnversionedResult } = await loadClient();
    const fetchFn = stubLogoutAnswers([
      new TypeError("keepalive refused"),
      res(201, { ok: true }),
    ]);

    await expect(
      postUnversionedResult("/auth/logout", { keepalive: true }),
    ).resolves.toEqual({ ok: true });
    const calls = logoutCalls(fetchFn);
    expect(calls).toHaveLength(2);
    expect(calls[0]?.keepalive).toBe(true);
    expect(calls[1]?.keepalive).toBeUndefined();
  });
});

describe("postUnversioned", () => {
  it("resolves true on a 2xx and false on a refusal", async () => {
    const { postUnversioned } = await loadClient();
    stubLogoutAnswers([res(201, { ok: true }), res(500)]);

    await expect(postUnversioned("/auth/logout")).resolves.toBe(true);
    await expect(postUnversioned("/auth/logout")).resolves.toBe(false);
  });
});

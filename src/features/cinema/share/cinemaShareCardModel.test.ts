import { describe, expect, it } from "vitest";
import { ApiError } from "../../../shared/api/client";
import {
  cinemaShareCardFailedRead,
  cinemaShareCardRuntimeMinutes,
  cinemaShareCardStatus,
} from "./cinemaShareCardModel";

const granted = { hasAccess: true, isPending: false };

function apiError(status: number, code?: string) {
  return new ApiError(status, code ?? "Request failed", code ? { code } : {});
}

describe("cinemaShareCardStatus", () => {
  it("waits while the grant is read", () => {
    expect(
      cinemaShareCardStatus(
        { hasAccess: false, isPending: true },
        { hasData: false, error: null },
      ),
    ).toBe("loading");
  });

  it("shows the teaser without a grant", () =>
    expect(
      cinemaShareCardStatus(
        { hasAccess: false, isPending: false },
        { hasData: false, error: null },
      ),
    ).toBe("teaser"));

  it("shows the teaser without a grant even when film data is held", () =>
    expect(
      cinemaShareCardStatus(
        { hasAccess: false, isPending: false },
        { hasData: true, error: null },
      ),
    ).toBe("teaser"));

  it("shows the film once it is read", () =>
    expect(cinemaShareCardStatus(granted, { hasData: true, error: null })).toBe(
      "ready",
    ));

  it("falls back to the plain link for a film the reader cannot see", () =>
    expect(
      cinemaShareCardStatus(granted, {
        hasData: false,
        error: apiError(404, "cinema_title_not_found"),
      }),
    ).toBe("plainLink"));

  it("reads any 404 as the plain link", () =>
    expect(
      cinemaShareCardStatus(granted, { hasData: false, error: apiError(404) }),
    ).toBe("plainLink"));

  it("reads a refused grant as the teaser", () =>
    expect(
      cinemaShareCardStatus(granted, {
        hasData: false,
        error: apiError(403, "cinema_access_required"),
      }),
    ).toBe("teaser"));

  it("names a server failure", () =>
    expect(
      cinemaShareCardStatus(granted, { hasData: false, error: apiError(503) }),
    ).toBe("error"));

  it("names a failure that is not an API error", () =>
    expect(
      cinemaShareCardStatus(granted, {
        hasData: false,
        error: new TypeError("Failed to fetch"),
      }),
    ).toBe("error"));

  it("names a 403 that is not the grant refusal", () =>
    expect(
      cinemaShareCardStatus(granted, { hasData: false, error: apiError(403) }),
    ).toBe("error"));

  it("keeps loading while the read is in flight", () =>
    expect(
      cinemaShareCardStatus(granted, { hasData: false, error: null }),
    ).toBe("loading"));

  it("names a failed grant read as an error", () =>
    expect(
      cinemaShareCardStatus(
        { hasAccess: false, isPending: false, isReadFailed: true },
        { hasData: false, error: null },
      ),
    ).toBe("error"));

  it("shows the teaser for a plain denial with no read failure", () =>
    expect(
      cinemaShareCardStatus(
        { hasAccess: false, isPending: false, isReadFailed: false },
        { hasData: false, error: null },
      ),
    ).toBe("teaser"));
});

describe("cinemaShareCardFailedRead", () => {
  it("names the grant read when it failed", () =>
    expect(cinemaShareCardFailedRead({ isReadFailed: true })).toBe("access"));

  it("names the film read otherwise", () => {
    expect(cinemaShareCardFailedRead({ isReadFailed: false })).toBe("film");
    expect(cinemaShareCardFailedRead({})).toBe("film");
  });
});

describe("cinemaShareCardRuntimeMinutes", () => {
  it("rounds to whole minutes, at least one", () => {
    expect(cinemaShareCardRuntimeMinutes(5520)).toBe(92);
    expect(cinemaShareCardRuntimeMinutes(10)).toBe(1);
  });
  it("is null when the runtime is unknown", () => {
    expect(cinemaShareCardRuntimeMinutes(null)).toBeNull();
    expect(cinemaShareCardRuntimeMinutes(0)).toBeNull();
  });
});

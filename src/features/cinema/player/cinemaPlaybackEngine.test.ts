import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import {
  cinemaFailureOfMediaError,
  cinemaPlaybackEngineOf,
  cinemaVerdictOfHlsError,
  isCinemaSessionExpired,
} from "./cinemaPlaybackEngine";

function sourceFiles(directory: string): string[] {
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const entryPath = join(directory, entry.name);
    if (entry.isDirectory()) return sourceFiles(entryPath);
    if (!/\.tsx?$/.test(entry.name) || entry.name.includes(".test.")) {
      return [];
    }
    return [entryPath];
  });
}

const HLS_IMPORT_PATTERN =
  /import\(\s*["']hls\.js["']\s*\)|^\s*import\s+(?!type\s)[^;]*?from\s+["']hls\.js["']/m;

describe("cinemaPlaybackEngineOf", () => {
  it("prefers native HLS where the browser has it", () => {
    expect(
      cinemaPlaybackEngineOf({ hasNativeHls: true, isMseSupported: true }),
    ).toBe("native");
    expect(
      cinemaPlaybackEngineOf({ hasNativeHls: false, isMseSupported: true }),
    ).toBe("hlsjs");
    expect(
      cinemaPlaybackEngineOf({ hasNativeHls: false, isMseSupported: false }),
    ).toBe("unsupported");
  });
});

describe("cinemaVerdictOfHlsError", () => {
  it("classifies a 403 manifest or fragment load as expired", () => {
    const data = {
      fatal: true,
      type: "networkError",
      details: "manifestLoadError",
      response: { code: 403 },
    };
    expect(cinemaVerdictOfHlsError(data, { network: 0, media: 0 })).toBe(
      "expired",
    );
    const fragment = {
      fatal: true,
      type: "networkError",
      details: "fragLoadError",
      response: { code: 401 },
    };
    expect(cinemaVerdictOfHlsError(fragment, { network: 1, media: 0 })).toBe(
      "expired",
    );
  });

  it("retries a network failure once, then names it", () => {
    const data = {
      fatal: true,
      type: "networkError",
      details: "fragLoadError",
    };
    expect(cinemaVerdictOfHlsError(data, { network: 0, media: 0 })).toBe(
      "retry-network",
    );
    expect(cinemaVerdictOfHlsError(data, { network: 1, media: 0 })).toBe(
      "network",
    );
  });

  it("recovers a media failure once, then names it", () => {
    const data = {
      fatal: true,
      type: "mediaError",
      details: "bufferStalledError",
    };
    expect(cinemaVerdictOfHlsError(data, { network: 0, media: 0 })).toBe(
      "retry-media",
    );
    expect(cinemaVerdictOfHlsError(data, { network: 0, media: 1 })).toBe(
      "media",
    );
  });

  it("names any other fatal error a media failure", () => {
    const data = {
      fatal: true,
      type: "otherError",
      details: "internalException",
    };
    expect(cinemaVerdictOfHlsError(data, { network: 0, media: 0 })).toBe(
      "media",
    );
  });

  it("ignores a non-fatal error", () => {
    const data = {
      fatal: false,
      type: "networkError",
      details: "fragLoadError",
      response: { code: 403 },
    };
    expect(cinemaVerdictOfHlsError(data, { network: 0, media: 0 })).toBe(
      "ignore",
    );
  });
});

describe("native media errors and expiry", () => {
  it("reads a native failure after expiry as expired", () => {
    const session = { expiresAt: "2026-11-30T10:00:00.000Z" };
    expect(
      cinemaFailureOfMediaError(
        4,
        session,
        Date.parse("2026-11-30T10:00:01.000Z"),
      ),
    ).toBe("expired");
    expect(
      cinemaFailureOfMediaError(
        2,
        session,
        Date.parse("2026-11-30T09:00:00.000Z"),
      ),
    ).toBe("network");
    expect(
      cinemaFailureOfMediaError(
        3,
        session,
        Date.parse("2026-11-30T09:00:00.000Z"),
      ),
    ).toBe("media");
    expect(
      cinemaFailureOfMediaError(
        null,
        session,
        Date.parse("2026-11-30T09:00:00.000Z"),
      ),
    ).toBe("media");
  });

  it("counts a session as expired five seconds before its expiry", () => {
    const expiresAt = "2026-11-30T10:00:00.000Z";
    expect(
      isCinemaSessionExpired(expiresAt, Date.parse("2026-11-30T09:59:54.999Z")),
    ).toBe(false);
    expect(
      isCinemaSessionExpired(expiresAt, Date.parse("2026-11-30T09:59:55.000Z")),
    ).toBe(true);
  });
});

describe("hls.js boundary", () => {
  it("keeps hls.js behind the loader", () => {
    const importers = sourceFiles("src").filter((path) =>
      HLS_IMPORT_PATTERN.test(readFileSync(path, "utf8")),
    );
    expect(importers).toHaveLength(1);
    expect(importers[0]).toContain(
      join("cinema", "player", "cinemaHlsLoader.ts"),
    );
  });
});

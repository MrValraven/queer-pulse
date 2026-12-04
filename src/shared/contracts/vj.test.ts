import { describe, expect, it } from "vitest";
import {
  VJ_CLIENT_UPLOAD_CODES,
  VJ_REFUSAL_CODES,
  VJ_RENDERERS,
  VJ_RENDER_MODES,
  VJ_SOCKET_ERROR_CODES,
  isVjRenderMode,
  isVjSpeed,
} from "./vj";
import {
  isVjRenderMode as generatedIsVjRenderMode,
  isVjSpeed as generatedIsVjSpeed,
} from "./generated/vj/vj-field-checks";
import {
  isVjRenderMode as clientIsVjRenderMode,
  isVjSpeed as clientIsVjSpeed,
} from "./vj.client";

describe("vj contract mirror", () => {
  it("lists every code once", () => {
    expect(new Set(VJ_REFUSAL_CODES).size).toBe(VJ_REFUSAL_CODES.length);
    expect(VJ_REFUSAL_CODES.length).toBeGreaterThan(26);
    expect(new Set(VJ_SOCKET_ERROR_CODES).size).toBe(
      VJ_SOCKET_ERROR_CODES.length,
    );
    expect(VJ_SOCKET_ERROR_CODES.length).toBeGreaterThan(27);
    // Codes added after v1 append behind vj_server_error, so its index stays put.
    expect(VJ_SOCKET_ERROR_CODES.indexOf("vj_stopped")).toBeGreaterThan(
      VJ_SOCKET_ERROR_CODES.indexOf("vj_server_error"),
    );
    expect(VJ_CLIENT_UPLOAD_CODES).toEqual([
      "VJ_UPLOAD_HEVC",
      "VJ_UPLOAD_UNPLAYABLE",
      "VJ_UPLOAD_GIF_DAMAGED",
      "VJ_UPLOAD_THUMBNAIL_FAILED",
      "VJ_PREVIEW_UNSUPPORTED",
      "VJ_PREVIEW_FAILED",
    ]);
    const refusalCodes: readonly string[] = VJ_REFUSAL_CODES;
    for (const clientCode of VJ_CLIENT_UPLOAD_CODES) {
      expect(refusalCodes).not.toContain(clientCode);
    }
  });

  it("lists the simple renderer and the two render modes", () => {
    expect(VJ_RENDERERS).toEqual(["webgl2", "dom", "simple"]);
    expect(VJ_RENDER_MODES).toEqual(["effects", "simple"]);
    expect(isVjRenderMode("simple")).toBe(true);
    expect(isVjRenderMode("dom")).toBe(false);
    expect(isVjRenderMode(null)).toBe(false);
  });

  it("answers the speed and render mode guards with the backend's own functions", () => {
    expect(clientIsVjSpeed).toBe(generatedIsVjSpeed);
    expect(clientIsVjRenderMode).toBe(generatedIsVjRenderMode);
    expect(isVjSpeed).toBe(generatedIsVjSpeed);
    expect(isVjRenderMode).toBe(generatedIsVjRenderMode);
  });
});

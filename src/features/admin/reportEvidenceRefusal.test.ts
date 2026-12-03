import { describe, expect, it } from "vitest";
import {
  evidenceRefusalKeyFor,
  readEvidenceRefusalCode,
} from "./reportEvidenceRefusal";

function jsonResponse(status: number, body: unknown): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json; charset=utf-8" },
  });
}

describe("readEvidenceRefusalCode", () => {
  it("reads the code from a JSON 404", async () => {
    const response = jsonResponse(404, {
      statusCode: 404,
      error: "Not Found",
      code: "REPORT_EVIDENCE_BYTES_REFUSED",
    });
    expect(await readEvidenceRefusalCode(response)).toBe(
      "REPORT_EVIDENCE_BYTES_REFUSED",
    );
  });

  it("returns null for a bare JSON 404 with no code", async () => {
    const response = jsonResponse(404, { statusCode: 404 });
    expect(await readEvidenceRefusalCode(response)).toBeNull();
  });

  it("returns null for a 404 whose body is plain text", async () => {
    const response = new Response("Not Found", {
      status: 404,
      headers: { "content-type": "text/plain" },
    });
    expect(await readEvidenceRefusalCode(response)).toBeNull();
  });

  it("returns null for a 404 labelled JSON whose body does not parse", async () => {
    const response = new Response("{broken", {
      status: 404,
      headers: { "content-type": "application/json" },
    });
    expect(await readEvidenceRefusalCode(response)).toBeNull();
  });

  it("returns null for a 200 carrying the file", async () => {
    const response = new Response(new Uint8Array([0xff, 0xd8, 0xff]), {
      status: 200,
      headers: { "content-type": "image/jpeg" },
    });
    expect(await readEvidenceRefusalCode(response)).toBeNull();
  });
});

describe("evidenceRefusalKeyFor", () => {
  it("maps the bytes refusal to its drawer line", () => {
    expect(evidenceRefusalKeyFor("REPORT_EVIDENCE_BYTES_REFUSED")).toBe(
      "admin:moderation.reportDrawer.evidenceBytesRefused",
    );
  });

  it("returns null for an unknown code", () => {
    expect(evidenceRefusalKeyFor("SOMETHING_ELSE")).toBeNull();
  });

  it("returns null for an inherited object property name", () => {
    expect(evidenceRefusalKeyFor("toString")).toBeNull();
  });

  it("returns null when there is no code", () => {
    expect(evidenceRefusalKeyFor(null)).toBeNull();
  });
});

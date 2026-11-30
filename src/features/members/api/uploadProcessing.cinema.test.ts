import { describe, expect, it } from "vitest";
import { CROP_CONFIG, UPLOAD_LIMITS } from "./uploadProcessing";

describe("cinema upload kinds", () => {
  it("caps a cinema poster at the contract's 10 MB", () => {
    expect(UPLOAD_LIMITS["cinema-poster"].maxBytes).toBe(10485760);
  });

  it("caps a caption file at the contract's 2 MB", () => {
    expect(UPLOAD_LIMITS["cinema-captions"].maxBytes).toBe(2097152);
  });

  it("lets staff frame a poster freely", () => {
    expect(CROP_CONFIG["cinema-poster"].allowFreeform).toBe(true);
  });
});

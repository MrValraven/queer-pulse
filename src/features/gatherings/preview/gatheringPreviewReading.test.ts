import { describe, expect, it, vi } from "vitest";
import type { TFunction } from "../../../shared/i18n/types";
import type { GatheringForm } from "../useGatheringForm";
import { previewSpots } from "./gatheringPreviewReading";

/** A `t` that echoes the key and the values it was handed. */
const echoTranslate = (): TFunction =>
  vi.fn((key: string, values?: Record<string, unknown>) =>
    values === undefined ? key : `${key}|${JSON.stringify(values)}`,
  );

const form = {
  cap: "14",
  allowWaitlist: true,
  isExternalRsvp: false,
} as GatheringForm;

describe("previewSpots", () => {
  it("reads the capacity while guests RSVP on this site", () => {
    expect(previewSpots(form, echoTranslate())).toBe(
      `gatherings:create.v2.preview.spots|{"count":14}`,
    );
  });

  it("is null while guests RSVP on another site, whatever the hidden stepper holds", () => {
    expect(
      previewSpots({ ...form, isExternalRsvp: true }, echoTranslate()),
    ).toBeNull();
  });
});

import { describe, expect, it, vi } from "vitest";
import type { TFunction } from "../../../shared/i18n/types";
import { gatheringSpotsAndCostLine, type ShareTextForm } from "./shareText";

/** A `t` that echoes the key and the values it was handed. */
const echoTranslate = (): TFunction =>
  vi.fn((key: string, values?: Record<string, unknown>) =>
    values === undefined ? key : `${key}|${JSON.stringify(values)}`,
  );

const form: ShareTextForm = {
  hood: "",
  venue: "",
  cap: "14",
  cost: "",
  costKind: "free",
  isExternalRsvp: false,
};

describe("gatheringSpotsAndCostLine", () => {
  it("leads with the spots while the event has a capacity", () => {
    const line = gatheringSpotsAndCostLine(form, echoTranslate());
    expect(line).toContain("gatherings:create.v2.success.storySpots");
    expect(line).toContain(`{"count":14}`);
  });

  it("leaves the spots out while guests RSVP on another site, whatever the hidden stepper holds", () => {
    const line = gatheringSpotsAndCostLine(
      { ...form, isExternalRsvp: true },
      echoTranslate(),
    );
    expect(line).not.toContain("storySpots");
    expect(line).not.toContain(" · ");
  });
});

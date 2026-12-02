import type { CSSProperties } from "react";
import type { PublicSubprofileView } from "./api/subprofiles.adapters";
import type { AccentKey } from "./api/subprofiles.api";

/** Zero-padded table-of-contents number for a row: position 0 reads "01". */
export function editorialIndexNumber(position: number): string {
  return String(position + 1).padStart(2, "0");
}

/**
 * Whether the viewer gets owner controls (Edit, draft badge) on a persona.
 * The owner's own profile (`isSelf`) or a co-owner (`viewerIsMember`) both
 * qualify; previewing the profile as a visitor suppresses every control, since
 * `viewerIsMember` stays true in live mode.
 */
export function canEditPersona(
  persona: PublicSubprofileView,
  { isSelf, isPreviewing }: { isSelf: boolean; isPreviewing: boolean },
): boolean {
  return !isPreviewing && (isSelf || persona.viewerIsMember);
}

/** How long the pointer has to rest on a row before it takes the preview.
 *  A pointer sweeping across rows on its way to the panel never rests, so it
 *  never steals the preview from the row it left. */
export const EDITORIAL_INDEX_HOVER_INTENT_MS = 120;

/** The side preview needs a real hover pointer: on touch and pen devices a
 *  hover never happens, so those get the stacked list at every width. */
export const EDITORIAL_INDEX_HOVER_QUERY = "(hover: hover) and (pointer: fine)";

/** Narrowest container that still gives the list column room for names set at
 *  display size beside the panel. Below it the list stacks. */
export const EDITORIAL_INDEX_SPLIT_MIN_WIDTH = 900;

/**
 * Ink for text set ON a colour plate. Coral, amber and jade are light enough
 * that cream on them falls under 3:1, so they take plum; plum and violet are
 * dark and keep cream. Both values are the non-flipping channels, because the
 * plate colours themselves never change with the theme.
 */
const PLATE_INK_BY_ACCENT: Record<AccentKey, string> = {
  plum: "rgb(var(--cream-rgb))",
  violet: "rgb(var(--cream-rgb))",
  coral: "var(--plum)",
  amber: "var(--plum)",
  jade: "var(--plum)",
};

export function editorialPlateInkStyle(accent: AccentKey): CSSProperties {
  return { "--plate-ink": PLATE_INK_BY_ACCENT[accent] } as CSSProperties;
}

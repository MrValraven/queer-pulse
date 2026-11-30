import type { CSSProperties } from "react";
import type { PhotoFraming } from "../../shared/contracts/contracts";
import {
  clampPhotoFraming,
  isSamePhotoFraming,
  photoFramingStyle,
  roundPhotoFraming,
} from "../marketing/photoFramingGeometry";

/**
 * Pure helpers for framing the tall member portrait.
 *
 * The maths is the listing gallery's: the focal point sits at the same point
 * of the frame and the photo scales about it, so a zoom of 1 or more never
 * shows an edge of the photo.
 */

/** Where an unframed portrait sits; the same as the CSS fallback of 50% 30%. */
export const MEMBER_PORTRAIT_DEFAULT_FRAMING: PhotoFraming = {
  focusX: 0.5,
  focusY: 0.3,
  zoom: 1,
};

/** The framing to edit or draw: a stored value held in range, or the unframed default. */
export function resolvePortraitFraming(
  framing: PhotoFraming | null | undefined,
): PhotoFraming {
  return framing
    ? clampPhotoFraming(framing)
    : { ...MEMBER_PORTRAIT_DEFAULT_FRAMING };
}

/** The three custom properties for a framed portrait; undefined leaves the CSS fallback in charge. */
export function portraitFramingStyle(
  framing: PhotoFraming | null | undefined,
): CSSProperties | undefined {
  return framing ? photoFramingStyle(clampPhotoFraming(framing)) : undefined;
}

/** What the save sends: clamped, rounded to four decimals, an explicit centre kept as given. */
export function portraitFramingForSave(draft: PhotoFraming): PhotoFraming {
  return roundPhotoFraming(clampPhotoFraming(draft));
}

export { isSamePhotoFraming as isSamePortraitFraming };

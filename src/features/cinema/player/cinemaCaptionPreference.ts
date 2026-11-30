import { safeStorage } from "../../../shared/storage/safeStorage";

/**
 * The caption language this viewer picked last, as a base language ("en",
 * "pt") or "off". A per-viewer convenience kept in this browser only and
 * never sent anywhere.
 */
export const CINEMA_CAPTION_PREFERENCE_KEY = "qp.cinemaCaptionLanguage.v1";

/**
 * A base language ("en") or the literal "off". Spelled `string | "off"` in the
 * plan; TypeScript folds that union into `string`, so it is one named alias.
 */
export type CinemaCaptionPreferenceValue = string;

const BASE_LANGUAGE_PATTERN = /^[a-z]{2,3}$/;

export function readCinemaCaptionPreference(): CinemaCaptionPreferenceValue | null {
  const storedValue = safeStorage.get(CINEMA_CAPTION_PREFERENCE_KEY);
  if (storedValue === null) return null;
  if (storedValue === "off") return "off";
  return BASE_LANGUAGE_PATTERN.test(storedValue) ? storedValue : null;
}

export function writeCinemaCaptionPreference(
  value: CinemaCaptionPreferenceValue,
): void {
  safeStorage.set(CINEMA_CAPTION_PREFERENCE_KEY, value.toLowerCase());
}

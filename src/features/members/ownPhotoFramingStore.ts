import type { PhotoFraming } from "../../shared/contracts/contracts";

/**
 * The member's own photo framings saved this tab, keyed by photo URL. A new
 * photo is a new URL (a new storage key per upload), so it never reads an
 * earlier photo's framing. It holds the demo member's framing and the live
 * optimistic value shown while a save is in flight. It is wiped on sign-out
 * (`wipeMemberLocalData`).
 */
const framingByPhotoUrl = new Map<string, PhotoFraming>();
const listeners = new Set<() => void>();
let version = 0;

function announceChange(): void {
  version += 1;
  listeners.forEach((listener) => listener());
}

export function readOwnPhotoFramingOverride(
  photoUrl: string,
): PhotoFraming | undefined {
  return framingByPhotoUrl.get(photoUrl);
}

export function recordOwnPhotoFraming(
  photoUrl: string,
  framing: PhotoFraming,
): void {
  framingByPhotoUrl.set(photoUrl, framing);
  announceChange();
}

/** Puts back what `readOwnPhotoFramingOverride` returned before a record;
 *  `undefined` removes the entry. */
export function restoreOwnPhotoFraming(
  photoUrl: string,
  previous: PhotoFraming | undefined,
): void {
  if (previous === undefined) framingByPhotoUrl.delete(photoUrl);
  else framingByPhotoUrl.set(photoUrl, previous);
  announceChange();
}

export function subscribeOwnPhotoFraming(listener: () => void): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function ownPhotoFramingVersion(): number {
  return version;
}

export function clearOwnPhotoFramingStore(): void {
  if (framingByPhotoUrl.size === 0) return;
  framingByPhotoUrl.clear();
  announceChange();
}

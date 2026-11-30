import { useSyncExternalStore } from "react";
import { useAuth } from "../../app/providers/authContext";
import { useDemoMode } from "../../app/providers/DemoModeProvider";
import type { PhotoFraming } from "../../shared/contracts/contracts";
import {
  ownPhotoFramingVersion,
  readOwnPhotoFramingOverride,
  subscribeOwnPhotoFraming,
} from "./ownPhotoFramingStore";

/**
 * The framing of the member's own photo.
 * `undefined`: not the member's own photo, so the caller falls back to its DTO.
 * `null`: the member's own photo, never framed.
 */
export function useOwnPhotoFraming(
  photoUrl: string | undefined,
): PhotoFraming | null | undefined {
  const { user } = useAuth();
  const { demoMode } = useDemoMode();
  // Re-render whenever a framing is recorded or restored this tab.
  useSyncExternalStore(subscribeOwnPhotoFraming, ownPhotoFramingVersion);

  if (photoUrl === undefined) return undefined;
  const override = readOwnPhotoFramingOverride(photoUrl);
  if (override !== undefined) return override;
  if (photoUrl !== user?.profile.avatarUrl) return undefined;
  if (demoMode) return null;
  return user.profile.photoFraming ?? null;
}

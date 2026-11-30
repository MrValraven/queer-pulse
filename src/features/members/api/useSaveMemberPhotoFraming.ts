import { useMutation, type UseMutationResult } from "@tanstack/react-query";
import { useDemoMode } from "../../../app/providers/DemoModeProvider";
import type { PhotoFraming } from "../../../shared/contracts/contracts";
import {
  readOwnPhotoFramingOverride,
  recordOwnPhotoFraming,
  restoreOwnPhotoFraming,
} from "../ownPhotoFramingStore";
import {
  updateMemberPhotoFraming,
  type UpdateMemberPhotoFramingDto,
} from "./memberPhotoFraming.api";

export interface SaveMemberPhotoFramingContext {
  previous: PhotoFraming | undefined;
}

/**
 * Saves the member's own photo framing. The session store takes the new
 * framing before the request resolves and gets the earlier value back when the
 * save fails. In demo mode the save lands in the store and no request goes out.
 * A success records the server's stored value in the store for that photo URL
 * and leaves the cached auth user alone: a new user object would re-seed the
 * profile draft and could bring back fields a later profile save just wrote.
 * The store is cleared when a profile save moves the session to another photo.
 */
export function useSaveMemberPhotoFraming(): UseMutationResult<
  PhotoFraming,
  Error,
  UpdateMemberPhotoFramingDto,
  SaveMemberPhotoFramingContext
> {
  const { demoMode } = useDemoMode();

  return useMutation<
    PhotoFraming,
    Error,
    UpdateMemberPhotoFramingDto,
    SaveMemberPhotoFramingContext
  >({
    // The reposition toolbar names the failure reason itself.
    meta: { silentError: true },
    mutationFn: async (body) => {
      if (demoMode) return body.framing;
      return (await updateMemberPhotoFraming(body)).photoFraming;
    },
    onMutate: (body) => {
      const previous = readOwnPhotoFramingOverride(body.avatarUrl);
      recordOwnPhotoFraming(body.avatarUrl, body.framing);
      return { previous };
    },
    onSuccess: (photoFraming, body) => {
      recordOwnPhotoFraming(body.avatarUrl, photoFraming);
    },
    onError: (_error, body, context) => {
      restoreOwnPhotoFraming(body.avatarUrl, context?.previous);
    },
    // No invalidateQueries: own cards read the session store before the
    // /auth/me value, so the recorded framing is what they show.
  });
}

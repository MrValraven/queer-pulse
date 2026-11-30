import { useState } from "react";
import { useToast } from "../../shared/components/feedback/useToast";
import type { PhotoFraming } from "../../shared/contracts/contracts";
import { useTranslation } from "../../shared/i18n/useTranslation";
import {
  memberPhotoFramingErrorOf,
  type MemberPhotoFramingError,
} from "./api/memberPhotoFraming.api";
import { useSaveMemberPhotoFraming } from "./api/useSaveMemberPhotoFraming";
import {
  isSamePortraitFraming,
  portraitFramingForSave,
  resolvePortraitFraming,
} from "./memberPhotoFraming";
import { useOwnPhotoFraming } from "./useOwnPhotoFraming";

export interface MemberPhotoRepositionState {
  /** True when there is a saved photo to frame. */
  isRepositionAvailable: boolean;
  isEditing: boolean;
  isSaving: boolean;
  /** True once the draft differs from the saved framing. */
  isDirty: boolean;
  /** The draft while editing, else the saved own framing. */
  framing: PhotoFraming | null;
  /** The cause of the last failed save, or null. */
  error: MemberPhotoFramingError | null;
  startEditing: () => void;
  cancel: () => void;
  save: () => void;
  setFraming: (framing: PhotoFraming) => void;
}

/**
 * Edit state for repositioning the member's own saved photo on the directory
 * card preview. Edit mode belongs to the photo it started on, so a change of
 * photo ends it with no effect, and the edit state resets during that same
 * render, so picking the first photo again starts from the saved framing with
 * a clean draft. The baseline is read live from the own-framing
 * store, so the optimistic write clears `isDirty` while a save runs and a
 * rollback sets it again.
 */
export function useMemberPhotoReposition({
  photoUrl,
}: {
  photoUrl: string | undefined;
}): MemberPhotoRepositionState {
  const { t } = useTranslation();
  const { showToast } = useToast();
  const savedFraming = useOwnPhotoFraming(photoUrl) ?? null;
  const { mutate, isPending } = useSaveMemberPhotoFraming();
  const [editingPhotoUrl, setEditingPhotoUrl] = useState<string | null>(null);
  const [draft, setDraft] = useState<PhotoFraming | null>(null);
  const [error, setError] = useState<MemberPhotoFramingError | null>(null);
  const [previousPhotoUrl, setPreviousPhotoUrl] = useState(photoUrl);

  // React's previous-value pattern: a new photo drops the edit state in the
  // render that sees it, with no effect and no extra paint.
  if (previousPhotoUrl !== photoUrl) {
    setPreviousPhotoUrl(photoUrl);
    if (editingPhotoUrl !== photoUrl) {
      setEditingPhotoUrl(null);
      setDraft(null);
      setError(null);
    }
  }

  const isRepositionAvailable = Boolean(photoUrl);
  const isEditing =
    isRepositionAvailable &&
    editingPhotoUrl !== null &&
    editingPhotoUrl === photoUrl;
  const baseline = resolvePortraitFraming(savedFraming);
  const isDirty =
    isEditing && draft !== null && !isSamePortraitFraming(draft, baseline);

  function leaveEditing() {
    setEditingPhotoUrl(null);
    setDraft(null);
  }

  function startEditing() {
    if (!photoUrl) return;
    setError(null);
    setDraft(resolvePortraitFraming(savedFraming));
    setEditingPhotoUrl(photoUrl);
  }

  function cancel() {
    setError(null);
    leaveEditing();
  }

  function save() {
    setError(null);
    if (!isEditing || !photoUrl || draft === null || !isDirty) {
      leaveEditing();
      return;
    }
    mutate(
      { avatarUrl: photoUrl, framing: portraitFramingForSave(draft) },
      {
        onSuccess: () => {
          leaveEditing();
          showToast(t("members:directory.preview.reposition.saved"), "success");
        },
        onError: (saveError) => {
          setError(memberPhotoFramingErrorOf(saveError));
        },
      },
    );
  }

  return {
    isRepositionAvailable,
    isEditing,
    isSaving: isPending,
    isDirty,
    framing: isEditing && draft !== null ? draft : savedFraming,
    error,
    startEditing,
    cancel,
    save,
    setFraming: setDraft,
  };
}

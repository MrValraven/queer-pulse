import type { LandingDraftState, LandingSlotDraft } from "./landingDraft.types";

/** The local preview a slot holds while its photo upload is pending. */
export function pendingPreviewUrl(
  slot: LandingSlotDraft | undefined,
): string | null {
  return slot?.photo.kind === "replaced" ? slot.photo.previewUrl : null;
}

/** Frees a local blob URL; any other URL is left alone. */
export function revokePreviewUrl(previewUrl: string | null): void {
  if (previewUrl?.startsWith("blob:")) URL.revokeObjectURL(previewUrl);
}

export function revokeAllPreviews(drafts: LandingDraftState): void {
  for (const slot of Object.values(drafts)) {
    revokePreviewUrl(pendingPreviewUrl(slot));
  }
}

/** The draft that remains after a PATCH built from `savedDraft` succeeded.
 *  Null when the slot was not edited meanwhile; otherwise the newer draft, with
 *  its photo flipped to saved when that photo is the one just sent. */
export function settleSavedDraft(
  current: LandingSlotDraft | undefined,
  savedDraft: LandingSlotDraft,
): LandingSlotDraft | null {
  if (!current || current === savedDraft) return null;
  const { photo } = current;
  if (savedDraft.photo.kind === "replaced" && photo.kind === "saved") {
    // Remove was pressed during the save: it removes the photo just stored.
    return { ...current, photo: { kind: "cleared" }, photoFraming: null };
  }
  const isPhotoSent =
    (photo.kind === "replaced" &&
      savedDraft.photo.kind === "replaced" &&
      photo.imageKey === savedDraft.photo.imageKey) ||
    (photo.kind === "cleared" && savedDraft.photo.kind === "cleared");
  return isPhotoSent ? { ...current, photo: { kind: "saved" } } : current;
}

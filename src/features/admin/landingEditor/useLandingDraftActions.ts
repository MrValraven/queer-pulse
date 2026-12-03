import { useCallback, useMemo } from "react";
import type { Dispatch, RefObject } from "react";
import type { PhotoFraming } from "../../../shared/contracts/contracts";
import type { LandingFeatureVM } from "../api/landingFeatures.adapters";
import type { LandingTextField } from "../../homepage/landingEdit/landingEditContext";
import { landingDraftReducer } from "./landingDraft.reducer";
import {
  pendingPreviewUrl,
  revokeAllPreviews,
  revokePreviewUrl,
  settleSavedDraft,
} from "./landingDraft.previews";
import { baselineDraftOf, isStaffLandingPhoto } from "./landingDraft.selectors";
import type {
  LandingDraftAction,
  LandingDraftApi,
  LandingDraftState,
  LandingSlotDraft,
} from "./landingDraft.types";

export type LandingDraftActions = Pick<
  LandingDraftApi,
  | "setText"
  | "setTags"
  | "setFraming"
  | "replacePhoto"
  | "clearPhoto"
  | "useProfileSubtitle"
  | "discardSlot"
  | "discardAll"
  | "markSaved"
>;

type MarkSavedOptions = Parameters<LandingDraftApi["markSaved"]>[1];
/** The stable action wrappers. `send` is the only writer of `draftsRef`: it
 *  advances the ref through the pure reducer ahead of React's queue. */
export function useLandingDraftActions(
  setDrafts: Dispatch<LandingDraftState>,
  draftsRef: RefObject<LandingDraftState>,
  featuresRef: RefObject<LandingFeatureVM[]>,
): LandingDraftActions {
  const send = useCallback(
    (action: LandingDraftAction) => {
      const nextDrafts = landingDraftReducer(draftsRef.current, action);
      draftsRef.current = nextDrafts;
      setDrafts(nextDrafts);
    },
    [setDrafts, draftsRef],
  );

  /** Sends the action `build` makes for a slot, measured from its baseline. */
  const sendForFeature = useCallback(
    (
      featureId: string,
      build: (
        baseline: LandingSlotDraft,
        feature: LandingFeatureVM,
      ) => LandingDraftAction,
    ) => {
      const feature = featuresRef.current.find(
        (candidate) => candidate.id === featureId,
      );
      if (feature) send(build(baselineDraftOf(feature), feature));
    },
    [featuresRef, send],
  );

  const setText = useCallback(
    (featureId: string, field: LandingTextField, value: string) =>
      sendForFeature(featureId, (baseline, feature) => ({
        type: "setText",
        featureId,
        baseline,
        field,
        value,
        profileTagline: feature.memberOverrides?.profileTagline ?? null,
      })),
    [sendForFeature],
  );

  const setTags = useCallback(
    (featureId: string, tags: string[]) =>
      sendForFeature(featureId, (baseline) => ({
        type: "setTags",
        featureId,
        baseline,
        tags,
      })),
    [sendForFeature],
  );

  const setFraming = useCallback(
    (featureId: string, framing: PhotoFraming | null) =>
      sendForFeature(featureId, (baseline) => ({
        type: "setFraming",
        featureId,
        baseline,
        framing,
      })),
    [sendForFeature],
  );

  const replacePhoto = useCallback(
    (featureId: string, upload: { imageKey: string; previewUrl: string }) => {
      const previousPreviewUrl = pendingPreviewUrl(
        draftsRef.current[featureId],
      );
      if (previousPreviewUrl !== upload.previewUrl) {
        revokePreviewUrl(previousPreviewUrl);
      }
      sendForFeature(featureId, (baseline) => ({
        type: "replacePhoto",
        featureId,
        baseline,
        imageKey: upload.imageKey,
        previewUrl: upload.previewUrl,
      }));
    },
    [draftsRef, sendForFeature],
  );

  const clearPhoto = useCallback(
    (featureId: string) => {
      revokePreviewUrl(pendingPreviewUrl(draftsRef.current[featureId]));
      // `photo: null` goes out for a stored staff upload, and for an empty
      // slot when the member has a visible profile photo (the server copies it
      // in). "Use profile photo" needs that visible photo: a member who hides
      // it stays off the homepage, so the slot stays as it was (its baseline).
      sendForFeature(featureId, (baseline, feature) => {
        const overrides = feature.memberOverrides;
        const shouldCopyProfilePhoto =
          overrides !== null &&
          !overrides.hasLandingPhoto &&
          overrides.profileAvatarUrl !== null &&
          !overrides.isProfilePhotoHidden;
        return {
          type: "clearPhoto",
          featureId,
          baseline,
          hasStoredPhoto:
            (overrides !== null && isStaffLandingPhoto(overrides)) ||
            shouldCopyProfilePhoto,
        };
      });
    },
    [draftsRef, sendForFeature],
  );

  const useProfileSubtitle = useCallback(
    (featureId: string) =>
      sendForFeature(featureId, (baseline) => ({
        type: "useProfileSubtitle",
        featureId,
        baseline,
      })),
    [sendForFeature],
  );

  const discardSlot = useCallback(
    (featureId: string) => {
      revokePreviewUrl(pendingPreviewUrl(draftsRef.current[featureId]));
      send({ type: "discardSlot", featureId });
    },
    [draftsRef, send],
  );

  const discardAll = useCallback(() => {
    revokeAllPreviews(draftsRef.current);
    send({ type: "discardAll" });
  }, [draftsRef, send]);

  const markSaved = useCallback(
    (featureId: string, options: MarkSavedOptions) => {
      const { savedDraft, shouldRevokePreview } = options;
      const current = draftsRef.current[featureId];
      const nextDraft = settleSavedDraft(current, savedDraft);
      if (nextDraft) send({ type: "setSlot", featureId, slot: nextDraft });
      else send({ type: "discardSlot", featureId });
      const savedPreviewUrl = pendingPreviewUrl(savedDraft);
      if (
        shouldRevokePreview &&
        savedPreviewUrl !== pendingPreviewUrl(nextDraft ?? undefined)
      ) {
        revokePreviewUrl(savedPreviewUrl);
      }
    },
    [draftsRef, send],
  );

  return useMemo(
    () => ({
      setText,
      setTags,
      setFraming,
      replacePhoto,
      clearPhoto,
      useProfileSubtitle,
      discardSlot,
      discardAll,
      markSaved,
    }),
    [
      setText,
      setTags,
      setFraming,
      replacePhoto,
      clearPhoto,
      useProfileSubtitle,
      discardSlot,
      discardAll,
      markSaved,
    ],
  );
}

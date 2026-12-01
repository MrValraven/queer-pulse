import { useRef, useState, type RefObject } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { FiRotateCcw, FiTrash2 } from "react-icons/fi";
import type { TFunction } from "../../../shared/i18n/types";
import { useToast } from "../../../shared/components/feedback/useToast";
import { useTranslation } from "../../../shared/i18n/useTranslation";
import {
  ADMIN_LANDING_KEY,
  useDeleteLandingFeature,
  useUpdateLandingFeature,
} from "../api/useLandingFeatures";
import { resolveLandingErrorText } from "../api/landingErrors";
import type { LandingFeatureVM } from "../api/landingFeatures.adapters";
import type { LandingSection } from "../api/landingFeatures.api";
import type { LandingMenuItem } from "./LandingMenu";
import { RAIL_MOVES } from "./useLandingRailReorder";

/** Marks each row's select button and the add trigger for focus hand-off. */
export const RAIL_SELECT_ATTRIBUTE = "data-rail-select";
export const RAIL_ADD_TRIGGER_ATTRIBUTE = "data-rail-add-trigger";

/** A rail row's overflow menu: the moves its place allows, Discard changes
 *  while it has unsaved edits, and Remove from homepage. */
export function railRowMenuItems(
  translate: TFunction,
  slot: {
    isFirst: boolean;
    isLast: boolean;
    isDirty: boolean;
    onMove: (direction: -1 | 1) => void;
    onDiscard: () => void;
    onRemove: () => void;
  },
): LandingMenuItem[] {
  const moves = RAIL_MOVES.filter((move) =>
    move.direction === -1 ? !slot.isFirst : !slot.isLast,
  ).map((move) => ({
    id: String(move.direction),
    label: translate(move.labelKey),
    icon: move.icon,
    onSelect: () => slot.onMove(move.direction),
  }));
  const discard: LandingMenuItem = {
    id: "discard",
    label: translate("admin:landing.rail.discardSlotCta"),
    icon: FiRotateCcw,
    onSelect: slot.onDiscard,
  };
  const remove: LandingMenuItem = {
    id: "remove",
    label: translate("admin:landing.rail.removeCta"),
    icon: FiTrash2,
    tone: "danger",
    onSelect: slot.onRemove,
  };
  return [...moves, ...(slot.isDirty ? [discard] : []), remove];
}

/** After a removal, focus the next row (else the previous one, else the add
 *  button), so it never drops to the page body. */
function focusAfterRemoval(
  rail: HTMLElement | null,
  orderedIds: readonly string[],
  removedId: string,
) {
  const removedIndex = orderedIds.indexOf(removedId);
  const neighbourId =
    orderedIds[removedIndex + 1] ?? orderedIds[removedIndex - 1];
  const neighbour = neighbourId
    ? rail?.querySelector<HTMLElement>(
        `[${RAIL_SELECT_ATTRIBUTE}="${CSS.escape(neighbourId)}"]`,
      )
    : null;
  (
    neighbour ??
    rail?.querySelector<HTMLElement>(`[${RAIL_ADD_TRIGGER_ATTRIBUTE}]`)
  )?.focus();
}

/**
 * The rail's per-slot writes: the Live switch (flips at once, settles on the
 * refetch, offers Undo; sends the active flag alone) and removal.
 */
export function useLandingRailSlotActions(
  section: LandingSection,
  orderedFeatures: readonly LandingFeatureVM[],
  dirtyFeatureIds: readonly string[],
  railRef: RefObject<HTMLElement | null>,
  onRemoved: (featureId: string) => void,
) {
  const { t } = useTranslation();
  const { showToast } = useToast();
  const queryClient = useQueryClient();
  const updateFeature = useUpdateLandingFeature();
  const deleteFeature = useDeleteLandingFeature();
  const [pendingRemoveId, setPendingRemoveId] = useState<string | null>(null);
  const [pendingLiveById, setPendingLiveById] = useState<
    Readonly<Record<string, boolean>>
  >({});
  // Per slot, only the newest switch request may settle the shown state, so
  // two quick flips never flash the one in between.
  const latestToggleByIdRef = useRef<Record<string, number>>({});

  async function changeLive(
    feature: LandingFeatureVM,
    isLive: boolean,
    shouldOfferUndo: boolean,
  ) {
    const featureId = feature.id;
    const requestNumber = (latestToggleByIdRef.current[featureId] ?? 0) + 1;
    latestToggleByIdRef.current[featureId] = requestNumber;
    setPendingLiveById((current) => ({ ...current, [featureId]: isLive }));
    try {
      await updateFeature.mutateAsync({ id: featureId, active: isLive });
      if (latestToggleByIdRef.current[featureId] === requestNumber) {
        const name =
          feature.target?.name ?? t("admin:landing.list.unknownTarget");
        const undo = {
          label: t("admin:landing.rail.undo"),
          onClick: () => void changeLive(feature, !isLive, false),
        };
        showToast(
          t(`admin:landing.rail.${isLive ? "liveToast" : "hiddenToast"}`, {
            name,
          }),
          "success",
          undefined,
          shouldOfferUndo ? undo : undefined,
        );
      }
      await queryClient.invalidateQueries(
        { queryKey: [ADMIN_LANDING_KEY, section] },
        { cancelRefetch: false },
      );
    } catch (error) {
      showToast(resolveLandingErrorText(error, t), "error");
    }
    if (latestToggleByIdRef.current[featureId] !== requestNumber) return;
    setPendingLiveById((current) => {
      const rest = { ...current };
      delete rest[featureId];
      return rest;
    });
  }

  function confirmRemove() {
    const featureId = pendingRemoveId;
    if (featureId === null) return;
    deleteFeature.mutate(
      { id: featureId },
      {
        onSuccess: () => {
          showToast(t("admin:landing.remove.toast"), "success");
          onRemoved(featureId);
          const orderedIds = orderedFeatures.map((feature) => feature.id);
          // Two frames: after the closing dialog has handed focus back to
          // its opener, which it then leaves alone as newer focus.
          window.requestAnimationFrame(() =>
            window.requestAnimationFrame(() =>
              focusAfterRemoval(railRef.current, orderedIds, featureId),
            ),
          );
        },
        onError: (error) =>
          showToast(resolveLandingErrorText(error, t), "error"),
        onSettled: () => setPendingRemoveId(null),
      },
    );
  }

  const removing =
    orderedFeatures.find((feature) => feature.id === pendingRemoveId) ?? null;
  const removingName = {
    name: removing?.target?.name ?? t("admin:landing.list.unknownTarget"),
  };
  // The confirm names the slot, and warns when unsaved edits go with it.
  const removeDialogCopy = {
    title: t("admin:landing.remove.title", removingName),
    description: t(
      removing !== null && dirtyFeatureIds.includes(removing.id)
        ? "admin:landing.remove.bodyUnsaved"
        : "admin:landing.remove.body",
      removingName,
    ),
  };

  return {
    isLiveOf: (feature: LandingFeatureVM) =>
      pendingLiveById[feature.id] ?? feature.active,
    changeLive: (feature: LandingFeatureVM, isLive: boolean) =>
      void changeLive(feature, isLive, true),
    isRemoveOpen: removing !== null,
    removeDialogCopy,
    requestRemove: setPendingRemoveId,
    cancelRemove: () => setPendingRemoveId(null),
    confirmRemove,
    isRemoving: deleteFeature.isPending,
  };
}

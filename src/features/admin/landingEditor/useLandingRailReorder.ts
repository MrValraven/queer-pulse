import { useMemo, useRef, useState } from "react";
import {
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  type Announcements,
  type DragEndEvent,
  type Modifier,
  type UniqueIdentifier,
} from "@dnd-kit/core";
import { arrayMove, sortableKeyboardCoordinates } from "@dnd-kit/sortable";
import { useQueryClient } from "@tanstack/react-query";
import { FiChevronDown, FiChevronUp } from "react-icons/fi";
import { useToast } from "../../../shared/components/feedback/useToast";
import { useTranslation } from "../../../shared/i18n/useTranslation";
import {
  ADMIN_LANDING_KEY,
  useReorderLandingFeatures,
} from "../api/useLandingFeatures";
import { resolveLandingErrorText } from "../api/landingErrors";
import type { LandingFeatureVM } from "../api/landingFeatures.adapters";
import type { LandingSection } from "../api/landingFeatures.api";

/** A small move before a drag starts, so a click on the handle stays a click. */
const POINTER_SENSOR_OPTIONS = { activationConstraint: { distance: 4 } };
const KEYBOARD_SENSOR_OPTIONS = {
  coordinateGetter: sortableKeyboardCoordinates,
};

/** Keeps a dragged row inside the rail's list so auto-scroll has no edge to chase. */
const restrictToRailList: Modifier = ({
  transform,
  draggingNodeRect: draggingRect,
  containerNodeRect: listRect,
}) => {
  if (draggingRect === null || listRect === null) return transform;
  const clampedTransform = { ...transform };
  if (draggingRect.top + transform.y <= listRect.top) {
    clampedTransform.y = listRect.top - draggingRect.top;
  } else if (draggingRect.bottom + transform.y >= listRect.bottom) {
    clampedTransform.y = listRect.bottom - draggingRect.bottom;
  }
  if (draggingRect.left + transform.x <= listRect.left) {
    clampedTransform.x = listRect.left - draggingRect.left;
  } else if (draggingRect.right + transform.x >= listRect.right) {
    clampedTransform.x = listRect.right - draggingRect.right;
  }
  return clampedTransform;
};

/** The two step moves in each row's overflow menu, beside drag. */
export const RAIL_MOVES = [
  { direction: -1, icon: FiChevronUp, labelKey: "admin:landing.rail.moveUp" },
  {
    direction: 1,
    icon: FiChevronDown,
    labelKey: "admin:landing.rail.moveDown",
  },
] as const;

/** Trailing stops, commas and ellipses, trimmed so the CSS ellipsis on a
 *  long snippet never stacks onto punctuation. */
const TRAILING_PUNCTUATION = /[\s.,;:!?…]+$/u;

/** The line of copy that reads back best for the slot's section. */
export function railSnippetOf(feature: LandingFeatureVM): string | null {
  const { copy } = feature;
  const text =
    feature.section === "member"
      ? copy.quote
      : feature.section === "changemaker"
        ? copy.blurb || copy.cause
        : copy.blurb;
  if (typeof text !== "string") return null;
  const snippet = text.trim().replace(TRAILING_PUNCTUATION, "");
  return snippet === "" ? null : snippet;
}

/** The photo the homepage shows for the slot: a member's landing photo alone
 *  (none while they hide photos or before a copy exists), else the target's
 *  own. */
export function railAvatarOf(feature: LandingFeatureVM): string | undefined {
  const overrides = feature.memberOverrides;
  if (overrides === null) return feature.target?.avatarUrl ?? undefined;
  if (overrides.isProfilePhotoHidden) return undefined;
  return overrides.landingPhotoUrl ?? undefined;
}

/** `features` laid out in `orderedIds` order; ids the order does not know
 *  (a slot added meanwhile) keep their place at the end. */
function orderFeatures(
  features: LandingFeatureVM[],
  orderedIds: readonly string[] | null,
): LandingFeatureVM[] {
  if (orderedIds === null) return features;
  const rankById = new Map(orderedIds.map((id, index) => [id, index]));
  return [...features].sort(
    (first, second) =>
      (rankById.get(first.id) ?? orderedIds.length) -
      (rankById.get(second.id) ?? orderedIds.length),
  );
}

/**
 * Drag and button reorder for the slot rail. A new order shows at once and
 * stays until the refetched list carries it, so a dropped row never jumps
 * back for a moment. Each commit sends every id of the section through the
 * reorder mutation; a refusal restores the server order and names its reason
 * in a toast.
 */
export function useLandingRailReorder(
  section: LandingSection,
  features: LandingFeatureVM[],
) {
  const { t } = useTranslation();
  const { showToast } = useToast();
  const queryClient = useQueryClient();
  const reorderFeatures = useReorderLandingFeatures();
  const [pendingOrder, setPendingOrder] = useState<string[] | null>(null);
  // Only the newest commit may clear the pending order, so two quick moves
  // never flash the order in between.
  const latestCommitRef = useRef(0);
  const sensors = useSensors(
    useSensor(PointerSensor, POINTER_SENSOR_OPTIONS),
    useSensor(KeyboardSensor, KEYBOARD_SENSOR_OPTIONS),
  );
  const orderedFeatures = useMemo(
    () => orderFeatures(features, pendingOrder),
    [features, pendingOrder],
  );
  const orderedIds = useMemo(
    () => orderedFeatures.map((feature) => feature.id),
    [orderedFeatures],
  );

  async function commitOrder(nextOrder: string[]) {
    const commitNumber = latestCommitRef.current + 1;
    latestCommitRef.current = commitNumber;
    setPendingOrder(nextOrder);
    try {
      await reorderFeatures.mutateAsync({ section, orderedIds: nextOrder });
      // Joins the refetch the mutation started instead of starting another.
      await queryClient.invalidateQueries(
        { queryKey: [ADMIN_LANDING_KEY, section] },
        { cancelRefetch: false },
      );
    } catch (error) {
      showToast(resolveLandingErrorText(error, t), "error");
      // A refused order (say `landing_order_mismatch`) means the list moved
      // on the server: reload it so the next move starts from the truth.
      await queryClient.invalidateQueries({
        queryKey: [ADMIN_LANDING_KEY, section],
      });
    }
    if (latestCommitRef.current === commitNumber) setPendingOrder(null);
  }

  function moveTo(featureId: string, toIndex: number) {
    const fromIndex = orderedIds.indexOf(featureId);
    if (fromIndex === -1 || toIndex < 0 || toIndex >= orderedIds.length) return;
    if (fromIndex === toIndex) return;
    void commitOrder(arrayMove(orderedIds, fromIndex, toIndex));
  }

  function moveBy(featureId: string, direction: -1 | 1) {
    moveTo(featureId, orderedIds.indexOf(featureId) + direction);
  }

  function handleDragEnd({ active, over }: DragEndEvent) {
    if (!over || active.id === over.id) return;
    moveTo(String(active.id), orderedIds.indexOf(String(over.id)));
  }

  const nameOf = (id: UniqueIdentifier) =>
    orderedFeatures.find((feature) => feature.id === id)?.target?.name ??
    t("admin:landing.list.unknownTarget");
  const placeOf = (activeId: UniqueIdentifier, overId: UniqueIdentifier) => ({
    name: nameOf(activeId),
    position: orderedIds.indexOf(String(overId)) + 1,
    total: orderedIds.length,
  });

  const announcements: Announcements = {
    onDragStart: ({ active }) =>
      t("admin:landing.rail.drag.start", { name: nameOf(active.id) }),
    onDragOver: ({ active, over }) =>
      over
        ? t("admin:landing.rail.drag.over", placeOf(active.id, over.id))
        : undefined,
    onDragEnd: ({ active, over }) =>
      t(
        "admin:landing.rail.drag.end",
        placeOf(active.id, over?.id ?? active.id),
      ),
    onDragCancel: ({ active }) =>
      t("admin:landing.rail.drag.cancel", { name: nameOf(active.id) }),
  };
  const screenReaderInstructions = {
    draggable: t("admin:landing.rail.drag.instructions"),
  };

  return {
    orderedFeatures,
    orderedIds,
    /** Spread onto the rail's `DndContext`. */
    dndContextProps: {
      sensors,
      collisionDetection: closestCenter,
      modifiers: [restrictToRailList],
      onDragEnd: handleDragEnd,
      accessibility: { announcements, screenReaderInstructions },
    },
    moveBy,
  };
}

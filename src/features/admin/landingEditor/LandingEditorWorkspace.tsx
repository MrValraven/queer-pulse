import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
} from "react";
import { useLandingFeatures } from "../api/useLandingFeatures";
import type { LandingFeatureVM } from "../api/landingFeatures.adapters";
import type { LandingSection } from "../api/landingFeatures.api";
import { AdminLandingPreview } from "../AdminLandingPreview";
import { LandingEditProvider } from "./LandingEditProvider";
import { LandingSaveBar } from "./LandingSaveBar";
import { LandingSlotRail } from "./LandingSlotRail";
import { useLandingDraft } from "./useLandingDraft";
import { useLandingLeaveGuard } from "./useLandingLeaveGuard";
import { useLandingSave } from "./useLandingSave";
import { usePreviewActiveSlot } from "./usePreviewActiveSlot";
import styles from "./LandingEditorWorkspace.module.css";

export interface LandingEditorWorkspaceProps {
  section: LandingSection;
  /** How many slots hold unsaved changes, reported after each change. */
  onDirtyCountChange: (dirtyCount: number) => void;
  /** Whether a save is in flight, so the page can hold the section switch. */
  onSavingChange: (isSaving: boolean) => void;
  /** True after a section switch: the preview stays where it is on mount,
   *  so the section tabs the admin just used stay in view. */
  isLoadScrollSkipped: boolean;
}

/** The chosen slot while it still exists; else the first live slot, then the
 *  first slot. A removed slot hands the selection on without an effect. */
function resolveActiveFeatureId(
  features: LandingFeatureVM[],
  chosenFeatureId: string | null,
): string | null {
  if (features.some((feature) => feature.id === chosenFeatureId)) {
    return chosenFeatureId;
  }
  const firstLive = features.find((feature) => feature.active);
  return firstLive?.id ?? features[0]?.id ?? null;
}

/**
 * One section of the homepage editor: the slot rail beside a large live
 * preview whose text and photos edit in place, and a save bar that slides in
 * once anything changed. Mounted with `key={section}`, so a section switch
 * starts a fresh draft (and lets go of its photo previews).
 */
export function LandingEditorWorkspace({
  section,
  onDirtyCountChange,
  onSavingChange,
  isLoadScrollSkipped,
}: LandingEditorWorkspaceProps) {
  const { features, isLoading, isError, refetch } = useLandingFeatures(section);
  const draft = useLandingDraft(section, features);
  const saving = useLandingSave(section, draft, features);
  const saveAll = useCallback(() => saving.save(), [saving]);
  useLandingLeaveGuard(draft, saveAll);
  const [chosenFeatureId, setChosenFeatureId] = useState<string | null>(null);
  const [saveBarHeight, setSaveBarHeight] = useState(0);
  const activeFeatureId = resolveActiveFeatureId(features, chosenFeatureId);
  const previewRef = useRef<HTMLDivElement>(null);
  const railRef = useRef<HTMLDivElement>(null);
  const saveBarRef = useRef<HTMLDivElement>(null);
  const { revealInvalidField } = usePreviewActiveSlot(
    previewRef,
    activeFeatureId,
    { isLoadScrollSkipped },
  );
  const { dirtyFeatureIds, errorsByFeatureId, effectiveFeatures } = draft;
  const dirtyCount = dirtyFeatureIds.length;

  const selectFeature = useCallback((featureId: string) => {
    setChosenFeatureId(featureId);
  }, []);
  const forgetRemovedFeature = useCallback((featureId: string) => {
    setChosenFeatureId((current) => (current === featureId ? null : current));
  }, []);
  const discardSlot = useCallback(
    (featureId: string) => draft.discardSlot(featureId),
    [draft],
  );
  const failedFeatureIds = useMemo(
    () => saving.failures.map((failure) => failure.featureId),
    [saving.failures],
  );
  const blockedFeatureIds = useMemo(
    () => new Set(Object.keys(errorsByFeatureId)),
    [errorsByFeatureId],
  );
  // Blocked slots whose every error is a length limit: the rail asks to
  // shorten them.
  const tooLongFeatureIds = useMemo(
    () =>
      new Set(
        Object.entries(errorsByFeatureId)
          .filter(
            ([, errors]) =>
              errors.length > 0 &&
              errors.every((error) => error.kind === "tooLong"),
          )
          .map(([featureId]) => featureId),
      ),
    [errorsByFeatureId],
  );
  const allErrors = Object.values(errorsByFeatureId).flat();
  const blockedRequiredCount = allErrors.filter(
    (error) => error.kind === "required",
  ).length;
  const blockedTooLongCount = allErrors.length - blockedRequiredCount;
  useEffect(() => {
    onDirtyCountChange(dirtyCount);
  }, [dirtyCount, onDirtyCountChange]);
  useEffect(() => {
    onSavingChange(saving.isSaving);
  }, [saving.isSaving, onSavingChange]);

  // Once Save or Discard empties the bar, focus would fall to the page with
  // it; the rail heading takes it instead, at the top of the same work.
  const previousDirtyCountRef = useRef(dirtyCount);
  useEffect(() => {
    const previousDirtyCount = previousDirtyCountRef.current;
    previousDirtyCountRef.current = dirtyCount;
    if (previousDirtyCount === 0 || dirtyCount > 0) return;
    const focused = document.activeElement;
    const wasFocusInBar =
      focused === document.body ||
      (focused !== null && saveBarRef.current?.contains(focused) === true);
    if (!wasFocusInBar) return;
    const heading = railRef.current?.querySelector<HTMLElement>("h2");
    if (!heading) return;
    if (!heading.hasAttribute("tabindex")) heading.tabIndex = -1;
    heading.focus({ preventScroll: true });
  }, [dirtyCount]);

  // Save pressed while a field blocks it: show the first slot that needs a
  // fix (rail order) and open its first invalid field.
  const showFirstBlockedField = () => {
    const firstBlocked = features.find((feature) =>
      blockedFeatureIds.has(feature.id),
    );
    if (!firstBlocked) return;
    revealInvalidField(firstBlocked.id);
    setChosenFeatureId(firstBlocked.id);
  };

  const workspaceStyle =
    saveBarHeight > 0
      ? ({ "--landing-save-bar-h": `${saveBarHeight}px` } as CSSProperties)
      : undefined;

  return (
    <div className={styles.workspace} style={workspaceStyle}>
      <div className={styles.grid}>
        <div ref={railRef} className={styles.railColumn}>
          <LandingSlotRail
            section={section}
            features={effectiveFeatures}
            activeFeatureId={activeFeatureId}
            dirtyFeatureIds={dirtyFeatureIds}
            failedFeatureIds={failedFeatureIds}
            blockedFeatureIds={blockedFeatureIds}
            tooLongFeatureIds={tooLongFeatureIds}
            isLoading={isLoading}
            isError={isError}
            onRetry={() => void refetch()}
            onSelect={selectFeature}
            onRemoved={forgetRemovedFeature}
            onAdded={selectFeature}
            onDiscardSlot={discardSlot}
          />
        </div>
        <div ref={previewRef} className={styles.previewColumn}>
          <LandingEditProvider
            section={section}
            draft={draft}
            activeFeatureId={activeFeatureId}
            onSelectFeature={selectFeature}
          >
            <AdminLandingPreview
              section={section}
              features={effectiveFeatures}
              isLoading={isLoading}
              activeFeatureId={activeFeatureId}
              onSelectFeature={selectFeature}
            />
          </LandingEditProvider>
        </div>
        {/* `display: contents`, so the sticky bar's box sits in the grid. */}
        <div ref={saveBarRef} className={styles.saveBarSlot}>
          <LandingSaveBar
            dirtyCount={dirtyCount}
            isSaving={saving.isSaving}
            blockedRequiredCount={blockedRequiredCount}
            blockedTooLongCount={blockedTooLongCount}
            failures={saving.failures}
            onDiscard={() => draft.discardAll()}
            onSave={() => void saveAll()}
            onBlockedSave={showFirstBlockedField}
            onHeightChange={setSaveBarHeight}
          />
        </div>
      </div>
    </div>
  );
}

import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useReducer,
  useRef,
} from "react";
import type { LandingFeatureVM } from "../api/landingFeatures.adapters";
import type { LandingSection } from "../api/landingFeatures.api";
import type { LandingTextField } from "../../homepage/landingEdit/landingEditContext";
import { revokeAllPreviews } from "./landingDraft.previews";
import { EMPTY_LANDING_DRAFTS } from "./landingDraft.reducer";
import {
  applyLandingDrafts,
  baselineDraftOf,
  isSlotDraftDirty,
  landingDraftErrors,
} from "./landingDraft.selectors";
import type { LandingDraftApi, LandingDraftState } from "./landingDraft.types";
import { useLandingDraftActions } from "./useLandingDraftActions";

export type { LandingDraftApi } from "./landingDraft.types";

export function useLandingDraft(
  section: LandingSection,
  features: LandingFeatureVM[],
): LandingDraftApi {
  // The state is the value `useLandingDraftActions` already computed, so one
  // draft object is shared by the exposed `drafts` and `draftsRef`.
  const [drafts, setDrafts] = useReducer(
    (_previous: LandingDraftState, next: LandingDraftState) => next,
    EMPTY_LANDING_DRAFTS,
  );
  // `useLandingDraftActions` is the only writer of `draftsRef`.
  const draftsRef = useRef<LandingDraftState>(EMPTY_LANDING_DRAFTS);
  const featuresRef = useRef<LandingFeatureVM[]>(features);
  const previousFeatureIdsRef = useRef<ReadonlySet<string>>(new Set());
  const actions = useLandingDraftActions(setDrafts, draftsRef, featuresRef);
  const { discardSlot } = actions;

  // Latest-ref pattern: layout effects run before the children's effects and
  // before any event handler can read the ref.
  useLayoutEffect(() => {
    featuresRef.current = features;
    // An empty list is a refetch gap (language or demo switch): keep every draft.
    if (features.length === 0) return;
    const knownIds = new Set(features.map((feature) => feature.id));
    for (const draftedId of Object.keys(draftsRef.current)) {
      if (
        previousFeatureIdsRef.current.has(draftedId) &&
        !knownIds.has(draftedId)
      ) {
        discardSlot(draftedId);
      }
    }
    previousFeatureIdsRef.current = knownIds;
  }, [features, discardSlot]);

  useEffect(
    () => () => {
      revokeAllPreviews(draftsRef.current);
    },
    [],
  );

  // Identity changes with the data it reads, which is when its readers must
  // render again; a ref read here would show one stale render after a save.
  const textValue = useCallback(
    (featureId: string, field: LandingTextField): string => {
      const feature = features.find((candidate) => candidate.id === featureId);
      if (!feature) return "";
      const text = drafts[featureId]?.text ?? baselineDraftOf(feature).text;
      if (field === "subtitle") {
        return text.subtitle || feature.memberOverrides?.profileTagline || "";
      }
      return text[field];
    },
    [features, drafts],
  );

  const effectiveFeatures = useMemo(
    () => applyLandingDrafts(features, drafts),
    [features, drafts],
  );
  const dirtyFeatureIds = useMemo(
    () =>
      features
        .filter((feature) => {
          const draft = drafts[feature.id];
          return draft && isSlotDraftDirty(baselineDraftOf(feature), draft);
        })
        .map((feature) => feature.id),
    [features, drafts],
  );
  const errorsByFeatureId = useMemo(
    () => landingDraftErrors(section, features, drafts),
    [section, features, drafts],
  );
  const hasBlockingErrors = Object.keys(errorsByFeatureId).length > 0;

  return useMemo(
    () => ({
      section,
      drafts,
      effectiveFeatures,
      dirtyFeatureIds,
      errorsByFeatureId,
      hasBlockingErrors,
      textValue,
      ...actions,
    }),
    [
      section,
      drafts,
      effectiveFeatures,
      dirtyFeatureIds,
      errorsByFeatureId,
      hasBlockingErrors,
      textValue,
      actions,
    ],
  );
}

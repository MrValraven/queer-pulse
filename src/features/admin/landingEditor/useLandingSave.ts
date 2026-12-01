import { useCallback, useMemo, useRef, useState } from "react";
import { notifyManager, useQueryClient } from "@tanstack/react-query";
import { useDemoMode } from "../../../app/providers/DemoModeProvider";
import { useToast } from "../../../shared/components/feedback/useToast";
import { useTranslation } from "../../../shared/i18n/useTranslation";
import { resolveLandingErrorText } from "../api/landingErrors";
import {
  dtoToLandingFeatureVM,
  type LandingFeatureVM,
} from "../api/landingFeatures.adapters";
import type {
  LandingSection,
  UpdateLandingFeatureBody,
} from "../api/landingFeatures.api";
import {
  ADMIN_LANDING_KEY,
  useUpdateLandingFeature,
} from "../api/useLandingFeatures";
import { buildLandingFeaturePatch } from "./landingDraft.payload";
import type { LandingDraftApi, LandingSlotDraft } from "./landingDraft.types";

/** One slot whose PATCH was refused, with the line that names why. */
export interface LandingSaveFailure {
  featureId: string;
  name: string;
  reasonText: string;
}

export interface LandingSaveApi {
  /** Saves every changed slot. Resolves true only when every slot saved. */
  save(): Promise<boolean>;
  isSaving: boolean;
  /** Refused slots that still hold their draft, in rail order. */
  failures: LandingSaveFailure[];
}

interface LandingSaveJob {
  feature: LandingFeatureVM;
  /** The exact draft the body was built from, handed back to `markSaved`. */
  savedDraft: LandingSlotDraft;
  body: UpdateLandingFeatureBody;
}

function collectSaveJobs(
  draft: LandingDraftApi,
  features: LandingFeatureVM[],
): LandingSaveJob[] {
  const jobs: LandingSaveJob[] = [];
  for (const featureId of draft.dirtyFeatureIds) {
    const feature = features.find((candidate) => candidate.id === featureId);
    const savedDraft = draft.drafts[featureId];
    if (!feature || !savedDraft) continue;
    const body = buildLandingFeaturePatch(feature, savedDraft);
    if (body) jobs.push({ feature, savedDraft, body });
  }
  return jobs;
}

/** Resolves once the query cache has told its React observers about the last
 *  `setQueryData`. React Query notifies on a later task, so a draft dropped
 *  before then would let one render show the old copy from the cache. */
function afterCacheNotified(): Promise<void> {
  return new Promise((resolve) => notifyManager.schedule(resolve));
}

/**
 * Saves the section's changed slots: one PATCH per slot, all in flight at
 * once. A slot that saves writes the response into the features cache and
 * then drops its draft, so the preview never shows the old copy in between.
 * A refused slot keeps its draft and reports the reason the server named.
 */
export function useLandingSave(
  section: LandingSection,
  draft: LandingDraftApi,
  features: LandingFeatureVM[],
): LandingSaveApi {
  const { t } = useTranslation();
  const { demoMode } = useDemoMode();
  const queryClient = useQueryClient();
  const { showToast } = useToast();
  const { mutateAsync: updateFeature } = useUpdateLandingFeature();
  const isInFlightRef = useRef(false);
  const [isSaving, setIsSaving] = useState(false);
  const [allFailures, setAllFailures] = useState<LandingSaveFailure[]>([]);

  const save = useCallback(async (): Promise<boolean> => {
    if (isInFlightRef.current) return false;
    isInFlightRef.current = true;
    setIsSaving(true);
    try {
      const jobs = collectSaveJobs(draft, features);
      // Every language's copy of this section's list: a language switch
      // during the save must not bring back the old copy from its cache.
      const sectionQueryKey = [ADMIN_LANDING_KEY, section, demoMode] as const;
      const results = await Promise.allSettled(
        jobs.map(async (job) => {
          const savedDto = await updateFeature({
            id: job.feature.id,
            ...job.body,
          });
          queryClient.setQueriesData<LandingFeatureVM[]>(
            { queryKey: sectionQueryKey },
            (list) =>
              list?.map((item) =>
                item.id === savedDto.id
                  ? dtoToLandingFeatureVM(savedDto, t)
                  : item,
              ),
          );
          await afterCacheNotified();
          // A demo preview blob is the only copy of the photo the session
          // shows, so only a live save lets go of it.
          draft.markSaved(job.feature.id, {
            shouldRevokePreview: !demoMode,
            savedDraft: job.savedDraft,
          });
        }),
      );
      const failures: LandingSaveFailure[] = [];
      results.forEach((result, index) => {
        const job = jobs[index];
        if (result.status === "fulfilled" || !job) return;
        const { feature } = job;
        failures.push({
          featureId: feature.id,
          name: feature.target?.name ?? t("admin:landing.list.unknownTarget"),
          reasonText: resolveLandingErrorText(result.reason, t),
        });
      });
      const savedCount = jobs.length - failures.length;
      if (savedCount > 0) {
        showToast(
          t("admin:landing.saveBar.savedToast", { count: savedCount }),
          "success",
        );
      }
      // Replaced only now, so a slot that fails again keeps its line in place.
      setAllFailures(failures);
      return failures.length === 0;
    } finally {
      isInFlightRef.current = false;
      setIsSaving(false);
    }
  }, [
    draft,
    features,
    section,
    demoMode,
    queryClient,
    updateFeature,
    showToast,
    t,
  ]);

  // A failure stops showing once its slot is discarded or edited back clean.
  const { dirtyFeatureIds } = draft;
  const failures = useMemo(
    () =>
      allFailures.filter((failure) =>
        dirtyFeatureIds.includes(failure.featureId),
      ),
    [allFailures, dirtyFeatureIds],
  );

  return useMemo(
    () => ({ save, isSaving, failures }),
    [save, isSaving, failures],
  );
}

import { useQueries, useQuery, useQueryClient } from "@tanstack/react-query";
import { useDemoMode } from "../../../app/providers/DemoModeProvider";
import { useDemoAwareMutation } from "./demoAwareMutation";
import { useTranslation } from "../../../shared/i18n/useTranslation";
import type { TFunction } from "../../../shared/i18n/types";
import {
  getDemoLandingEligible,
  getDemoLandingFeatures,
} from "../adminLanding.data";
import {
  createDemoLandingFeature,
  deleteDemoLandingFeature,
  reorderDemoLandingFeatures,
  updateDemoLandingFeature,
} from "../adminLandingDemoWrites";
import {
  dtoToLandingFeatureVM,
  type LandingFeatureVM,
} from "./landingFeatures.adapters";
import {
  createLandingFeature,
  deleteLandingFeature,
  getAdminLandingEligible,
  getAdminLandingFeatures,
  reorderLandingFeatures,
  updateLandingFeature,
  type AdminEligibleEntityDTO,
  type AdminLandingFeatureDTO,
  type LandingSection,
  type UpdateLandingFeatureBody,
} from "./landingFeatures.api";

/** Shared key prefix for every admin landing-curation query (features and
 *  eligible pool alike), so a single `invalidateQueries({ queryKey:
 *  [ADMIN_LANDING_KEY] })` after any mutation refreshes both: a newly
 *  featured entity must disappear from the eligible picker in the same
 *  stroke it appears in the curated list. */
export const ADMIN_LANDING_KEY = "admin-landing";

/** The public homepage feed's query-key prefix (`useLandingFeaturesPublic`).
 *  Every curation mutation invalidates it alongside the admin key so the
 *  `/admin/landing` live preview (which enriches its cards from this feed)
 *  and any open public homepage reflect the change without a manual refetch. */
export const PUBLIC_LANDING_KEY = "landing-features";

/** Every section, in the order the editor's switcher lists them. */
const LANDING_SECTIONS: readonly LandingSection[] = [
  "member",
  "community",
  "changemaker",
  "gathering",
  "story",
];

/** The exact query key `useLandingFeatures` caches one section under, so the
 *  save loop can write a PATCH response straight into the cache. */
export function adminLandingFeaturesQueryKey(
  section: LandingSection,
  demoMode: boolean,
  language: string,
) {
  return [ADMIN_LANDING_KEY, section, demoMode, language] as const;
}

/** The shared query function behind `useLandingFeatures` and
 *  `useLandingSectionLiveCounts`. Demo mode reads the module-scoped
 *  demo-session registry (`adminLanding.data.ts`); live mode calls
 *  `GET /admin/landing/features?section=...`. Both adapt each DTO through
 *  `dtoToLandingFeatureVM`, so both modes exercise the same path. */
async function fetchLandingFeatureVMs(
  section: LandingSection,
  demoMode: boolean,
  translate: TFunction,
): Promise<LandingFeatureVM[]> {
  const featureDtos = demoMode
    ? getDemoLandingFeatures(section)
    : await getAdminLandingFeatures(section);
  return featureDtos.map((dto) => dtoToLandingFeatureVM(dto, translate));
}

/**
 * One section's curated landing-page slots, in `position` order.
 *
 * `language` sits in the query key because `dtoToLandingFeatureVM` resolves
 * `hiddenReason` through `t()`: a language switch must re-map the
 * already-fetched DTOs so the label follows the new language.
 */
export function useLandingFeatures(section: LandingSection) {
  const { demoMode } = useDemoMode();
  const { t, language } = useTranslation();
  const query = useQuery<LandingFeatureVM[]>({
    queryKey: adminLandingFeaturesQueryKey(section, demoMode, language),
    queryFn: () => fetchLandingFeatureVMs(section, demoMode, t),
  });
  return { ...query, features: query.data ?? [] };
}

/** Folds the five section queries into one count per section. Module level so
 *  `useQueries` keeps one `combine` reference and returns a stable object
 *  between renders while no query result changed. */
function combineSectionLiveCounts(
  results: ReadonlyArray<{ data?: LandingFeatureVM[] }>,
): Record<LandingSection, number | null> {
  const counts: Record<LandingSection, number | null> = {
    member: null,
    community: null,
    changemaker: null,
    gathering: null,
    story: null,
  };
  LANDING_SECTIONS.forEach((section, index) => {
    const features = results[index]?.data;
    counts[section] = features
      ? features.filter((feature) => feature.active && feature.eligible).length
      : null;
  });
  return counts;
}

/**
 * How many slots each section shows on the live homepage right now (active
 * and eligible), for the section switcher's counts. One query per section,
 * sharing `useLandingFeatures`' keys and query function, so an open section
 * reads from the same cache entry. `null` until that section has loaded.
 */
export function useLandingSectionLiveCounts(): Record<
  LandingSection,
  number | null
> {
  const { demoMode } = useDemoMode();
  const { t, language } = useTranslation();
  return useQueries({
    queries: LANDING_SECTIONS.map((section) => ({
      queryKey: adminLandingFeaturesQueryKey(section, demoMode, language),
      queryFn: () => fetchLandingFeatureVMs(section, demoMode, t),
    })),
    combine: combineSectionLiveCounts,
  });
}

/**
 * The "not yet featured" picker pool for `section`, narrowed by `search`.
 * Demo mode derives it from the same demo-session registry `useLandingFeatures`
 * reads: an entity the session has since featured drops out of this list
 * immediately, matching how the live `eligible` endpoint excludes anything
 * already in `landing_features` for that section. Live mode calls
 * `GET /admin/landing/eligible?section=...&search=...`.
 */
export function useLandingEligible(section: LandingSection, search: string) {
  const { demoMode } = useDemoMode();
  const query = useQuery<AdminEligibleEntityDTO[]>({
    queryKey: [ADMIN_LANDING_KEY, "eligible", section, search, demoMode],
    // The key holds what the staff member typed: a failure reports "[private]".
    meta: { isPrivateQueryKey: true },
    queryFn: async () => {
      if (demoMode) return getDemoLandingEligible(section, search);
      return getAdminLandingEligible(section, search);
    },
  });
  return { ...query, options: query.data ?? [] };
}

/**
 * Feature a new entity onto `section`'s landing slots.
 *
 * Demo mode writes straight into the demo-session registry
 * (`createDemoLandingFeature`) with no network call: there is no server
 * to persist to, and the registry IS the demo session's source of truth, so
 * every other open tab/component reading it via `useLandingFeatures` must see
 * the addition too. Live mode calls `POST /admin/landing/features`.
 *
 * Every mutation in this file invalidates on plain `onSuccess` (which
 * `useDemoAwareMutation` runs in BOTH modes) because demo mode's "network" is
 * really just a synchronous write to a module-level object: without a
 * refetch, react-query would keep serving the stale cached list and the
 * change would never render. Create and delete refresh the whole admin
 * prefix, since the eligible picker pool changes with them.
 */
export function useCreateLandingFeature() {
  const { demoMode } = useDemoMode();
  const queryClient = useQueryClient();
  return useDemoAwareMutation<
    AdminLandingFeatureDTO,
    unknown,
    { section: LandingSection; targetId: string; copy: Record<string, unknown> }
  >({
    demoMode,
    demoLatencyMs: 0,
    mutationKey: [ADMIN_LANDING_KEY, "create"],
    // The editor names each refusal itself, so the global handler stays quiet.
    meta: { silentError: true },
    demoResult: ({ section, targetId, copy }) =>
      createDemoLandingFeature(section, targetId, copy),
    live: (variables) => createLandingFeature(variables),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: [ADMIN_LANDING_KEY] });
      void queryClient.invalidateQueries({ queryKey: [PUBLIC_LANDING_KEY] });
    },
  });
}

/**
 * Edit one feature: its `copy`, `active` flag, and for member slots the
 * homepage photo and framing (`UpdateLandingFeatureBody`).
 *
 * Demo mode patches the matching entry in the demo-session registry
 * (`updateDemoLandingFeature`), which throws the same named refusals the
 * server sends; live mode calls `PATCH /admin/landing/features/:id`. See
 * {@link useCreateLandingFeature} for why this refetches on plain `onSuccess`.
 *
 * It refreshes only the edited slot's section (which also backs that
 * section's live count) and the public feed: the eligible pool is
 * unchanged, and the save loop already writes each response into the cache,
 * so a save of several slots stays at one section refetch per slot.
 */
export function useUpdateLandingFeature() {
  const { demoMode } = useDemoMode();
  const queryClient = useQueryClient();
  return useDemoAwareMutation<
    AdminLandingFeatureDTO,
    unknown,
    { id: string } & UpdateLandingFeatureBody
  >({
    demoMode,
    demoLatencyMs: 0,
    mutationKey: [ADMIN_LANDING_KEY, "update"],
    // The editor names each refusal itself, so the global handler stays quiet.
    meta: { silentError: true },
    demoResult: ({ id, ...body }) => updateDemoLandingFeature(id, body),
    live: ({ id, ...body }) => updateLandingFeature(id, body),
    onSuccess: (updatedFeature) => {
      void queryClient.invalidateQueries({
        queryKey: [ADMIN_LANDING_KEY, updatedFeature.section],
      });
      void queryClient.invalidateQueries({ queryKey: [PUBLIC_LANDING_KEY] });
    },
  });
}

/**
 * Persist a section's new slot order after a drag-reorder.
 *
 * Demo mode re-derives `position` for every feature in `section` from
 * `orderedIds` (`reorderDemoLandingFeatures`); live mode calls
 * `PATCH /admin/landing/features/reorder`. See {@link useCreateLandingFeature}
 * for why this refetches on plain `onSuccess`. Only the reordered section and
 * the public feed refresh: the eligible pool is unchanged.
 */
export function useReorderLandingFeatures() {
  const { demoMode } = useDemoMode();
  const queryClient = useQueryClient();
  return useDemoAwareMutation<
    AdminLandingFeatureDTO[],
    unknown,
    { section: LandingSection; orderedIds: string[] }
  >({
    demoMode,
    demoLatencyMs: 0,
    mutationKey: [ADMIN_LANDING_KEY, "reorder"],
    // The editor names each refusal itself, so the global handler stays quiet.
    meta: { silentError: true },
    demoResult: ({ section, orderedIds }) =>
      reorderDemoLandingFeatures(section, orderedIds),
    live: (variables) => reorderLandingFeatures(variables),
    onSuccess: (_reorderedFeatures, { section }) => {
      void queryClient.invalidateQueries({
        queryKey: [ADMIN_LANDING_KEY, section],
      });
      void queryClient.invalidateQueries({ queryKey: [PUBLIC_LANDING_KEY] });
    },
  });
}

/**
 * Remove a feature from the landing page entirely.
 *
 * Demo mode drops it from the demo-session registry
 * (`deleteDemoLandingFeature`); live mode calls
 * `DELETE /admin/landing/features/:id`. See {@link useCreateLandingFeature}
 * for why this refetches on plain `onSuccess`. It keeps the whole admin
 * prefix: the variables carry no section, and the removed entity returns to
 * the eligible picker pool.
 */
export function useDeleteLandingFeature() {
  const { demoMode } = useDemoMode();
  const queryClient = useQueryClient();
  return useDemoAwareMutation<void, unknown, { id: string }>({
    demoMode,
    demoLatencyMs: 0,
    mutationKey: [ADMIN_LANDING_KEY, "delete"],
    // The editor names each refusal itself, so the global handler stays quiet.
    meta: { silentError: true },
    demoResult: ({ id }) => deleteDemoLandingFeature(id),
    live: ({ id }) => deleteLandingFeature(id),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: [ADMIN_LANDING_KEY] });
      void queryClient.invalidateQueries({ queryKey: [PUBLIC_LANDING_KEY] });
    },
  });
}

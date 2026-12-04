import { useContext, useMemo } from "react";
import { CommunityEditsContext } from "../../../app/providers/useCommunityEdits";
import { CommunityMembershipContext } from "../../../app/providers/useCommunityMembership";
import {
  createFeatureSourceSeam,
  useQueryClientIfProvided,
} from "../../../shared/api/featureSourceSeam";
import type { Language, TFunction } from "../../../shared/i18n/types";
import {
  useTranslation,
  type Translation,
} from "../../../shared/i18n/useTranslation";
import { useDemoSharedPostsBySlug } from "../demoSharedPosts";
import { useCreatedCommunitiesSnapshot } from "../startCommunity/createdCommunities.store";
import type {
  CommunitySession,
  CommunitySource,
  CommunitySourceEnv,
} from "./communitySource";
import { createDemoCommunitySource } from "./communitySource.demo";
import { createHttpCommunitySource } from "./communitySource.http";

/**
 * Stands in for `t` when no I18nProvider is mounted (a spec that reads only
 * the port's capabilities). A read that maps a view model without the
 * provider fails here with the message `useTranslation` gives.
 */
const translateWithoutProvider: TFunction = () => {
  throw new Error("useTranslation must be used within an I18nProvider");
};

/** The language a seam reads with no I18nProvider mounted. */
const LANGUAGE_WITHOUT_PROVIDER: Language = "en";

/**
 * The translation context, or null with no I18nProvider mounted.
 * `useTranslation` reads its context before it throws, so the hook order
 * stays the same on every render.
 */
function useTranslationIfProvided(): Translation | null {
  try {
    return useTranslation();
  } catch {
    return null;
  }
}

/**
 * Builds the adapter env from the tree. It never throws and calls the same
 * hooks in the same order on every render: a missing membership or edits
 * provider reads as null. The session and the env are memoised, so the seam
 * rebuilds its adapter only when a store, the language or the mode changes.
 */
function useCommunitySourceEnv(): CommunitySourceEnv {
  const queryClient = useQueryClientIfProvided();
  const translation = useTranslationIfProvided();
  const t = translation?.t ?? translateWithoutProvider;
  const language = translation?.language ?? LANGUAGE_WITHOUT_PROVIDER;
  const membership = useContext(CommunityMembershipContext);
  const edits = useContext(CommunityEditsContext);
  const created = useCreatedCommunitiesSnapshot();
  const sharedPostsBySlug = useDemoSharedPostsBySlug();
  const session = useMemo<CommunitySession>(
    () => ({ membership, edits, created, sharedPostsBySlug }),
    [membership, edits, created, sharedPostsBySlug],
  );
  return useMemo<CommunitySourceEnv>(
    () => ({ queryClient, t, language, session }),
    [queryClient, t, language, session],
  );
}

/**
 * The communities seam (ADR 0002). Two adapters implement the one
 * `CommunitySource` port: the HTTP adapter calls the API, the demo adapter
 * answers from the fixtures and the session stores. The seam picks one per
 * scope and env, and hooks read data only through the port.
 */
const communitySeam = createFeatureSourceSeam<
  CommunitySource,
  CommunitySourceEnv
>({
  useEnv: useCommunitySourceEnv,
  createHttpSource: createHttpCommunitySource,
  createDemoSource: createDemoCommunitySource,
});

/** Injects one communities adapter for everything below it. Tests hand the
 *  hooks a stub typed against `CommunitySource` through it. */
export const CommunitySourceProvider = communitySeam.SourceProvider;

/**
 * The communities feature's data seam: the one place that reads the demo
 * flag for community data. Pair it with `communityKeysFor(source.scope)`.
 */
export const useCommunitySource = communitySeam.useSource;

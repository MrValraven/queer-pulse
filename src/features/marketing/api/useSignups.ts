import { useCallback } from "react";
import { useQuery } from "@tanstack/react-query";
import { useTranslation } from "../../../shared/i18n/useTranslation";
import { opportunityKeysFor } from "./opportunityKeys";
import { useOpportunitySource } from "./useOpportunitySource";
import type { SignupRow } from "./volunteering.adapters";

/**
 * The applicant roster (GET /volunteering/:slug/signups), read through the
 * volunteering source port. Only enabled for the review tier: the poster, or
 * an owner/mod of the community the opportunity is attributed to
 * (`OpportunityDetailDTO.canReviewApplicants`), which is the same tier the
 * endpoint itself guards on. The demo source serves a static mock deck for the
 * one designated demo-poster opportunity (see `volunteerDemoPoster.ts`), so the
 * roster card and manage-applicants dashboard are reachable standalone; every
 * other slug resolves to an empty list.
 */
export function useSignups(
  slug: string | undefined,
  canReviewApplicants: boolean,
) {
  const source = useOpportunitySource();
  const keys = opportunityKeysFor(source.scope);
  const { t } = useTranslation();
  // The cache keeps an empty name for a nulled-out member, and `select` names
  // them at read time: the query key carries no language, so a translated
  // placeholder stored in the cache would outlive a language switch.
  const nameUnknownMembers = useCallback(
    (rows: SignupRow[]) =>
      rows.map((row) =>
        row.person
          ? row
          : { ...row, name: t("marketing:volunteer.signups.memberFallback") },
      ),
    [t],
  );
  return useQuery<SignupRow[]>({
    queryKey: keys.signups(slug),
    enabled: Boolean(slug) && canReviewApplicants,
    queryFn: () => source.readSignups(slug),
    select: nameUnknownMembers,
  });
}

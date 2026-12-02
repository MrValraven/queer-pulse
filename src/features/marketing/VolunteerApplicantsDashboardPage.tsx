import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { PageShell } from "../../shared/components/layout";
import { Collapse } from "../../shared/components/ui";
import { useTranslation } from "../../shared/i18n/useTranslation";
import { useMyOpportunities } from "./api/useMyOpportunities";
import { useSignups } from "./api/useSignups";
import {
  useCompleteSignup,
  useDecideSignup,
} from "./api/useOpportunityMutations";
import { ApiError } from "../../shared/api/client";
import { VolunteerApplicantsOpportunityList } from "./VolunteerApplicantsOpportunityList";
import { VolunteerApplicantsList } from "./VolunteerApplicantsList";
import {
  VOLUNTEER_COMPLETION_OVERRIDES,
  causeLine,
} from "./marketingErrorCopy";
import { decideSignupErrorMessage } from "./volunteerSignupError";
import styles from "./VolunteerApplicantsDashboardPage.module.css";

/**
 * Applicant-review desk: pick one of the opportunities you can review on the
 * left (yours, plus any attributed to a community you own or moderate),
 * review/accept/decline its applicants on the right. `?opportunity=<slug>`
 * seeds the initial selection so `VolunteerSignupsCard`'s "N to review" link
 * can deep-link straight to the relevant opportunity.
 */
export function VolunteerApplicantsDashboardPage() {
  const { t } = useTranslation();
  const [searchParams] = useSearchParams();
  const { data: opportunities = [], isLoading } = useMyOpportunities();
  const [selectedSlug, setSelectedSlug] = useState<string | null>(
    searchParams.get("opportunity"),
  );

  const activeSlug = useMemo(() => {
    if (selectedSlug && opportunities.some((o) => o.slug === selectedSlug)) {
      return selectedSlug;
    }
    return opportunities[0]?.slug ?? null;
  }, [selectedSlug, opportunities]);

  const signups = useSignups(activeSlug ?? undefined, Boolean(activeSlug));
  const decide = useDecideSignup(activeSlug ?? "");
  // ENG-703: an accept past the spots total names that cause inline.
  const decideError = decide.error
    ? decideSignupErrorMessage(decide.error, t)
    : null;

  // Which row is currently being written, so one confirmation cannot put every
  // other row into a busy state, and the failure renders under the row it
  // belongs to instead of as a page-wide toast.
  const [completingSignupId, setCompletingSignupId] = useState<string | null>(
    null,
  );
  const [completionErrorSignupId, setCompletionErrorSignupId] = useState<
    string | null
  >(null);
  const complete = useCompleteSignup(activeSlug ?? "");

  // A 409 means the server already has this session recorded, which is a
  // different fact from "it did not save" and deserves its own sentence.
  const completionError = complete.error
    ? complete.error instanceof ApiError && complete.error.status === 409
      ? t("marketing:volunteerManage.completion.alreadyDone")
      : causeLine(complete.error, t, VOLUNTEER_COMPLETION_OVERRIDES)
    : null;

  const handleComplete = (
    signupId: string,
    values: { attended: boolean; hours: number },
  ) => {
    setCompletingSignupId(signupId);
    setCompletionErrorSignupId(null);
    complete.mutate(
      { signupId, attended: values.attended, hours: values.hours },
      {
        onError: () => setCompletionErrorSignupId(signupId),
        onSettled: () => setCompletingSignupId(null),
      },
    );
  };

  return (
    <PageShell>
      <div className={`wrap ${styles.page}`}>
        <h1 className={styles.title}>{t("marketing:volunteerManage.title")}</h1>
        <p className={styles.sub}>{t("marketing:volunteerManage.sub")}</p>
        <Collapse isOpen={decideError !== null}>
          <p role="alert" className={styles.altText}>
            {decideError}
          </p>
        </Collapse>

        {isLoading ? (
          <p className={styles.altText}>
            {t("marketing:volunteerManage.loading")}
          </p>
        ) : opportunities.length === 0 ? (
          <p className={styles.altText}>
            {t("marketing:volunteerManage.empty")}
          </p>
        ) : (
          <div className={styles.grid}>
            <VolunteerApplicantsOpportunityList
              opportunities={opportunities}
              activeSlug={activeSlug}
              onSelect={setSelectedSlug}
            />
            <VolunteerApplicantsList
              rows={signups.data ?? []}
              loading={signups.isLoading}
              onAccept={(signupId) =>
                decide.mutate({ signupId, status: "accepted" })
              }
              onDecline={(signupId) =>
                decide.mutate({ signupId, status: "declined" })
              }
              deciding={decide.isPending}
              onComplete={handleComplete}
              completingSignupId={completingSignupId}
              completionErrorSignupId={completionErrorSignupId}
              completionError={completionError}
            />
          </div>
        )}
      </div>
    </PageShell>
  );
}

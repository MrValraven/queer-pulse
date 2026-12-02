import { useMemo, useState } from "react";
import { FiFilm } from "react-icons/fi";
import { routes } from "../../../app/routeMap";
import { EmptyState, SkeletonBlock } from "../../../shared/components/ui";
import { useFormat } from "../../../shared/i18n/format";
import { Translation } from "../../../shared/i18n/Translation";
import { useTranslation } from "../../../shared/i18n/useTranslation";
import { PageMeta } from "../../../shared/seo";
import type { CinemaLabelContext } from "../api/cinema.adapters";
import {
  toSubmissionRowView,
  type SubmissionRowView,
} from "../api/cinemaListings.adapters";
import { useMyCinemaSubmissions } from "../api/useCinemaSubmissions";
import { CinemaShell } from "../CinemaShell";
import styles from "./cinemaLiveLists.module.css";
import { CinemaQueryState } from "./CinemaQueryState";
import { SubmissionFilmPanel } from "./submissions/SubmissionFilmPanel";
import { SubmissionRow } from "./submissions/SubmissionRow";
import { WithdrawSubmissionDialog } from "./submissions/WithdrawSubmissionDialog";

const SKELETON_ROW_COUNT = 3;

function SubmissionsSkeleton() {
  return (
    <div className={styles.list} aria-hidden>
      {Array.from({ length: SKELETON_ROW_COUNT }, (_unused, index) => (
        <SkeletonBlock key={index} className={styles.skeletonRow} />
      ))}
    </div>
  );
}

/** Where a member follows the films they sent to our team, newest first. A
 *  declined film shows the note from our team, and a submission that can still
 *  be withdrawn offers it behind a confirm that warns when the film is up.
 *  Each row carries the film panel; closing the tab mid-upload asks first. */
export function LiveCinemaMySubmissionsPage() {
  const { t, language } = useTranslation();
  const fmt = useFormat();
  const labels = useMemo<CinemaLabelContext>(
    () => ({ t, language, fmt }),
    [t, language, fmt],
  );
  const query = useMyCinemaSubmissions();
  const [withdrawTarget, setWithdrawTarget] =
    useState<SubmissionRowView | null>(null);

  return (
    <CinemaShell>
      <PageMeta
        title={t("cinema:live.submissions.metaTitle")}
        description={t("cinema:live.submissions.intro")}
        noIndex
      />
      <section className={`${styles.page} ${styles.onDark}`}>
        <div className="wrap">
          <header className={styles.head}>
            <h1 className={styles.title}>
              <Translation
                i18nKey="cinema:live.submissions.title"
                components={{ em: <em /> }}
              />
            </h1>
            <p className={styles.intro}>{t("cinema:live.submissions.intro")}</p>
          </header>
          <CinemaQueryState
            query={query}
            skeleton={<SubmissionsSkeleton />}
            errorTitleKey="cinema:live.submissions.errorTitle"
          >
            {(submissions) =>
              submissions.length === 0 ? (
                <EmptyState
                  icon={<FiFilm />}
                  headingLevel={2}
                  title={t("cinema:live.submissions.empty.title")}
                  description={t("cinema:live.submissions.empty.body")}
                  action={{
                    label: t("cinema:live.submissions.empty.cta"),
                    to: routes.cinemaSubmit,
                  }}
                />
              ) : (
                <ul className={styles.list}>
                  {[...submissions]
                    .sort(
                      (first, second) =>
                        new Date(second.createdAt).getTime() -
                        new Date(first.createdAt).getTime(),
                    )
                    .map((submission) => {
                      const view = toSubmissionRowView(submission, labels);
                      return (
                        <SubmissionRow
                          key={view.id}
                          view={view}
                          onWithdraw={() => setWithdrawTarget(view)}
                        >
                          <SubmissionFilmPanel submission={submission} />
                        </SubmissionRow>
                      );
                    })}
                </ul>
              )
            }
          </CinemaQueryState>
        </div>
      </section>
      {withdrawTarget !== null && (
        <WithdrawSubmissionDialog
          view={withdrawTarget}
          onClose={() => setWithdrawTarget(null)}
        />
      )}
    </CinemaShell>
  );
}

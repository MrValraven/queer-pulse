import { useState } from "react";
import { Button, ConfirmDialog } from "../../shared/components/ui";
import { useTranslation } from "../../shared/i18n/useTranslation";
import { CINEMA_LIMITS } from "../cinema/api/cinema.types";
import { adminCinemaFilmPath } from "../cinema/cinemaPaths";
import { cinemaErrorMessageKeyOf } from "../cinema/cinemaErrors.data";
import { cinemaFailureLine } from "./cinema/cinemaAdmin.model";
import type { ModReport } from "./adminModeration.data";
import { useCinemaAdminTitle } from "./cinema/hooks/useCinemaAdminTitles";
import { useTakeDownCinemaAdminTitle } from "./cinema/hooks/useCinemaAdminTitleMutations";
import styles from "./AdminModerationPage.module.css";
import studioStyles from "./AdminStudio.module.css";

/**
 * A reported Cinema film (subject id = the title id). Upholding the report
 * takes the film down, so the panel offers "Take down film" (which sends the
 * report id with `report_upheld`) beside a link to the film in the Cinema
 * console. The backend names the cause when the report is not about this film
 * (`cinema_takedown_report_mismatch`) or is no longer open
 * (`cinema_takedown_report_not_open`), and the panel shows that line. A film
 * that is already taken down offers no second takedown.
 */
export function AdminCinemaTitleReportActions({
  report,
}: {
  report: ModReport;
}) {
  const { t } = useTranslation();
  const titleQuery = useCinemaAdminTitle(report.subjectId);
  const takeDown = useTakeDownCinemaAdminTitle(report.subjectId);
  const [isConfirming, setIsConfirming] = useState(false);
  const [note, setNote] = useState("");
  const [isTakenDownNow, setIsTakenDownNow] = useState(false);
  const [failure, setFailure] = useState<ReturnType<
    typeof cinemaErrorMessageKeyOf
  > | null>(null);
  const isAlreadyDown = titleQuery.data?.removedAt != null;
  const isDown = isAlreadyDown || isTakenDownNow;
  const titleReadFailure = titleQuery.isError
    ? cinemaFailureLine(
        t,
        "admin:cinema.report.titleLoadFailed",
        titleQuery.error,
      )
    : null;
  const filmName = titleQuery.data?.title || report.title;

  return (
    <section className={styles.dSec}>
      <span className={styles.dSecLabel}>
        {t("admin:cinema.report.heading")}
      </span>
      <p className={studioStyles.panelNote}>
        {t("admin:cinema.report.upholdNote")}
      </p>
      <p
        role="status"
        className={`${studioStyles.status} ${studioStyles.panelNote}`}
      >
        {failure
          ? t(failure.key, failure.values)
          : isTakenDownNow
            ? t("admin:cinema.report.takenDownNote")
            : isAlreadyDown
              ? t("admin:cinema.report.alreadyDownNote")
              : (titleReadFailure ?? "")}
      </p>
      <div className={`${styles.dHeadChips} ${studioStyles.panelActions}`}>
        {!isDown && (
          <Button
            variant="danger"
            size="sm"
            onClick={() => {
              setFailure(null);
              setIsConfirming(true);
            }}
          >
            {t("admin:cinema.report.takeDownCta")}
          </Button>
        )}
        <Button
          variant="ghost"
          size="sm"
          to={adminCinemaFilmPath(report.subjectId)}
        >
          {t("admin:cinema.report.openFilmCta")}
        </Button>
      </div>
      <ConfirmDialog
        open={isConfirming}
        onClose={() => setIsConfirming(false)}
        onConfirm={() => {
          const trimmedNote = note.trim();
          takeDown.mutate(
            {
              reasonCode: "report_upheld",
              reportId: report.id,
              ...(trimmedNote ? { note: trimmedNote } : {}),
            },
            {
              onSuccess: () => {
                setIsTakenDownNow(true);
                setIsConfirming(false);
                setNote("");
              },
              onError: (error) => {
                setFailure(cinemaErrorMessageKeyOf(error));
                setIsConfirming(false);
              },
            },
          );
        }}
        loading={takeDown.isPending}
        tone="destructive"
        title={t("admin:cinema.report.takeDownTitle", { title: filmName })}
        description={t("admin:cinema.report.takeDownBody")}
        confirmLabel={t("admin:cinema.report.takeDownConfirm")}
        reason={{
          value: note,
          onChange: setNote,
          label: t("admin:cinema.report.noteLabel"),
          required: false,
          maxLength: CINEMA_LIMITS.takedownNoteMax,
        }}
      />
    </section>
  );
}

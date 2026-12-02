import { Button, Collapse } from "../../../../shared/components/ui";
import { useTranslation } from "../../../../shared/i18n/useTranslation";
import type { AdminCinemaSubmission } from "../../../cinema/api/cinema.types";
import { adminCinemaFilmPath } from "../../../cinema/cinemaPaths";
import { AdminNotice } from "../../ui";
import { useCinemaAdminTitle } from "../hooks/useCinemaAdminTitles";
import css from "./CinemaAdminQueues.module.css";

/** What the accept dialog shows once the submission is accepted with a draft
 *  film. A submitted poster that did not reach the draft (the draft's cover is
 *  null) is named plainly, and the link then leads to the film editor to
 *  upload a cover. */
export function CinemaAdminAcceptedDraftPanel({
  submission,
  createdTitleId,
}: {
  submission: AdminCinemaSubmission;
  createdTitleId: string;
}) {
  const { t } = useTranslation();
  const draft = useCinemaAdminTitle(createdTitleId);
  const isCoverMissing =
    submission.posterUrl !== null &&
    draft.data !== undefined &&
    draft.data.coverImageUrl === null;
  return (
    <div className={css.acceptedPanel}>
      <p className={css.factText}>{t("admin:cinema.accept.accepted")}</p>
      <Collapse isOpen={isCoverMissing}>
        <AdminNotice tone="warn">
          {t("admin:cinema.accept.noCover")}
        </AdminNotice>
      </Collapse>
      <div>
        <Button variant="primary" to={adminCinemaFilmPath(createdTitleId)}>
          {t(
            isCoverMissing
              ? "admin:cinema.accept.uploadCoverCta"
              : "admin:cinema.submissions.openDraft",
          )}
        </Button>
      </div>
    </div>
  );
}

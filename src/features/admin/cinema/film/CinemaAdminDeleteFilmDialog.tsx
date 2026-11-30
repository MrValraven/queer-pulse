import { useNavigate } from "react-router-dom";
import { Collapse, ConfirmDialog } from "../../../../shared/components/ui";
import { useTranslation } from "../../../../shared/i18n/useTranslation";
import type { AdminCinemaTitle } from "../../../cinema/api/cinema.types";
import { adminCinemaPath } from "../../../cinema/cinemaPaths";
import { cinemaFailureLine } from "../cinemaAdmin.model";
import { useDeleteCinemaAdminTitle } from "../hooks/useCinemaAdminTitleMutations";
import styles from "./CinemaAdminFilmEditor.module.css";

/**
 * Delete film (Admin only). Names the film, says what goes with it and that
 * it cannot be undone; on success the console's Films tab opens.
 */
export function CinemaAdminDeleteFilmDialog({
  title,
  onClose,
}: {
  title: AdminCinemaTitle;
  onClose: () => void;
}) {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const deleteTitle = useDeleteCinemaAdminTitle();
  const failureLine = cinemaFailureLine(
    t,
    "admin:cinema.delete.failed",
    deleteTitle.error,
  );

  function confirm() {
    if (deleteTitle.isPending) return;
    deleteTitle.mutate(
      { titleId: title.id },
      {
        onSuccess: () => {
          void navigate(adminCinemaPath("films"));
        },
      },
    );
  }

  return (
    <ConfirmDialog
      open
      tone="destructive"
      title={t("admin:cinema.delete.title", { film: title.title })}
      description={t("admin:cinema.delete.body")}
      confirmLabel={t("admin:cinema.delete.confirm")}
      loading={deleteTitle.isPending}
      onClose={onClose}
      onConfirm={confirm}
    >
      <Collapse isOpen={failureLine !== null}>
        <p className={styles.fieldError} role="alert">
          {failureLine}
        </p>
      </Collapse>
    </ConfirmDialog>
  );
}

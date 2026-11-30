import { useId } from "react";
import { FiEdit3, FiTrash2 } from "react-icons/fi";
import { Button, Collapse } from "../../../../shared/components/ui";
import { RollingNumber } from "../../../../shared/components/ui/RollingNumber";
import { useFormat } from "../../../../shared/i18n/format";
import { Translation } from "../../../../shared/i18n/Translation";
import { useTranslation } from "../../../../shared/i18n/useTranslation";
import {
  CINEMA_HUB_TIMEZONE,
  type AdminCinemaOpenCall,
} from "../../../cinema/api/cinema.types";
import { AdminChip, AdminRowActions, adminRowActionClasses } from "../../ui";
import { CINEMA_OPEN_CALL_TYPE_LABEL_KEY } from "../cinemaAdmin.model";
import css from "./CinemaAdminQueues.module.css";

/** One open call: title, type, status (Draft, Open until, Closed), the number
 *  of submissions that name it, and its actions. The failure line of the last
 *  publish or unpublish folds open under the row. */
export function CinemaAdminOpenCallRow({
  openCall,
  isBusy,
  failureLine,
  onEdit,
  onTogglePublished,
  onDelete,
}: {
  openCall: AdminCinemaOpenCall;
  isBusy: boolean;
  failureLine: string | null;
  onEdit: () => void;
  onTogglePublished: () => void;
  onDelete: () => void;
}) {
  const { t } = useTranslation();
  const formatters = useFormat();
  const titleId = useId();
  const isDraft = openCall.status === "draft";
  const deadlineText = formatters.date(new Date(openCall.deadlineAt), {
    dateStyle: "medium",
    timeZone: CINEMA_HUB_TIMEZONE,
  });
  const statusLabel = isDraft
    ? t("admin:cinema.openCalls.statusDraft")
    : t(
        openCall.isOpen
          ? "admin:cinema.openCalls.statusOpen"
          : "admin:cinema.openCalls.statusClosed",
        { date: deadlineText },
      );
  const statusTone = isDraft ? "ghost" : openCall.isOpen ? "jade" : "amber";
  return (
    <div className={css.row}>
      <div className={css.rowMain}>
        <span id={titleId} className={css.rowTitle}>
          {openCall.title}
        </span>
        <span className={css.rowMeta}>
          <Translation
            i18nKey={
              isDraft
                ? "admin:cinema.openCalls.metaDraft"
                : "admin:cinema.openCalls.meta"
            }
            values={{
              type: t(CINEMA_OPEN_CALL_TYPE_LABEL_KEY[openCall.callType]),
              date: deadlineText,
            }}
            slots={{
              submissions: (
                <Translation
                  i18nKey="admin:cinema.openCalls.submissionCount"
                  values={{ count: openCall.submissionCount }}
                  slots={{
                    count: (
                      <RollingNumber
                        value={formatters.number(openCall.submissionCount)}
                        numericValue={openCall.submissionCount}
                      />
                    ),
                  }}
                />
              ),
            }}
          />
        </span>
        <span className={css.rowChips}>
          <AdminChip tone={statusTone}>{statusLabel}</AdminChip>
        </span>
        {!isDraft && (
          <span className={css.hint}>
            {t("admin:cinema.openCalls.unpublishNote")}
          </span>
        )}
      </div>
      <AdminRowActions className={css.rowActions}>
        <Button
          variant="ghost"
          size="sm"
          aria-describedby={titleId}
          onClick={onEdit}
        >
          <FiEdit3 aria-hidden /> {t("admin:cinema.openCalls.editCta")}
        </Button>
        <Button
          variant="ghost"
          size="sm"
          aria-describedby={titleId}
          aria-disabled={isBusy || undefined}
          onClick={() => {
            if (!isBusy) onTogglePublished();
          }}
        >
          {t(
            isDraft
              ? "admin:cinema.openCalls.publishCta"
              : "admin:cinema.openCalls.unpublishCta",
          )}
        </Button>
        {isDraft && (
          <Button
            variant="ghost"
            size="sm"
            className={adminRowActionClasses.danger}
            aria-describedby={titleId}
            onClick={onDelete}
          >
            <FiTrash2 aria-hidden /> {t("admin:cinema.openCalls.deleteCta")}
          </Button>
        )}
      </AdminRowActions>
      <div className={css.rowFailure}>
        <Collapse isOpen={failureLine !== null}>
          <p className={css.error} role="alert">
            {failureLine}
          </p>
        </Collapse>
      </div>
    </div>
  );
}

import { AnimatePresence } from "motion/react";
import { useState, type ReactNode } from "react";
import { Button, Collapse } from "../../../../shared/components/ui";
import { useFormat } from "../../../../shared/i18n/format";
import { useTranslation } from "../../../../shared/i18n/useTranslation";
import type {
  AdminCinemaTitle,
  CinemaTitleStatus,
} from "../../../cinema/api/cinema.types";
import { CINEMA_ERROR_MESSAGE_KEY } from "../../../cinema/cinemaErrors.data";
import { AdminPanel } from "../../ui";
import {
  CINEMA_TAKEDOWN_REASON_LABEL_KEY,
  canRestoreCinemaTitle,
  cinemaFailureLine,
  cinemaPublishBlockerOf,
} from "../cinemaAdmin.model";
import {
  useRestoreCinemaAdminTitle,
  useSetCinemaAdminTitlePublished,
} from "../hooks/useCinemaAdminTitleMutations";
import { useCinemaAdminViewer } from "../hooks/useCinemaAdminViewer";
import { CinemaAdminDeleteFilmDialog } from "./CinemaAdminDeleteFilmDialog";
import { CinemaAdminPreviewDialog } from "./CinemaAdminPreviewDialog";
import { CinemaAdminTakedownDialog } from "./CinemaAdminTakedownDialog";
import styles from "./CinemaAdminFilmEditor.module.css";

type StatusDialog = "preview" | "takedown" | "delete";

/** Why Preview stays closed, named for each status that has no stream yet. */
const PREVIEW_UNAVAILABLE_KEY: Record<
  Exclude<CinemaTitleStatus, "ready">,
  string
> = {
  draft: "admin:cinema.status.previewUnavailableDraft",
  awaiting_upload: "admin:cinema.status.previewUnavailableAwaitingUpload",
  processing: "admin:cinema.status.previewUnavailableProcessing",
  failed: "admin:cinema.status.previewUnavailableFailed",
};

/** A line under the actions that folds in and out with its condition. */
function StatusLine({
  text,
  tone = "quiet",
}: {
  text: ReactNode | null;
  tone?: "quiet" | "error";
}) {
  return (
    <Collapse isOpen={text !== null}>
      <p
        className={tone === "error" ? styles.fieldError : styles.statusNote}
        role={tone === "error" ? "alert" : undefined}
      >
        {text}
      </p>
    </Collapse>
  );
}

/** One action that comes and goes with the film's state. */
function StatusAction({
  isShown,
  children,
}: {
  isShown: boolean;
  children: ReactNode;
}) {
  return (
    <Collapse isOpen={isShown} className={styles.actionSlot}>
      {children}
    </Collapse>
  );
}

/**
 * What the film's state allows: Preview, Publish or Unpublish, Take down,
 * Restore and (Admin) Delete, each refusal named under the actions. A
 * taken-down film says why, by whom and when.
 */
export function CinemaAdminFilmStatusBar({
  title,
}: {
  title: AdminCinemaTitle;
}) {
  const { t } = useTranslation();
  const fmt = useFormat();
  const { isAdmin } = useCinemaAdminViewer();
  const setPublished = useSetCinemaAdminTitlePublished(title.id);
  const restore = useRestoreCinemaAdminTitle(title.id);
  const [openDialog, setOpenDialog] = useState<StatusDialog | null>(null);
  const closeDialog = () => setOpenDialog(null);

  const isRemoved = title.removedAt !== null;
  const isPublished = title.publishedAt !== null;
  // A taken down film has no staff preview: the backend answers 409
  // `cinema_title_removed` until it is restored (SEC-127).
  const hasStream = !isRemoved && (title.status === "ready" || isPublished);
  const publishBlocker = cinemaPublishBlockerOf(title);
  const isWithdrawn = title.removedReasonCode === "filmmaker_withdrawn";
  const isBusy = setPublished.isPending || restore.isPending;

  const publishFailure = cinemaFailureLine(
    t,
    setPublished.variables?.isPublished === false
      ? "admin:cinema.status.unpublishFailed"
      : "admin:cinema.status.publishFailed",
    setPublished.error,
  );
  const restoreFailure = cinemaFailureLine(
    t,
    "admin:cinema.status.restoreFailed",
    restore.error,
  );
  const removedReason = title.removedReasonCode
    ? t(CINEMA_TAKEDOWN_REASON_LABEL_KEY[title.removedReasonCode])
    : "";
  const removedDate = title.removedAt
    ? fmt.date(new Date(title.removedAt))
    : "";
  const removedLine = !isRemoved
    ? null
    : title.removedBy
      ? t("admin:cinema.status.removedLine", {
          date: removedDate,
          staff: title.removedBy.displayName,
          reason: removedReason,
        })
      : t("admin:cinema.status.removedLineNoStaff", {
          date: removedDate,
          reason: removedReason,
        });
  const publishedLine =
    isPublished && !isRemoved && title.publishedAt
      ? t("admin:cinema.status.published", {
          date: fmt.date(new Date(title.publishedAt)),
        })
      : null;

  return (
    <AdminPanel>
      <div className={styles.statusActions}>
        <StatusAction isShown>
          <Button
            variant="ghost"
            disabled={!hasStream}
            onClick={() => setOpenDialog("preview")}
          >
            {t("admin:cinema.status.previewCta")}
          </Button>
        </StatusAction>
        <StatusAction isShown={!isPublished && !isRemoved}>
          <Button
            variant="primary"
            disabled={publishBlocker !== null || isBusy}
            onClick={() => setPublished.mutate({ isPublished: true })}
          >
            {t("admin:cinema.status.publishCta")}
          </Button>
        </StatusAction>
        <StatusAction isShown={isPublished && !isRemoved}>
          <Button
            variant="ghost"
            disabled={isBusy}
            onClick={() => setPublished.mutate({ isPublished: false })}
          >
            {t("admin:cinema.status.unpublishCta")}
          </Button>
        </StatusAction>
        <StatusAction isShown={!isRemoved}>
          <Button variant="ghost" onClick={() => setOpenDialog("takedown")}>
            {t("admin:cinema.status.takeDownCta")}
          </Button>
        </StatusAction>
        <StatusAction isShown={canRestoreCinemaTitle(title)}>
          <Button
            variant="jade"
            disabled={isBusy}
            onClick={() => restore.mutate()}
          >
            {t("admin:cinema.status.restoreCta")}
          </Button>
        </StatusAction>
        <StatusAction isShown={isAdmin}>
          <Button variant="danger" onClick={() => setOpenDialog("delete")}>
            {t("admin:cinema.status.deleteCta")}
          </Button>
        </StatusAction>
      </div>
      <StatusLine
        text={
          isRemoved
            ? t("admin:cinema.status.previewUnavailableRemoved")
            : hasStream || title.status === "ready"
              ? null
              : t(PREVIEW_UNAVAILABLE_KEY[title.status])
        }
      />
      <StatusLine
        text={
          !isPublished && !isRemoved && publishBlocker !== null
            ? t(CINEMA_ERROR_MESSAGE_KEY[publishBlocker])
            : null
        }
      />
      <StatusLine text={publishedLine} />
      <StatusLine text={removedLine} />
      <StatusLine text={isRemoved ? title.removedNote : null} />
      <StatusLine
        text={
          isRemoved && isWithdrawn
            ? t("admin:cinema.status.withdrawnNote")
            : null
        }
      />
      <StatusLine text={publishFailure} tone="error" />
      <StatusLine text={restoreFailure} tone="error" />
      <AnimatePresence>
        {openDialog === "preview" && (
          <CinemaAdminPreviewDialog
            key="preview"
            title={title}
            onClose={closeDialog}
          />
        )}
        {openDialog === "takedown" && (
          <CinemaAdminTakedownDialog
            key="takedown"
            title={title}
            onClose={closeDialog}
          />
        )}
        {openDialog === "delete" && (
          <CinemaAdminDeleteFilmDialog
            key="delete"
            title={title}
            onClose={closeDialog}
          />
        )}
      </AnimatePresence>
    </AdminPanel>
  );
}

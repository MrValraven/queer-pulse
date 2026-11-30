import { useState } from "react";
import { AnimatePresence } from "motion/react";
import { FiCalendar } from "react-icons/fi";
import {
  Button,
  Collapse,
  CollapseListItem,
  ConfirmDialog,
  SkeletonBlock,
} from "../../../../shared/components/ui";
import { useTranslation } from "../../../../shared/i18n/useTranslation";
import type { AdminCinemaOpenCall } from "../../../cinema/api/cinema.types";
import { AdminEmptyState, AdminNotice } from "../../ui";
import { cinemaFailureCopyOf, cinemaFailureLine } from "../cinemaAdmin.model";
import {
  useCinemaAdminOpenCalls,
  useDeleteCinemaAdminOpenCall,
  useSetCinemaAdminOpenCallPublished,
} from "../hooks/useCinemaAdminOpenCalls";
import { CinemaAdminOpenCallDialog } from "./CinemaAdminOpenCallDialog";
import { CinemaAdminOpenCallRow } from "./CinemaAdminOpenCallRow";
import css from "./CinemaAdminQueues.module.css";

interface RowFailure {
  openCallId: string;
  line: string;
}

/** The Open calls tab: every call by deadline, latest first, with Add open
 *  call, Edit, Publish or Unpublish, and Delete for drafts. A refusal (a past
 *  deadline on publish, say) names its cause under the row it came from. */
export function CinemaAdminOpenCalls() {
  const { t } = useTranslation();
  const { data, isLoading, isError, error, refetch } =
    useCinemaAdminOpenCalls();
  const setPublished = useSetCinemaAdminOpenCallPublished();
  const deleteOpenCall = useDeleteCinemaAdminOpenCall();
  const [dialogTarget, setDialogTarget] = useState<
    AdminCinemaOpenCall | "new" | null
  >(null);
  const [deleteTarget, setDeleteTarget] = useState<AdminCinemaOpenCall | null>(
    null,
  );
  const [rowFailure, setRowFailure] = useState<RowFailure | null>(null);
  const [deleteFailureLine, setDeleteFailureLine] = useState<string | null>(
    null,
  );
  const openCalls = [...(data ?? [])].sort(
    (left, right) => Date.parse(right.deadlineAt) - Date.parse(left.deadlineAt),
  );

  function togglePublished(openCall: AdminCinemaOpenCall) {
    if (setPublished.isPending) return;
    const isPublishing = openCall.status === "draft";
    setRowFailure(null);
    setPublished.mutate(
      { openCallId: openCall.id, isPublished: isPublishing },
      {
        onError: (cause) =>
          setRowFailure({
            openCallId: openCall.id,
            line:
              cinemaFailureLine(
                t,
                isPublishing
                  ? "admin:cinema.openCalls.publishFailed"
                  : "admin:cinema.openCalls.unpublishFailed",
                cause,
              ) ?? "",
          }),
      },
    );
  }

  function confirmDelete(openCall: AdminCinemaOpenCall) {
    setDeleteFailureLine(null);
    deleteOpenCall.mutate(
      { openCallId: openCall.id },
      {
        onSuccess: () => setDeleteTarget(null),
        onError: (cause) =>
          setDeleteFailureLine(
            cinemaFailureLine(t, "admin:cinema.openCalls.deleteFailed", cause),
          ),
      },
    );
  }

  const loadFailureCopy = isError ? cinemaFailureCopyOf(error) : null;
  return (
    <div className={css.queue}>
      <div className={css.toolbar}>
        <Button variant="primary" onClick={() => setDialogTarget("new")}>
          {t("admin:cinema.openCalls.addCta")}
        </Button>
      </div>
      <Collapse isOpen={isLoading}>
        <SkeletonBlock className={css.loadingBlock} />
      </Collapse>
      <Collapse isOpen={isError && data === undefined}>
        <AdminNotice
          tone="error"
          action={
            <Button variant="ghost" size="sm" onClick={() => void refetch()}>
              {t("common:error.retry")}
            </Button>
          }
        >
          {loadFailureCopy
            ? t(loadFailureCopy.key, loadFailureCopy.values)
            : null}
        </AdminNotice>
      </Collapse>
      <Collapse isOpen={data !== undefined && openCalls.length === 0}>
        <AdminEmptyState
          size="inline"
          icon={FiCalendar}
          title={t("admin:cinema.openCalls.empty")}
        />
      </Collapse>
      <Collapse isOpen={openCalls.length > 0}>
        <ul className={css.list}>
          <AnimatePresence initial={false}>
            {openCalls.map((openCall) => (
              <CollapseListItem key={openCall.id}>
                <CinemaAdminOpenCallRow
                  openCall={openCall}
                  isBusy={setPublished.isPending}
                  failureLine={
                    rowFailure?.openCallId === openCall.id
                      ? rowFailure.line
                      : null
                  }
                  onEdit={() => setDialogTarget(openCall)}
                  onTogglePublished={() => togglePublished(openCall)}
                  onDelete={() => {
                    setDeleteFailureLine(null);
                    setDeleteTarget(openCall);
                  }}
                />
              </CollapseListItem>
            ))}
          </AnimatePresence>
        </ul>
      </Collapse>
      <AnimatePresence>
        {dialogTarget !== null && (
          <CinemaAdminOpenCallDialog
            openCall={dialogTarget === "new" ? null : dialogTarget}
            onClose={() => setDialogTarget(null)}
          />
        )}
      </AnimatePresence>
      <ConfirmDialog
        open={deleteTarget !== null}
        onClose={() => setDeleteTarget(null)}
        onConfirm={() => {
          if (deleteTarget) confirmDelete(deleteTarget);
        }}
        tone="destructive"
        loading={deleteOpenCall.isPending}
        title={t("admin:cinema.openCalls.deleteTitle", {
          name: deleteTarget?.title ?? "",
        })}
        description={t("admin:cinema.openCalls.deleteBody")}
        confirmLabel={t("admin:cinema.openCalls.deleteCta")}
      >
        <Collapse isOpen={deleteFailureLine !== null}>
          <p className={css.error} role="alert">
            {deleteFailureLine}
          </p>
        </Collapse>
      </ConfirmDialog>
    </div>
  );
}

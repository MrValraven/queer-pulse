import { useId, useState } from "react";
import { AnimatePresence } from "motion/react";
import { FiPlus } from "react-icons/fi";
import {
  Button,
  Collapse,
  CollapseListItem,
  ConfirmDialog,
} from "../../../../shared/components/ui";
import { useTranslation } from "../../../../shared/i18n/useTranslation";
import {
  CINEMA_LIMITS,
  type AdminCinemaCredit,
  type AdminCinemaTitle,
} from "../../../cinema/api/cinema.types";
import { movedIds } from "../../studioAdmin.model";
import { AdminPanel } from "../../ui";
import { cinemaFailureLine } from "../cinemaAdmin.model";
import {
  useRemoveCinemaAdminCredit,
  useReorderCinemaAdminCredits,
} from "../hooks/useCinemaAdminCreditMutations";
import { CinemaAdminCreditDialog } from "./CinemaAdminCreditDialog";
import { CinemaAdminCreditRow } from "./CinemaAdminCreditRow";
import css from "./CinemaAdminFilmParts.module.css";

/** The film's credits in position order: move, edit and remove each one, and
 *  add new ones up to the 50 a film holds. */
export function CinemaAdminFilmCredits({ title }: { title: AdminCinemaTitle }) {
  const { t } = useTranslation();
  const fullReasonId = useId();
  const reorder = useReorderCinemaAdminCredits(title.id);
  const remove = useRemoveCinemaAdminCredit(title.id);
  const [dialogTarget, setDialogTarget] = useState<
    AdminCinemaCredit | "new" | null
  >(null);
  const [removeTarget, setRemoveTarget] = useState<AdminCinemaCredit | null>(
    null,
  );
  const [reorderError, setReorderError] = useState<unknown>(null);
  const [removeError, setRemoveError] = useState<unknown>(null);
  const credits = [...title.credits].sort(
    (first, second) => first.position - second.position,
  );
  const isFull = credits.length >= CINEMA_LIMITS.creditsMax;
  const isBusy = reorder.isPending || remove.isPending;

  function move(credit: AdminCinemaCredit, targetIndex: number) {
    const creditIds = movedIds(
      credits.map((candidate) => candidate.id),
      credit.id,
      targetIndex,
    );
    if (!creditIds || isBusy) return;
    setReorderError(null);
    reorder.mutate({ creditIds }, { onError: setReorderError });
  }

  function confirmRemove() {
    if (!removeTarget || remove.isPending) return;
    setRemoveError(null);
    remove.mutate(
      { creditId: removeTarget.id },
      { onSuccess: () => setRemoveTarget(null), onError: setRemoveError },
    );
  }

  const reorderLine = cinemaFailureLine(
    t,
    "admin:cinema.credits.reorderFailed",
    reorderError,
  );
  const removeLine = cinemaFailureLine(
    t,
    "admin:cinema.credits.removeFailed",
    removeError,
  );

  return (
    <AdminPanel
      title={t("admin:cinema.credits.heading")}
      actions={
        <Button
          variant="primary"
          size="sm"
          aria-disabled={isFull || undefined}
          aria-describedby={isFull ? fullReasonId : undefined}
          onClick={() => {
            if (!isFull) setDialogTarget("new");
          }}
        >
          <FiPlus aria-hidden /> {t("admin:cinema.credits.addCta")}
        </Button>
      }
    >
      <Collapse isOpen={isFull}>
        <p id={fullReasonId} className={css.fieldHint}>
          {t("admin:cinema.credits.full")}
        </p>
      </Collapse>
      <Collapse isOpen={reorderLine !== null}>
        <p className={css.error} role="alert">
          {reorderLine}
        </p>
      </Collapse>
      <ol className={css.list}>
        <AnimatePresence initial={false}>
          {credits.map((credit, index) => (
            <CollapseListItem key={credit.id}>
              <CinemaAdminCreditRow
                credit={credit}
                index={index}
                count={credits.length}
                isBusy={isBusy}
                onMove={(targetIndex) => move(credit, targetIndex)}
                onEdit={() => setDialogTarget(credit)}
                onRemove={() => {
                  setRemoveError(null);
                  setRemoveTarget(credit);
                }}
              />
            </CollapseListItem>
          ))}
        </AnimatePresence>
      </ol>
      <AnimatePresence>
        {dialogTarget && (
          <CinemaAdminCreditDialog
            title={title}
            credit={dialogTarget === "new" ? null : dialogTarget}
            onClose={() => setDialogTarget(null)}
          />
        )}
      </AnimatePresence>
      <AnimatePresence>
        {removeTarget && (
          <ConfirmDialog
            open
            tone="destructive"
            title={t("admin:cinema.credits.removeTitle", {
              name: removeTarget.displayName,
            })}
            description={t("admin:cinema.credits.removeBody")}
            confirmLabel={t("admin:cinema.credits.removeCta")}
            loading={remove.isPending}
            onClose={() => setRemoveTarget(null)}
            onConfirm={confirmRemove}
          >
            <Collapse isOpen={removeLine !== null}>
              <p className={css.error} role="alert">
                {removeLine}
              </p>
            </Collapse>
          </ConfirmDialog>
        )}
      </AnimatePresence>
    </AdminPanel>
  );
}

import { useId, useState } from "react";
import { AnimatePresence } from "motion/react";
import { FiX } from "react-icons/fi";
import {
  Button,
  Collapse,
  CollapseListItem,
  ConfirmDialog,
  Modal,
} from "../../../../shared/components/ui";
import { useTranslation } from "../../../../shared/i18n/useTranslation";
import {
  CINEMA_CURATOR_PERSONA_KIND,
  CINEMA_LIMITS,
  type AdminCinemaProgrammeWeek,
  type AdminCinemaTitleRow,
  type CinemaPersonaRef,
} from "../../../cinema/api/cinema.types";
import { AdminChip } from "../../ui";
import { movedIds } from "../../studioAdmin.model";
import { cinemaFailureLine, isMondayIso } from "../cinemaAdmin.model";
import { CinemaAdminPersonaPicker } from "../CinemaAdminPersonaPicker";
import {
  useDeleteCinemaAdminProgrammeWeek,
  useSaveCinemaAdminProgrammeWeek,
} from "../hooks/useCinemaAdminProgramme";
import { CinemaAdminMoveButtons } from "./CinemaAdminCollectionRow";
import { CinemaAdminTitlePicker } from "./CinemaAdminTitlePicker";
import css from "./CinemaAdminCuration.module.css";
import { programmeDateLabel } from "./programmeDateLabel";

interface PickDraft {
  title: AdminCinemaTitleRow;
  note: string;
  curator: CinemaPersonaRef | null;
}

function draftsOf(week: AdminCinemaProgrammeWeek): PickDraft[] {
  return week.picks.map((pick) => ({
    title: pick.title,
    note: pick.note ?? "",
    curator: pick.curator,
  }));
}

function PickRow({
  pick,
  index,
  count,
  onMove,
  onChange,
  onRemove,
}: {
  pick: PickDraft;
  index: number;
  count: number;
  onMove: (targetIndex: number) => void;
  onChange: (patch: Partial<Pick<PickDraft, "note" | "curator">>) => void;
  onRemove: () => void;
}) {
  const { t } = useTranslation();
  const noteId = useId();
  return (
    <CollapseListItem>
      <div className={css.subRow}>
        <div className={css.subRowHead}>
          <span className={css.subRowTitle}>
            {pick.title.title}
            {index === 0 && (
              <AdminChip tone="coral">
                {t("admin:cinema.programme.cover")}
              </AdminChip>
            )}
          </span>
          <span className={css.rowActions}>
            <CinemaAdminMoveButtons
              name={pick.title.title}
              index={index}
              count={count}
              onMove={onMove}
            />
            <Button
              variant="ghost"
              size="sm"
              aria-label={t("admin:cinema.curation.removeAria", {
                name: pick.title.title,
              })}
              onClick={onRemove}
            >
              <FiX aria-hidden />
            </Button>
          </span>
        </div>
        <div>
          <label htmlFor={noteId} className={css.smallLabel}>
            {t("admin:cinema.programme.note")}
          </label>
          <textarea
            id={noteId}
            className={css.textarea}
            rows={2}
            value={pick.note}
            maxLength={CINEMA_LIMITS.programmeNoteMax}
            onChange={(event) => onChange({ note: event.target.value })}
          />
        </div>
        <Collapse isOpen={pick.curator !== null}>
          <div className={css.subRowHead}>
            <span className={css.smallLabel}>
              {t("admin:cinema.programme.curator")}: {pick.curator?.name}
            </span>
            <Button
              variant="ghost"
              size="sm"
              aria-label={t("admin:cinema.curation.removeAria", {
                name: pick.curator?.name ?? "",
              })}
              onClick={() => onChange({ curator: null })}
            >
              <FiX aria-hidden />
            </Button>
          </div>
        </Collapse>
        <Collapse isOpen={pick.curator === null}>
          <CinemaAdminPersonaPicker
            kind={CINEMA_CURATOR_PERSONA_KIND}
            label={t("admin:cinema.programme.curator")}
            onPick={(persona) => onChange({ curator: persona })}
          />
        </Collapse>
      </div>
    </CollapseListItem>
  );
}

/** The ordered picks: rows, the empty-week line, the film search while there
 *  is room, and the full-week line. */
function PickList({
  picks,
  isEmptyShown,
  onChange,
}: {
  picks: PickDraft[];
  isEmptyShown: boolean;
  onChange: (update: (previous: PickDraft[]) => PickDraft[]) => void;
}) {
  const { t } = useTranslation();
  const isFull = picks.length >= CINEMA_LIMITS.programmePicksMax;

  function updatePick(titleId: string, patch: Partial<PickDraft>) {
    onChange((previous) =>
      previous.map((row) =>
        row.title.id === titleId ? { ...row, ...patch } : row,
      ),
    );
  }

  function movePick(titleId: string, targetIndex: number) {
    const orderedIds = movedIds(
      picks.map((pick) => pick.title.id),
      titleId,
      targetIndex,
    );
    if (!orderedIds) return;
    onChange((previous) =>
      orderedIds.flatMap((id) => previous.filter((row) => row.title.id === id)),
    );
  }

  return (
    <>
      <ul className={css.subList}>
        <AnimatePresence initial={false}>
          {picks.map((pick, index) => (
            <PickRow
              key={pick.title.id}
              pick={pick}
              index={index}
              count={picks.length}
              onMove={(targetIndex) => movePick(pick.title.id, targetIndex)}
              onChange={(patch) => updatePick(pick.title.id, patch)}
              onRemove={() =>
                onChange((previous) =>
                  previous.filter((row) => row.title.id !== pick.title.id),
                )
              }
            />
          ))}
        </AnimatePresence>
      </ul>
      <Collapse isOpen={isEmptyShown}>
        <p className={css.error} role="alert">
          {t("admin:cinema.programme.picksEmpty")}
        </p>
      </Collapse>
      <Collapse isOpen={!isFull}>
        <CinemaAdminTitlePicker
          label={t("admin:cinema.programme.addPick")}
          filter="published"
          excludeIds={picks.map((pick) => pick.title.id)}
          onPick={(row) =>
            onChange((previous) => [
              ...previous,
              { title: row, note: "", curator: null },
            ])
          }
        />
      </Collapse>
      <Collapse isOpen={isFull}>
        <p className={css.fieldHint}>{t("admin:cinema.programme.picksFull")}</p>
      </Collapse>
    </>
  );
}

/** Plan a week (or edit a saved one): the Monday, then 1 to 8 published films
 *  in order, the first being the cover, each with a note and a curator. A
 *  date of a week that already has picks opens that week, so a save never
 *  replaces picks the dialog has not shown. A saved week can be deleted. */
export function CinemaAdminProgrammeWeekDialog({
  week,
  weeks,
  onClose,
}: {
  week: AdminCinemaProgrammeWeek;
  /** Every week the console has loaded. */
  weeks: readonly AdminCinemaProgrammeWeek[];
  onClose: () => void;
}) {
  const { t, language } = useTranslation();
  const dateId = useId();
  const dateHintId = useId();
  const save = useSaveCinemaAdminProgrammeWeek();
  const remove = useDeleteCinemaAdminProgrammeWeek();
  const [weekStartsOn, setWeekStartsOn] = useState(week.weekStartsOn);
  const [picks, setPicks] = useState<PickDraft[]>(draftsOf(week));
  const isSaved = weeks.some(
    (known) => known.weekStartsOn === weekStartsOn && known.picks.length > 0,
  );

  function changeDate(nextDate: string) {
    setWeekStartsOn(nextDate);
    const savedWeek = weeks.find(
      (known) => known.weekStartsOn === nextDate && known.picks.length > 0,
    );
    if (savedWeek) setPicks(draftsOf(savedWeek));
  }
  const [isChecked, setIsChecked] = useState(false);
  const [isConfirming, setIsConfirming] = useState(false);
  const isDateInvalid = isChecked && !isMondayIso(weekStartsOn);
  const isPicksEmpty =
    isChecked && picks.length < CINEMA_LIMITS.programmePicksMin;

  function submit() {
    if (save.isPending) return;
    setIsChecked(true);
    if (!isMondayIso(weekStartsOn) || picks.length === 0) return;
    remove.reset();
    save.mutate(
      {
        weekStartsOn,
        body: {
          picks: picks.map((pick) => ({
            titleId: pick.title.id,
            note: pick.note.trim() || null,
            curatorPersonaId: pick.curator?.id ?? null,
          })),
        },
      },
      { onSuccess: onClose },
    );
  }

  const failure =
    cinemaFailureLine(t, "admin:cinema.programme.saveFailed", save.error) ??
    cinemaFailureLine(t, "admin:cinema.programme.deleteFailed", remove.error);

  return (
    <>
      <Modal
        title={t("admin:cinema.programme.dialogTitle", {
          date: programmeDateLabel(language, weekStartsOn),
        })}
        onClose={onClose}
        wide
        footer={
          <>
            {isSaved && (
              <Button
                variant="ghost"
                aria-disabled={remove.isPending || undefined}
                onClick={() => setIsConfirming(true)}
              >
                {t("admin:cinema.programme.deleteCta")}
              </Button>
            )}
            <Button variant="ghost" onClick={onClose}>
              {t("admin:common.cancel")}
            </Button>
            <Button
              variant="primary"
              aria-disabled={save.isPending || undefined}
              aria-busy={save.isPending || undefined}
              onClick={submit}
            >
              {t("admin:cinema.programme.saveCta")}
            </Button>
          </>
        }
      >
        <div className={css.dialogForm}>
          <label htmlFor={dateId} className={css.fieldLabel}>
            {t("admin:cinema.programme.weekStartsOn")}
          </label>
          <input
            id={dateId}
            type="date"
            className={`${css.textInput} ${css.weekDate}`}
            value={weekStartsOn}
            aria-invalid={isDateInvalid ? true : undefined}
            aria-describedby={dateHintId}
            onChange={(event) => changeDate(event.target.value)}
          />
          <p id={dateHintId} className={css.fieldHint}>
            {t("admin:cinema.programme.weekHint")}
          </p>
          <Collapse isOpen={isDateInvalid}>
            <p className={css.error} role="alert">
              {t("admin:cinema.programme.notMonday")}
            </p>
          </Collapse>
          <PickList
            picks={picks}
            isEmptyShown={isPicksEmpty}
            onChange={setPicks}
          />
          <Collapse isOpen={failure !== null}>
            <p className={css.error} role="alert">
              {failure}
            </p>
          </Collapse>
        </div>
      </Modal>
      <ConfirmDialog
        open={isConfirming}
        tone="destructive"
        title={t("admin:cinema.programme.deleteTitle", {
          date: programmeDateLabel(language, weekStartsOn),
        })}
        description={t("admin:cinema.programme.deleteBody")}
        confirmLabel={t("admin:cinema.programme.deleteCta")}
        loading={remove.isPending}
        onClose={() => setIsConfirming(false)}
        onConfirm={() => {
          save.reset();
          remove.mutate(
            { weekStartsOn },
            {
              onSuccess: onClose,
              onSettled: () => setIsConfirming(false),
            },
          );
        }}
      />
    </>
  );
}

import { useId } from "react";
import { FiArrowDown, FiArrowUp, FiTrash2 } from "react-icons/fi";
import { Button, Collapse } from "../../../../shared/components/ui";
import { useTranslation } from "../../../../shared/i18n/useTranslation";
import { CINEMA_LIMITS } from "../../../cinema/api/cinema.types";
import { AdminRowActions, adminRowActionClasses } from "../../ui";
import { useStudioAdminReorderRow } from "../../useStudioAdminReorderRow";
import type {
  CinemaContentNoteDraft,
  CinemaContentNoteDraftErrors,
} from "./cinemaTimecodeInput";
import css from "./CinemaAdminFilmParts.module.css";

const NOTE_DRAG_TYPE = "application/x-cinema-admin-content-note";

type DraftField = Exclude<keyof CinemaContentNoteDraft, "key">;

/** One content note being edited: topic, detail, an optional time range,
 *  and its place in the list. */
export function CinemaAdminContentNoteRow({
  draft,
  index,
  count,
  errors,
  onChange,
  onMove,
  onRemove,
}: {
  draft: CinemaContentNoteDraft;
  index: number;
  count: number;
  /** Shown once staff tried to save. */
  errors: CinemaContentNoteDraftErrors;
  onChange: (field: DraftField, value: string) => void;
  onMove: (targetIndex: number) => void;
  onRemove: () => void;
}) {
  const { t } = useTranslation();
  const fieldId = useId();
  const { moveUpRef, moveDownRef, moveUp, moveDown, isFirst, isLast } =
    useStudioAdminReorderRow({
      dragType: NOTE_DRAG_TYPE,
      itemId: draft.key,
      index,
      count,
      isBusy: false,
      onMove,
      onDropAt: () => undefined,
    });
  const name = draft.topic.trim() || String(index + 1);
  const idOf = (field: DraftField) => `${fieldId}-${field}`;
  const errorIdOf = (field: DraftField) => `${fieldId}-${field}-error`;
  const fieldProps = (field: "topic" | "start" | "end") => ({
    id: idOf(field),
    className: css.textInput,
    value: draft[field],
    "aria-invalid": errors[field] ? true : undefined,
    "aria-describedby": errors[field] ? errorIdOf(field) : undefined,
    onChange: (event: { target: { value: string } }) =>
      onChange(field, event.target.value),
  });
  const errorLine = (field: "topic" | "start" | "end") => {
    const errorKey = errors[field];
    return (
      <Collapse isOpen={errorKey !== undefined}>
        <p id={errorIdOf(field)} className={css.error}>
          {errorKey === undefined ? null : t(errorKey)}
        </p>
      </Collapse>
    );
  };

  return (
    <div className={css.noteRow}>
      <div className={css.noteFields}>
        <label htmlFor={idOf("topic")} className={css.fieldLabel}>
          {t("admin:cinema.notes.topic")}
        </label>
        <input
          {...fieldProps("topic")}
          maxLength={CINEMA_LIMITS.contentNoteTopicMax}
        />
        {errorLine("topic")}
        <label htmlFor={idOf("detail")} className={css.fieldLabel}>
          {t("admin:cinema.notes.detail")}
        </label>
        <textarea
          id={idOf("detail")}
          className={css.textarea}
          rows={2}
          value={draft.detail}
          maxLength={CINEMA_LIMITS.contentNoteDetailMax}
          onChange={(event) => onChange("detail", event.target.value)}
        />
        <div className={css.timeGrid}>
          <div>
            <label htmlFor={idOf("start")} className={css.fieldLabel}>
              {t("admin:cinema.notes.start")}
            </label>
            <input {...fieldProps("start")} inputMode="numeric" />
            {errorLine("start")}
          </div>
          <div>
            <label htmlFor={idOf("end")} className={css.fieldLabel}>
              {t("admin:cinema.notes.end")}
            </label>
            <input {...fieldProps("end")} inputMode="numeric" />
            {errorLine("end")}
          </div>
        </div>
        <p className={css.fieldHint}>{t("admin:cinema.notes.timeHint")}</p>
      </div>
      <AdminRowActions className={css.actions}>
        <Button
          ref={moveUpRef}
          variant="ghost"
          size="sm"
          aria-label={t("admin:cinema.notes.moveUp", { name })}
          aria-disabled={isFirst || undefined}
          onClick={moveUp}
        >
          <FiArrowUp aria-hidden />
        </Button>
        <Button
          ref={moveDownRef}
          variant="ghost"
          size="sm"
          aria-label={t("admin:cinema.notes.moveDown", { name })}
          aria-disabled={isLast || undefined}
          onClick={moveDown}
        >
          <FiArrowDown aria-hidden />
        </Button>
        <Button
          variant="ghost"
          size="sm"
          className={adminRowActionClasses.danger}
          onClick={onRemove}
        >
          <FiTrash2 aria-hidden /> {t("admin:cinema.notes.removeCta")}
        </Button>
      </AdminRowActions>
    </div>
  );
}

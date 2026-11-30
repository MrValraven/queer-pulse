import { useState } from "react";
import { FiImage, FiPlus, FiX } from "react-icons/fi";
import { useTranslation } from "../../shared/i18n/useTranslation";
import type { SubmitForm } from "./useSubmitForm";
import styles from "./CinemaSubmitPage.module.css";

export interface ContentNoteFields {
  topic: string;
  detail: string;
  timecode: string;
}

interface ContentNotesBuilderProps {
  notes: ContentNoteFields[];
  onChange: (index: number, patch: Partial<ContentNoteFields>) => void;
  onAdd: () => void;
  onRemove: (index: number) => void;
  /** The add button is hidden once this many notes exist. */
  maxNotes?: number;
}

/** Editable list of content notes (topic · detail · timecode). */
export function ContentNotesBuilder({
  notes,
  onChange,
  onAdd,
  onRemove,
  maxNotes,
}: ContentNotesBuilderProps) {
  const { t } = useTranslation();
  const isAtMaxNotes = maxNotes !== undefined && notes.length >= maxNotes;
  return (
    <div className={styles.cnBuilder}>
      <div className={styles.cnbHead}>
        {t("cinema:submit.widgets.contentNotes.head")}
      </div>
      {notes.map((note, noteIndex) => (
        <div key={noteIndex} className={styles.cnEntry}>
          <input
            className={styles.cnInput}
            placeholder={t(
              "cinema:submit.widgets.contentNotes.topicPlaceholder",
            )}
            value={note.topic}
            onChange={(e) => onChange(noteIndex, { topic: e.target.value })}
            aria-label={t("cinema:submit.widgets.contentNotes.topicAriaLabel", {
              index: noteIndex + 1,
            })}
          />
          <input
            className={styles.cnInput}
            placeholder={t(
              "cinema:submit.widgets.contentNotes.detailPlaceholder",
            )}
            value={note.detail}
            onChange={(e) => onChange(noteIndex, { detail: e.target.value })}
            aria-label={t(
              "cinema:submit.widgets.contentNotes.detailAriaLabel",
              { index: noteIndex + 1 },
            )}
          />
          <input
            className={styles.cnInput}
            placeholder={t(
              "cinema:submit.widgets.contentNotes.timecodePlaceholder",
            )}
            value={note.timecode}
            onChange={(e) => onChange(noteIndex, { timecode: e.target.value })}
            aria-label={t(
              "cinema:submit.widgets.contentNotes.timecodeAriaLabel",
              { index: noteIndex + 1 },
            )}
          />
          <button
            type="button"
            className={styles.cnRemove}
            onClick={() => onRemove(noteIndex)}
            disabled={notes.length === 1}
            aria-label={t(
              "cinema:submit.widgets.contentNotes.removeAriaLabel",
              { index: noteIndex + 1 },
            )}
          >
            <FiX size={16} aria-hidden />
          </button>
        </div>
      ))}
      {!isAtMaxNotes && (
        <button type="button" className={styles.cnAdd} onClick={onAdd}>
          <FiPlus size={16} aria-hidden />
          {t("cinema:submit.widgets.contentNotes.addCta")}
        </button>
      )}
    </div>
  );
}

/** Click-to-"upload" poster dropzone. Simulated, stores a filename only. */
export function PosterUpload({ form }: { form: SubmitForm }) {
  const { t } = useTranslation();
  const { draft, set } = form;
  const [fillCount, setFillCount] = useState(1);
  const fill = () => {
    set("poster", `poster-${fillCount}.jpg`);
    setFillCount((previousCount) => previousCount + 1);
  };
  const done = Boolean(draft.poster);
  return (
    <button
      type="button"
      onClick={fill}
      className={[styles.uploadZone, done && styles.uzFilled]
        .filter(Boolean)
        .join(" ")}
    >
      <FiImage size={32} aria-hidden />
      <div className={styles.uzTitle}>
        {done
          ? t("cinema:submit.widgets.poster.attached", {
              filename: draft.poster ?? "",
            })
          : t("cinema:submit.widgets.poster.dropTitle")}
      </div>
      <div className={styles.uzSub}>
        {done
          ? t("cinema:submit.widgets.poster.replaceHint")
          : t("cinema:submit.widgets.poster.browseHint")}
      </div>
      <div className={styles.uzNote}>
        {t("cinema:submit.widgets.poster.note")}
      </div>
    </button>
  );
}

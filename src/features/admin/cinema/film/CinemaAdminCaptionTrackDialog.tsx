import { useEffect, useId, useRef, useState } from "react";
import { Button, Collapse, Modal } from "../../../../shared/components/ui";
import { useTranslation } from "../../../../shared/i18n/useTranslation";
import {
  CINEMA_LIMITS,
  CINEMA_PATTERNS,
  type AdminCinemaCaptionTrack,
  type AdminCinemaTitle,
  type UpdateCinemaCaptionTrackBody,
} from "../../../cinema/api/cinema.types";
import {
  readCinemaCaptionFileProblem,
  type CinemaCaptionFileProblem,
} from "../../api/cinemaCaptionUpload";
import { cinemaFailureLine } from "../cinemaAdmin.model";
import {
  useAddCinemaAdminCaptionTrack,
  useUpdateCinemaAdminCaptionTrack,
} from "../hooks/useCinemaAdminCaptionMutations";
import css from "./CinemaAdminFilmParts.module.css";

/** The caption kind the `cinema-captions` upload takes. */
const CAPTION_FILE_ACCEPT = ".vtt,text/vtt";

interface FieldErrors {
  language: string | null;
  label: string | null;
  file: string | null;
}

/** Add a caption track (track null) with its file, or edit a track's label
 *  and closed-caption flag. The language pattern, the 20-track cap, the one
 *  track per language and caption type, and the file itself are checked
 *  here before any request. */
export function CinemaAdminCaptionTrackDialog({
  title,
  track,
  onClose,
}: {
  title: AdminCinemaTitle;
  track: AdminCinemaCaptionTrack | null;
  onClose: () => void;
}) {
  const { t } = useTranslation();
  const add = useAddCinemaAdminCaptionTrack(title.id);
  const update = useUpdateCinemaAdminCaptionTrack(title.id);
  const [language, setLanguage] = useState(track?.language ?? "");
  const [label, setLabel] = useState(track?.label ?? "");
  const [isClosedCaptions, setIsClosedCaptions] = useState(
    track?.isClosedCaptions ?? false,
  );
  const { file, fileProblem, chooseFile } = useCaptionFileCheck();
  const { formRef, focusFirstInvalid } = useFirstInvalidFocus();
  const [isCheckShown, setIsCheckShown] = useState(false);
  const [saveError, setSaveError] = useState<unknown>(null);
  const isAdding = track === null;
  const isSaving = add.isPending || update.isPending;
  const trimmedLanguage = language.trim();
  const isFull =
    isAdding && title.captionTracks.length >= CINEMA_LIMITS.captionTracksMax;
  const duplicate = title.captionTracks.find(
    (candidate) =>
      candidate.id !== track?.id &&
      candidate.language === trimmedLanguage &&
      candidate.isClosedCaptions === isClosedCaptions,
  );

  const errors: FieldErrors = {
    language:
      isAdding && !CINEMA_PATTERNS.captionLanguage.test(trimmedLanguage)
        ? "admin:cinema.captions.languageInvalid"
        : null,
    label: label.trim() === "" ? "admin:cinema.captions.labelRequired" : null,
    file:
      isAdding && file === null ? "admin:cinema.captions.fileRequired" : null,
  };
  const shownErrors: FieldErrors = isCheckShown
    ? errors
    : { language: null, label: null, file: null };
  const fileLine =
    fileProblem !== null
      ? `admin:cinema.captions.problem.${fileProblem}`
      : shownErrors.file;

  function save() {
    if (isSaving) return;
    setIsCheckShown(true);
    const hasErrors =
      Object.values(errors).some((errorKey) => errorKey !== null) ||
      fileProblem !== null ||
      duplicate !== undefined ||
      isFull;
    if (hasErrors) {
      focusFirstInvalid();
      return;
    }
    const handlers = { onSuccess: onClose, onError: setSaveError };
    setSaveError(null);
    if (track === null) {
      if (file === null) return;
      add.mutate(
        {
          file,
          language: trimmedLanguage,
          label: label.trim(),
          isClosedCaptions,
        },
        handlers,
      );
      return;
    }
    const body: UpdateCinemaCaptionTrackBody = {};
    if (label.trim() !== track.label) body.label = label.trim();
    if (isClosedCaptions !== track.isClosedCaptions)
      body.isClosedCaptions = isClosedCaptions;
    if (Object.keys(body).length === 0) {
      onClose();
      return;
    }
    update.mutate({ trackId: track.id, body }, handlers);
  }

  const failureLine = cinemaFailureLine(
    t,
    "admin:cinema.captions.saveFailed",
    saveError,
  );

  return (
    <Modal
      title={t(
        isAdding
          ? "admin:cinema.captions.addCta"
          : "admin:cinema.captions.editCta",
      )}
      onClose={onClose}
      footer={
        <>
          <Button variant="ghost" onClick={onClose}>
            {t("admin:common.cancel")}
          </Button>
          <Button
            variant="primary"
            aria-disabled={isSaving || undefined}
            aria-busy={isSaving || undefined}
            onClick={save}
          >
            {t(
              isAdding
                ? "admin:cinema.captions.addCta"
                : "admin:cinema.captions.saveCta",
            )}
          </Button>
        </>
      }
    >
      <form
        ref={formRef}
        className={css.dialogForm}
        noValidate
        onSubmit={(event) => {
          event.preventDefault();
          save();
        }}
      >
        <ErrorLine errorKey={isFull ? "admin:cinema.captions.full" : null} />
        {isAdding && (
          <TextField
            labelKey="admin:cinema.captions.language"
            hintKey="admin:cinema.captions.languageHint"
            value={language}
            errorKey={shownErrors.language}
            onChange={setLanguage}
          />
        )}
        <TextField
          labelKey="admin:cinema.captions.label"
          value={label}
          maxLength={CINEMA_LIMITS.captionLabelMax}
          errorKey={shownErrors.label}
          onChange={setLabel}
        />
        <ClosedCaptionsField
          isChecked={isClosedCaptions}
          duplicateLabel={duplicate?.label ?? null}
          onChange={setIsClosedCaptions}
        />
        {isAdding && <FileField errorKey={fileLine} onChoose={chooseFile} />}
        <Collapse isOpen={failureLine !== null}>
          <p className={css.error} role="alert">
            {failureLine}
          </p>
        </Collapse>
      </form>
    </Modal>
  );
}

/** Moves focus to the first field marked invalid once a failed check has
 *  rendered its errors. */
function useFirstInvalidFocus() {
  const formRef = useRef<HTMLFormElement>(null);
  const [focusRequest, setFocusRequest] = useState(0);
  useEffect(() => {
    if (focusRequest === 0) return;
    formRef.current
      ?.querySelector<HTMLElement>('[aria-invalid="true"]')
      ?.focus();
  }, [focusRequest]);
  return {
    formRef,
    focusFirstInvalid: () => setFocusRequest((request) => request + 1),
  };
}

/** The chosen caption file and what is wrong with it, read on this device as
 *  soon as it is picked. A later pick wins over an earlier read. */
function useCaptionFileCheck(): {
  file: File | null;
  fileProblem: CinemaCaptionFileProblem | null;
  chooseFile: (chosen: File | null) => void;
} {
  const [file, setFile] = useState<File | null>(null);
  const [fileProblem, setFileProblem] =
    useState<CinemaCaptionFileProblem | null>(null);
  const fileCheckRef = useRef(0);
  function chooseFile(chosen: File | null) {
    fileCheckRef.current += 1;
    const check = fileCheckRef.current;
    setFile(chosen);
    setFileProblem(null);
    if (chosen === null) return;
    void readCinemaCaptionFileProblem(chosen).then((problem) => {
      if (check === fileCheckRef.current) setFileProblem(problem);
    });
  }
  return { file, fileProblem, chooseFile };
}

function ErrorLine({
  errorKey,
  id,
  isAlert = false,
}: {
  errorKey: string | null;
  id?: string;
  /** Announces the line the moment it appears (a check that ends later). */
  isAlert?: boolean;
}) {
  const { t } = useTranslation();
  return (
    <Collapse isOpen={errorKey !== null}>
      <p id={id} className={css.error} role={isAlert ? "alert" : undefined}>
        {errorKey === null ? null : t(errorKey)}
      </p>
    </Collapse>
  );
}

/** The ids a field's description points at: its hint, then its error. */
function describedByOf(
  hintId: string | null,
  errorId: string,
  errorKey: string | null,
): string | undefined {
  const ids = [hintId, errorKey === null ? null : errorId].filter(Boolean);
  return ids.length > 0 ? ids.join(" ") : undefined;
}

function TextField({
  labelKey,
  hintKey,
  value,
  maxLength,
  errorKey,
  onChange,
}: {
  labelKey: string;
  hintKey?: string;
  value: string;
  maxLength?: number;
  errorKey: string | null;
  onChange: (value: string) => void;
}) {
  const { t } = useTranslation();
  const fieldId = useId();
  const hintId = hintKey ? `${fieldId}-hint` : null;
  const errorId = `${fieldId}-error`;
  return (
    <>
      <label htmlFor={fieldId} className={css.fieldLabel}>
        {t(labelKey)}
      </label>
      <input
        id={fieldId}
        className={css.textInput}
        value={value}
        maxLength={maxLength}
        aria-invalid={errorKey !== null || undefined}
        aria-describedby={describedByOf(hintId, errorId, errorKey)}
        onChange={(event) => onChange(event.target.value)}
      />
      {hintKey && hintId && (
        <p id={hintId} className={css.fieldHint}>
          {t(hintKey)}
        </p>
      )}
      <ErrorLine id={errorId} errorKey={errorKey} />
    </>
  );
}

/** The closed-caption flag, which with the language names one track: a
 *  second track of the same pair is named here before any request. */
function ClosedCaptionsField({
  isChecked,
  duplicateLabel,
  onChange,
}: {
  isChecked: boolean;
  duplicateLabel: string | null;
  onChange: (isChecked: boolean) => void;
}) {
  const { t } = useTranslation();
  const duplicateId = useId();
  return (
    <>
      <label className={css.checkLine}>
        <input
          type="checkbox"
          checked={isChecked}
          aria-invalid={duplicateLabel !== null || undefined}
          aria-describedby={duplicateLabel !== null ? duplicateId : undefined}
          onChange={(event) => onChange(event.target.checked)}
        />
        <span>{t("admin:cinema.captions.closedCaptions")}</span>
      </label>
      <div role="status">
        <Collapse isOpen={duplicateLabel !== null}>
          <p id={duplicateId} className={css.error}>
            {t("admin:cinema.captions.duplicate", {
              label: duplicateLabel ?? "",
            })}
          </p>
        </Collapse>
      </div>
    </>
  );
}

function FileField({
  errorKey,
  onChoose,
}: {
  errorKey: string | null;
  onChoose: (file: File | null) => void;
}) {
  const { t } = useTranslation();
  const fieldId = useId();
  const errorId = `${fieldId}-error`;
  return (
    <>
      <label htmlFor={fieldId} className={css.fieldLabel}>
        {t("admin:cinema.captions.file")}
      </label>
      <input
        id={fieldId}
        className={css.fileField}
        type="file"
        accept={CAPTION_FILE_ACCEPT}
        aria-invalid={errorKey !== null || undefined}
        aria-describedby={describedByOf(null, errorId, errorKey)}
        onChange={(event) => onChoose(event.target.files?.[0] ?? null)}
      />
      <ErrorLine id={errorId} errorKey={errorKey} isAlert />
    </>
  );
}

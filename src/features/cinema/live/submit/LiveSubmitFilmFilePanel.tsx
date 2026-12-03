import { useId, useMemo, useRef, type ChangeEvent } from "react";
import { FiUpload } from "react-icons/fi";
import { Button, Collapse, FormField } from "../../../../shared/components/ui";
import { useFormat } from "../../../../shared/i18n/format";
import { useTranslation } from "../../../../shared/i18n/useTranslation";
import styles from "./LiveSubmit.module.css";
import { LIVE_SUBMIT_FIELD_IDS } from "./useBlockedField";

const BYTES_PER_STEP = 1024;
const SIZE_UNITS = ["byte", "kilobyte", "megabyte", "gigabyte"] as const;
const SIZE_FRACTION_DIGITS = 1;

interface LiveSubmitFilmFilePanelProps {
  file: File | null;
  onChange: (file: File | null) => void;
  error: string | undefined;
}

/** The upload panel: a button that opens the file picker, the chosen file's
 * name and size, the limits, and the note on when the upload starts. The
 * field holds more than one node, so FormField leaves the button unwired: the
 * button names the limits line and the inline error itself. */
export function LiveSubmitFilmFilePanel({
  file,
  onChange,
  error,
}: LiveSubmitFilmFilePanelProps) {
  const { t } = useTranslation();
  const formatters = useFormat();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const fieldId = useId();
  const hintId = `${fieldId}-hint`;
  const errorId = `${fieldId}-error`;
  const hasError = error !== undefined;
  // The id rides on the error text inside FormField's own error line, so the
  // button can point at it. Memoised so FormField sees one stable node.
  const errorNode = useMemo(
    () => (error === undefined ? undefined : <span id={errorId}>{error}</span>),
    [error, errorId],
  );
  const describedBy = hasError ? `${hintId} ${errorId}` : hintId;
  const handleChosen = (event: ChangeEvent<HTMLInputElement>) => {
    onChange(event.target.files?.[0] ?? null);
    // Clearing the value lets the same file be chosen again after a change.
    event.target.value = "";
  };
  return (
    <FormField error={errorNode}>
      <>
        <input
          ref={fileInputRef}
          type="file"
          accept="video/*"
          hidden
          onChange={handleChosen}
        />
        <div className={styles.fileRow}>
          <Button
            id={LIVE_SUBMIT_FIELD_IDS.filmFile}
            variant={file === null ? "soft" : "quiet"}
            className={
              file === null ? styles.chooseFileCta : styles.changeFileCta
            }
            aria-invalid={hasError || undefined}
            aria-describedby={describedBy}
            onClick={() => fileInputRef.current?.click()}
          >
            <FiUpload aria-hidden />{" "}
            {t(
              file === null
                ? "cinema:live.submit.delivery.chooseFileCta"
                : "cinema:live.submit.delivery.changeFileCta",
            )}
          </Button>
          <Collapse isOpen={file !== null}>
            <p className={styles.fileChosen}>
              {file === null
                ? null
                : t("cinema:live.submit.delivery.fileChosen", {
                    name: file.name,
                    size: formatFileSize(file.size, formatters.number),
                  })}
            </p>
          </Collapse>
        </div>
        <p id={hintId} className={styles.fileLimits}>
          {t("cinema:live.submit.delivery.fileLimits")}
        </p>
        <p className={styles.afterSendNote}>
          {t("cinema:live.submit.delivery.afterSendNote")}
        </p>
      </>
    </FormField>
  );
}

/** A byte count in the largest unit that keeps the number at 1 or more, in the
 * member's language ("1.4 GB", "850 MB"). */
function formatFileSize(
  bytes: number,
  formatNumber: (value: number, options?: Intl.NumberFormatOptions) => string,
): string {
  let value = bytes;
  let unitIndex = 0;
  while (value >= BYTES_PER_STEP && unitIndex < SIZE_UNITS.length - 1) {
    value /= BYTES_PER_STEP;
    unitIndex += 1;
  }
  return formatNumber(value, {
    style: "unit",
    unit: SIZE_UNITS[unitIndex],
    unitDisplay: "short",
    maximumFractionDigits: SIZE_FRACTION_DIGITS,
  });
}

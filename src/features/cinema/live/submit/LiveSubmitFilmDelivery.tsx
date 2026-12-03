import {
  Collapse,
  FormField,
  RadioCardGroup,
} from "../../../../shared/components/ui";
import { useTranslation } from "../../../../shared/i18n/useTranslation";
import { CINEMA_LIMITS, type CinemaFilmDelivery } from "../../api/cinema.types";
import submitStyles from "../../CinemaSubmitPage.module.css";
import styles from "./LiveSubmit.module.css";
import { LiveSubmitFilmFilePanel } from "./LiveSubmitFilmFilePanel";
import { liveFilmFileBlocker, type LiveSubmitForm } from "./liveSubmitForm";
import {
  fieldErrorKey,
  LIVE_SUBMIT_FIELD_IDS,
  type LiveSubmitBlockedField,
} from "./useBlockedField";

interface LiveSubmitFilmDeliveryProps {
  form: LiveSubmitForm;
  /** The blocker on show, or null; the file and the link show it inline. */
  blockerKey: string | null;
}

/** Every blocker the film file field shows inline. */
const FILM_FILE_FIELDS: LiveSubmitBlockedField[] = [
  "filmFile",
  "filmFileType",
  "filmFileChecking",
  "filmFileNotVideo",
  "filmFileSize",
];

const DELIVERY_OPTIONS: {
  id: CinemaFilmDelivery;
  labelKey: string;
  hintKey: string;
}[] = [
  {
    id: "upload",
    labelKey: "cinema:live.submit.delivery.uploadOption",
    hintKey: "cinema:live.submit.delivery.uploadHint",
  },
  {
    id: "link",
    labelKey: "cinema:live.submit.delivery.linkOption",
    hintKey: "cinema:live.submit.delivery.linkHint",
  },
];

/** The translated inline error for the field a shown blocker names. */
function useInlineError(blockerKey: string | null) {
  const { t } = useTranslation();
  return (...fields: LiveSubmitBlockedField[]): string | undefined => {
    const errorKey = fieldErrorKey(blockerKey, ...fields);
    return errorKey ? t(errorKey) : undefined;
  };
}

/** How the film arrives: the file itself or a screener link. The two panels
 * swap through Collapse, and the choice stays in the draft while the member
 * moves between them. */
export function LiveSubmitFilmDelivery({
  form,
  blockerKey,
}: LiveSubmitFilmDeliveryProps) {
  const { t } = useTranslation();
  const errorFor = useInlineError(blockerKey);
  const { draft, set, chooseFilmFile } = form;
  // A file whose bytes are no video is named as soon as it is read, before
  // any Next; the other file refusals wait for the blocker as before.
  const isPickedFileNotVideo =
    draft.filmDelivery === "upload" &&
    liveFilmFileBlocker(draft) === "filmFileNotVideo";
  const filmFileError =
    errorFor(...FILM_FILE_FIELDS) ??
    (isPickedFileNotVideo
      ? t("cinema:live.submit.blocker.filmFileNotVideo")
      : undefined);
  return (
    <>
      <FormField label={t("cinema:live.submit.delivery.legend")} required>
        {/* The fragment keeps FormField from wiring aria-required onto the
            plain wrapper. */}
        <>
          <RadioCardGroup
            className={styles.deliveryGrid}
            optionClassName={submitStyles.rOpt}
            checkedClassName={submitStyles.rOptOn}
            ariaLabel={t("cinema:live.submit.delivery.legend")}
            value={draft.filmDelivery}
            onChange={(delivery) => set("filmDelivery", delivery)}
            options={DELIVERY_OPTIONS.map((option) => ({
              id: option.id,
              render: (
                <>
                  <span className={submitStyles.rDot} aria-hidden />
                  <span className={submitStyles.rText}>
                    {t(option.labelKey)}
                    <span className={submitStyles.rSub}>
                      {t(option.hintKey)}
                    </span>
                  </span>
                </>
              ),
            }))}
          />
        </>
      </FormField>
      <Collapse isOpen={draft.filmDelivery === "upload"}>
        <LiveSubmitFilmFilePanel
          file={draft.filmFile}
          onChange={chooseFilmFile}
          error={filmFileError}
        />
      </Collapse>
      <Collapse isOpen={draft.filmDelivery === "link"}>
        <FormField
          label={t("cinema:submit.form.step1.screener.label")}
          required
          error={errorFor("screener")}
        >
          <input
            id={LIVE_SUBMIT_FIELD_IDS.screener}
            type="url"
            inputMode="url"
            maxLength={CINEMA_LIMITS.submissionScreenerUrlMax}
            placeholder={t("cinema:submit.form.step1.screener.placeholder")}
            value={draft.screenerUrl}
            onChange={(event) => set("screenerUrl", event.target.value)}
          />
        </FormField>
      </Collapse>
    </>
  );
}

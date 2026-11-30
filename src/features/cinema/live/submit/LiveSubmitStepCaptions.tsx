import {
  ChipSelect,
  Collapse,
  FormField,
} from "../../../../shared/components/ui";
import { Translation } from "../../../../shared/i18n/Translation";
import { useTranslation } from "../../../../shared/i18n/useTranslation";
import type { CinemaCaptionAvailability } from "../../api/cinema.types";
import { languageName } from "../../cinemaLabels";
import { FbHead, RadioGrid } from "../../CinemaSubmitParts";
import styles from "../../CinemaSubmitPage.module.css";
import {
  LIVE_CAPTION_LANGUAGE_OPTIONS,
  LIVE_CAPTION_OPTIONS,
} from "./liveSubmit.data";
import type { LiveSubmitForm } from "./liveSubmitForm";
import { fieldErrorKey, LIVE_SUBMIT_FIELD_IDS } from "./useBlockedField";

/** Step 2: whether captions exist and, when they do, in which languages. */
export function LiveSubmitStepCaptions({
  form,
  blockerKey,
}: {
  form: LiveSubmitForm;
  blockerKey: string | null;
}) {
  const { t, language } = useTranslation();
  const languagesErrorKey = fieldErrorKey(blockerKey, "captionLanguages");
  const { draft, set, toggleCaptionLanguage } = form;
  const languagesLabel = t("cinema:live.submit.captions.languagesLabel");
  return (
    <div className={styles.formBlock}>
      <FbHead
        num={2}
        heading={
          <Translation
            i18nKey="cinema:submit.form.step2.heading"
            components={{ em: <em /> }}
          />
        }
        sub={t("cinema:live.submit.step.captions.sub")}
      />
      <FormField label={t("cinema:submit.form.step2.captions.label")}>
        <RadioGrid
          options={LIVE_CAPTION_OPTIONS}
          value={draft.captionAvailability}
          onChange={(availability) =>
            set(
              "captionAvailability",
              availability as CinemaCaptionAvailability,
            )
          }
          ariaLabel={t("cinema:submit.form.step2.captions.ariaLabel")}
        />
      </FormField>
      <Collapse isOpen={draft.captionAvailability === "have"}>
        <FormField
          label={languagesLabel}
          error={languagesErrorKey ? t(languagesErrorKey) : undefined}
        >
          <div id={LIVE_SUBMIT_FIELD_IDS.captionLanguages}>
            <ChipSelect
              label={languagesLabel}
              options={LIVE_CAPTION_LANGUAGE_OPTIONS.map((code) => ({
                value: code,
                label: languageName(code, language),
              }))}
              selected={new Set(draft.captionLanguages)}
              onToggle={toggleCaptionLanguage}
              tone="jade"
            />
          </div>
        </FormField>
      </Collapse>
    </div>
  );
}

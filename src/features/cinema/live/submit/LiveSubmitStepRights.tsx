import { CheckLine, FormField } from "../../../../shared/components/ui";
import { Translation } from "../../../../shared/i18n/Translation";
import { useTranslation } from "../../../../shared/i18n/useTranslation";
import { FbHead } from "../../CinemaSubmitParts";
import styles from "../../CinemaSubmitPage.module.css";
import liveStyles from "./LiveSubmit.module.css";
import type { LiveSubmitForm } from "./liveSubmitForm";
import { fieldErrorKey, LIVE_SUBMIT_FIELD_IDS } from "./useBlockedField";

/** Step 3: what the filmmaker allows, and the one confirmation it needs. No
 * territory, term or anything priced: Cinema streams free to invited members
 * until the filmmaker withdraws the film. */
export function LiveSubmitStepRights({
  form,
  blockerKey,
}: {
  form: LiveSubmitForm;
  blockerKey: string | null;
}) {
  const { t } = useTranslation();
  const rightsErrorKey = fieldErrorKey(blockerKey, "rights");
  const { draft, set } = form;
  return (
    <div className={styles.formBlock}>
      <FbHead
        num={3}
        heading={
          <Translation
            i18nKey="cinema:live.submit.rights.heading"
            components={{ em: <em /> }}
          />
        }
        sub={t("cinema:live.submit.step.rights.sub")}
      />
      <p className={liveStyles.stepIntro}>
        {t("cinema:live.submit.rights.body")}
      </p>
      <FormField error={rightsErrorKey ? t(rightsErrorKey) : undefined}>
        <div id={LIVE_SUBMIT_FIELD_IDS.rights}>
          <CheckLine
            checked={draft.rightsConfirmed}
            onChange={(isConfirmed) => set("rightsConfirmed", isConfirmed)}
            title={t("cinema:live.submit.rights.confirm")}
          />
        </div>
      </FormField>
    </div>
  );
}

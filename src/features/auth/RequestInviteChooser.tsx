import { Button } from "../../shared/components/ui";
import { useTranslation } from "../../shared/i18n/useTranslation";
import styles from "./auth.module.css";

/**
 * The request page's first screen: "Do you know someone on QueerPulse?". A
 * member can send an invite that skips our review, so knowing one changes
 * the best way in. Greets the applicant by name when the homepage passed one.
 */
export function RequestInviteChooser({
  first,
  onKnowMember,
  onNotYet,
}: {
  first: string;
  onKnowMember: () => void;
  onNotYet: () => void;
}) {
  const { t } = useTranslation();
  const name = first.trim();
  return (
    <section aria-labelledby="ri-chooser-heading">
      <h2
        id="ri-chooser-heading"
        tabIndex={-1}
        className={styles.choiceHeading}
        data-screen-heading
      >
        {name.length > 0
          ? t("auth:requestInvite.chooser.questionWithName", { name })
          : t("auth:requestInvite.chooser.question")}
      </h2>
      <div className={styles.choiceRow}>
        <Button type="button" className={styles.authBtn} onClick={onKnowMember}>
          {t("auth:requestInvite.chooser.yes")}
        </Button>
        <Button
          type="button"
          variant="ghost"
          className={styles.authBtn}
          onClick={onNotYet}
        >
          {t("auth:requestInvite.chooser.notYet")}
        </Button>
      </div>
    </section>
  );
}

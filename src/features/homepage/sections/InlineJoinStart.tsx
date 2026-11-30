import { useId, useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "../../../shared/components/ui";
import { useTranslation } from "../../../shared/i18n/useTranslation";
import { requestInvitePath } from "../../auth/api/joinRequestSource";
import type { RequestInviteLocationState } from "../../auth/requestInviteLocationState";
import styles from "./InlineJoinStart.module.css";

export interface InlineJoinStartProps {
  source: "homepage_hero" | "homepage_outro";
  /** Text alignment of the label and next-step line. The outro centres. */
  align?: "start" | "center";
}

/**
 * The homepage's inline start for a signed-out visitor: a name field and a
 * "Start my request" button. Submitting opens the request page with the name
 * in router state, so it pre-fills step 1 and never reaches a URL, a referrer
 * or a server log. An empty or all-spaces name just navigates without one.
 * Colours inherit, so the same form reads on the light hero and the plum outro.
 */
export function InlineJoinStart({
  source,
  align = "start",
}: InlineJoinStartProps) {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const inputId = useId();
  const [name, setName] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmedName = name.trim();
    const locationState: RequestInviteLocationState = {
      requestInviteName: trimmedName === "" ? undefined : trimmedName,
    };
    void navigate(requestInvitePath(source), { state: locationState });
  }

  return (
    <form
      className={
        align === "center"
          ? `${styles.form} ${styles.formCentered}`
          : styles.form
      }
      onSubmit={handleSubmit}
    >
      <label className={styles.label} htmlFor={inputId}>
        {t("common:joinCta.inlineStart.label")}
      </label>
      <div className={styles.row}>
        <input
          id={inputId}
          className={styles.input}
          type="text"
          autoComplete="given-name"
          maxLength={80}
          value={name}
          placeholder={t("common:joinCta.inlineStart.placeholder")}
          onChange={(event) => setName(event.target.value)}
        />
        <Button type="submit" size="lg" className={styles.submit}>
          {t("common:joinCta.inlineStart.cta")}
        </Button>
      </div>
      <p className={styles.nextStep}>{t("common:joinCta.nextStep")}</p>
    </form>
  );
}

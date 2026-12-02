import { FiAlertCircle } from "react-icons/fi";
import { useTranslation } from "../../shared/i18n/useTranslation";
import styles from "./JoinRequestAddressNotConfirmed.module.css";

/**
 * SEC-157. Marks a join request whose address nobody proved with an email code
 * (`emailVerified === false`, every request filed before the email-code flow).
 * Anyone could have typed that address, so the backend refuses a welcome email
 * to it (`email_not_verified`) and the send group hides its button. The hint
 * under the label says why and what the applicant can do.
 */
export function JoinRequestAddressNotConfirmed() {
  const { t } = useTranslation();
  return (
    <div className={styles.marker}>
      <span className={styles.label}>
        <FiAlertCircle aria-hidden />
        {t("admin:joinRequests.addressNotConfirmed.label")}
      </span>
      <p className={styles.hint}>
        {t("admin:joinRequests.addressNotConfirmed.hint")}
      </p>
    </div>
  );
}

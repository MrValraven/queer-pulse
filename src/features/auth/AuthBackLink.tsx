import { Link, useLocation, useNavigate } from "react-router-dom";
import { FiArrowLeft } from "react-icons/fi";
import { routes } from "../../app/routeMap";
import { useTranslation } from "../../shared/i18n/useTranslation";
import styles from "./AuthBackLink.module.css";

/**
 * The way back out of a public auth card. A visitor who reached this page from
 * somewhere else in the app goes back to exactly where they were; a visitor who
 * opened it directly (a pasted link, a fresh tab) has no in-app history to
 * return to, so they get a link to the homepage instead.
 */
export function AuthBackLink() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  // React Router gives the very first entry of a session the key "default".
  const hasInAppHistory = useLocation().key !== "default";

  if (hasInAppHistory) {
    return (
      <button
        type="button"
        className={styles.backLink}
        onClick={() => void navigate(-1)}
      >
        <FiArrowLeft aria-hidden className={styles.backLinkIcon} />
        <span>{t("common:cta.back")}</span>
      </button>
    );
  }

  return (
    <Link to={routes.homepage} className={styles.backLink}>
      <FiArrowLeft aria-hidden className={styles.backLinkIcon} />
      <span>{t("common:cta.backHome")}</span>
    </Link>
  );
}

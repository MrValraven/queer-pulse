import { Link } from "react-router-dom";
import { Button } from "../../shared/components/ui";
import { useTranslation } from "../../shared/i18n/useTranslation";
import { useAuth } from "../../app/providers/authContext";
import { routes } from "../../app/routeMap";
import { requestInvitePath } from "../auth/api/joinRequestSource";
import styles from "./SolidarityPage.module.css";

const CONTACT = `${routes.contact}?topic=general`;

/**
 * The "register your practice" strip under the solidarity directory.
 * Request-invite is guest-only, so signed-in members apply through the contact
 * form, and the separate questions link is dropped because it would open the
 * same form. While the session check runs the strip shows the visitor version.
 */
export function SolidarityRegisterStrip() {
  const { t } = useTranslation();
  const { loggedIn, checking } = useAuth();
  const isMember = loggedIn && !checking;

  return (
    <div className={styles.regStrip}>
      <div className={styles.rsText}>
        <h3>
          {t("economy:solidarityDirectory.register.titleLine1")}
          <br />
          <em>{t("economy:solidarityDirectory.register.titleEm")}</em>
        </h3>
        <p>{t("economy:solidarityDirectory.register.body")}</p>
      </div>
      <div className={styles.rsCta}>
        {isMember ? (
          <Button to={CONTACT} variant="primary" size="lg">
            {t("economy:solidarityDirectory.register.memberCta")}
          </Button>
        ) : (
          <>
            <Button
              to={requestInvitePath("solidarity_directory")}
              variant="primary"
              size="lg"
            >
              {t("economy:solidarityDirectory.register.cta")}
            </Button>
            <Link to={routes.contact} className={styles.rsCtaLink}>
              {t("economy:solidarityDirectory.register.questionsLink")}
            </Link>
          </>
        )}
      </div>
    </div>
  );
}

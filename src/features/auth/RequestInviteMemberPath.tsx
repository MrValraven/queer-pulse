import { FiArrowRight } from "react-icons/fi";
import { routes } from "../../app/routeMap";
import { Button } from "../../shared/components/ui";
import { useTranslation } from "../../shared/i18n/useTranslation";
import styles from "./auth.module.css";

/**
 * "Yes, I know a member": the fastest way in is the member's own invite, so
 * the invite code leads and asking us comes second. While new accounts are
 * closed an invite cannot be redeemed, so the screen says invites are paused
 * and asking us becomes the main action.
 */
export function RequestInviteMemberPath({
  isInvitesPaused,
  onAskUs,
  onBack,
}: {
  /** True only on an explicit `registrationOpen === false`. */
  isInvitesPaused: boolean;
  onAskUs: () => void;
  onBack: () => void;
}) {
  const { t } = useTranslation();
  return (
    <section aria-labelledby="ri-member-heading">
      <h2
        id="ri-member-heading"
        tabIndex={-1}
        className={styles.choiceHeading}
        data-screen-heading
      >
        {t(
          isInvitesPaused
            ? "auth:requestInvite.memberPath.pausedTitle"
            : "auth:requestInvite.memberPath.title",
        )}
      </h2>
      <p className={styles.choiceBody}>
        {t(
          isInvitesPaused
            ? "auth:requestInvite.memberPath.pausedBody"
            : "auth:requestInvite.memberPath.body",
        )}
      </p>
      <div className={styles.choiceStack}>
        {isInvitesPaused ? (
          <Button type="button" className={styles.authBtn} onClick={onAskUs}>
            {t("auth:requestInvite.memberPath.askUsPrimary")}
          </Button>
        ) : (
          <>
            <Button to={routes.enterInviteCode} className={styles.authBtn}>
              {t("auth:requestInvite.memberPath.haveCode")}
            </Button>
            <button
              type="button"
              className={styles.textAction}
              onClick={onAskUs}
            >
              {t("auth:requestInvite.memberPath.askUs")}{" "}
              <FiArrowRight aria-hidden />
            </button>
          </>
        )}
        {/* Matches the stepped form's Back, so the same action looks the
            same on both screens. */}
        <Button
          type="button"
          variant="ghost"
          className={`${styles.authBtn} ${styles.stepBack}`}
          onClick={onBack}
        >
          {t("auth:requestInvite.memberPath.back")}
        </Button>
      </div>
    </section>
  );
}

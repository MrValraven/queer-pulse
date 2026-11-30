import { FiAlertCircle, FiRotateCcw } from "react-icons/fi";
import { Button } from "../../../shared/components/ui";
import { useTranslation } from "../../../shared/i18n/useTranslation";
import type { CinemaPlayerFailure } from "./cinemaPlayer.types";
import styles from "./CinemaPlayer.module.css";

/** The copy that names each cause. `expired` reaches the panel only when no
 *  fresh session arrived in time after the signed one ran out. */
const FAILURE_MESSAGE_KEY: Record<CinemaPlayerFailure, string> = {
  unsupported: "cinema:player.failure.unsupported",
  network: "cinema:player.failure.network",
  media: "cinema:player.failure.media",
  expired: "cinema:player.failure.expired",
};

/** A dropped connection, a decode error or a stalled session refresh can go
 *  better on a second try; an unsupported browser cannot. */
function isRetryable(failure: CinemaPlayerFailure): boolean {
  return failure !== "unsupported";
}

/**
 * The plum panel that takes the stage when the film cannot play, naming the
 * cause. Retry shows only where trying again can help.
 */
export function CinemaPlayerFailurePanel({
  failure,
  onRetry,
}: {
  failure: CinemaPlayerFailure;
  onRetry?: () => void;
}) {
  const { t } = useTranslation();
  const shouldOfferRetry = isRetryable(failure) && onRetry !== undefined;
  return (
    <div className={styles.failure} role="alert">
      <FiAlertCircle className={styles.failureIcon} aria-hidden="true" />
      <p className={styles.failureMessage}>{t(FAILURE_MESSAGE_KEY[failure])}</p>
      {shouldOfferRetry && (
        <Button variant="ghost-dark" size="sm" onClick={onRetry}>
          <FiRotateCcw aria-hidden="true" />
          {t("cinema:player.failure.retryCta")}
        </Button>
      )}
    </div>
  );
}

import { useRef } from "react";
import { FiArrowRight, FiCheckCircle, FiClock } from "react-icons/fi";
import { Button, Collapse, SkeletonLine } from "../../shared/components/ui";
import { useTranslation } from "../../shared/i18n/useTranslation";
import {
  useCinemaTeaserAccessActions,
  useCinemaTeaserFocusOnArrival,
} from "./useCinemaTeaserAccessActions";
import styles from "./CinemaComingSoonAccessRequest.module.css";

/**
 * A signed-in member without Cinema access: the request that puts them on
 * our team's "Waiting for Cinema" list, read from GET /cinema/me. Each state
 * (checking, no request, on the list) folds in and out in its own Collapse,
 * and an always-mounted status region speaks a sent or cancelled request. The
 * button pressed folds away with its state, so focus moves to the on-list
 * title after sending and to "Request Cinema access" after cancelling.
 * Copies `StudioLandingAccessRequest`, styled for the plum marquee.
 */
export function CinemaComingSoonAccessRequest() {
  const { t } = useTranslation();
  const actions = useCinemaTeaserAccessActions();
  const { isChecking, isOnList, hasNoRequest, requestFailure, cancelFailure } =
    actions;
  const onListTitleRef = useRef<HTMLParagraphElement>(null);
  const requestButtonRef = useRef<HTMLButtonElement>(null);
  useCinemaTeaserFocusOnArrival(actions, "onList", isOnList, onListTitleRef);
  useCinemaTeaserFocusOnArrival(
    actions,
    "request",
    hasNoRequest,
    requestButtonRef,
  );

  return (
    <div className={styles.access}>
      <Collapse isOpen={isChecking}>
        <div className={styles.checking}>
          <SkeletonLine width={36} height={10} />
          <span>{t("cinema:access.teaser.checking")}</span>
        </div>
      </Collapse>
      <Collapse isOpen={hasNoRequest}>
        <div className={styles.requestBlock}>
          <p className={styles.memberNote}>
            <FiClock aria-hidden="true" className={styles.noteIcon} />
            {t("cinema:access.teaser.memberNote")}
          </p>
          <Button
            ref={requestButtonRef}
            variant="primary"
            size="lg"
            className={styles.requestButton}
            onClick={actions.sendRequest}
            aria-busy={actions.isRequestPending || undefined}
          >
            {t("cinema:access.teaser.requestCta")}
            <FiArrowRight aria-hidden="true" />
          </Button>
          <Collapse isOpen={requestFailure !== null}>
            <p role="alert" className={styles.failure}>
              {requestFailure}
            </p>
          </Collapse>
        </div>
      </Collapse>
      <Collapse isOpen={isOnList}>
        <div className={styles.onList}>
          <FiCheckCircle aria-hidden="true" className={styles.onListIcon} />
          <div className={styles.onListCopy}>
            <p
              ref={onListTitleRef}
              tabIndex={-1}
              className={styles.onListTitle}
            >
              {t("cinema:access.teaser.onListTitle")}
            </p>
            <p className={styles.onListBody}>
              {t("cinema:access.teaser.onListBody")}
            </p>
            <Button
              variant="ghost-dark"
              onClick={actions.cancel}
              aria-busy={actions.isCancelPending || undefined}
            >
              {t("cinema:access.teaser.cancelCta")}
            </Button>
            <Collapse isOpen={cancelFailure !== null}>
              <p role="alert" className={styles.failure}>
                {cancelFailure}
              </p>
            </Collapse>
          </div>
        </div>
      </Collapse>
      <p role="status" className="visuallyHidden">
        {actions.announcement}
      </p>
    </div>
  );
}

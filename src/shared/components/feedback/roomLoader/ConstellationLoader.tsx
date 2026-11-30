import { FiCheck } from "react-icons/fi";
import { Translation } from "../../../i18n/Translation";
import { useTranslation } from "../../../i18n/useTranslation";
import { ConstellationSky } from "./ConstellationSky";
import type { RoomLoaderDesignProps } from "./roomLoaderContract";
import styles from "./ConstellationLoader.module.css";

/**
 * "Finding your people": a crowd of dots flies in from every edge and settles
 * round a glowing you, three waves of hairlines link everyone to the centre
 * while the steps tick by, and on exit it bursts past the edges before the
 * ground fades onto the feed.
 */
export function ConstellationLoader({
  step,
  stepLabels,
  isShown,
  isExiting,
}: RoomLoaderDesignProps) {
  const { t } = useTranslation();
  // Once in, stay in: `isShown` drops again during the exit, and the crowd
  // should bloom outwards from where it settled.
  const hasEntered = isShown || isExiting;
  const isDone = step >= stepLabels.length;
  const activeIndex = Math.min(step, stepLabels.length - 1);

  return (
    <div
      className={`${styles.stage} ${hasEntered ? styles.entered : ""} ${isExiting ? styles.exiting : ""}`}
    >
      <div className={styles.bloom} aria-hidden>
        <div className={styles.rotor}>
          <ConstellationSky hasEntered={hasEntered} />
        </div>
      </div>

      <div className={styles.copy}>
        <h2 className={styles.title}>
          <Translation
            i18nKey="shared:feedback.roomLoader.title"
            components={{ em: <em /> }}
          />
        </h2>

        <div className={styles.status} aria-hidden>
          <div className={styles.labels}>
            {stepLabels.map((stepLabel, stepIndex) => (
              <span
                key={stepLabel}
                className={`${styles.label} ${stepIndex === activeIndex ? styles.labelActive : ""} ${stepIndex < activeIndex ? styles.labelPast : ""}`}
              >
                {isDone && stepIndex === activeIndex ? (
                  <FiCheck className={styles.labelCheck} />
                ) : null}
                {stepLabel}
              </span>
            ))}
          </div>
          <div className={styles.pips}>
            {stepLabels.map((stepLabel, stepIndex) => (
              <span
                key={stepLabel}
                className={`${styles.pip} ${stepIndex < step ? styles.pipDone : ""} ${stepIndex === step && hasEntered ? styles.pipActive : ""}`}
              />
            ))}
          </div>
        </div>

        <p
          className={`${styles.caption} ${isDone ? styles.captionShown : ""}`}
          aria-hidden
        >
          {t("shared:feedback.roomLoader.caption")}
        </p>
      </div>
    </div>
  );
}

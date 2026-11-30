import { FiCheck } from "react-icons/fi";
import { useTablistKeys } from "../../shared/components/ui";
import { useTranslation } from "../../shared/i18n/useTranslation";
import { SUBMIT_STEPS, type StepKeyDef } from "./cinemaSubmit.data";
import styles from "./CinemaSubmitPage.module.css";

interface StepperProps {
  /** Steps to render; defaults to the five demo steps. */
  steps?: StepKeyDef[];
  step: number;
  /** Highest step reached: steps up to here are clickable. */
  reached: number;
  onGo: (n: number) => void;
}

/** Five-stage progress stepper. Done steps get a jade tick and jump back;
 * future steps are disabled until reached. */
export function CinemaSubmitStepper({
  steps = SUBMIT_STEPS,
  step,
  reached,
  onGo,
}: StepperProps) {
  const { t } = useTranslation();
  // APG tablist keys, skipping steps the member has not reached yet: arrowing
  // onto a disabled step would park focus somewhere that cannot be activated.
  const { tabProps } = useTablistKeys(
    steps.length,
    onGo,
    (index) => index <= reached,
  );
  const currentStep = steps[step];
  return (
    <>
      <div
        className={styles.stepper}
        role="tablist"
        aria-label={t("cinema:submit.stepper.ariaLabel")}
      >
        {steps.map((s, i) => {
          const active = i === step;
          const done = i < step;
          const reachable = i <= reached;
          return (
            <button
              key={s.labelKey}
              type="button"
              role="tab"
              aria-selected={active}
              disabled={!reachable}
              {...tabProps(i, active)}
              onClick={() => reachable && onGo(i)}
              className={[
                styles.step,
                active && styles.stepActive,
                done && styles.stepDone,
              ]
                .filter(Boolean)
                .join(" ")}
            >
              <span className={styles.stepNum}>
                {done ? <FiCheck size={14} aria-hidden /> : i + 1}
              </span>
              <span className={styles.stepText}>
                <span className={styles.stepLabel}>{t(s.labelKey)}</span>
                <span className={styles.stepSub}>{t(s.subKey)}</span>
              </span>
            </button>
          );
        })}
      </div>
      {/* Phone only: the current step's name under the numbers-only strip.
          Hidden from assistive tech, which reads it from the selected tab. */}
      {currentStep && (
        <p className={styles.stepCurrent} aria-hidden>
          <span className={styles.stepCurrentLabel}>
            {t(currentStep.labelKey)}
          </span>
          <span className={styles.stepCurrentSub}>{t(currentStep.subKey)}</span>
        </p>
      )}
    </>
  );
}

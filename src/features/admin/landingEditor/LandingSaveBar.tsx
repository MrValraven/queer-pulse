import { useCallback, useId, useRef } from "react";
import { AnimatePresence, m } from "motion/react";
import { FiAlertCircle, FiAlertTriangle } from "react-icons/fi";
import { useMotionPrefs } from "../../../app/providers/motionPrefs";
import { Button, Collapse } from "../../../shared/components/ui";
import { RollingNumber } from "../../../shared/components/ui/RollingNumber";
import { useFormat } from "../../../shared/i18n/format";
import { Translation } from "../../../shared/i18n/Translation";
import { useTranslation } from "../../../shared/i18n/useTranslation";
import type { LandingSaveFailure } from "./useLandingSave";
import styles from "./LandingSaveBar.module.css";

export interface LandingSaveBarProps {
  dirtyCount: number;
  isSaving: boolean;
  /** Required fields still empty; Save then explains what to fill in. */
  blockedRequiredCount: number;
  /** Fields over their length limit; Save then explains what to shorten. */
  blockedTooLongCount: number;
  failures: LandingSaveFailure[];
  onDiscard: () => void;
  onSave: () => void;
  /** Save pressed while a field blocks it: the page shows the first slot
   *  that needs fixing. */
  onBlockedSave?: () => void;
  /** The bar's rendered height while it shows, 0 once it has gone, so the
   *  workspace can keep room for it under the rail and the preview. */
  onHeightChange?: (height: number) => void;
}

/** Reports an element's border-box height while it is mounted, then 0. */
function useHeightReport(onHeightChange?: (height: number) => void) {
  const observerRef = useRef<ResizeObserver | null>(null);
  return useCallback(
    (element: HTMLDivElement | null) => {
      observerRef.current?.disconnect();
      observerRef.current = null;
      if (!onHeightChange) return;
      if (!element) {
        onHeightChange(0);
        return;
      }
      onHeightChange(element.offsetHeight);
      if (typeof ResizeObserver === "undefined") return;
      const observer = new ResizeObserver(() =>
        onHeightChange(element.offsetHeight),
      );
      observer.observe(element);
      observerRef.current = observer;
    },
    [onHeightChange],
  );
}

const BAR_EASE = [0.22, 0.68, 0.16, 1] as const;

/**
 * The workspace's save bar: sticky at the bottom of the editor while any slot
 * has unsaved changes. It slides up as the first edit lands and away once
 * everything is saved or discarded.
 */
export function LandingSaveBar(props: LandingSaveBarProps) {
  const { reducedMotion } = useMotionPrefs();
  const offsetY = reducedMotion ? 0 : 12;
  const reportHeight = useHeightReport(props.onHeightChange);
  return (
    <AnimatePresence initial={false}>
      {props.dirtyCount > 0 && (
        <m.div
          key="landing-save-bar"
          ref={reportHeight}
          className={styles.bar}
          initial={{ opacity: 0, y: offsetY }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: offsetY }}
          transition={{ duration: reducedMotion ? 0.12 : 0.26, ease: BAR_EASE }}
        >
          <LandingSaveBarPanel {...props} />
        </m.div>
      )}
    </AnimatePresence>
  );
}

function LandingSaveBarPanel({
  dirtyCount,
  isSaving,
  blockedRequiredCount,
  blockedTooLongCount,
  failures,
  onDiscard,
  onSave,
  onBlockedSave,
}: LandingSaveBarProps) {
  const { t } = useTranslation();
  const format = useFormat();
  const blockedNoteId = useId();
  const isBlocked = blockedRequiredCount + blockedTooLongCount > 0;
  const isSaveInert = isBlocked || isSaving;
  const onSaveClick = isSaving ? undefined : isBlocked ? onBlockedSave : onSave;

  return (
    <div
      role="region"
      aria-label={t("admin:landing.saveBar.aria")}
      className={styles.panel}
    >
      <LandingSaveFailures failures={failures} />
      <div className={styles.row}>
        <div className={styles.status}>
          <span
            className={isSaving ? styles.dotSaving : styles.dot}
            aria-hidden
          />
          <div className={styles.statusText}>
            <p className={styles.count}>
              <Translation
                i18nKey="admin:landing.saveBar.count"
                values={{ count: dirtyCount }}
                slots={{
                  count: (
                    <RollingNumber
                      value={format.number(dirtyCount)}
                      numericValue={dirtyCount}
                    />
                  ),
                }}
              />
            </p>
            <Collapse isOpen={isBlocked}>
              <div id={blockedNoteId}>
                <Collapse isOpen={blockedRequiredCount > 0}>
                  <p className={styles.blocked}>
                    <FiAlertCircle aria-hidden className={styles.blockedIcon} />
                    {t("admin:landing.saveBar.blocked", {
                      count: blockedRequiredCount,
                    })}
                  </p>
                </Collapse>
                <Collapse isOpen={blockedTooLongCount > 0}>
                  <p className={styles.blocked}>
                    <FiAlertCircle aria-hidden className={styles.blockedIcon} />
                    {t("admin:landing.saveBar.blockedTooLong", {
                      count: blockedTooLongCount,
                    })}
                  </p>
                </Collapse>
              </div>
            </Collapse>
          </div>
        </div>
        <div className={styles.actions}>
          <Button variant="ghost" onClick={onDiscard} disabled={isSaving}>
            {t("admin:landing.saveBar.discard")}
          </Button>
          <Button
            variant="primary"
            className={styles.saveButton}
            // Stays focusable while inert, so a keyboard user can still reach
            // it and hear why it will not save yet.
            aria-disabled={isSaveInert || undefined}
            aria-busy={isSaving || undefined}
            aria-describedby={isBlocked ? blockedNoteId : undefined}
            onClick={onSaveClick}
          >
            {isSaving
              ? t("admin:landing.saveBar.saving")
              : t("admin:landing.saveBar.save")}
          </Button>
        </div>
      </div>
    </div>
  );
}

/** The slots the last save left unsaved, each with a line naming the reason. */
function LandingSaveFailures({ failures }: { failures: LandingSaveFailure[] }) {
  const { t } = useTranslation();
  return (
    <Collapse isOpen={failures.length > 0}>
      <div role="alert" className={styles.failures}>
        <p className={styles.failuresTitle}>
          <FiAlertTriangle aria-hidden className={styles.failuresIcon} />
          {t("admin:landing.saveBar.failed", { count: failures.length })}
        </p>
        <ul className={styles.failureList}>
          {failures.map((failure) => (
            <li key={failure.featureId} className={styles.failureLine}>
              {t("admin:landing.saveBar.failureLine", {
                name: failure.name,
                reason: failure.reasonText,
              })}
            </li>
          ))}
        </ul>
      </div>
    </Collapse>
  );
}

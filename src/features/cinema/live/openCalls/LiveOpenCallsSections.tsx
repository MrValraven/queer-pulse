import { Translation } from "../../../../shared/i18n/Translation";
import { useTranslation } from "../../../../shared/i18n/useTranslation";
import { SkeletonBlock } from "../../../../shared/components/ui";
import { CommissionCard } from "../../CinemaOpenCallsBody";
import type { Commission } from "../../openCalls.data";
import sharedStyles from "../../CinemaOpenCalls.module.css";
import styles from "./LiveOpenCalls.module.css";

const HOW_STEP_NUMBERS = ["01", "02", "03"] as const;
const SKELETON_CARD_COUNT = 2;

interface LiveOpenCallsListProps {
  calls: Commission[];
  /** Catalog key of the section heading. */
  titleKey: string;
  /** The heading is followed by "N open". Set on the open list only. */
  shouldShowOpenCount?: boolean;
}

/** One section of open call cards under a heading. */
export function LiveOpenCallsList({
  calls,
  titleKey,
  shouldShowOpenCount = false,
}: LiveOpenCallsListProps) {
  const { t } = useTranslation();
  return (
    <div className={sharedStyles.section}>
      <div className={sharedStyles.secHead}>
        <h2>
          <Translation i18nKey={titleKey} components={{ em: <em /> }} />
        </h2>
        {shouldShowOpenCount ? (
          <span className={sharedStyles.count}>
            {t("cinema:openCalls.body.openCount", { count: calls.length })}
          </span>
        ) : null}
      </div>
      {calls.map((call) => (
        <CommissionCard key={call.id} call={call} />
      ))}
    </div>
  );
}

/** The three steps of a call, in the shared "how it works" band. */
export function LiveOpenCallsHow() {
  const { t } = useTranslation();
  return (
    <section className={sharedStyles.how}>
      <div className={`wrap ${sharedStyles.howInner}`}>
        <h2>
          <Translation
            i18nKey="cinema:live.openCalls.how.title"
            components={{ em: <em /> }}
          />
        </h2>
        <div className={`${sharedStyles.howSteps} ${styles.howStepsThree}`}>
          {HOW_STEP_NUMBERS.map((stepNumber, index) => (
            <div key={stepNumber} className={sharedStyles.hwStep}>
              <div className={sharedStyles.hwNum}>
                <em>{stepNumber}</em>
              </div>
              <div className={sharedStyles.hwTitle}>
                {t(`cinema:live.openCalls.how.step${index + 1}.title`)}
              </div>
              <div className={sharedStyles.hwBody}>
                {t(`cinema:live.openCalls.how.step${index + 1}.body`)}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/** Placeholder shaped like the open list while the first read is in flight. */
export function LiveOpenCallsSkeleton() {
  return (
    <div aria-hidden>
      <SkeletonBlock className={styles.skeletonHead} />
      <div className={styles.skeletonList}>
        {Array.from({ length: SKELETON_CARD_COUNT }, (_, index) => (
          <SkeletonBlock key={index} className={styles.skeletonCard} />
        ))}
      </div>
    </div>
  );
}

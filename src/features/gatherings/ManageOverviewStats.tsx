import { useState } from "react";
import {
  FadeIn,
  LoadErrorState,
  SkeletonBlock,
} from "../../shared/components/ui";
import { causeErrorKey } from "../../shared/api/causeErrorKey";
import { useTranslation } from "../../shared/i18n/useTranslation";
import type { OverviewStats } from "./manageGatheringState";
import styles from "./ManageGatheringPage.module.css";

type StatChipId = "going" | "waitlist" | "spotsLeft";

const STAT_LABEL_KEYS = {
  going: "gatherings:manage.overview.stat.going",
  waitlist: "gatherings:manage.overview.stat.waitlist",
  spotsLeft: "gatherings:manage.overview.stat.spotsLeft",
} satisfies Record<StatChipId, string>;

/** The chips an event shows: going alone when it has no spots to count. */
function chipIdsFor(isUncapped: boolean): StatChipId[] {
  return isUncapped ? ["going"] : ["going", "waitlist", "spotsLeft"];
}

/**
 * The overview's going, waitlist and spots-left chips. While the roster read
 * runs each chip holds a placeholder the height of its number, so nothing
 * jumps when the counts land; a refused read gives way to a panel naming why
 * the counts are missing, with a retry that reads the roster again.
 */
export function OverviewStatChips({ stats }: { stats: OverviewStats }) {
  const { t } = useTranslation();
  // Counts that land after a wait (placeholders or a failed read) fade in;
  // counts known on mount (the demo's, or a cached roster) render as they
  // always did.
  const [hasWaitedForCounts] = useState(stats.status !== "counted");

  if (stats.status === "failed") {
    const cause = causeErrorKey(stats.error);
    return (
      <FadeIn className={styles.statsError}>
        <LoadErrorState
          compact
          title={t("gatherings:manage.overview.statsLoadError")}
          description={t(cause.key, cause.values)}
          isRetrying={stats.isRetrying}
          onRetry={stats.onRetry}
        />
      </FadeIn>
    );
  }

  if (stats.status === "loading") {
    return (
      <div className={styles.statsRow} aria-busy="true">
        {chipIdsFor(stats.isUncapped).map((chipId) => (
          <div className={styles.statChip} key={chipId}>
            <div className={styles.scN}>
              <SkeletonBlock className={styles.statSkeleton} />
            </div>
            <div className={styles.scL}>{t(STAT_LABEL_KEYS[chipId])}</div>
          </div>
        ))}
      </div>
    );
  }

  // Keyed by a stable id: the labels are translated text, which reads "" for
  // every chip until the catalog loads.
  const { counts } = stats;
  const countByChip: Record<StatChipId, number | null> = {
    going: counts.going,
    waitlist: counts.waitlist,
    spotsLeft: counts.spotsLeft,
  };
  const chips = chipIdsFor(counts.spotsLeft === null).map((chipId) => (
    <div className={styles.statChip} key={chipId}>
      <div className={styles.scN}>{countByChip[chipId]}</div>
      <div className={styles.scL}>{t(STAT_LABEL_KEYS[chipId])}</div>
    </div>
  ));
  return hasWaitedForCounts ? (
    <FadeIn className={styles.statsRow}>{chips}</FadeIn>
  ) : (
    <div className={styles.statsRow}>{chips}</div>
  );
}

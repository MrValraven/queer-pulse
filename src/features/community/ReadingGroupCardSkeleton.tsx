import { SkeletonBlock, SkeletonLine } from "../../shared/components/ui";
import styles from "./ReadingGroupsPage.module.css";

/** The placeholder a directory card shows while its first page loads. */
export function ReadingGroupCardSkeleton() {
  return (
    <article className={styles.gc} aria-hidden>
      <div className={styles.gcBook}>
        <SkeletonBlock className={styles.gcSkeletonCover} />
        <div style={{ flex: 1 }}>
          <SkeletonLine width="80%" height={17} />
          <SkeletonLine width="50%" height={13} style={{ marginTop: 8 }} />
          <SkeletonBlock className={styles.gcSkeletonChip} />
        </div>
      </div>
      <div className={styles.gcBody}>
        <SkeletonLine width="60%" height={18} />
        <SkeletonLine width="100%" height={13} />
        <SkeletonLine width="85%" height={13} />
      </div>
      <div className={styles.gcFoot}>
        <SkeletonLine width={80} height={14} />
        <SkeletonLine width={110} height={14} />
      </div>
    </article>
  );
}

import type { ReactNode } from "react";
import { useTranslation } from "../../../../shared/i18n/useTranslation";
import { ShowcaseFrame } from "../shared/ShowcaseFrame";
import type { CommunitiesSafetyPointEntry } from "./communitiesSafety.data";
import styles from "./CommunitiesSafetyPoint.module.css";

/**
 * One trust point of "Kept in your people's hands": its icon, title and
 * sentence, then the proof in a recessed well at the foot of the card. Four
 * of these sit in a 2x2 list; on wide screens each row of two shares its
 * row tracks, so the titles, the sentences and the wells line up.
 */
export function CommunitiesSafetyPoint({
  point,
  children,
}: {
  point: CommunitiesSafetyPointEntry;
  children: ReactNode;
}) {
  const { t } = useTranslation();
  const { titleKey, bodyKey, frameKey, Icon } = point;
  return (
    <li className={styles.card}>
      <span className={styles.icon}>
        <Icon aria-hidden />
      </span>
      <h3 className={styles.title}>{t(titleKey)}</h3>
      <p className={styles.body}>{t(bodyKey)}</p>
      <div className={styles.well}>
        <ShowcaseFrame label={t(frameKey)} className={styles.proofFrame}>
          <div className={styles.proofStage}>{children}</div>
        </ShowcaseFrame>
      </div>
    </li>
  );
}

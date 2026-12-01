import type { ReactNode } from "react";
import { useTranslation } from "../../../../shared/i18n/useTranslation";
import type { AudiencePoint } from "../shared/audiences.data";
import styles from "./BusinessesSafetyPoint.module.css";

/**
 * One trust point of "Safe by design": its icon, title and sentence, then
 * the proof in a recessed well at the foot of the card. Two of these sit in
 * one list; on wide screens they share row tracks, so the titles, the
 * sentences and the wells line up across both cards.
 */
export function BusinessesSafetyPoint({
  point,
  children,
}: {
  point: AudiencePoint;
  children: ReactNode;
}) {
  const { t } = useTranslation();
  const { titleKey, bodyKey, Icon } = point;
  return (
    <li className={styles.card}>
      <span className={styles.icon}>
        <Icon aria-hidden />
      </span>
      <h3 className={styles.title}>{t(titleKey)}</h3>
      <p className={styles.body}>{t(bodyKey)}</p>
      <div className={styles.well}>{children}</div>
    </li>
  );
}

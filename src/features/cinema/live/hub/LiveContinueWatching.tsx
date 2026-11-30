import { Link } from "react-router-dom";
import { FiPlay } from "react-icons/fi";
import { SectionHead } from "../../../../shared/components/ui";
import { Translation } from "../../../../shared/i18n/Translation";
import { useTranslation } from "../../../../shared/i18n/useTranslation";
import { PosterSlot, SplitTitle } from "../../CinemaAtoms";
import type { ContinueView } from "../../CinemaShortsShelves";
import pageStyles from "../../CinemaPage.module.css";
import styles from "./LiveContinueWatching.module.css";

/** Pick-up-where-you-left-off rail for the plum hub page. The shared rail
 *  paints cream-page ink, which disappears on plum, so this dark variant uses
 *  the cream tokens. Hidden when nothing is in progress. */
export function LiveContinueWatching({
  items,
  linkTo,
}: {
  items: ContinueView[];
  linkTo: string;
}) {
  const { t } = useTranslation();
  if (items.length === 0) return null;

  return (
    <div>
      <SectionHead
        dark
        className={`${pageStyles.cinemaSectionHead} ${styles.head}`}
        title={
          <Translation
            i18nKey="cinema:shorts.shelf.continueWatching.title"
            components={{ em: <em /> }}
          />
        }
        subtitle={t("cinema:shorts.shelf.continueWatching.sub")}
        linkTo={linkTo}
        linkLabel={t("cinema:shorts.shelf.continueWatching.cta")}
      />
      <div className={styles.rail}>
        {items.map((item) => (
          <Link key={item.key} to={item.to} className={styles.card}>
            <div className={styles.poster}>
              <PosterSlot
                tint={item.tint}
                src={item.image}
                radius={12}
                isGlyphHidden
              />
              <div className={styles.play}>
                <span>
                  <FiPlay aria-hidden />
                </span>
              </div>
              <div
                className={styles.bar}
                role="progressbar"
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={item.percent}
                aria-label={item.leftLabel}
              >
                <i style={{ width: `${item.percent}%` }} />
              </div>
            </div>
            <div className={styles.title}>
              <SplitTitle
                pre={item.title.pre}
                em={item.title.em}
                post={item.title.post}
              />
            </div>
            <div className={styles.left}>{item.leftLabel}</div>
          </Link>
        ))}
      </div>
    </div>
  );
}

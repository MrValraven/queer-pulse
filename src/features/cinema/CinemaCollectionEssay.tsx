import { Button } from "../../shared/components/ui";
import { useTranslation } from "../../shared/i18n/useTranslation";
import type { CollectionDetail } from "./cinemaCollection.data";
import styles from "./CinemaCollectionPage.module.css";
import { routes } from "../../app/routeMap";

/** Curator essay column + a "Collection details" sidebar card with actions.
 *  With no detail rows and a single action there is no card: the button sits
 *  under the essay on its own. */
export function CinemaCollectionEssay({
  data,
  startWatchingTo = routes.cinemaWatch,
  isSaveShown = true,
}: {
  data: CollectionDetail;
  /** null hides the start button. */
  startWatchingTo?: string | null;
  isSaveShown?: boolean;
}) {
  const { t } = useTranslation();
  const isStartShown = startWatchingTo !== null;
  const hasDetailsPanel =
    data.details.length > 0 || data.detailsNote !== "" || isSaveShown;
  return (
    <section className={styles.essay}>
      <div
        className={[
          "wrap",
          styles.essayInner,
          !hasDetailsPanel && styles.essayInnerSolo,
        ]
          .filter(Boolean)
          .join(" ")}
      >
        <div>
          {data.essayIntro !== "" && (
            <p className={styles.intro}>{data.essayIntro}</p>
          )}
          {data.essayBody.length > 0 && (
            <div className={styles.body}>
              {data.essayBody.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>
          )}
          {!hasDetailsPanel && startWatchingTo !== null && (
            <div className={styles.essayAction}>
              <Button to={startWatchingTo}>
                {t("cinema:collection.details.startWatchingCta")}
              </Button>
            </div>
          )}
        </div>

        {hasDetailsPanel && (
          <aside className={styles.detailsCard}>
            <div className={styles.detailsHead}>
              {t("cinema:collection.details.heading")}
            </div>
            {data.details.map((row) => (
              <div key={row.k} className={styles.detailsRow}>
                <span className={styles.detailsK}>{row.k}</span>
                <span className={styles.detailsV}>{row.v}</span>
              </div>
            ))}
            {data.detailsNote !== "" && (
              <p className={styles.detailsNote}>{data.detailsNote}</p>
            )}
            <div className={styles.detailsActions}>
              {isStartShown && (
                <Button to={startWatchingTo} className={styles.wideBtn}>
                  {t("cinema:collection.details.startWatchingCta")}
                </Button>
              )}
              {isSaveShown && (
                <Button variant="ghost" className={styles.wideBtn}>
                  {t("cinema:collection.details.saveCta")}
                </Button>
              )}
            </div>
          </aside>
        )}
      </div>
    </section>
  );
}

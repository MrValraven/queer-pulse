import { useMemo } from "react";
import { FiArrowRight } from "react-icons/fi";
import { routes } from "../../../app/routeMap";
import { Button, FadeIn, Outro } from "../../../shared/components/ui";
import { RollingNumber } from "../../../shared/components/ui/RollingNumber";
import { useFormat } from "../../../shared/i18n/format";
import { Translation } from "../../../shared/i18n/Translation";
import { useTranslation } from "../../../shared/i18n/useTranslation";
import { PageMeta } from "../../../shared/seo";
import type { CinemaLabelContext } from "../api/cinema.adapters";
import { toCollectionCardView } from "../api/cinemaListings.adapters";
import { useCinemaCollections } from "../api/useCinemaCollections";
import {
  CollectionCard,
  CollectionsHeader,
  CollectionsSkeleton,
  FeaturedCollection,
} from "../CinemaCollectionsSections";
import type { CollectionsHeaderContent } from "../cinemaCollections.data";
import { CinemaShell } from "../CinemaShell";
import styles from "../CinemaCollectionsPage.module.css";
import { CinemaQueryState } from "./CinemaQueryState";

/** The collections index in live mode: the first collection featured, the rest
 * in a grid, each card linking to its collection page. No filter chips and no
 * propose-a-collection council flow. */
export function LiveCinemaCollectionsPage() {
  const { t, language } = useTranslation();
  const fmt = useFormat();
  const labels = useMemo<CinemaLabelContext>(
    () => ({ t, language, fmt }),
    [t, language, fmt],
  );
  const query = useCinemaCollections();

  const header: CollectionsHeaderContent = {
    eyebrow: t("cinema:live.collections.header.eyebrow"),
    titlePre: t("cinema:live.collections.header.titlePre"),
    titleEm: t("cinema:live.collections.header.titleEm"),
    sub: t("cinema:live.collections.header.sub"),
  };

  return (
    <CinemaShell>
      <PageMeta
        title={t("cinema:live.collections.metaTitle")}
        description={t("cinema:live.collections.metaDescription")}
        noIndex
      />
      <CollectionsHeader content={header} />

      <section className={styles.body}>
        <div className="wrap">
          <CinemaQueryState
            query={query}
            skeleton={<CollectionsSkeleton />}
            errorTitleKey="cinema:live.collections.errorTitle"
          >
            {(cards) => {
              const views = cards.map((card, index) =>
                toCollectionCardView(card, index, labels),
              );
              const [featured, ...rest] = views;
              return (
                <>
                  <div className={styles.sortBar}>
                    <span
                      className={styles.sbRight}
                      aria-live="polite"
                      aria-atomic="true"
                    >
                      <Translation
                        i18nKey="cinema:live.collections.summary"
                        values={{ count: views.length }}
                        slots={{
                          count: (
                            <RollingNumber
                              value={fmt.number(views.length)}
                              numericValue={views.length}
                            />
                          ),
                        }}
                      />
                    </span>
                  </div>
                  {featured ? (
                    <>
                      <FadeIn>
                        <FeaturedCollection c={featured} />
                      </FadeIn>
                      <div className={styles.grid}>
                        {rest.map((view, index) => (
                          <FadeIn
                            key={view.slug}
                            delay={Math.min(index + 1, 8) * 60}
                          >
                            <CollectionCard c={view} />
                          </FadeIn>
                        ))}
                      </div>
                    </>
                  ) : (
                    <div className={styles.empty}>
                      <div className={styles.liveEmpty}>
                        <p className={styles.liveEmptyTitle}>
                          {t("cinema:live.collections.empty.title")}
                        </p>
                        <p className={styles.liveEmptyBody}>
                          {t("cinema:live.collections.empty.body")}
                        </p>
                      </div>
                    </div>
                  )}
                </>
              );
            }}
          </CinemaQueryState>
        </div>
      </section>

      <Outro
        title={
          <Translation
            i18nKey="cinema:live.collections.outro.title"
            components={{ em: <em /> }}
          />
        }
        sub={t("cinema:live.collections.outro.sub")}
      >
        <Button size="lg" to={routes.cinemaBrowse}>
          {t("cinema:live.collections.outro.cta")} <FiArrowRight aria-hidden />
        </Button>
      </Outro>
    </CinemaShell>
  );
}

import { useMemo } from "react";
import { Link, useParams } from "react-router-dom";
import { FiArrowLeft, FiArrowRight } from "react-icons/fi";
import { routes } from "../../../app/routeMap";
import { Button, Outro, SkeletonLine } from "../../../shared/components/ui";
import { useFormat } from "../../../shared/i18n/format";
import { Translation } from "../../../shared/i18n/Translation";
import { useTranslation } from "../../../shared/i18n/useTranslation";
import { PageMeta } from "../../../shared/seo";
import type { CinemaLabelContext } from "../api/cinema.adapters";
import { toCollectionDetail } from "../api/cinemaListings.adapters";
import { isCinemaNotFound } from "../api/cinemaQueryKeys";
import { useCinemaCollection } from "../api/useCinemaCollections";
import { CinemaCollectionEssay } from "../CinemaCollectionEssay";
import { CinemaCollectionFilms } from "../CinemaCollectionFilms";
import { CinemaCollectionHeader } from "../CinemaCollectionHeader";
import type { CollectionDetail } from "../cinemaCollection.data";
import { CinemaShell } from "../CinemaShell";
import styles from "../CinemaCollectionPage.module.css";
import { CinemaQueryState } from "./CinemaQueryState";

/** Sticky rail: who curated the collection, and the way back to the index. */
export function LiveCollectionAside({ data }: { data: CollectionDetail }) {
  const { t } = useTranslation();
  return (
    <aside className={styles.aside}>
      {data.curators.length > 0 && (
        <div className={styles.asideCard}>
          <div className={styles.asideHead}>
            {t("cinema:live.collection.aside.curatorsTitle")}
          </div>
          <div className={styles.related}>
            {data.curators.map((curator, index) => {
              const curatorKey = curator.href ?? `${curator.name}-${index}`;
              const content = (
                <>
                  <div className={styles.rcAv} aria-hidden>
                    {curator.initials}
                  </div>
                  <div>
                    <div className={styles.rcTitle}>{curator.name}</div>
                    <div className={styles.rcBy}>{curator.role}</div>
                  </div>
                </>
              );
              return curator.href ? (
                <Link key={curatorKey} to={curator.href} className={styles.rc}>
                  {content}
                </Link>
              ) : (
                <div key={curatorKey} className={styles.rc}>
                  {content}
                </div>
              );
            })}
          </div>
        </div>
      )}

      <div className={styles.asideCard}>
        <Button
          variant="ghost"
          to={routes.cinemaCollections}
          className={styles.wideBtn}
        >
          {t("cinema:live.collection.aside.allCollectionsCta")}
        </Button>
      </div>
    </aside>
  );
}

function collapseSpaces(text: string): string {
  return text.replace(/\s+/g, " ").trim();
}

function CollectionSkeleton() {
  return (
    <section className={styles.bodySection} aria-hidden>
      <div className={`wrap ${styles.skeletonStack}`}>
        <SkeletonLine width="45%" height={34} />
        <SkeletonLine width="100%" height={16} />
        <SkeletonLine width="85%" height={16} />
        <SkeletonLine width="100%" height={220} />
      </div>
    </section>
  );
}

function CollectionNotFound() {
  const { t } = useTranslation();
  return (
    <section className={styles.notFound}>
      <div className="wrap">
        <div className="eb">{t("cinema:collection.notFound.eyebrow")}</div>
        <h1>
          <Translation
            i18nKey="cinema:collection.notFound.title"
            components={{ em: <em /> }}
          />
        </h1>
        <p>{t("cinema:collection.notFound.body")}</p>
        <Button to={routes.cinemaBrowse}>
          {t("cinema:collection.notFound.browseCta")}
        </Button>
      </div>
    </section>
  );
}

/** One collection in live mode: the curators' essay, the films in their order
 * with each curator's note, and no prices or progress card. */
export function LiveCinemaCollectionPage() {
  const { slug } = useParams();
  const { t, language } = useTranslation();
  const fmt = useFormat();
  const labels = useMemo<CinemaLabelContext>(
    () => ({ t, language, fmt }),
    [t, language, fmt],
  );
  const query = useCinemaCollection(slug);

  if (query.isError && isCinemaNotFound(query.error)) {
    return (
      <CinemaShell>
        <PageMeta title={t("cinema:collection.notFound.eyebrow")} noIndex />
        <CollectionNotFound />
      </CinemaShell>
    );
  }

  return (
    <CinemaShell>
      <CinemaQueryState
        query={query}
        skeleton={<CollectionSkeleton />}
        errorTitleKey="cinema:live.collection.errorTitle"
      >
        {(collection) => {
          const detail = toCollectionDetail(collection, labels);
          // The tagline and the essay's first paragraph can be the same
          // sentence; the header eyebrow then falls back to the short
          // collection label so the description appears once, as the lede.
          const isTaglineRepeated =
            typeof detail.essayIntro === "string" &&
            detail.essayIntro !== "" &&
            collapseSpaces(detail.tagLine) ===
              collapseSpaces(detail.essayIntro);
          const data = isTaglineRepeated
            ? {
                ...detail,
                tagLine: t(
                  collection.isShortsShelf
                    ? "cinema:live.collections.shelfTag"
                    : "cinema:live.collections.tag",
                ),
              }
            : detail;
          const startWatchingTo = data.films[0]?.watchTo ?? null;
          return (
            <>
              <PageMeta title={collection.title} noIndex />
              <CinemaCollectionHeader data={data} />
              <CinemaCollectionEssay
                data={data}
                startWatchingTo={startWatchingTo}
                isSaveShown={false}
              />

              <section className={styles.bodySection}>
                <div className="wrap">
                  <div className={styles.bodyInner}>
                    <CinemaCollectionFilms data={data} />
                    <LiveCollectionAside data={data} />
                  </div>
                </div>
              </section>

              <Outro
                title={
                  <Translation
                    i18nKey="cinema:live.collection.outro.title"
                    components={{ em: <em /> }}
                  />
                }
                sub={t("cinema:live.collection.outro.sub")}
              >
                <Button size="lg" to={routes.cinemaBrowse}>
                  {t("cinema:live.collection.outro.cta")}{" "}
                  <FiArrowRight aria-hidden />
                </Button>
              </Outro>

              <div className={styles.backRow}>
                <div className="wrap">
                  <Link to={routes.cinema} className={styles.back}>
                    <FiArrowLeft aria-hidden /> {t("cinema:collection.backCta")}
                  </Link>
                </div>
              </div>
            </>
          );
        }}
      </CinemaQueryState>
    </CinemaShell>
  );
}

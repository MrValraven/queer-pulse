import { useMemo } from "react";
import { useParams } from "react-router-dom";
import { FiArrowRight } from "react-icons/fi";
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
import { CinemaShell } from "../CinemaShell";
import styles from "../CinemaCollectionPage.module.css";
import { CinemaQueryState } from "./CinemaQueryState";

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
          // The header already names the curators and carries the film
          // count and runtime, so the essay keeps no details card of its own
          // and the page has no curator rail.
          const data = {
            ...detail,
            details: [],
            detailsNote: "",
            ...(isTaglineRepeated
              ? {
                  tagLine: t(
                    collection.isShortsShelf
                      ? "cinema:live.collections.shelfTag"
                      : "cinema:live.collections.tag",
                  ),
                }
              : {}),
          };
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
                  <div className={styles.bodySolo}>
                    <CinemaCollectionFilms data={data} />
                  </div>
                </div>
              </section>

              <Outro
                className={styles.outroRule}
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
            </>
          );
        }}
      </CinemaQueryState>
    </CinemaShell>
  );
}

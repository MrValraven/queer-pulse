import { useMemo } from "react";
import { Link, useParams } from "react-router-dom";
import { FiArrowLeft, FiArrowRight, FiChevronRight } from "react-icons/fi";
import { Button, FadeIn, Outro } from "../../../shared/components/ui";
import { useFormat } from "../../../shared/i18n/format";
import { Translation } from "../../../shared/i18n/Translation";
import { useTranslation } from "../../../shared/i18n/useTranslation";
import { PageMeta } from "../../../shared/seo";
import { routes } from "../../../app/routeMap";
import type { CinemaLabelContext } from "../api/cinema.adapters";
import { toCuratorProfile } from "../api/cinemaListings.adapters";
import { useCinemaCurator } from "../api/useCinemaPeople";
import styles from "../CinemaCuratorPage.module.css";
import { CinemaCuratorSkeleton } from "../CinemaCuratorSkeleton";
import { CinemaShell } from "../CinemaShell";
import { CuratorHero } from "../CuratorHero";
import { CuratorMain } from "../CuratorMain";
import { CinemaQueryState, type CinemaNotFoundCopy } from "./CinemaQueryState";
import { LiveCuratorAside } from "./people/LiveCuratorAside";

const NOT_FOUND_COPY: CinemaNotFoundCopy = {
  titleKey: "cinema:curator.notFound.title",
  bodyKey: "cinema:live.curator.notFound.description",
  ctaKey: "cinema:curator.notFound.backCta",
  to: routes.cinema,
};

/** A curator persona's Cinema page in live mode: weekly picks that link to film
 * pages, the collections they curate, and a link to the persona page. No
 * notebook, stats, focus chips or city; the API carries none of them. */
export function LiveCinemaCuratorPage() {
  const { handle } = useParams();
  const { t, language } = useTranslation();
  const fmt = useFormat();
  const labels = useMemo<CinemaLabelContext>(
    () => ({ t, language, fmt }),
    [t, language, fmt],
  );
  const query = useCinemaCurator(handle);

  return (
    <CinemaShell>
      <div className={styles.page}>
        <CinemaQueryState
          query={query}
          skeleton={<CinemaCuratorSkeleton />}
          errorTitleKey="cinema:live.curator.errorTitle"
          notFound={NOT_FOUND_COPY}
        >
          {(curator) => {
            const profile = toCuratorProfile(curator, labels);
            const fullName = `${profile.namePre}${profile.nameEm}`;
            const hasCollections = curator.collections.length > 0;
            // An empty adapter value falls back to the catalog line, so the
            // outro title always has a sub under it.
            const outroSub =
              profile.outroSub !== ""
                ? profile.outroSub
                : t("cinema:live.curator.outroSub");
            return (
              <>
                <PageMeta
                  title={t("cinema:live.curator.metaTitle", { name: fullName })}
                  noIndex
                />
                <section className={styles.crumb}>
                  <div className="wrap">
                    <div className={styles.crumbRow}>
                      <div className={styles.trail}>
                        <Link to={routes.cinema}>{t("cinema:brand.tag")}</Link>
                        <span className={styles.sep} aria-hidden>
                          <FiChevronRight />
                        </span>
                        <Link to={routes.cinemaCollections}>
                          {t("cinema:nav.collections")}
                        </Link>
                        <span className={styles.sep} aria-hidden>
                          <FiChevronRight />
                        </span>
                        <span className={styles.cur}>{fullName}</span>
                      </div>
                      <Link
                        to={routes.cinemaCollections}
                        className={styles.crumbBack}
                      >
                        <FiArrowLeft aria-hidden />{" "}
                        {t("cinema:live.curator.aside.collectionsCta")}
                      </Link>
                    </div>
                  </div>
                </section>

                {/* The persona link lives in the hero, right under the bio, so
                  the aside carries no second path to /p/<handle>. */}
                <CuratorHero curator={profile} />

                <section className={styles.body}>
                  <div className={`wrap ${styles.bodyGrid}`}>
                    <FadeIn>
                      <CuratorMain curator={profile} />
                    </FadeIn>
                    <FadeIn delay={120}>
                      <LiveCuratorAside />
                    </FadeIn>
                  </div>
                </section>

                <Outro
                  title={
                    <Translation
                      i18nKey="cinema:about.principles.p2.title"
                      components={{ em: <em /> }}
                    />
                  }
                  sub={outroSub}
                >
                  <Button
                    size="lg"
                    to={
                      hasCollections
                        ? profile.leadCollectionTo
                        : routes.cinemaBrowse
                    }
                  >
                    {hasCollections
                      ? t("cinema:curator.outro.openCollectionCta")
                      : t("cinema:collection.notFound.browseCta")}{" "}
                    <FiArrowRight aria-hidden />
                  </Button>
                </Outro>
              </>
            );
          }}
        </CinemaQueryState>
      </div>
    </CinemaShell>
  );
}

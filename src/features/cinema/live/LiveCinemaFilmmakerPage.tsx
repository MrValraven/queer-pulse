import { useMemo } from "react";
import { Link, useParams } from "react-router-dom";
import { FiArrowLeft, FiArrowRight, FiChevronRight } from "react-icons/fi";
import { Button, Outro, SkeletonLine } from "../../../shared/components/ui";
import { useFormat } from "../../../shared/i18n/format";
import { Translation } from "../../../shared/i18n/Translation";
import { useTranslation } from "../../../shared/i18n/useTranslation";
import { PageMeta } from "../../../shared/seo";
import { personaPath, routes } from "../../../app/routeMap";
import type { CinemaLabelContext } from "../api/cinema.adapters";
import { toFilmmakerProfile } from "../api/cinemaListings.adapters";
import { useCinemaFilmmaker } from "../api/useCinemaPeople";
import { cinemaSubmitPath } from "../cinemaPaths";
import { CinemaShell } from "../CinemaShell";
import styles from "../CinemaFilmmakerPage.module.css";
import liveStyles from "./cinemaLive.module.css";
import { FilmmakerHero } from "../FilmmakerHero";
import { FilmmakerMain } from "../FilmmakerMain";
import { CinemaQueryState, type CinemaNotFoundCopy } from "./CinemaQueryState";
import { LiveFilmmakerAside } from "./people/LiveFilmmakerAside";

const NOT_FOUND_COPY: CinemaNotFoundCopy = {
  titleKey: "cinema:filmmaker.notFound.title",
  bodyKey: "cinema:live.filmmaker.notFound.description",
  ctaKey: "cinema:curator.notFound.backCta",
  to: routes.cinema,
};

function FilmmakerSkeleton() {
  return (
    <section className={styles.body} aria-hidden>
      <div className={`wrap ${styles.bodyGrid}`}>
        <div className={`${styles.main} ${liveStyles.stack}`}>
          <SkeletonLine width="40%" height={32} />
          <SkeletonLine width="100%" height={18} />
          <SkeletonLine width="85%" height={18} />
          <SkeletonLine width="100%" height={220} />
        </div>
        <div className={liveStyles.stack}>
          <SkeletonLine width="100%" height={120} />
        </div>
      </div>
    </section>
  );
}

/** A filmmaker persona's Cinema page in live mode: the real filmography, a link
 * to the persona page, and no tips, earnings, festivals or events. */
export function LiveCinemaFilmmakerPage() {
  const { handle } = useParams();
  const { t, language } = useTranslation();
  const fmt = useFormat();
  const labels = useMemo<CinemaLabelContext>(
    () => ({ t, language, fmt }),
    [t, language, fmt],
  );
  const query = useCinemaFilmmaker(handle);

  return (
    <CinemaShell>
      <div className={styles.page}>
        <CinemaQueryState
          query={query}
          skeleton={<FilmmakerSkeleton />}
          errorTitleKey="cinema:live.filmmaker.errorTitle"
          notFound={NOT_FOUND_COPY}
        >
          {(filmmaker) => {
            const profile = toFilmmakerProfile(filmmaker, labels);
            const fullName = `${profile.namePre}${profile.nameEm}`;
            return (
              <>
                <PageMeta
                  title={t("cinema:live.filmmaker.metaTitle", {
                    name: fullName,
                  })}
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
                        <span className={styles.cur}>{fullName}</span>
                      </div>
                      <Link to={routes.cinema} className={styles.crumbBack}>
                        <FiArrowLeft aria-hidden />{" "}
                        {t("cinema:filmmaker.crumb.backCta")}
                      </Link>
                    </div>
                  </div>
                </section>

                {/* The persona button lives in `actions`, so the profile's own
                  link row is dropped to keep a single path to /p/<handle>. */}
                <FilmmakerHero
                  filmmaker={{ ...profile, links: [] }}
                  actions={
                    <Button
                      variant="ghost-dark"
                      to={personaPath(filmmaker.persona.handle)}
                    >
                      {t("cinema:live.people.personaPageCta")}
                    </Button>
                  }
                />

                <section className={styles.body}>
                  <div className={`wrap ${styles.bodyGrid}`}>
                    <FilmmakerMain filmmaker={profile} />
                    <LiveFilmmakerAside />
                  </div>
                </section>

                <Outro
                  title={
                    <Translation
                      i18nKey="cinema:live.filmmaker.outro.title"
                      components={{ em: <em /> }}
                    />
                  }
                  sub={t("cinema:live.filmmaker.outro.sub")}
                >
                  <Button size="lg" to={cinemaSubmitPath()}>
                    {t("cinema:live.filmmaker.outro.cta")}{" "}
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

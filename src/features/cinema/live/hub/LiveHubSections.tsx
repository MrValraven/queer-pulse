import { FiFilm } from "react-icons/fi";
import { routes } from "../../../../app/routeMap";
import {
  Button,
  EmptyState,
  SkeletonBlock,
  SkeletonLine,
} from "../../../../shared/components/ui";
import { useTranslation } from "../../../../shared/i18n/useTranslation";
import { CinemaCover } from "../../CinemaHero";
import { OpenCallsStrip } from "../../CinemaClosing";
import { cinemaFilmPath, cinemaFilmWatchPath } from "../../cinemaPaths";
import { toCoverView } from "../../api/cinema.adapters";
import type { CinemaHome } from "../../api/cinema.types";
import { useHubLabels, weekLabelOf } from "./hubLabels";
import styles from "../../CinemaPage.module.css";
import liveStyles from "../cinemaLive.module.css";

/** The cover film, linking to its watch page and its film page. */
export function LiveHubCover({ home }: { home: CinemaHome }) {
  const labels = useHubLabels();
  const { t, fmt } = labels;
  if (home.cover === null) return null;
  const { slug } = home.cover.title;
  const weekLabel = weekLabelOf(home.week, t, fmt);

  return (
    <CinemaCover
      view={toCoverView(home.cover, labels)}
      marks={[
        t("cinema:cover.nowShowing"),
        ...(weekLabel === null ? [] : [weekLabel]),
      ]}
      actions={
        <>
          <Button size="lg" to={cinemaFilmWatchPath(slug)}>
            {t("cinema:cover.watchNowCta")}
          </Button>
          <Button variant="ghost-dark" to={cinemaFilmPath(slug)}>
            {t("cinema:live.hub.filmPageCta")}
          </Button>
        </>
      }
    />
  );
}

/** Shown in the cover's place while no cover film is set. */
export function LiveHubNoProgramme() {
  const { t } = useTranslation();

  return (
    <div className={styles.sec}>
      <EmptyState
        icon={<FiFilm />}
        headingLevel={2}
        title={t("cinema:live.hub.noProgramme.title")}
        description={t("cinema:live.hub.noProgramme.body")}
        action={{
          label: t("cinema:live.hub.outro.cta"),
          to: routes.cinemaBrowse,
        }}
      />
    </div>
  );
}

export function LiveHubOpenCalls({ count }: { count: number }) {
  const { t } = useTranslation();

  return (
    <OpenCallsStrip
      count={count}
      body={t("cinema:live.hub.openCalls.body", { count })}
    />
  );
}

const SKELETON_FILM_COUNT = 4;

/** Stands in for the mast and the programme row while the hub loads. */
export function LiveHubSkeleton() {
  return (
    <section className={styles.body} aria-hidden>
      <div className="wrap">
        <SkeletonLine width="40%" height={44} />
        <div className={styles.prog}>
          {Array.from({ length: SKELETON_FILM_COUNT }).map((_, index) => (
            <div key={index} className={styles.film}>
              <div className={styles.poster}>
                <SkeletonBlock className={liveStyles.skeletonPoster} />
              </div>
              <SkeletonLine width="45%" height={11} />
              <SkeletonLine width="80%" height={18} />
              <SkeletonLine width="65%" height={12} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

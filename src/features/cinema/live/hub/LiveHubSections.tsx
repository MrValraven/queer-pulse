import { FiFilm } from "react-icons/fi";
import { routes } from "../../../../app/routeMap";
import {
  Button,
  SkeletonBlock,
  SkeletonLine,
} from "../../../../shared/components/ui";
import { useTranslation } from "../../../../shared/i18n/useTranslation";
import { CinemaCover } from "../../CinemaHero";
import { OpenCallsStrip } from "../../CinemaClosing";
import { cinemaFilmPath, cinemaFilmWatchPath } from "../../cinemaPaths";
import { toCoverView } from "../../api/cinema.adapters";
import type { CinemaHome } from "../../api/cinema.types";
import { useHubLabels } from "./hubLabels";
import styles from "../../CinemaPage.module.css";
import liveStyles from "../cinemaLive.module.css";
import screenStyles from "./LiveHubScreen.module.css";

/** The cover film, linking to its watch page and its film page. */
export function LiveHubCover({ home }: { home: CinemaHome }) {
  const labels = useHubLabels();
  const { t } = labels;
  if (home.cover === null) return null;
  const { slug } = home.cover.title;

  // The week label already sits in the masthead right above the cover.
  return (
    <CinemaCover
      view={toCoverView(home.cover, labels)}
      marks={[t("cinema:cover.nowShowing")]}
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

/** A softly lit, empty cinema screen with one way on: the catalogue by
 *  default, or the action the caller passes. */
export function LiveHubScreen({
  title,
  body,
  actionLabel,
  actionTo = routes.cinemaBrowse,
  isCompact = false,
  isLast = false,
}: {
  title: string;
  body: string;
  /** The button label; defaults to "Browse all films". */
  actionLabel?: string;
  /** Where the button leads; defaults to the catalogue. */
  actionTo?: string;
  /** The shorter frame used in the cover's place above other rails. */
  isCompact?: boolean;
  /** Adds the closing space when nothing follows the screen. */
  isLast?: boolean;
}) {
  const { t } = useTranslation();

  return (
    <section
      className={[screenStyles.stage, isLast && screenStyles.stageEnd]
        .filter(Boolean)
        .join(" ")}
    >
      <div className="wrap">
        <div
          className={[screenStyles.screen, isCompact && screenStyles.compact]
            .filter(Boolean)
            .join(" ")}
        >
          <span className={screenStyles.icon} aria-hidden>
            <FiFilm />
          </span>
          <h2 className={screenStyles.title}>{title}</h2>
          <p className={screenStyles.body}>{body}</p>
          <div className={screenStyles.action}>
            <Button size="lg" to={actionTo}>
              {actionLabel ?? t("cinema:live.hub.outro.cta")}
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Shown in the cover's place while no cover film is set. */
export function LiveHubNoProgramme() {
  const { t } = useTranslation();

  return (
    <LiveHubScreen
      isCompact
      title={t("cinema:live.hub.noProgramme.title")}
      body={t("cinema:live.hub.noProgramme.body")}
    />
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
    <div aria-hidden>
      <section className={styles.mast}>
        <div className="wrap">
          <div className={screenStyles.skeletonMast}>
            <SkeletonLine width="18%" height={11} />
            <SkeletonLine width="62%" height={72} />
            <SkeletonLine width="48%" height={14} />
          </div>
        </div>
      </section>
      <section className={styles.body}>
        <div className="wrap">
          <SkeletonLine width="32%" height={32} />
          <div className={`${styles.prog} ${screenStyles.skeletonRow}`}>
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
    </div>
  );
}

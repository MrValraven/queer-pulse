import { useMemo } from "react";
import { FiFilm } from "react-icons/fi";
import { routes } from "../../../app/routeMap";
import { PageMeta } from "../../../shared/seo";
import { Button, EmptyState, Outro } from "../../../shared/components/ui";
import { Translation } from "../../../shared/i18n/Translation";
import { useTranslation } from "../../../shared/i18n/useTranslation";
import { useCinemaHome } from "../api/useCinemaHome";
import {
  toArrivalFilmView,
  toHubCollectionView,
  toHubShortView,
  toProgrammeFilmView,
} from "../api/cinema.adapters";
import type { CinemaHome } from "../api/cinema.types";
import { toContinueViews } from "../api/cinemaListings.adapters";
import { CinemaShell } from "../CinemaShell";
import {
  CinemaMast,
  CollectionsSection,
  MadeHereSection,
  ProgrammeSection,
} from "../CinemaSections";
import { CinemaQueryState } from "./CinemaQueryState";
import { LiveContinueWatching } from "./hub/LiveContinueWatching";
import {
  LiveHubCover,
  LiveHubNoProgramme,
  LiveHubOpenCalls,
  LiveHubSkeleton,
} from "./hub/LiveHubSections";
import { useHubLabels, weekLabelOf } from "./hub/hubLabels";
import {
  LIVE_ARRIVALS_HEAD,
  LIVE_COLLECTIONS_HEAD,
  LIVE_MADE_HERE_HEAD,
  LIVE_MAST_SECTION_LINKS,
  LIVE_PROGRAMME_HEAD,
} from "./hub/liveHub.data";
import styles from "../CinemaPage.module.css";

function isHubEmpty(home: CinemaHome): boolean {
  return (
    home.cover === null &&
    home.picks.length === 0 &&
    home.newArrivals.length === 0 &&
    home.collections.length === 0 &&
    home.shorts.length === 0
  );
}

function LiveHubBody({ home }: { home: CinemaHome }) {
  const { t } = useTranslation();
  const labels = useHubLabels();
  const sections = useMemo(
    () => ({
      picks: home.picks.map((pick) => toProgrammeFilmView(pick, labels)),
      arrivals: home.newArrivals.map((card) => toArrivalFilmView(card, labels)),
      collections: home.collections.map((card) =>
        toHubCollectionView(card, labels),
      ),
      shorts: home.shorts.map((card) => toHubShortView(card, labels)),
      continueViews: toContinueViews(home.continueWatching, labels),
    }),
    [home, labels],
  );

  return (
    <>
      <CinemaMast
        issueLabel={t("cinema:live.hub.issueLabel")}
        dateRangeLabel={weekLabelOf(home.week, labels.t, labels.fmt)}
        sectionLinks={LIVE_MAST_SECTION_LINKS}
        activeIndex={0}
        taglineKey="cinema:live.hub.mastTagline"
      />
      <LiveHubCover home={home} />
      <section className={styles.body}>
        <div className="wrap">
          {home.cover === null && <LiveHubNoProgramme />}
          {sections.picks.length > 0 && (
            <ProgrammeSection
              films={sections.picks}
              head={LIVE_PROGRAMME_HEAD}
            />
          )}
          {sections.continueViews.length > 0 && (
            <div className={styles.sec}>
              <LiveContinueWatching
                items={sections.continueViews}
                linkTo={routes.cinemaBrowse}
              />
            </div>
          )}
          {sections.arrivals.length > 0 && (
            <ProgrammeSection
              films={sections.arrivals}
              head={LIVE_ARRIVALS_HEAD}
            />
          )}
          {sections.collections.length > 0 && (
            <CollectionsSection
              collections={sections.collections}
              head={LIVE_COLLECTIONS_HEAD}
            />
          )}
          {sections.shorts.length > 0 && (
            <MadeHereSection
              shorts={sections.shorts}
              head={LIVE_MADE_HERE_HEAD}
            />
          )}
          {home.openCalls.length > 0 && (
            <LiveHubOpenCalls count={home.openCalls.length} />
          )}
        </div>
      </section>
      <Outro
        title={
          <Translation
            i18nKey="cinema:live.hub.outro.title"
            components={{ em: <em /> }}
          />
        }
        sub={t("cinema:live.hub.outro.sub")}
      >
        <Button size="lg" to={routes.cinemaBrowse}>
          {t("cinema:live.hub.outro.cta")}
        </Button>
      </Outro>
    </>
  );
}

function LiveHubEmpty() {
  const { t } = useTranslation();

  return (
    <section className={styles.body}>
      <div className="wrap">
        <EmptyState
          icon={<FiFilm />}
          headingLevel={1}
          title={t("cinema:live.hub.empty.title")}
          description={t("cinema:live.hub.empty.body")}
          action={{
            label: t("cinema:live.hub.outro.cta"),
            to: routes.cinemaBrowse,
          }}
        />
      </div>
    </section>
  );
}

/** The live Cinema hub: this week's cover, picks, new arrivals, collections,
 *  shorts and open calls, all from `GET /cinema/home`, with no money anywhere. */
export function LiveCinemaHomePage() {
  const { t } = useTranslation();
  const query = useCinemaHome();

  return (
    <CinemaShell>
      <PageMeta
        title={t("cinema:live.hub.metaTitle")}
        description={t("cinema:live.hub.metaDescription")}
      />
      <CinemaQueryState
        query={query}
        skeleton={<LiveHubSkeleton />}
        errorTitleKey="cinema:live.hub.errorTitle"
      >
        {(home) =>
          isHubEmpty(home) ? <LiveHubEmpty /> : <LiveHubBody home={home} />
        }
      </CinemaQueryState>
    </CinemaShell>
  );
}

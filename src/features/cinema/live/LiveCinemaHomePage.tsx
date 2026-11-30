import { useMemo } from "react";
import { routes } from "../../../app/routeMap";
import { PageMeta } from "../../../shared/seo";
import { Button, Outro } from "../../../shared/components/ui";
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
  LiveHubScreen,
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
      <LiveHubMast week={home.week} />
      <LiveHubCover home={home} />
      {home.cover === null && <LiveHubNoProgramme />}
      <section className={styles.body}>
        <div className="wrap">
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
        className={styles.hubOutro}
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

/** The Cinema masthead with this week's label, so every hub state reads as
 *  Cinema and clears the fixed nav pill. */
function LiveHubMast({ week }: { week: CinemaHome["week"] }) {
  const { t, fmt } = useHubLabels();

  return (
    <CinemaMast
      issueLabel={t("cinema:live.hub.issueLabel")}
      dateRangeLabel={weekLabelOf(week, t, fmt)}
      sectionLinks={LIVE_MAST_SECTION_LINKS}
      activeIndex={0}
      taglineKey="cinema:live.hub.mastTagline"
    />
  );
}

/** Nothing is up yet: the masthead, a dark screen inviting a submission (the
 *  catalogue is empty too) and, when calls are open, the open calls strip. */
function LiveHubEmpty({ home }: { home: CinemaHome }) {
  const { t } = useTranslation();
  const hasOpenCalls = home.openCalls.length > 0;

  return (
    <>
      <LiveHubMast week={home.week} />
      <LiveHubScreen
        isLast={!hasOpenCalls}
        title={t("cinema:live.hub.empty.title")}
        body={t("cinema:live.hub.empty.body")}
        actionLabel={t("cinema:nav.submitCta")}
        actionTo={routes.cinemaSubmit}
      />
      {hasOpenCalls && (
        <section className={styles.body}>
          <div className="wrap">
            <LiveHubOpenCalls count={home.openCalls.length} />
          </div>
        </section>
      )}
    </>
  );
}

/** The live Cinema hub: this week's cover, picks, new arrivals, collections,
 *  shorts and open calls, all from `GET /cinema/home`, with no money anywhere. */
export function LiveCinemaHomePage() {
  const { t } = useTranslation();
  const query = useCinemaHome();
  // A failed first read keeps the masthead (without a week) like the empty
  // hub does, and the error panel sits under it inside the page flow.
  const isErrorWithoutData = query.isError && query.data === undefined;
  const queryState = (
    <CinemaQueryState
      query={query}
      skeleton={<LiveHubSkeleton />}
      errorTitleKey="cinema:live.hub.errorTitle"
    >
      {(home) =>
        isHubEmpty(home) ? (
          <LiveHubEmpty home={home} />
        ) : (
          <LiveHubBody home={home} />
        )
      }
    </CinemaQueryState>
  );

  return (
    <CinemaShell>
      <PageMeta
        title={t("cinema:live.hub.metaTitle")}
        description={t("cinema:live.hub.metaDescription")}
      />
      {isErrorWithoutData ? (
        <>
          <LiveHubMast week={null} />
          <section className={styles.body}>
            <div className="wrap">{queryState}</div>
          </section>
        </>
      ) : (
        queryState
      )}
    </CinemaShell>
  );
}

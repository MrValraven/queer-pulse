import { useMemo } from "react";
import { routes } from "../../../app/routeMap";
import { Button, Outro } from "../../../shared/components/ui";
import { useFormat } from "../../../shared/i18n/format";
import { Translation } from "../../../shared/i18n/Translation";
import { useTranslation } from "../../../shared/i18n/useTranslation";
import { PageMeta } from "../../../shared/seo";
import type { CinemaLabelContext } from "../api/cinema.adapters";
import type { CinemaMadeHere } from "../api/cinema.types";
import { EMPTY_BROWSE_QUERY } from "../api/cinemaBrowseQuery";
import { toContinueViews, toMakerViews } from "../api/cinemaListings.adapters";
import { useCinemaMadeHere } from "../api/useCinemaMadeHere";
import { CinemaShell } from "../CinemaShell";
import {
  CinemaShortsHeader,
  type ShortsHeaderStat,
} from "../CinemaShortsHeader";
import { ContinueWatching, MeetTheMakers } from "../CinemaShortsShelves";
import styles from "../CinemaShortsPage.module.css";
import { CinemaQueryState } from "./CinemaQueryState";
import { serializeBrowseSearchParams } from "./browse/browseUrlState";
import {
  LiveShortsCatalog,
  LiveShortsGridSkeleton,
} from "./madeHere/LiveShortsCatalog";
import { LiveShortsShelves } from "./madeHere/LiveShortsShelves";

const SHORTS_BROWSE_PATH = `${routes.cinemaBrowse}?${serializeBrowseSearchParams(
  { ...EMPTY_BROWSE_QUERY, kind: "short" },
).toString()}`;

function useMadeHereLabels(): CinemaLabelContext {
  const { t, language } = useTranslation();
  const fmt = useFormat();
  return useMemo(() => ({ t, language, fmt }), [t, language, fmt]);
}

function LiveMadeHereSkeleton() {
  return (
    <>
      <CinemaShortsHeader subKey="cinema:live.madeHere.headerSub" />
      <section className={styles.body} aria-hidden>
        <div className="wrap">
          <LiveShortsGridSkeleton />
        </div>
      </section>
    </>
  );
}

function LiveMadeHereBody({ data }: { data: CinemaMadeHere }) {
  const labels = useMadeHereLabels();
  const { t, fmt } = labels;
  const stats: ShortsHeaderStat[] = [
    {
      k: t("cinema:live.madeHere.stat.shelves"),
      v: fmt.number(data.shelves.length),
    },
    {
      k: t("cinema:live.madeHere.stat.makers"),
      v: fmt.number(data.makers.length),
    },
  ];
  const continueViews = useMemo(
    () => toContinueViews(data.continueWatching, labels),
    [data.continueWatching, labels],
  );
  const makerViews = useMemo(() => toMakerViews(data.makers), [data.makers]);

  return (
    <>
      <CinemaShortsHeader
        stats={stats}
        subKey="cinema:live.madeHere.headerSub"
      />
      <section className={styles.body}>
        <div className="wrap">
          <ContinueWatching
            items={continueViews}
            linkTo={routes.cinemaBrowse}
          />
          <LiveShortsShelves shelves={data.shelves} labels={labels} />
          <MeetTheMakers makers={makerViews} linkTo={routes.cinemaBrowse} />
          <LiveShortsCatalog />
        </div>
      </section>
      <Outro
        title={
          <Translation
            i18nKey="cinema:live.madeHere.outro.title"
            components={{ em: <em /> }}
          />
        }
        sub={t("cinema:live.madeHere.outro.sub")}
      >
        <Button size="lg" to={SHORTS_BROWSE_PATH}>
          {t("cinema:live.madeHere.outro.cta")}
        </Button>
      </Outro>
    </>
  );
}

/** The live Made here page: the community's short films from
 *  `GET /cinema/made-here` (shelves, makers, continue watching) and a
 *  searchable catalogue of every short, with no money anywhere. */
export function LiveCinemaMadeHerePage() {
  const { t } = useTranslation();
  const query = useCinemaMadeHere();

  return (
    <CinemaShell>
      <PageMeta
        title={t("cinema:live.madeHere.metaTitle")}
        description={t("cinema:live.madeHere.metaDescription")}
        noIndex
      />
      <CinemaQueryState
        query={query}
        skeleton={<LiveMadeHereSkeleton />}
        errorTitleKey="cinema:live.madeHere.errorTitle"
      >
        {(data) => <LiveMadeHereBody data={data} />}
      </CinemaQueryState>
    </CinemaShell>
  );
}

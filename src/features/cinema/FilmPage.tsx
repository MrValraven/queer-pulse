import { useDemoMode } from "../../app/providers/DemoModeProvider";
import { CinemaComingSoon } from "./CinemaComingSoon";
import { PageShell } from "../../shared/components/layout";
import { useTranslation } from "../../shared/i18n/useTranslation";
import { FilmBody } from "./FilmBody";
import { FilmCrumb } from "./FilmCrumb";
import { FilmFilmmakerCard } from "./FilmFilmmakerCard";
import { FilmHero } from "./FilmHero";
import { FilmHeroPoster } from "./FilmHeroPoster";
import { FilmHeroWatch } from "./FilmHeroWatch";
import { FilmLiveQnaStrip } from "./FilmLiveQnaStrip";
import { FilmRelated } from "./FilmRelated";
import { FilmSplitBand } from "./FilmSplitBand";
import {
  DEMO_FILM_NOTE,
  DEMO_FILM_STATEMENT,
  DEMO_FILM_TITLE,
  buildDemoCrew,
  buildDemoFilmHeroView,
  buildDemoRelatedViews,
} from "./filmPageDemo.data";
import { routes } from "../../app/routeMap";

export function FilmPage() {
  const { demoMode } = useDemoMode();
  // Mock film-detail page; live mode mounts LiveCinemaFilmPage from the route
  // table. Until that lands, live shows coming-soon.
  if (!demoMode) return <CinemaComingSoon />;
  return <DemoFilmPage />;
}

function DemoFilmPage() {
  const { t } = useTranslation();
  return (
    <PageShell>
      <FilmCrumb
        trail={[
          { label: t("cinema:brand.tag"), to: routes.cinema },
          {
            label: t("cinema:mast.sectionNav.thisWeek"),
            to: routes.cinemaBrowse,
          },
        ]}
        current={DEMO_FILM_TITLE}
        backTo={routes.cinema}
        backLabel={t("cinema:film.crumb.backCta")}
      />
      <FilmHero
        view={buildDemoFilmHeroView(t)}
        poster={<FilmHeroPoster />}
        actions={<FilmHeroWatch />}
        strip={<FilmLiveQnaStrip />}
      />
      <FilmBody
        note={DEMO_FILM_NOTE}
        statement={DEMO_FILM_STATEMENT}
        crew={buildDemoCrew(t)}
        sidebar={<FilmFilmmakerCard />}
      />
      <FilmSplitBand />
      <FilmRelated films={buildDemoRelatedViews(t)} />
    </PageShell>
  );
}

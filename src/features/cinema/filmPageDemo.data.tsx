import type { ReactNode } from "react";
import type { TFunction } from "../../shared/i18n/types";
import { routes } from "../../app/routeMap";
import { films, filmRelationReason } from "./data";
import type { FilmCrewView, FilmNoteView } from "./FilmBody";
import type { FilmHeroView } from "./FilmHero";
import type { RelatedFilmView } from "./FilmRelated";
import { CREW, FACTS } from "./filmPage.data";

const CURATOR_HREF = `${routes.cinemaCurator}/joao-ribeiro`;
const FILMMAKER_HREF = `${routes.cinemaFilmmaker}/maria-vasconcelos`;

export const DEMO_FILM_TITLE = "The light between rooms";

export function buildDemoFilmHeroView(t: TFunction): FilmHeroView {
  return {
    kicker: {
      items: [t("cinema:film.hero.coverWeek", { week: 23 })],
      byline: {
        prefixLabel: t("cinema:film.hero.programmedBy"),
        name: "João Ribeiro",
        href: CURATOR_HREF,
      },
    },
    title: { pre: "The light ", em: "between", post: " rooms" },
    meta: {
      people: [{ name: "Maria Vasconcelos", href: FILMMAKER_HREF }],
      detail: "Portugal, 2025 · 92 min · documentary",
    },
    curatorPull: {
      initials: "JR",
      quote: (
        <>
          “A patient, generous film about Lisbon's working-class queer elders,
          made over three years in the kitchens that raised them.{" "}
          <em>Stay for the second hour</em>. It's where the film stops being
          about loss and starts being about teaching.”
        </>
      ),
      whoName: "João Ribeiro",
      whoHref: CURATOR_HREF,
      whoRole: "programming lead",
    },
    facts: FACTS.map((fact) => ({
      labelKey: fact.labelKey,
      value: fact.v,
      isOk: fact.ok,
    })),
  };
}

export const DEMO_FILM_NOTE: FilmNoteView = {
  initials: "JR",
  name: "João Ribeiro",
  nameHref: CURATOR_HREF,
  role: "Programming lead · curated for week 23",
  paragraphs: [
    <>
      I first met Maria's footage three years before this film existed. She'd
      been recording the kitchens of her grandmother's friends, eleven older
      lesbian and gay women in Marvila and Beato, without a project, without
      funding, without knowing what she was looking for.
    </>,
    <>
      The film that came out of those three years is patient in a way most queer
      documentary can't afford to be. There are <em>two whole minutes</em>, near
      minute 67, where the camera just stays on Dona Ilda's hands shelling broad
      beans.
    </>,
    <>
      I'm programming this for week 23 because the cinema's first job is to make
      space for films that treat queer elders as <em>teachers</em>. Stay for the
      second hour.
    </>,
  ],
};

export const DEMO_FILM_STATEMENT: { paragraphs: ReactNode[]; source: string } =
  {
    paragraphs: [
      <>
        For three years, between 2022 and 2025, the filmmaker followed eleven
        queer elders across two Lisbon neighbourhoods, Marvila and Beato, into
        the kitchens that had hosted their lives.{" "}
        <em>The light between rooms</em> is not a film about coming out. It is a
        film about what was already there, before anyone had the word for it.
      </>,
    ],
    source:
      "Director's statement, Cinemateca Portuguesa programme, March 2025.",
  };

const CREW_TONES: Record<string, FilmCrewView["tone"]> = {
  coral: "coral",
  jade: "jade",
};

export function buildDemoCrew(t: TFunction): FilmCrewView[] {
  return CREW.map((person) => ({
    key: person.name,
    initials: person.initials,
    tone: CREW_TONES[person.tone] ?? "",
    name: person.name,
    nameHref: null,
    role: person.role,
    tags: person.tags.map((tag) => ({
      label: tag === "member" ? t("cinema:film.body.tag.member") : tag,
      isMember: tag === "member",
    })),
  }));
}

export function buildDemoRelatedViews(t: TFunction): RelatedFilmView[] {
  return films
    .filter((film) => film.id !== "cascais")
    .slice(0, 4)
    .map((film) => ({
      key: film.id,
      to: routes.film,
      image: film.image,
      tint: film.tint,
      eyebrow: film.format,
      title: { pre: film.titlePre, em: film.titleEm, post: film.titlePost },
      meta: film.meta,
      reason: filmRelationReason(film, t),
    }));
}

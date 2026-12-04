import type { Formatters } from "../../shared/i18n/format";
import type { TFunction } from "../../shared/i18n/types";
import { routes } from "../../app/routeMap";
import type { CoverView, MastSectionLink } from "./CinemaHero";
import type {
  HubCollectionView,
  HubShortView,
  ProgrammeFilmView,
} from "./CinemaCatalog";
import { accessLabel, collections, coverFilm, films, shorts } from "./data";

/**
 * i18n Pattern A. `SECTION_NAV_KEYS` are catalog keys, resolved by
 * `CinemaMast.tsx` with `t()`. The programme week is a real `Date` range so
 * the mast can format it with `useFormat()` in the reader's locale, and the
 * catalog holds no English month name.
 */
export const SECTION_NAV_KEYS = [
  "cinema:mast.sectionNav.thisWeek",
  "cinema:mast.sectionNav.browseAll",
  "cinema:mast.sectionNav.collections",
  "cinema:mast.sectionNav.documentaries",
  "cinema:mast.sectionNav.features",
  "cinema:mast.sectionNav.shorts",
  "cinema:mast.sectionNav.series",
  "cinema:mast.sectionNav.openCalls",
];

export const PROGRAMME_WEEK = 23;
export const PROGRAMME_WEEK_START = new Date(2026, 5, 8);
export const PROGRAMME_WEEK_END = new Date(2026, 5, 14);

/**
 * Demo view builders. The hub components take view models; these turn the
 * demo mocks in `./data` into those models so the demo hub renders exactly the
 * content it always did.
 */
export const DEMO_MAST_SECTION_LINKS: MastSectionLink[] = SECTION_NAV_KEYS.map(
  (labelKey) => ({ labelKey, to: routes.cinemaBrowse }),
);

export const DEMO_COVER_VIEW: CoverView = {
  image: coverFilm.image,
  kicker: coverFilm.kicker,
  title: {
    pre: coverFilm.titlePre,
    em: coverFilm.titleEm,
    post: coverFilm.titlePost,
  },
  meta: coverFilm.meta,
  curatorWho: coverFilm.curatorWho,
  curatorBody: coverFilm.curatorBody,
};

export function buildDemoProgrammeFilms(
  t: TFunction,
  fmt: Formatters,
): ProgrammeFilmView[] {
  return films.map((film) => ({
    key: film.id,
    to: routes.film,
    image: film.image,
    tint: film.tint,
    badge: { label: accessLabel(film, t, fmt), tone: film.access },
    kicker: film.kicker,
    title: { pre: film.titlePre, em: film.titleEm, post: film.titlePost },
    meta: film.meta,
    note: film.note,
    by: film.by,
  }));
}

export const DEMO_HUB_COLLECTIONS: HubCollectionView[] = collections.map(
  (collection) => ({
    key: collection.slug,
    to: `${routes.cinemaCollections}/${collection.slug}`,
    tag: collection.tag,
    title: {
      pre: collection.titlePre,
      em: collection.titleEm,
      post: collection.titlePost,
    },
    desc: collection.desc,
    by: collection.by,
    avatarInitials: collection.av,
    count: collection.count,
    total: collection.total,
  }),
);

export const DEMO_HUB_SHORTS: HubShortView[] = shorts.map((short) => ({
  key: short.titlePre,
  to: routes.film,
  eyebrow: short.eyebrow,
  title: { pre: short.titlePre, em: short.titleEm, post: short.titlePost },
  desc: short.desc,
  metaBy: short.metaBy,
  metaWatches: short.metaWatches,
}));

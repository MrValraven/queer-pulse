import {
  getCinemaFacets,
  getCinemaHome,
  getCinemaMadeHere,
  getCinemaPersonaFilms,
  getCinemaTitleById,
  getCinemaTitleBySlug,
  getCinemaTitles,
} from "../cinema.api";
import {
  DEMO_CINEMA_HOME,
  DEMO_CINEMA_MADE_HERE,
  demoFacets,
  demoTitleById,
  demoTitleDetail,
  demoTitlesPage,
} from "../cinemaDemo.data";
import { demoPersonaFilms } from "../cinemaPersonaFilms.data";
import { demoNotFound } from "../cinemaQueryKeys";
import type { CinemaCatalogPort, CinemaSourceEnv } from "../cinemaSource";

/** Live: each read calls its Cinema endpoint and passes the signal through. */
export function httpCinemaCatalog(_env: CinemaSourceEnv): CinemaCatalogPort {
  return {
    readHome: (signal) => getCinemaHome(signal),
    readTitlesPage: (query, page, pageSize, signal) =>
      getCinemaTitles(query, page, pageSize, signal),
    readFacets: (kind, signal) => getCinemaFacets(kind, signal),
    readTitleBySlug: (slug, signal) => getCinemaTitleBySlug(slug, signal),
    readTitleById: (id, signal) => getCinemaTitleById(id, signal),
    readMadeHere: (signal) => getCinemaMadeHere(signal),
    readPersonaFilms: (subprofileId, signal) =>
      getCinemaPersonaFilms(subprofileId, signal),
  };
}

/**
 * Demo: answers from the contract-shaped fixtures and never touches the
 * network. An unknown slug or id rejects with the API's own 404 code, so the
 * not-found state reads the same in both modes.
 */
export function demoCinemaCatalog(_env: CinemaSourceEnv): CinemaCatalogPort {
  return {
    readHome: () => Promise.resolve(DEMO_CINEMA_HOME),
    readTitlesPage: (query, page, pageSize) =>
      Promise.resolve(demoTitlesPage(query, page, pageSize)),
    readFacets: (kind) => Promise.resolve(demoFacets(kind)),
    readTitleBySlug: (slug) => {
      const demoDetail = demoTitleDetail(slug);
      return demoDetail
        ? Promise.resolve(demoDetail)
        : Promise.reject(demoNotFound("cinema_title_not_found"));
    },
    readTitleById: (id) => {
      const demoCard = demoTitleById(id);
      return demoCard
        ? Promise.resolve(demoCard)
        : Promise.reject(demoNotFound("cinema_title_not_found"));
    },
    readMadeHere: () => Promise.resolve(DEMO_CINEMA_MADE_HERE),
    readPersonaFilms: (subprofileId) =>
      Promise.resolve(demoPersonaFilms(subprofileId)),
  };
}

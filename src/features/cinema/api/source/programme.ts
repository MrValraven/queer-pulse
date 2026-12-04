import {
  getCinemaCollection,
  getCinemaCollections,
  getCinemaCurator,
  getCinemaFilmmaker,
  getCinemaOpenCall,
  getCinemaOpenCalls,
} from "../cinema.api";
import {
  DEMO_CINEMA_COLLECTION_CARDS,
  DEMO_CINEMA_OPEN_CALLS,
  demoCollection,
  demoCurator,
  demoFilmmaker,
} from "../cinemaDemo.data";
import { demoNotFound } from "../cinemaQueryKeys";
import type { CinemaProgrammePort, CinemaSourceEnv } from "../cinemaSource";

/** Live: each read calls its Cinema endpoint and passes the signal through. */
export function httpCinemaProgramme(
  _env: CinemaSourceEnv,
): CinemaProgrammePort {
  return {
    readCollections: (signal) => getCinemaCollections(signal),
    readCollection: (slug, signal) => getCinemaCollection(slug, signal),
    readFilmmaker: (handle, signal) => getCinemaFilmmaker(handle, signal),
    readCurator: (handle, signal) => getCinemaCurator(handle, signal),
    readOpenCalls: (signal) => getCinemaOpenCalls(signal),
    readOpenCall: (slug, signal) => getCinemaOpenCall(slug, signal),
  };
}

/**
 * Demo: answers from the contract-shaped fixtures and never touches the
 * network. An unknown slug or handle rejects with the API's own 404 code.
 */
export function demoCinemaProgramme(
  _env: CinemaSourceEnv,
): CinemaProgrammePort {
  return {
    readCollections: () => Promise.resolve(DEMO_CINEMA_COLLECTION_CARDS),
    readCollection: (slug) => {
      const collection = demoCollection(slug);
      return collection
        ? Promise.resolve(collection)
        : Promise.reject(demoNotFound("cinema_collection_not_found"));
    },
    readFilmmaker: (handle) => {
      const filmmaker = demoFilmmaker(handle);
      return filmmaker
        ? Promise.resolve(filmmaker)
        : Promise.reject(demoNotFound("cinema_filmmaker_not_found"));
    },
    readCurator: (handle) => {
      const curator = demoCurator(handle);
      return curator
        ? Promise.resolve(curator)
        : Promise.reject(demoNotFound("cinema_curator_not_found"));
    },
    readOpenCalls: () => Promise.resolve(DEMO_CINEMA_OPEN_CALLS),
    readOpenCall: (slug) => {
      const openCall = DEMO_CINEMA_OPEN_CALLS.find(
        (call) => call.slug === slug,
      );
      return openCall
        ? Promise.resolve(openCall)
        : Promise.reject(demoNotFound("cinema_open_call_not_found"));
    },
  };
}

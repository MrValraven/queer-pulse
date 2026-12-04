import type {
  CinemaSource,
  CinemaSourceCapabilities,
  CinemaSourceEnv,
} from "./cinemaSource";
import { httpCinemaCatalog } from "./source/catalog";
import { httpCinemaCredits } from "./source/credits";
import { httpCinemaPlayback } from "./source/playback";
import { httpCinemaProgramme } from "./source/programme";
import { httpCinemaSubmissions } from "./source/submissions";

const HTTP_CINEMA_CAPABILITIES = {
  isServerKept: true,
  hasShowcasePages: false,
} as const satisfies CinemaSourceCapabilities;

/** The live adapter: every area calls the Cinema API. */
export function createHttpCinemaSource(env: CinemaSourceEnv): CinemaSource {
  return {
    scope: "live",
    capabilities: HTTP_CINEMA_CAPABILITIES,
    ...httpCinemaCatalog(env),
    ...httpCinemaProgramme(env),
    ...httpCinemaSubmissions(env),
    ...httpCinemaCredits(env),
    ...httpCinemaPlayback(env),
  } satisfies CinemaSource;
}

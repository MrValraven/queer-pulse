import type {
  CinemaSource,
  CinemaSourceCapabilities,
  CinemaSourceEnv,
} from "./cinemaSource";
import { demoCinemaCatalog } from "./source/catalog";
import { demoCinemaCredits } from "./source/credits";
import { demoCinemaPlayback } from "./source/playback";
import { demoCinemaProgramme } from "./source/programme";
import { demoCinemaSubmissions } from "./source/submissions";

const DEMO_CINEMA_CAPABILITIES = {
  isServerKept: false,
  hasShowcasePages: true,
} as const satisfies CinemaSourceCapabilities;

/** The demo adapter: every area answers from the contract-shaped fixtures and never touches the network. */
export function createDemoCinemaSource(env: CinemaSourceEnv): CinemaSource {
  return {
    scope: "demo",
    capabilities: DEMO_CINEMA_CAPABILITIES,
    ...demoCinemaCatalog(env),
    ...demoCinemaProgramme(env),
    ...demoCinemaSubmissions(env),
    ...demoCinemaCredits(env),
    ...demoCinemaPlayback(env),
  } satisfies CinemaSource;
}

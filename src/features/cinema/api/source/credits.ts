import type { QueryClient } from "@tanstack/react-query";
import {
  getMyCinemaCredits,
  removeMyCinemaCredit,
  setCinemaCreditIdentityTags,
} from "../cinema.api";
import type { CinemaMyCredit } from "../cinema.types";
import { DEMO_CINEMA_MY_CREDITS } from "../cinemaDemo.data";
import { cinemaQueryKeys, demoNotFound } from "../cinemaQueryKeys";
import type { CinemaCreditsPort, CinemaSourceEnv } from "../cinemaSource";

/** Live: each call reaches its Cinema endpoint. Identity tags travel only in
 *  the request body. */
export function httpCinemaCredits(_env: CinemaSourceEnv): CinemaCreditsPort {
  return {
    readMyCredits: (signal) => getMyCinemaCredits(signal),
    setCreditIdentityTags: (creditId, identityTags) =>
      setCinemaCreditIdentityTags(creditId, { identityTags }),
    removeCredit: async (creditId) => {
      await removeMyCinemaCredit(creditId);
    },
  };
}

/**
 * The credit a demo write acts on: the cached row, else the fixture's. An
 * unknown id rejects with the API's 404 (`cinema_credit_not_found`).
 */
function demoCreditById(
  queryClient: QueryClient,
  creditId: string,
): Promise<CinemaMyCredit> {
  const cachedRows = queryClient.getQueryData<CinemaMyCredit[]>(
    cinemaQueryKeys.creditsMine(true),
  );
  const row = (cachedRows ?? DEMO_CINEMA_MY_CREDITS).find(
    (candidate) => candidate.id === creditId,
  );
  return row
    ? Promise.resolve(row)
    : Promise.reject(demoNotFound("cinema_credit_not_found"));
}

/**
 * Demo: the list answers the fixtures, and each write checks the row the
 * cache or the fixtures hold and answers with no request.
 */
export function demoCinemaCredits(env: CinemaSourceEnv): CinemaCreditsPort {
  return {
    readMyCredits: () => Promise.resolve(DEMO_CINEMA_MY_CREDITS),
    setCreditIdentityTags: (creditId, identityTags) =>
      demoCreditById(env.queryClient, creditId).then((row) => ({
        ...row,
        identityTags,
      })),
    removeCredit: (creditId) =>
      demoCreditById(env.queryClient, creditId).then(() => undefined),
  };
}

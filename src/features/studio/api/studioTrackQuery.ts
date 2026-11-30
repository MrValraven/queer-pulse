import { queryOptions } from "@tanstack/react-query";
import { getStudioTrack } from "./studio.api";
import { toTrackView, type StudioTrackView } from "./studio.adapters";
import { readStudio, studioKeys } from "./studioQueryKeys";

/** One track read, by its id or by a readable link param: the server and
 *  the demo reader both accept either. The detail options and the link
 *  query share it. */
export async function fetchStudioTrackView(
  demoMode: boolean,
  trackIdOrLinkParam: string,
): Promise<StudioTrackView> {
  return toTrackView(
    demoMode
      ? (await import("./studioDemoApi")).demoStudioTrack(trackIdOrLinkParam)
      : await getStudioTrack(trackIdOrLinkParam),
  );
}

/** The track detail read, shared by the track page and the player (the
 *  track that plays, and Play next / Add to queue). Its own module, so a test
 *  that mocks useStudioTrack leaves the player's read in place. */
export function studioTrackQueryOptions(demoMode: boolean, trackId: string) {
  return queryOptions({
    queryKey: studioKeys.track(demoMode, trackId),
    staleTime: demoMode ? Number.POSITIVE_INFINITY : undefined,
    queryFn: ({ client }): Promise<StudioTrackView> =>
      readStudio(client, () => fetchStudioTrackView(demoMode, trackId)),
  });
}

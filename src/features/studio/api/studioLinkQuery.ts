import { queryOptions, type QueryClient } from "@tanstack/react-query";
import type { StudioLinkItemKind } from "../studioLinkParam";
import { readStudio, studioKeys } from "./studioQueryKeys";
import {
  fetchStudioTrackView,
  studioTrackQueryOptions,
} from "./studioTrackQuery";
import {
  fetchStudioPlaylistView,
  studioPlaylistQueryOptions,
} from "./useStudioPlaylist";
import {
  fetchStudioReleaseView,
  studioReleaseQueryOptions,
} from "./useStudioRelease";

export interface StudioLinkAnswer {
  id: string;
}

/** Reads the item a link param names through the same fetch its detail
 *  query uses, and seeds that detail query under the item's id, so the page
 *  that opens next reads the view from the cache. */
async function readLinkedItem(
  client: QueryClient,
  kind: StudioLinkItemKind,
  demoMode: boolean,
  linkParam: string,
): Promise<StudioLinkAnswer> {
  switch (kind) {
    case "track": {
      const view = await fetchStudioTrackView(demoMode, linkParam);
      client.setQueryData(
        studioTrackQueryOptions(demoMode, view.id).queryKey,
        view,
      );
      return { id: view.id };
    }
    case "release": {
      const view = await fetchStudioReleaseView(demoMode, linkParam);
      client.setQueryData(
        studioReleaseQueryOptions(demoMode, view.id).queryKey,
        view,
      );
      return { id: view.id };
    }
    case "playlist": {
      const view = await fetchStudioPlaylistView(demoMode, linkParam);
      client.setQueryData(
        studioPlaylistQueryOptions(demoMode, view.id).queryKey,
        view,
      );
      return { id: view.id };
    }
  }
}

/** Which id a pasted readable link param names. Asked once per param: the
 *  answer never changes, so it never goes stale. A param the server finds
 *  twice answers 404 `studio_link_ambiguous`. */
export function studioLinkQueryOptions(
  kind: StudioLinkItemKind,
  demoMode: boolean,
  linkParam: string,
) {
  return queryOptions({
    queryKey: studioKeys.link(demoMode, kind, linkParam),
    staleTime: Number.POSITIVE_INFINITY,
    queryFn: ({ client }): Promise<StudioLinkAnswer> =>
      readStudio(client, () =>
        readLinkedItem(client, kind, demoMode, linkParam),
      ),
  });
}

import { useEffect, useRef } from "react";
import {
  useLocation,
  useNavigate,
  useParams,
  useSearchParams,
} from "react-router-dom";
import {
  isStudioLinkParamOf,
  type StudioLinkItemKind,
} from "./studioLinkParam";
import { STUDIO_LINK_ROUTE_PARAM, studioItemPath } from "./studioPaths";

const OLD_ID_SEARCH_PARAM = "id";

/** The item a Studio detail page was asked for: the readable route's param
 *  (`/studio/track/silver-hour-7c2d90e1`), else the old `?id=` query. */
export function useStudioRouteLinkParam(): string | null {
  const routeParams = useParams();
  const [searchParams] = useSearchParams();
  return (
    routeParams[STUDIO_LINK_ROUTE_PARAM] ??
    searchParams.get(OLD_ID_SEARCH_PARAM)
  );
}

/** The current search without `id`; every other param keeps its order. */
function searchWithoutOldId(search: string): string {
  const searchParams = new URLSearchParams(search);
  searchParams.delete(OLD_ID_SEARCH_PARAM);
  const queryString = searchParams.toString();
  return queryString ? `?${queryString}` : "";
}

/**
 * Once the item loads, the address bar shows its readable link: an old
 * `?id=` link or a link with a stale name is replaced in history by
 * `/studio/<playlist|album|track>/<name>-<code>`, keeping the other query
 * params (`t`, `line`), the hash and the history state. It waits while the
 * item or the requested param is null, so a bare demo route keeps its
 * default item, and it skips an item the requested param does not name.
 * It runs once per requested param: a rename while the page is open (the
 * owner's, or a co-editor's through the playlist poll) leaves the address
 * alone, since a path change reads as a navigation and moves scroll and
 * focus.
 */
export function useStudioCanonicalLink(
  kind: StudioLinkItemKind,
  item: { id: string; name: string } | null,
  requestedLinkParam: string | null,
): void {
  const navigate = useNavigate();
  const location = useLocation();
  const itemId = item?.id ?? null;
  const itemName = item?.name ?? null;
  const handledLinkParamRef = useRef<string | null>(null);

  useEffect(() => {
    if (itemId === null || itemName === null || requestedLinkParam === null)
      return;
    if (handledLinkParamRef.current === requestedLinkParam) return;
    if (!isStudioLinkParamOf(requestedLinkParam, itemId)) return;
    handledLinkParamRef.current = requestedLinkParam;
    const canonicalPath = studioItemPath(kind, itemId, itemName);
    const hasOldId = new URLSearchParams(location.search).has(
      OLD_ID_SEARCH_PARAM,
    );
    if (location.pathname === canonicalPath && !hasOldId) return;
    void navigate(
      {
        pathname: canonicalPath,
        search: searchWithoutOldId(location.search),
        hash: location.hash,
      },
      { replace: true, state: location.state as unknown },
    );
  }, [
    kind,
    itemId,
    itemName,
    requestedLinkParam,
    location.pathname,
    location.search,
    location.hash,
    location.state,
    navigate,
  ]);
}

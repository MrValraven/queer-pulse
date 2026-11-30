import { useQuery } from "@tanstack/react-query";
import { useDemoMode } from "../../../app/providers/DemoModeProvider";
import type { StudioTrackView } from "./studio.adapters";
import { DEMO_DEFAULT_TRACK_ID } from "./studioDemoMe.data";
import {
  STUDIO_NOT_FOUND_STATE,
  studioLoadStateOf,
  type StudioLoadState,
} from "./studioLoadState";
import { studioTrackQueryOptions } from "./studioTrackQuery";
import { useStudioAccess } from "./useStudioAccess";
import { useStudioLinkResolvedId } from "./useStudioLinkResolvedId";

/** One track, by its id or by a readable link param; the detail query is
 *  keyed by the id the param resolves to. */
export function useStudioTrack(trackIdOrLinkParam: string | null): {
  track: StudioTrackView | null;
  loadState: StudioLoadState;
} {
  const { demoMode } = useDemoMode();
  const { hasAccess } = useStudioAccess();
  const requestedParam =
    trackIdOrLinkParam ?? (demoMode ? DEMO_DEFAULT_TRACK_ID : null);
  const { resolvedId, linkLoadState } = useStudioLinkResolvedId(
    "track",
    requestedParam,
  );
  const query = useQuery({
    ...studioTrackQueryOptions(demoMode, resolvedId ?? ""),
    enabled: resolvedId !== null && (demoMode || hasAccess),
  });
  if (linkLoadState !== null) return { track: null, loadState: linkLoadState };
  if (resolvedId === null)
    return { track: null, loadState: STUDIO_NOT_FOUND_STATE };
  return {
    track: query.data ?? null,
    loadState: studioLoadStateOf(query, query.data !== undefined),
  };
}

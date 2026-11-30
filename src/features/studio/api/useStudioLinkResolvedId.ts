import { useQuery } from "@tanstack/react-query";
import { useDemoMode } from "../../../app/providers/DemoModeProvider";
import {
  parseStudioLinkParam,
  rememberedStudioLinkId,
  type StudioLinkItemKind,
} from "../studioLinkParam";
import { studioLinkQueryOptions } from "./studioLinkQuery";
import {
  STUDIO_NOT_FOUND_STATE,
  studioLoadStateOf,
  type StudioLoadState,
} from "./studioLoadState";
import { useStudioAccess } from "./useStudioAccess";

export interface StudioLinkResolution {
  /** The item's id, once known. */
  resolvedId: string | null;
  /** Set while the id is unknown: loading, failed, missing, or a param
   *  that names two items. The caller shows it in place of its own state. */
  linkLoadState: StudioLoadState | null;
}

const NOTHING_TO_RESOLVE: StudioLinkResolution = {
  resolvedId: null,
  linkLoadState: null,
};

/**
 * The id a Studio route param names. A full id is used as is; a readable
 * param (`<name>-<code>`) this session built a link for reads its id from
 * the in-memory registry; any other param (a pasted link) asks the server
 * once, and that answer also seeds the item's detail cache. The link query
 * always runs as a hook, gated by `enabled`.
 */
export function useStudioLinkResolvedId(
  kind: StudioLinkItemKind | null,
  idOrLinkParam: string | null,
  options: { isEnabled?: boolean } = {},
): StudioLinkResolution {
  const { demoMode } = useDemoMode();
  const { hasAccess } = useStudioAccess();
  const isEnabled = options.isEnabled ?? true;
  const parsedParam =
    idOrLinkParam === null ? null : parseStudioLinkParam(idOrLinkParam);
  const rememberedId =
    kind !== null && idOrLinkParam !== null && parsedParam?.kind === "code"
      ? rememberedStudioLinkId(kind, idOrLinkParam)
      : null;
  const shouldAskServer =
    kind !== null && parsedParam?.kind === "code" && rememberedId === null;
  const linkQuery = useQuery({
    ...studioLinkQueryOptions(kind ?? "track", demoMode, idOrLinkParam ?? ""),
    enabled: isEnabled && shouldAskServer && (demoMode || hasAccess),
  });
  if (kind === null || idOrLinkParam === null) return NOTHING_TO_RESOLVE;
  if (parsedParam === null) {
    return { resolvedId: null, linkLoadState: STUDIO_NOT_FOUND_STATE };
  }
  if (parsedParam.kind === "id") {
    return { resolvedId: parsedParam.id, linkLoadState: null };
  }
  if (rememberedId !== null) {
    return { resolvedId: rememberedId, linkLoadState: null };
  }
  if (linkQuery.data !== undefined) {
    return { resolvedId: linkQuery.data.id, linkLoadState: null };
  }
  return {
    resolvedId: null,
    linkLoadState: studioLoadStateOf(linkQuery, false),
  };
}

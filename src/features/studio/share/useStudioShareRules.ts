import { useQuery } from "@tanstack/react-query";
import { useDemoMode } from "../../../app/providers/DemoModeProvider";
import { studioTrackQueryOptions } from "../api/studioTrackQuery";
import { useStudioAccess } from "../api/useStudioAccess";
import { studioPlaylistQueryOptions } from "../api/useStudioPlaylist";
import { useStudioLinkResolvedId } from "../api/useStudioLinkResolvedId";
import { studioReleaseQueryOptions } from "../api/useStudioRelease";
import type { StudioLinkItemKind } from "../studioLinkParam";
import { isTrackShareKind, type StudioLinkTarget } from "./studioLinkTarget";
import { studioShareRulesOf, type StudioShareRules } from "./studioShareRules";

export type { StudioShareRules } from "./studioShareRules";

const OPEN_RULES: StudioShareRules = {
  canSendToOthers: true,
  ownPersonaName: null,
};

/** The readable link kind a share kind reads, or null for a share with no
 *  item to read (a milestone). */
function linkItemKindOf(
  kind: StudioLinkTarget["kind"] | null,
  isTrackKind: boolean,
): StudioLinkItemKind | null {
  if (isTrackKind) return "track";
  if (kind === "release" || kind === "playlist") return kind;
  return null;
}

/** The two picker rules for one Studio target. `null` (a share that is not
 *  a Studio link) answers the open rules and reads nothing, so a
 *  kind-agnostic caller can call this unconditionally. Each read uses the
 *  Studio page's own query options, so on a Studio page the data is already
 *  cached and nothing new is fetched. */
export function useStudioShareRules(
  target: StudioLinkTarget | null,
): StudioShareRules {
  const { demoMode } = useDemoMode();
  const access = useStudioAccess();
  const kind = target?.kind ?? null;
  // A lyric link shares its track, so it reads the track's rules.
  const isTrackKind = kind !== null && isTrackShareKind(kind);
  const linkKind = linkItemKindOf(kind, isTrackKind);
  // The target may carry a readable link param; every read keys by the id.
  const { resolvedId } = useStudioLinkResolvedId(
    linkKind,
    linkKind === null ? null : (target?.id ?? null),
    { isEnabled: target !== null },
  );
  const isReadable =
    target !== null && resolvedId !== null && (demoMode || access.hasAccess);
  const targetId = resolvedId ?? "";
  const trackQuery = useQuery({
    ...studioTrackQueryOptions(demoMode, targetId),
    enabled: isReadable && isTrackKind,
  });
  const releaseQuery = useQuery({
    ...studioReleaseQueryOptions(demoMode, targetId),
    enabled: isReadable && kind === "release",
  });
  const playlistQuery = useQuery({
    ...studioPlaylistQueryOptions(demoMode, targetId),
    enabled: isReadable && kind === "playlist",
  });
  if (kind === null) return OPEN_RULES;
  return studioShareRulesOf(
    kind,
    {
      track: isTrackKind ? trackQuery.data : undefined,
      release: kind === "release" ? releaseQuery.data : undefined,
      playlist: kind === "playlist" ? playlistQuery.data : undefined,
      // No read: the owned personas are already in the access answer.
      milestoneArtistId: kind === "milestone" ? target?.artistId : undefined,
    },
    access.uploadablePersonas,
  );
}

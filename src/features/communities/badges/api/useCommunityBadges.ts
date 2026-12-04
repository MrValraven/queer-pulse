import { useQuery, type UseQueryResult } from "@tanstack/react-query";
import { useTranslation } from "../../../../shared/i18n/useTranslation";
import { useCommunitySource } from "../../api/useCommunitySource";
import type {
  CommunityBadgeAdminResponse,
  CommunityBadgesResponse,
} from "./communityBadges.api";
import { communityBadgeKeysFor } from "./communityBadgeKeys";

/**
 * A community's badges, read through the communities port. A refusal the
 * adapter answers (a space, a visitor reading a gated board) is the query's
 * error in both modes. An adapter that is not server kept answers from a
 * store that never changes on its own, so its answers stay fresh until a
 * badge write invalidates the key; the key carries the port's viewer part,
 * so a demo join, leave or role change reads under a fresh key.
 */

interface BadgeQueryOptions {
  enabled?: boolean;
}

/** `GET /communities/:slug/badges`: the enabled badges and the viewer's progress. */
export function useCommunityBadges(
  slug: string | undefined,
  options: BadgeQueryOptions = {},
): UseQueryResult<CommunityBadgesResponse> {
  const { enabled = true } = options;
  const source = useCommunitySource();
  const { language } = useTranslation();
  return useQuery<CommunityBadgesResponse>({
    queryKey: communityBadgeKeysFor(source.scope).list(
      slug ?? "",
      language,
      source.badgeViewerKeyPart(slug ?? ""),
    ),
    enabled: enabled && Boolean(slug),
    staleTime: source.capabilities.isServerKept ? undefined : Infinity,
    queryFn: () => source.readCommunityBadges(slug!),
  });
}

/** `GET /communities/:slug/badges/manage`: every badge, for the staff pane. */
export function useCommunityBadgeAdmin(
  slug: string | undefined,
  options: BadgeQueryOptions = {},
): UseQueryResult<CommunityBadgeAdminResponse> {
  const { enabled = true } = options;
  const source = useCommunitySource();
  const { language } = useTranslation();
  return useQuery<CommunityBadgeAdminResponse>({
    queryKey: communityBadgeKeysFor(source.scope).manage(
      slug ?? "",
      language,
      source.badgeViewerKeyPart(slug ?? ""),
    ),
    enabled: enabled && Boolean(slug),
    staleTime: source.capabilities.isServerKept ? undefined : Infinity,
    queryFn: () => source.readCommunityBadgeAdmin(slug!),
  });
}

import { useMemberProfile } from "./api/useMemberProfile";

/**
 * Whether the viewer may read this member's NAMED trust network: who vouched
 * for them (names, faces, notes) and the mutual connections they share
 * (SEC-138). Both belong to the full profile, so a viewer the member's tier
 * holds to the limited card reads neither, the same rule the events section
 * and the recognition block follow. The counts the limited card carries
 * (vouch count, members you know who vouched) come with the profile itself
 * and stay.
 *
 * The owner always reads their own, the visitor preview included. Another
 * member's answer comes from the same `useMemberProfile` cache entry the
 * profile page already filled, so it costs no request. It stays false until
 * that read has resolved, so no named request goes out while the tier is
 * still unknown. Demo profiles are never limited, so demo keeps its rosters.
 */
export function useIsNamedNetworkReadable(
  slug: string,
  isOwnProfile: boolean,
): boolean {
  const { data: memberProfile } = useMemberProfile(
    isOwnProfile ? undefined : slug,
  );
  if (isOwnProfile) return true;
  return memberProfile !== undefined && !memberProfile.limited;
}

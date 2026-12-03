import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { FiUsers } from "react-icons/fi";
import { communityHref } from "../../app/routeMap";
import type { CommunityKind } from "../communities/api/communities.api";
import { useMyCommunities } from "../communities/api/useMyCommunities";
import { CommunityKindTag } from "../communities/CommunityKindTag";
import { resolveEventCommunityKind } from "./useVisibleGatheringCommunity";
import styles from "./GatheringPage.module.css";
import rowStyles from "./GatheringCommunityRow.module.css";

/** One hosting community in the sidebar's "Hosted with" card: its mark (or
 *  the community icon), its linked name, its role, and an optional action
 *  under the role. */
export function GatheringCommunityRow({
  community,
  roleLabel,
  children,
}: {
  community: {
    slug: string;
    name: string;
    avatarImageUrl?: string | null;
    kind?: CommunityKind;
  };
  roleLabel: string;
  children?: ReactNode;
}) {
  // The membership map only fills in a kind the row was not given, so a row
  // that knows its kind (the audience landing's samples) fires no request.
  const memberships = useMyCommunities({ enabled: !community.kind });
  const resolvedKind = resolveEventCommunityKind(community, memberships);
  return (
    <div
      className={`${styles.hostRow} ${children ? styles.hostRowWithAction : ""}`}
    >
      <span className={styles.communityIcon} aria-hidden>
        {community.avatarImageUrl ? (
          <img
            className={styles.communityAvatar}
            src={community.avatarImageUrl}
            alt=""
            width={44}
            height={44}
            referrerPolicy="no-referrer"
          />
        ) : (
          <FiUsers />
        )}
      </span>
      <div>
        <div className={styles.hostName}>
          <Link
            className={styles.communityName}
            to={communityHref({ kind: resolvedKind, slug: community.slug })}
          >
            {community.name}
          </Link>{" "}
          <CommunityKindTag kind={resolvedKind} />
        </div>
        <div className={styles.hostRole}>{roleLabel}</div>
        {children && <div className={rowStyles.action}>{children}</div>}
      </div>
    </div>
  );
}

import type { CSSProperties } from "react";
import { Link } from "react-router-dom";
import { Avatar } from "../../shared/components/ui";
import { useFormat } from "../../shared/i18n/format";
import { useTranslation } from "../../shared/i18n/useTranslation";
import { useMemberContact } from "../connect/useMemberContact";
import { memberPath } from "../forum/forumAuthor.helpers";
import type { NewMemberRowModel } from "./groupNewMembers";
import { MemberContactButton } from "./MemberContactButton";
import {
  compactJoinedTimeLabel,
  memberContextLabel,
  resolveMemberContext,
} from "./memberCardContext";
import styles from "./NewMembersGroupCard.module.css";

/**
 * One person in the "people joined recently" card: a linked 40px avatar, the
 * name (linked to the same profile) with pronouns inline, one muted line with
 * the strongest context and the compact join time, and the contact button on
 * the right, centred on the row. The button is the outlined ink pill the
 * "People you might know" strip uses, so a list of people carries no coral
 * primary in every row. In a narrow card it folds to a 44px outlined circle
 * (a container query on the list, see MemberContactButton), so the name and
 * meta line keep a readable column.
 *
 * `foldStep` marks a row past the first three, one the "Show all" fold
 * reveals and hides: its place in the fold's fade-in cascade.
 */
export function NewMembersGroupRow({
  member,
  foldStep,
}: {
  member: NewMemberRowModel;
  foldStep?: number;
}) {
  const isFoldedRow = foldStep !== undefined;
  const { t } = useTranslation();
  const fmt = useFormat();
  const { connected } = useMemberContact(member.slug);
  const contextLabel = memberContextLabel(
    resolveMemberContext({
      reason: member.reason,
      reasonSubject: member.reasonSubject,
      mutualConnectionCount: member.mutualConnectionCount,
      sharedInterests: member.sharedInterests,
      isConnected: connected,
    }),
    t,
  );
  const joinedLabel = compactJoinedTimeLabel(member.createdAt, t, fmt);
  // A live actor can be missing (an account removed since it joined): the row
  // then shows the person without a profile link or a contact action.
  const hasProfile = member.slug !== "";
  const profilePath = memberPath(member.slug);

  const avatar = (
    <Avatar
      initials={member.initials}
      tint={member.tint}
      size={40}
      src={member.avatarSrc}
      alt=""
    />
  );

  return (
    <li
      className={isFoldedRow ? `${styles.row} ${styles.folded}` : styles.row}
      style={
        isFoldedRow
          ? ({ "--new-members-fold-step": foldStep } as CSSProperties)
          : undefined
      }
    >
      {hasProfile ? (
        // A mouse target only: the name link is the row's one tab stop.
        <Link
          to={profilePath}
          className={styles.avatarLink}
          tabIndex={-1}
          aria-hidden="true"
        >
          {avatar}
        </Link>
      ) : (
        avatar
      )}
      <div className={styles.rowText}>
        <p className={styles.rowName}>
          {hasProfile ? (
            <Link to={profilePath} className={styles.nameLink}>
              {member.name}
            </Link>
          ) : (
            member.name
          )}
          {member.pronouns && (
            <>
              {" "}
              <span className={styles.pronouns}>{member.pronouns}</span>
            </>
          )}
        </p>
        <p className={styles.rowMeta}>
          {contextLabel}
          {joinedLabel && (
            // Kept whole so the join time never wraps onto a line alone.
            <span className={styles.joinedTime}>
              {" · "}
              <time dateTime={member.createdAt}>{joinedLabel}</time>
            </span>
          )}
        </p>
      </div>
      {hasProfile && (
        <div className={styles.rowAction}>
          <MemberContactButton
            slug={member.slug}
            name={member.name}
            tone="ghost"
            isCollapsible
          />
        </div>
      )}
    </li>
  );
}

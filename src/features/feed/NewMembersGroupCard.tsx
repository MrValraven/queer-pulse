import { useId } from "react";
import { FiArrowRight } from "react-icons/fi";
import { INACTIVE_MEMBER_LABEL_KEY } from "../../shared/api/refs";
import { Avatar, Button } from "../../shared/components/ui";
import { useFormat } from "../../shared/i18n/format";
import { useTranslation } from "../../shared/i18n/useTranslation";
import type { FeedItem } from "./api/feed.api";
import { FeedCardShell } from "./FeedCard";
import {
  feedItemToNewMemberRow,
  type NewMemberRowModel,
} from "./groupNewMembers";
import { NewMembersGroupRow } from "./NewMembersGroupRow";
import { newMembersWeekTitle } from "./newMembersWeekTitle";
import { useNewMembersFold } from "./useNewMembersFold";
import styles from "./NewMembersGroupCard.module.css";

/** Rows shown before "Show all", and faces in the head's avatar stack. */
const COLLAPSED_ROW_COUNT = 3;
const STACK_AVATAR_COUNT = 5;

/** How many revealed rows get their own step in the fold's fade-in cascade.
 *  Past this they all share the last step, so a week of forty-odd joiners
 *  opens as quickly as a week of ten. */
const FOLD_STAGGER_MAX_STEPS = 6;

/**
 * One calendar week's joiners in one card for the "All" tab (two or more of
 * them), so a wave of sign-ups reads as one piece of news instead of a run of
 * near-identical cards. The title names the week ("This week", "Last week",
 * "The week of 28 Sep"), and a continuation card says more people joined
 * that week. Shows the first three people with a toggle for the rest, which
 * folds the list open and shut (see `useNewMembersFold`); the list is
 * labelled by the card's title.
 */
export function NewMembersGroupCard({
  members,
  weekStart,
  isContinuation = false,
}: {
  members: NewMemberRowModel[];
  /** "YYYY-MM-DD": the local Monday of the week these people joined in. */
  weekStart: string;
  /** A later card for a week whose first group card sits higher in the feed
   *  (see `groupNewMemberPages`); its title reads as "more people joined". */
  isContinuation?: boolean;
}) {
  const { t } = useTranslation();
  const fmt = useFormat();
  const titleId = useId();
  const listId = useId();
  const { listRef, toggleRef, isExpanded, foldPhase, toggle } =
    useNewMembersFold(COLLAPSED_ROW_COUNT);
  const isFolding = foldPhase !== "idle";
  const count = members.length;
  const hasCollapsedRows = count > COLLAPSED_ROW_COUNT;
  // A closing fold keeps every row until it settles, so the extra rows only
  // unmount once the list is back to its first three and nothing pops.
  const visibleMembers =
    isExpanded || isFolding || !hasCollapsedRows
      ? members
      : members.slice(0, COLLAPSED_ROW_COUNT);

  return (
    <FeedCardShell accent="ink">
      <div className={styles.head}>
        <h2 id={titleId} className={styles.title}>
          {newMembersWeekTitle(
            weekStart,
            count,
            new Date(),
            t,
            fmt,
            isContinuation,
          )}
        </h2>
        {/* Decorative: every face here is named in the list below. The
            card's own stack, so each face sits on an opaque paper disc with a
            paper ring and the head's container query can drop faces. */}
        <div className={styles.stack} aria-hidden="true">
          {members.slice(0, STACK_AVATAR_COUNT).map((member, faceIndex) => (
            <Avatar
              key={member.slug || `${member.name}-${member.createdAt}`}
              className={styles.stackFace}
              style={{ zIndex: STACK_AVATAR_COUNT - faceIndex }}
              size={28}
              initials={member.initials}
              tint={member.tint}
              src={member.avatarSrc}
              alt=""
            />
          ))}
        </div>
      </div>
      <ul
        id={listId}
        ref={listRef}
        className={styles.list}
        aria-labelledby={titleId}
        data-folding={isFolding ? foldPhase : undefined}
      >
        {visibleMembers.map((member, memberIndex) => (
          <NewMembersGroupRow
            key={member.slug || `${member.name}-${member.createdAt}`}
            member={member}
            foldStep={
              memberIndex >= COLLAPSED_ROW_COUNT
                ? Math.min(
                    memberIndex - COLLAPSED_ROW_COUNT,
                    FOLD_STAGGER_MAX_STEPS,
                  )
                : undefined
            }
          />
        ))}
      </ul>
      {hasCollapsedRows && (
        <Button
          ref={toggleRef}
          variant="quiet"
          size="sm"
          className={styles.toggle}
          aria-expanded={isExpanded}
          aria-controls={listId}
          onClick={toggle}
        >
          {isExpanded
            ? t("feed:memberCard.group.showFewer")
            : t("feed:memberCard.group.showAll", { count })}
          <FiArrowRight
            aria-hidden
            className={
              isExpanded
                ? `${styles.toggleIcon} ${styles.toggleIconOpen}`
                : styles.toggleIcon
            }
          />
        </Button>
      )}
    </FeedCardShell>
  );
}

/** The feed's group: `new_member` items adapted to rows, in live and demo. */
export function LiveNewMembersGroupCard({
  items,
  weekStart,
  isContinuation = false,
}: {
  items: FeedItem[];
  weekStart: string;
  isContinuation?: boolean;
}) {
  const { t } = useTranslation();
  const inactiveLabel = t(INACTIVE_MEMBER_LABEL_KEY);
  return (
    <NewMembersGroupCard
      members={items.map((item) => feedItemToNewMemberRow(item, inactiveLabel))}
      weekStart={weekStart}
      isContinuation={isContinuation}
    />
  );
}

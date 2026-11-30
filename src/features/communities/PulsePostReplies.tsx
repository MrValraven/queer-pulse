import { useEffect, useLayoutEffect, useRef } from "react";
import { Avatar, Button } from "../../shared/components/ui";
import { useTranslation } from "../../shared/i18n/useTranslation";
import { useDemoMode } from "../../app/providers/DemoModeProvider";
import { MemberStaffBadge } from "../../shared/staff/MemberStaffBadge";
import { PostActionsMenu } from "../forum/PostActionsMenu";
import { CommunityMemberAvatarRing } from "./badges/CommunityMemberAvatarRing";
import { CommunityMemberFlair } from "./badges/CommunityMemberFlair";
import type { PostReply } from "./community.model";
import type { Person } from "./communityDetails";
import { photoOf } from "./communityPeople";
import { useCommunityTime } from "./communityTime";
import { CommunityInlineTextEditor } from "./CommunityInlineTextEditor";
import type {
  PulseReplyActions,
  PulseReplyEntry,
  PulseReplyPermissions,
} from "./usePulseReplyState";
import styles from "./PulseTab.module.css";
import inactiveStyles from "./inactiveMemberName.module.css";

/** The 32px reply avatar: the member's photo when there is one, otherwise
 *  their initials on their tint, inside the worn badge's ring. */
function PulseReplyAvatar({
  person,
  communitySlug,
}: {
  person: Person;
  communitySlug: string;
}) {
  const { demoMode } = useDemoMode();
  // The 2px top offset sits on the slot, outside the ring, so the ring
  // around the avatar stays a circle.
  return (
    <span className={styles.rAvSlot}>
      <CommunityMemberAvatarRing communitySlug={communitySlug} member={person}>
        <Avatar
          initials={person.initials}
          tint={person.tint}
          src={photoOf(person, demoMode)}
          size={32}
        />
      </CommunityMemberAvatarRing>
    </span>
  );
}

/** The reply's byline: name, staff mark, worn badge, time (or "Sending"),
 *  the edited mark, and the actions menu at the end of the row. */
function PulseReplyHead({
  reply,
  communitySlug,
  permissions,
  onEdit,
  onDelete,
  onRestore,
  onHistory,
  onReport,
}: {
  reply: PostReply;
  communitySlug: string;
  permissions: PulseReplyPermissions;
  onEdit: () => void;
  onDelete: () => void;
  onRestore: () => void;
  onHistory: () => void;
  onReport: () => void;
}) {
  const { t } = useTranslation();
  const communityTime = useCommunityTime();
  return (
    <div className={styles.rHead}>
      <span className={styles.rName}>
        {reply.author.isInactiveMember ? (
          <span className={inactiveStyles.inactiveName}>
            {reply.author.name}
          </span>
        ) : (
          reply.author.name
        )}
      </span>{" "}
      <MemberStaffBadge slug={reply.author.slug} />
      <CommunityMemberFlair
        communitySlug={communitySlug}
        member={reply.author}
      />{" "}
      {permissions.isSending ? (
        <span className={styles.rSending} role="status">
          {t("communities:detail.pulse.replySending")}
        </span>
      ) : (
        <span className={styles.rTime}>
          {communityTime.ago(reply)}
          {reply.editedAt && !reply.deleted && (
            <span className={styles.rEdited}>
              {" "}
              {t("communities:detail.thread.editedMark")}
            </span>
          )}
        </span>
      )}
      {permissions.hasAnyAction && (
        <span className={styles.rMenu}>
          <PostActionsMenu
            canEdit={permissions.canEdit}
            canDelete={permissions.canDelete}
            canRestore={permissions.canRestore}
            canViewHistory={permissions.canViewHistory}
            onEdit={onEdit}
            onDelete={onDelete}
            onRestore={onRestore}
            onHistory={onHistory}
            canReport={permissions.canReport}
            onReport={onReport}
          />
        </span>
      )}
    </div>
  );
}

/** One reply in the thread: avatar, byline, then the text, its tombstone or
 *  the inline editor. */
export function PulsePostReplyRow({
  entry,
  communitySlug,
  replyActions,
  onReport,
}: {
  entry: PulseReplyEntry;
  communitySlug: string;
  replyActions: PulseReplyActions;
  onReport: () => void;
}) {
  const { t } = useTranslation();
  const { reply, permissions } = entry;
  const isEditing = replyActions.editingReplyKey === entry.key;
  return (
    <div
      className={[styles.reply, permissions.isSending && styles.replySending]
        .filter(Boolean)
        .join(" ")}
    >
      <PulseReplyAvatar person={reply.author} communitySlug={communitySlug} />
      <div className={styles.rBody}>
        <PulseReplyHead
          reply={reply}
          communitySlug={communitySlug}
          permissions={permissions}
          onEdit={() => replyActions.setEditingReplyKey(entry.key)}
          onDelete={() => replyActions.setDeleteTarget(entry)}
          onRestore={() => replyActions.runRestore(entry)}
          onHistory={() => replyActions.setHistoryReplyId(reply.id ?? null)}
          onReport={onReport}
        />
        {reply.deleted ? (
          <div className={styles.rTombstone}>
            {t("communities:detail.thread.tombstone")}
          </div>
        ) : isEditing ? (
          <CommunityInlineTextEditor
            initial={reply.text}
            isBusy={replyActions.isSavingEdit}
            onCancel={() => replyActions.setEditingReplyKey(null)}
            onSave={(next) => replyActions.saveEdit(entry, next)}
          />
        ) : (
          <div className={styles.rText}>{reply.text}</div>
        )}
      </div>
    </div>
  );
}

/** The inline "reply to this post" composer at the foot of the thread: the
 *  viewer's avatar, a box that grows with the words, and the send button.
 *  Cmd or Ctrl + Enter sends too. */
export function PulseReplyBar({
  viewer,
  communitySlug,
  value,
  shouldFocusOnMount,
  onChange,
  onSend,
}: {
  viewer: Person | null;
  communitySlug: string;
  value: string;
  shouldFocusOnMount: boolean;
  onChange: (next: string) => void;
  onSend: () => void;
}) {
  const { t } = useTranslation();
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);
  const isDraftEmpty = value.trim().length === 0;

  useEffect(() => {
    // The composer mounts when the thread opens, so this runs as it opens.
    if (shouldFocusOnMount) textareaRef.current?.focus();
  }, [shouldFocusOnMount]);

  // Grow with the draft; the CSS max-height caps it at about six lines and
  // the box scrolls past that. Sending clears the draft and shrinks it back.
  useLayoutEffect(() => {
    const textarea = textareaRef.current;
    if (!textarea) return;
    textarea.style.height = "auto";
    textarea.style.height = `${textarea.scrollHeight}px`;
  }, [value]);

  return (
    <div className={styles.replyBar}>
      {viewer && (
        <PulseReplyAvatar person={viewer} communitySlug={communitySlug} />
      )}
      <textarea
        ref={textareaRef}
        className={styles.replyTa}
        rows={1}
        aria-label={t("communities:detail.pulse.replyPlaceholder")}
        placeholder={t("communities:detail.pulse.replyPlaceholder")}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        onKeyDown={(event) => {
          if (event.key !== "Enter" || !(event.metaKey || event.ctrlKey)) {
            return;
          }
          event.preventDefault();
          if (!isDraftEmpty) onSend();
        }}
      />
      <Button
        variant="ghost"
        size="sm"
        className={styles.replySend}
        disabled={isDraftEmpty}
        onClick={onSend}
      >
        {t("communities:detail.pulse.replyAction")}
      </Button>
    </div>
  );
}

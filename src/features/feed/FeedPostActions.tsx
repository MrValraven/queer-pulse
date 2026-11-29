import { useEffect, useRef, useState, type ReactNode } from "react";
import { FiHeart, FiMessageCircle, FiInfo } from "react-icons/fi";
import { Button, Collapse } from "../../shared/components/ui";
import { useDemoMode } from "../../app/providers/DemoModeProvider";
import { useTranslation } from "../../shared/i18n/useTranslation";
import { useFeedPostActions } from "./api/useFeedPostActions";
import type { FeedReason } from "./api/feed.api";
import { FeedActions } from "./FeedCard";
import {
  FeedBarActionButton,
  FeedBarCount,
  FeedBarWords,
} from "./FeedBarAction";
import styles from "./FeedCard.module.css";

/**
 * The one line under a feed card that says why it is there (SOC-04).
 *
 * Ranking that cannot explain itself is just a black box a member has to
 * trust. Every reason here maps to something they did on purpose and can
 * undo: a community they joined, a connection they accepted, a topic they
 * followed. `recent` says exactly that and nothing more.
 */
export function FeedReasonLine({
  reason,
  subject,
}: {
  reason?: FeedReason;
  subject?: string | null;
}) {
  const { t } = useTranslation();
  if (!reason) return null;
  const label =
    reason === "recent" || !subject
      ? t("feed:reason.recent")
      : t(`feed:reason.${reason}`, { subject });
  return (
    <p className={styles.reasonLine}>
      <FiInfo aria-hidden />
      {label}
    </p>
  );
}

/**
 * React and reply to a community post from the feed itself (SOC-04).
 *
 * The card used to hardcode a zero count and an empty reply list, so acting
 * on anything meant navigating away and losing your place. Both actions here
 * write through `useFeedPostActions`, which updates the cached page
 * optimistically and restores it exactly if the request fails.
 *
 * In DEMO mode the counts live in local state (the feed hook is disabled, so
 * there is no cache to patch) and nothing leaves the browser. In LIVE mode
 * the props ARE the cache, so the patched count flows straight back down.
 *
 * It renders the card's whole action bar: the reaction and reply on the
 * left, the card's `trailing` link on the right, and the reply composer
 * folding open at full width beneath them.
 */
export function FeedPostActions({
  postId,
  reactionCount = 0,
  replyCount = 0,
  myReaction = null,
  trailing,
}: {
  postId: string;
  reactionCount?: number;
  replyCount?: number;
  myReaction?: string | null;
  /** The bar's trailing link (the card's "Open thread"). */
  trailing?: ReactNode;
}) {
  const { t } = useTranslation();
  const { demoMode } = useDemoMode();
  const { react, reply, isReplying } = useFeedPostActions();

  const [demoReacted, setDemoReacted] = useState(myReaction !== null);
  const [demoReactionCount, setDemoReactionCount] = useState(reactionCount);
  const [demoReplyCount, setDemoReplyCount] = useState(replyCount);
  const [isComposerOpen, setIsComposerOpen] = useState(false);
  const [draft, setDraft] = useState("");
  const replyButtonRef = useRef<HTMLButtonElement>(null);

  const hasReacted = demoMode ? demoReacted : myReaction !== null;
  const shownReactionCount = demoMode ? demoReactionCount : reactionCount;
  const shownReplyCount = demoMode ? demoReplyCount : replyCount;

  const toggleReaction = () => {
    const nextReacted = !hasReacted;
    if (demoMode) {
      setDemoReacted(nextReacted);
      setDemoReactionCount((count) =>
        Math.max(0, count + (nextReacted ? 1 : -1)),
      );
    }
    react({ postId, liked: nextReacted });
  };

  const sendReply = () => {
    const body = draft.trim();
    if (!body) return;
    if (demoMode) setDemoReplyCount((count) => count + 1);
    reply({ postId, body });
    setDraft("");
    setIsComposerOpen(false);
    // The Reply button that sent it folds away with the field.
    replyButtonRef.current?.focus({ preventScroll: true });
  };

  return (
    <FeedActions
      variant="bar"
      primary={
        <FeedBarActionButton
          icon={<FiHeart aria-hidden />}
          // One name in both states, starting with the visible words:
          // `aria-pressed` alone says whether this member has reacted.
          label={t("feed:action.react")}
          isPressed={hasReacted}
          isReaction
          onClick={toggleReaction}
        >
          {shownReactionCount > 0 ? (
            <FeedBarCount
              i18nKey="feed:action.countMeInBar"
              count={shownReactionCount}
            />
          ) : (
            <FeedBarWords>{t("feed:action.react")}</FeedBarWords>
          )}
        </FeedBarActionButton>
      }
      secondary={
        <FeedBarActionButton
          icon={<FiMessageCircle aria-hidden />}
          label={t("feed:post.replyAria")}
          buttonRef={replyButtonRef}
          isExpanded={isComposerOpen}
          onClick={() => setIsComposerOpen((isOpen) => !isOpen)}
        >
          {shownReplyCount > 0 ? (
            <FeedBarCount
              i18nKey="feed:post.replyCount"
              count={shownReplyCount}
            />
          ) : (
            // No count to fall back on, so the word stays at every width.
            t("feed:action.reply")
          )}
        </FeedBarActionButton>
      }
      link={trailing}
      below={
        <Collapse isOpen={isComposerOpen}>
          <InlineReplyComposer
            draft={draft}
            onDraftChange={setDraft}
            isSending={isReplying}
            onSend={sendReply}
            onCancel={() => {
              setDraft("");
              setIsComposerOpen(false);
              // The field is going away, so focus goes back to the action
              // that opened it.
              replyButtonRef.current?.focus({ preventScroll: true });
            }}
          />
        </Collapse>
      }
    />
  );
}

/** The reply field and its Cancel / Reply pair, at the card's full width. */
function InlineReplyComposer({
  draft,
  onDraftChange,
  isSending,
  onSend,
  onCancel,
}: {
  draft: string;
  onDraftChange: (draft: string) => void;
  isSending: boolean;
  onSend: () => void;
  onCancel: () => void;
}) {
  const { t } = useTranslation();
  const fieldRef = useRef<HTMLTextAreaElement>(null);
  // The composer mounts as the Collapse starts opening, so the field takes
  // focus at once and a phone reader types on the first tap. No scroll: the
  // fold is still growing, and the page stays where the reader left it.
  useEffect(() => {
    fieldRef.current?.focus({ preventScroll: true });
  }, []);
  return (
    <div className={styles.inlineComposer}>
      <textarea
        ref={fieldRef}
        className={styles.inlineComposerField}
        aria-label={t("feed:composer.srLabel")}
        placeholder={t("feed:composer.placeholder")}
        value={draft}
        onChange={(event) => onDraftChange(event.target.value)}
      />
      <div className={styles.inlineComposerRow}>
        <Button variant="ghost" size="sm" onClick={onCancel}>
          {t("feed:action.cancel")}
        </Button>
        <Button
          variant="primary"
          size="sm"
          disabled={!draft.trim() || isSending}
          onClick={onSend}
        >
          {t("feed:action.reply")}
        </Button>
      </div>
    </div>
  );
}

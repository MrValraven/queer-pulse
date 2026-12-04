import { useEffect, useId } from "react";
import { Avatar } from "../../../shared/components/ui";
import { useTranslation } from "../../../shared/i18n/useTranslation";
import type { Conversation } from "../data";
import { MessageLinkCard } from "../MessageLinkCard";
import { renderWithLinks } from "../linkify";
import { useTextBubbleLinkCard } from "../useTextBubbleLinkCard";
import { useWallpaper } from "../wallpaper";
import { LazyCinemaShareCard } from "../../cinema/share/LazyCinemaShareCard";
import { textWithoutCinemaLink } from "../../cinema/share/cinemaLinkTarget";
import { LazyStudioShareCard } from "../../studio/share/LazyStudioShareCard";
import { textWithoutStudioLink } from "../../studio/share/studioLinkTarget";
import styles from "./ShareToChatPreview.module.css";

export type ShareRecipient = Pick<
  Conversation,
  "id" | "name" | "avatarUrl" | "initials" | "tint"
>;

export interface ShareToChatPreviewProps {
  /** The picked conversations, in the order they were picked. */
  recipients: ShareRecipient[];
  /** The exact body Send will post (`buildShareBody`), so the preview can
   *  never show something other than what lands in the thread. */
  body: string;
}

/**
 * The right-hand column of `ShareToChatModal`: who the message goes to, and
 * the sent bubble as it will read in the chat once it lands, updating live as
 * the note is typed.
 *
 * The bubble mirrors `TextBubble`'s own rules (MessageBubbleBody.tsx) on the
 * same `useMessageLinkCard` + `MessageLinkCard` pair: a link-only body shows
 * just the card once it resolves (the real directory place card for a shared
 * QueerPulse place link, the ordinary OpenGraph unfurl otherwise), and a body
 * with a note shows the card above the note. A resolved place link mirrors
 * `PlaceShareBubble` too: the card stands on its own with no plum frame
 * around it, and the note (if any) sits in its own small caption bubble
 * directly under it, styled like `.attachmentCaptionSent`; every other link
 * keeps today's single plum bubble with the OG card and note together.
 * A settled QueerPulse event link mirrors `EventShareBubble` the same way:
 * the event card (or the neutral card for an event the member can't open)
 * on its own, with the note under it.
 * A Studio track, release or playlist link shows the live Studio card the
 * same way, with the note under it and the URL hidden, as `StudioShareBubble`
 * renders it once sent. A Cinema film link shows the film card the same way,
 * as `CinemaShareBubble` renders it once sent. The bubble shows one card,
 * Studio first, and the preview reads the same choice.
 * Styling is a local miniature, following `WallpaperPreview`, so the real
 * bubble classes (avatars, receipts, reaction slots) stay out of this chunk.
 *
 * The surface is `inert` because the card and the inline link are real
 * anchors: here they are a picture of the message, and a click or Tab stop on
 * them would lead away from the half-written share.
 */
export function ShareToChatPreview({
  recipients,
  body,
}: ShareToChatPreviewProps) {
  const { t } = useTranslation();
  const labelId = useId();
  const wallpaper = useWallpaper(undefined);

  // The pattern tiles live in a route-local sheet that only the Messages chunk
  // imports statically. Fetching it on demand keeps its weight off every
  // article and directory page that carries a share button, while still
  // painting the member's own wallpaper once the modal is open.
  useEffect(() => {
    void import("../chat-wallpaper.css");
  }, []);

  // The decision `TextBubble` (MessageBubbleBody.tsx) makes for the sent
  // bubble, read through the same hook, so the preview and the bubble always
  // pick the same card: Studio first, then a Cinema film, then a place, an
  // event or the OpenGraph unfurl. The sender's own message is never a
  // stranger's link, so the card always resolves.
  const {
    studioMatch,
    cinemaMatch,
    cardUrl,
    linkCard,
    placeLink,
    eventLink,
    shouldRenderText,
  } = useTextBubbleLinkCard({
    text: body,
    isSent: true,
    isPendingConnection: false,
  });
  const cardLink = placeLink ?? eventLink;
  const studioTarget = studioMatch ? linkCard.studioTarget : null;
  const studioCaption = studioMatch
    ? textWithoutStudioLink(body, studioMatch)
    : "";
  const cinemaTarget = cinemaMatch ? (linkCard.cinemaTarget ?? null) : null;
  const cinemaCaption = cinemaMatch
    ? textWithoutCinemaLink(body, cinemaMatch)
    : "";

  return (
    <section className={styles.preview} aria-labelledby={labelId}>
      <h4 id={labelId} className={styles.label}>
        {t("messages:share.previewLabel")}
      </h4>
      <div className={styles.toRow}>
        <span className={styles.toLabel}>{t("messages:share.previewTo")}</span>
        {recipients.length === 0 ? (
          <span className={styles.toEmpty}>
            {t("messages:share.previewEmptyRecipients")}
          </span>
        ) : (
          <ul className={styles.chips}>
            {recipients.map((recipient) => (
              <li key={recipient.id} className={styles.chip}>
                <Avatar
                  initials={recipient.initials}
                  tint={recipient.tint}
                  src={recipient.avatarUrl}
                  alt=""
                  size={20}
                />
                <span className={styles.chipName}>{recipient.name}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
      <div
        className={styles.surface}
        data-wallpaper-pattern={wallpaper.pattern}
        inert
      >
        {studioTarget ? (
          <>
            <div className={styles.placeGroup}>
              <LazyStudioShareCard target={studioTarget} surface="chat" />
              {studioCaption && (
                <div className={styles.placeCaption}>
                  {renderWithLinks(studioCaption)}
                </div>
              )}
            </div>
            <span className={styles.placeTime}>
              {t("messages:share.previewTime")}
            </span>
          </>
        ) : cinemaMatch && cinemaTarget ? (
          <>
            <div className={styles.placeGroup}>
              <LazyCinemaShareCard
                target={cinemaTarget}
                url={cinemaMatch.url}
                surface="chat"
              />
              {cinemaCaption && (
                <div className={styles.placeCaption}>
                  {renderWithLinks(cinemaCaption)}
                </div>
              )}
            </div>
            <span className={styles.placeTime}>
              {t("messages:share.previewTime")}
            </span>
          </>
        ) : cardLink ? (
          <>
            <div className={styles.placeGroup}>
              <MessageLinkCard url={cardLink.url} state={linkCard} isSent />
              {shouldRenderText && (
                <div className={styles.placeCaption}>
                  {renderWithLinks(body, cardLink)}
                </div>
              )}
            </div>
            <span className={styles.placeTime}>
              {t("messages:share.previewTime")}
            </span>
          </>
        ) : (
          <div className={styles.bubble}>
            {cardUrl && (
              <MessageLinkCard url={cardUrl} state={linkCard} isSent />
            )}
            {shouldRenderText && (
              <span className={styles.text}>
                {renderWithLinks(body, placeLink)}
              </span>
            )}
            <span className={styles.time}>
              {t("messages:share.previewTime")}
            </span>
          </div>
        )}
      </div>
    </section>
  );
}

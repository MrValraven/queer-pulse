// src/features/messages/useTextBubbleLinkCard.ts
import { useTranslation } from "../../shared/i18n/useTranslation";
import {
  findPostLinks,
  isOwnPostLinkUrl,
} from "../../shared/links/postLinkCards/postLinkCards";
import type { CinemaLinkMatch } from "../cinema/share/cinemaLinkTarget";
import type { StudioLinkMatch } from "../studio/share/studioLinkTarget";
import {
  useMessageLinkCard,
  type MessageLinkCardState,
} from "./api/useMessageLinkCard";
import { resolveChatEventLink, resolveChatPlaceLink } from "./chatPlaceLink";
import {
  internalGatheringParam,
  internalPlaceSlug,
} from "./internalLinkTargets";
import { firstLinkUrl, type ChatPlaceLinkInfo } from "./linkify";

export interface TextBubbleLinkCard {
  /** The Studio link the bubble turns into a player, when there is one. */
  studioMatch: StudioLinkMatch | null;
  /** The Cinema film link the bubble turns into a card, when there is one and
   *  no Studio link took the card slot. */
  cinemaMatch: CinemaLinkMatch | null;
  /** The URL the card resolves, or `null` when the bubble shows no card. */
  cardUrl: string | null;
  linkCard: MessageLinkCardState;
  /** Set once the card resolved as a real directory place. */
  placeLink: ChatPlaceLinkInfo | undefined;
  /** Set once the card settled as an event, resolved or unavailable. */
  eventLink: ChatPlaceLinkInfo | undefined;
  /** False for a link-only message once its card has settled. */
  shouldRenderText: boolean;
}

/**
 * Which card a text bubble shows and whether its text stays: the hand-off
 * decision `TextBubble` (MessageBubbleBody.tsx) makes before it picks the
 * Studio, place or event bubble, or keeps its own coloured surface. Split out
 * so that component stays under the line cap. It calls every hook it needs
 * unconditionally, so the caller's hook order never depends on the link.
 */
export function useTextBubbleLinkCard({
  text,
  isSent,
  isPendingConnection,
}: {
  text: string;
  isSent: boolean;
  isPendingConnection: boolean;
}): TextBubbleLinkCard {
  const { t } = useTranslation();
  // The bubble shows one card (`firstKindOnly`), Studio first. A Studio link
  // wins the card slot even when another link comes first: it is the one link
  // this bubble turns into a player (Studio rich cards). A Cinema film link
  // takes the slot only when no Studio link did.
  const [cardLinkMatch] = findPostLinks(text, { precedence: "firstKindOnly" });
  const studioMatch =
    cardLinkMatch?.kind === "studio" ? cardLinkMatch.match : null;
  const cinemaMatch =
    cardLinkMatch?.kind === "cinema" ? cardLinkMatch.match : null;
  const previewUrl = studioMatch?.url ?? cinemaMatch?.url ?? firstLinkUrl(text);
  // SEC-23: a stranger's external link gets no card. Unfurling it on this
  // reader's render would tell the linked host when the thread was opened;
  // the link stays in the text. Own place, event and Studio cards are never
  // unfurled: an event resolves through the reader's own event API call.
  const isStrangerExternalLink =
    isPendingConnection &&
    !isSent &&
    !!previewUrl &&
    !isOwnPostLinkUrl(previewUrl) &&
    internalPlaceSlug(previewUrl) === null &&
    internalGatheringParam(previewUrl) === null;
  const cardUrl = isStrangerExternalLink ? null : previewUrl;
  const linkCard = useMessageLinkCard(cardUrl);
  // The place-name link `renderWithLinks` swaps `previewUrl` for, once the
  // card resolved as a real directory place (never for the ordinary OG
  // unfurl case); see `resolveChatPlaceLink`'s own doc. An event link gets
  // the same swap once it settles (`resolveChatEventLink`).
  const placeLink = resolveChatPlaceLink(cardUrl, linkCard);
  const eventLink = resolveChatEventLink(
    cardUrl,
    linkCard,
    t("messages:linkPreview.eventUnavailableTitle"),
  );
  // "Link-only": the whole message, trimmed, IS the matched link, with
  // nothing else to read. Compared against the raw (un-normalized) text too,
  // since `firstLinkUrl` upgrades a bare `www.` host to an `https://` href
  // and a literal `===` against that normalized form would miss the common
  // "www.example.com" case.
  const trimmedText = text.trim();
  const isLinkOnlyMessage =
    !!previewUrl &&
    (trimmedText === previewUrl || `https://${trimmedText}` === previewUrl);
  // Only drop the text once the card has genuinely resolved to something:
  // never mid-flight (the link would vanish with nothing to replace it yet)
  // and never for an empty/failed unfurl (the link stays the only content).
  // A Studio target counts only when `findPostLinks` gave `studioMatch` too:
  // a bare `www.` Studio link reaches the hook through `firstLinkUrl` and
  // stays text.
  // The same holds for a Cinema target and `cinemaMatch`. An event link
  // counts once it settles, resolved or unavailable.
  const isPreviewResolved =
    !linkCard.isLoading &&
    linkCard.hasContent &&
    (studioMatch !== null || linkCard.studioTarget === null) &&
    (cinemaMatch !== null || !linkCard.cinemaTarget);
  const shouldRenderText = !(isLinkOnlyMessage && isPreviewResolved);
  return {
    studioMatch,
    cinemaMatch,
    cardUrl,
    linkCard,
    placeLink,
    eventLink,
    shouldRenderText,
  };
}

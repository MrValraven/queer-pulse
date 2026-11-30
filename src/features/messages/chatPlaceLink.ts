import { businessPath, routes } from "../../app/routeMap";
import { gatheringPath } from "../gatherings/gatheringPaths";
import type { MessageLinkCardState } from "./api/useMessageLinkCard";
import type { ChatPlaceLinkInfo } from "./linkify";

/**
 * Builds `renderWithLinks`'s optional `placeLink` argument from a
 * `useMessageLinkCard` state, or `undefined` when the card is not (yet, or
 * ever) a resolved place. Shared by `TextBubble` (MessageBubbleBody.tsx) and
 * `ShareToChatPreview` so the sent bubble and its live preview swap the same
 * URL for the same place-name link and can never disagree.
 *
 * `previewUrl` is the same `firstLinkUrl(text)` value both callers already
 * pass into `useMessageLinkCard`; reusing it here (rather than reading
 * `linkCard.placeSlug` back into a URL) is what keeps `ChatPlaceLinkInfo.url`
 * comparable with `===` against a URL match found while splitting `text`.
 */
export function resolveChatPlaceLink(
  previewUrl: string | null,
  linkCard: Pick<MessageLinkCardState, "placeSlug" | "place">,
): ChatPlaceLinkInfo | undefined {
  if (!previewUrl || !linkCard.placeSlug || !linkCard.place) return undefined;
  return {
    url: previewUrl,
    name: linkCard.place.name,
    to: businessPath(linkCard.place.slug),
  };
}

/** The in-app route for a raw `/gatherings/<param>` route param, the way
 *  `gatheringPath` builds one. Used where only the param is known (an event
 *  the reader can't open), so a tap stays inside the app. */
export function eventParamPath(eventParam: string): string {
  return `${routes.gatherings}/${encodeURIComponent(eventParam)}`;
}

/**
 * The event twin of `resolveChatPlaceLink`: once an event link settles, its
 * URL in the caption becomes an in-app link named after the event. A resolved
 * event lends its title and canonical path. One the reader can't open lends
 * only `unavailableName` (the neutral card's own title) and the path built
 * from the param, so the caption names no detail the card itself withholds.
 * `undefined` while the event is still loading, and for every other link.
 */
export function resolveChatEventLink(
  previewUrl: string | null,
  linkCard: Pick<
    MessageLinkCardState,
    "eventParam" | "event" | "isEventUnavailable"
  >,
  unavailableName: string,
): ChatPlaceLinkInfo | undefined {
  if (!previewUrl || linkCard.eventParam === null) return undefined;
  if (linkCard.event) {
    return {
      url: previewUrl,
      name: linkCard.event.title,
      to: gatheringPath(linkCard.event.slug),
    };
  }
  if (!linkCard.isEventUnavailable) return undefined;
  return {
    url: previewUrl,
    name: unavailableName,
    to: eventParamPath(linkCard.eventParam),
  };
}

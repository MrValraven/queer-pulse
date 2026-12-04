import { useDemoMode } from "../../../app/providers/DemoModeProvider";
import { ApiError } from "../../../shared/api/client";
import type { LinkPreviewResponse } from "../../../shared/contracts/contracts";
import { useEvent } from "../../gatherings/api/useEvent";
import { gatheringDetails, type GatheringDetail } from "../../gatherings/data";
import { gatheringSlugFromParam } from "../../gatherings/gatheringPaths";
import { useDirectoryPlace } from "../../marketing/api/useDirectory";
import type { DirectoryPlace } from "../../marketing/directoryPlaces";
import {
  isOwnPostLinkUrl,
  postLinkForUrl,
} from "../../../shared/links/postLinkCards/postLinkCards";
import type { CinemaLinkTarget } from "../../cinema/share/cinemaLinkTarget";
import type { StudioLinkTarget } from "../../studio/share/studioLinkTarget";
import {
  internalGatheringParam,
  internalPlaceSlug,
} from "../internalLinkTargets";
import { hasPreviewContent, useLinkPreview } from "./useLinkPreview";

export interface MessageLinkCardState {
  /** Set when `url` is a Studio track, release or playlist link: the caller
   *  renders the Studio card. Every own-origin `/studio` URL (cards, artist
   *  pages, preview links) skips the OpenGraph unfurl entirely. */
  studioTarget: StudioLinkTarget | null;
  /** Set when `url` is a Cinema film link: the caller renders the Cinema
   *  card. Every own-origin `/cinema` URL skips the place, event and
   *  OpenGraph paths, so none reaches `GET /link-preview`. Optional so
   *  existing state literals keep compiling; `useMessageLinkCard` always
   *  sets it. */
  cinemaTarget?: CinemaLinkTarget | null;
  /** The place slug when `url` is a QueerPulse directory place link AND that
   *  place resolved; `null` for every other link, including a place link
   *  whose slug turned out not to exist (see `hasContent`'s doc). Callers
   *  branch on this to pick which card body to render. */
  placeSlug: string | null;
  /** The resolved place, when `placeSlug` is set. */
  place: DirectoryPlace | undefined;
  /** The raw `/gatherings/<param>` route param when `url` is a QueerPulse
   *  event link, whether or not the reader can see that event; `null` for
   *  every other link. Callers branch on this to render an event card. */
  eventParam: string | null;
  /** The event as the reader's own `useEvent` call returned it. Set only when
   *  `eventParam` is set and the event resolved; `undefined` while loading and
   *  whenever `isEventUnavailable` is true. A failed refetch for any reason
   *  besides 403 or 404 keeps the cached event here. */
  event: GatheringDetail | undefined;
  /** True once an event link settled with nothing the reader may see: the
   *  event API answered 403 or 404, or, in demo, the slug is not in the mock
   *  registry (`resolveGathering` would fall back to a default event, which
   *  must never show as the linked one). The caller renders the neutral card,
   *  which names no details. Any other error (a 5xx, offline) with no cached
   *  event leaves this false and `hasContent` false, so the link stays text. */
  isEventUnavailable: boolean;
  /** The ordinary OG unfurl, resolved for every non-place, non-event link,
   *  and, as a fallback, for a place link whose slug didn't resolve to a real
   *  place. */
  ogPreview: LinkPreviewResponse | undefined;
  /** True while the card's content is still being determined: the place or
   *  event fetch, or (once a place link is confirmed unresolved) the OG
   *  fallback fetch, is in flight. */
  isLoading: boolean;
  /** True once the card has something worth rendering, of any kind. An event
   *  link counts once it settles as resolved or unavailable. */
  hasContent: boolean;
}

/**
 * One resolver for the "what does this bubble's link card show" question,
 * shared by `TextBubble` (MessageBubbleBody.tsx) and `ShareToChatPreview` so
 * the sent bubble and its live preview can never disagree.
 *
 * A QueerPulse directory place link (`internalPlaceSlug(url)`) resolves the
 * real place via `useDirectoryPlace` and skips the OpenGraph fetch entirely,
 * since unfurling a place URL would only ever return the SPA shell's generic
 * QueerPulse card, never the place itself. Every other link keeps today's
 * `useLinkPreview` unfurl. A place link whose slug 404s (or matches nothing
 * in demo) falls back to the ordinary OG path once that's known, so an
 * unknown slug still shows *something* rather than a permanently broken card.
 *
 * `useDirectoryPlace(undefined)` is a no-op query (its own `enabled` gate),
 * so calling it unconditionally, rather than only for a place link, keeps
 * this a single hook with a stable call order regardless of which kind of
 * link the message carries.
 *
 * A QueerPulse event link (`internalGatheringParam(url)`) resolves through the
 * reader's own `useEvent`, so the card shows exactly what the event page would
 * show them, and skips both the place lookup and the OpenGraph fetch (the
 * event routes are members-only and serve the same SPA shell). `useEvent` is
 * called unconditionally, with `undefined` and `enabled: false` for any other
 * link and for a demo slug the mock registry doesn't hold, for the same
 * stable hook order with no query run. A reader who may not see the event
 * (a 403 or 404) gets `isEventUnavailable` and never any event details.
 *
 * An own-origin `/studio` URL (`isOwnStudioUrl`) branches off first: a
 * track, release or playlist link comes back as `studioTarget` for the
 * caller's Studio card, settled at once (`isLoading` false, `hasContent`
 * true), and any other Studio URL (an artist page, a preview link) settles
 * with nothing to show, so its text stays as typed. Either way the URL goes
 * to neither the place lookup nor `GET /link-preview`: a preview token is a
 * bearer secret.
 *
 * An own-origin `/cinema` URL (`isOwnCinemaUrl`) branches off the same way: a
 * film link comes back as `cinemaTarget` for the Cinema card, settled at once,
 * and any other Cinema URL settles with nothing to show. Neither reaches the
 * place lookup, the event lookup or `GET /link-preview`, which refuses every
 * own-origin Cinema URL.
 */
export function useMessageLinkCard(url: string | null): MessageLinkCardState {
  // Branches before the place and OpenGraph paths, so a Studio URL is never
  // sent to GET /link-preview (spec section 2; a preview token is a bearer
  // secret). The same for a Cinema URL: the backend refuses a preview for
  // every own `/cinema` URL, so asking would only cost a failed request.
  const isOwnCard = url !== null && isOwnPostLinkUrl(url);
  // A card URL always sits in its own kind's area, so reading the card only
  // for an own URL gives each kind's target exactly.
  const ownPostLink = isOwnCard && url ? postLinkForUrl(url) : null;
  const studioTarget =
    ownPostLink?.kind === "studio" ? ownPostLink.target : null;
  const cinemaTarget =
    ownPostLink?.kind === "cinema" ? ownPostLink.target : null;
  const eventParam = url && !isOwnCard ? internalGatheringParam(url) : null;
  const isEventLink = eventParam !== null;
  const placeSlug =
    url && !isOwnCard && !isEventLink ? internalPlaceSlug(url) : null;
  const isPlaceLink = placeSlug !== null;
  const { demoMode } = useDemoMode();
  const isKnownDemoEvent =
    isEventLink &&
    Object.hasOwn(gatheringDetails, gatheringSlugFromParam(eventParam));
  // In demo, an unknown slug never reaches `resolveGathering`, whose default
  // event fallback would also log `warnIfUnresolvedGathering`'s warning.
  const shouldQueryEvent = isEventLink && (!demoMode || isKnownDemoEvent);
  const eventQuery = useEvent(
    shouldQueryEvent ? (eventParam ?? undefined) : undefined,
    { enabled: shouldQueryEvent },
  );
  const isEventSettled = isEventLink && !eventQuery.isLoading;
  const eventError = eventQuery.error;
  // Only the API saying "not yours to see" (403) or "no such event" (404)
  // names the neutral card's reason. Any other failure (a 5xx, a fetch paused
  // offline) falls back on the cached event, or on no card at all.
  const isEventForbiddenOrMissing =
    eventError instanceof ApiError &&
    (eventError.status === 403 || eventError.status === 404);
  const isEventUnavailable =
    isEventSettled &&
    (demoMode ? !isKnownDemoEvent : isEventForbiddenOrMissing);
  const event =
    isEventSettled && !isEventUnavailable
      ? eventQuery.data?.gathering
      : undefined;
  const isEventCardSettled = event !== undefined || isEventUnavailable;
  const placeQuery = useDirectoryPlace(placeSlug ?? undefined);
  const isPlaceSettled = !isPlaceLink || !placeQuery.isLoading;
  const isPlaceResolved = isPlaceLink && isPlaceSettled && !!placeQuery.place;
  const needsOgFallback =
    !isOwnCard &&
    !isEventLink &&
    (!isPlaceLink || (isPlaceSettled && !isPlaceResolved));
  const ogPreviewQuery = useLinkPreview(needsOgFallback ? url : null);
  const isOgResolved = hasPreviewContent(ogPreviewQuery.data);

  const isLoading = isOwnCard
    ? false
    : isEventLink
      ? eventQuery.isLoading
      : isPlaceLink
        ? placeQuery.isLoading || (needsOgFallback && ogPreviewQuery.isLoading)
        : ogPreviewQuery.isLoading;

  return {
    studioTarget,
    cinemaTarget,
    placeSlug: isPlaceResolved ? placeSlug : null,
    place: placeQuery.place,
    eventParam,
    event,
    isEventUnavailable,
    ogPreview: needsOgFallback ? ogPreviewQuery.data : undefined,
    isLoading,
    hasContent:
      studioTarget !== null ||
      cinemaTarget !== null ||
      isPlaceResolved ||
      isEventCardSettled ||
      (needsOgFallback && isOgResolved),
  };
}

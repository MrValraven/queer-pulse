import { routes } from "../../app/routeMap";
import {
  FUNDING_CATEGORY_ID,
  FUNDING_MUSIC_TAG,
} from "../forum/funding/funding.data";
import type { StudioListeningRange } from "./api/studioListening.types";
import {
  buildStudioLinkParam,
  rememberStudioLinkId,
  type StudioLinkItemKind,
} from "./studioLinkParam";
import type {
  StudioFormat,
  StudioGenre,
  StudioMood,
  StudioSearchType,
} from "./api/studio.types";

// Studio's item links. A playlist, release or track link is readable:
// `/studio/<playlist|album|track>/<name>-<code>`, the item's name as a slug
// and the first 8 characters of its id (studioLinkParam.ts). The old
// `?id=` routes stay mounted and redirect. Other Studio pages still carry
// their id as a query parameter.

/** The route segment every readable item route names its param by. */
export const STUDIO_LINK_ROUTE_PARAM = "linkParam";
export const STUDIO_PLAYLIST_ROUTE = `${routes.studioPlaylist}/:${STUDIO_LINK_ROUTE_PARAM}`;
export const STUDIO_RELEASE_ROUTE = `${routes.studioAlbum}/:${STUDIO_LINK_ROUTE_PARAM}`;
export const STUDIO_TRACK_ROUTE = `${routes.studioTrack}/:${STUDIO_LINK_ROUTE_PARAM}`;

const STUDIO_ITEM_ROUTE_BY_KIND: Readonly<Record<StudioLinkItemKind, string>> =
  {
    playlist: routes.studioPlaylist,
    release: routes.studioAlbum,
    track: routes.studioTrack,
  };

/** Builds the readable link and remembers which id its param points at, so
 *  the page it opens reads the id without resolving the param. */
export function studioItemPath(
  kind: StudioLinkItemKind,
  id: string,
  name: string | null,
): string {
  const linkParam = buildStudioLinkParam(id, name);
  rememberStudioLinkId(kind, linkParam, id);
  return `${STUDIO_ITEM_ROUTE_BY_KIND[kind]}/${encodeURIComponent(linkParam)}`;
}

export const studioPlaylistPath = (
  playlistId: string,
  playlistName: string | null,
) => studioItemPath("playlist", playlistId, playlistName);
export const studioReleasePath = (
  releaseId: string,
  releaseTitle: string | null,
) => studioItemPath("release", releaseId, releaseTitle);
export const studioTrackPath = (trackId: string, trackTitle: string | null) =>
  studioItemPath("track", trackId, trackTitle);
export const studioArtistPath = (subprofileId: string) =>
  `${routes.studioArtist}?id=${encodeURIComponent(subprofileId)}`;

export function studioSearchPath(
  query: string,
  type: StudioSearchType = "all",
  genre: StudioGenre | null = null,
): string {
  const params = new URLSearchParams();
  if (query.trim()) params.set("q", query.trim());
  if (type !== "all") params.set("type", type);
  if (genre) params.set("genre", genre);
  const queryString = params.toString();
  return queryString
    ? `${routes.studioSearch}?${queryString}`
    : routes.studioSearch;
}

/** The upload flow; with an id it reopens that release for editing. */
export const studioUploadPath = (releaseId?: string) =>
  releaseId
    ? `${routes.studioUpload}?release=${encodeURIComponent(releaseId)}`
    : routes.studioUpload;

/** A field of the release editor: the step that holds it and the field's id
 *  as the hash, which the upload flow focuses once the step renders. */
export function studioReleaseFieldPath(
  releaseId: string,
  step: "release" | "tracks",
  fieldId: string,
): string {
  const stepQuery = step === "release" ? "" : `&step=${step}`;
  return `${studioUploadPath(releaseId)}${stepQuery}#${encodeURIComponent(fieldId)}`;
}

/** A private preview link's page (Studio v3). */
export const studioPreviewPath = (token: string) =>
  `${routes.studioPreview}/${encodeURIComponent(token)}`;
/** The absolute address the owner copies and shares. */
export const studioPreviewUrl = (token: string) =>
  `${window.location.origin}${studioPreviewPath(token)}`;
export const STUDIO_PREVIEW_ROUTE = `${routes.studioPreview}/:token`;

/** A persona's live press kit. */
export const studioPressPath = (subprofileId: string) =>
  `${routes.studioPress}?id=${encodeURIComponent(subprofileId)}`;
/** The press kit editor; without an id it opens on the first persona. */
export const studioPressEditPath = (subprofileId: string | null = null) =>
  subprofileId
    ? `${routes.studioPressEdit}?persona=${encodeURIComponent(subprofileId)}`
    : routes.studioPressEdit;
/** The A4 one-sheet; `shouldPrint` opens the print dialog once it is ready. */
export const studioPressPrintPath = (
  subprofileId: string,
  shouldPrint = false,
) =>
  `${routes.studioPressPrint}?id=${encodeURIComponent(subprofileId)}${shouldPrint ? "&print=1" : ""}`;

/** Liked tracks live on their own page (routes.studioLiked). "purchases"
 *  lists the music the member bought from artists, last. */
export const STUDIO_LIBRARY_TABS = [
  "playlists",
  "releases",
  "artists",
  "purchases",
] as const;
export type StudioLibraryTab = (typeof STUDIO_LIBRARY_TABS)[number];

/** The library opens on Playlists; the other tabs live in `?tab=`. */
export function studioLibraryPath(tab: StudioLibraryTab = "playlists") {
  return tab === "playlists"
    ? routes.studioLibrary
    : `${routes.studioLibrary}?tab=${tab}`;
}

/** Browse by genre, by mood, by format, or a mix (they combine with AND). */
export function studioBrowsePath(
  genre: StudioGenre | null = null,
  mood: StudioMood | null = null,
  format: StudioFormat | null = null,
) {
  const params = new URLSearchParams();
  if (genre) params.set("genre", genre);
  if (mood) params.set("mood", mood);
  if (format) params.set("format", format);
  const queryString = params.toString();
  return queryString
    ? `${routes.studioBrowse}?${queryString}`
    : routes.studioBrowse;
}

/** Studio home, narrowed to one format by the chips above the genre row. */
export const studioHomePath = (format: StudioFormat | null) =>
  format
    ? `${routes.studio}?format=${encodeURIComponent(format)}`
    : routes.studio;

/** Episode mode of the upload page: a new episode on a live show, or one
 *  episode to edit. */
export const studioEpisodeUploadPath = (
  releaseId: string,
  trackId: string | null = null,
) =>
  `${routes.studioUpload}?release=${encodeURIComponent(releaseId)}&episode=${encodeURIComponent(trackId ?? "new")}`;

/** A scene page; the slug travels as a query parameter like every other
 *  Studio id. */
export const studioScenePath = (slug: string) =>
  `${routes.studioScene}?slug=${encodeURIComponent(slug)}`;

/** "Your numbers"; with a persona id it opens on that persona. */
export function studioDashboardPath(subprofileId: string | null = null) {
  return subprofileId
    ? `${routes.studioDashboard}?persona=${encodeURIComponent(subprofileId)}`
    : routes.studioDashboard;
}

/** "Your listening"; the 4-week range is the page's default and carries no query. */
export const studioListeningPath = (range: StudioListeningRange = "4w") =>
  range === "4w"
    ? routes.studioListening
    : `${routes.studioListening}?range=${range}`;

/** Payments to confirm (contract 10.4): `confirm` is the default tab and
 *  carries no query; without a persona the page picks one. */
export const STUDIO_PAYMENTS_TABS = ["confirm", "sales"] as const;
export type StudioPaymentsTab = (typeof STUDIO_PAYMENTS_TABS)[number];
export function studioPaymentsPath(
  subprofileId: string | null = null,
  tab: StudioPaymentsTab = "confirm",
): string {
  const params = new URLSearchParams();
  if (subprofileId) params.set("persona", subprofileId);
  if (tab === "sales") params.set("tab", tab);
  const queryString = params.toString();
  return queryString
    ? `${routes.studioPayments}?${queryString}`
    : routes.studioPayments;
}

/** The Getting paid section of Studio settings for one persona. */
export const STUDIO_GETTING_PAID_ANCHOR = "getting-paid";
export const studioGettingPaidPath = (subprofileId: string) =>
  `${routes.studioSettings}?persona=${encodeURIComponent(subprofileId)}#${STUDIO_GETTING_PAID_ANCHOR}`;

/** Funding & Grants filtered to music. The forum reads `category`,
 *  `fundingView` and `tag` from its URL (useForumUrlParams). */
const musicFundingPath = (fundingView: "open" | "asks") =>
  `${routes.forum}?category=${FUNDING_CATEGORY_ID}&fundingView=${fundingView}&tag=${FUNDING_MUSIC_TAG}`;
export const STUDIO_MUSIC_CALLS_HREF = musicFundingPath("open");
export const STUDIO_MUSIC_FUNDRAISERS_HREF = musicFundingPath("asks");
/** The composer seeded with the music tag (`?tag=`, read once by
 *  useComposeThreadSeeds); the member picks open call or fundraiser there. */
export const STUDIO_NEW_MUSIC_FUNDING_POST_HREF = `${routes.forumNew}?tag=${FUNDING_MUSIC_TAG}`;

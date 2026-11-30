import type { QueryClient } from "@tanstack/react-query";
import { studioErrorCodeOf } from "./studio.api";
import type { StudioLinkItemKind } from "../studioLinkParam";
import type { StudioListeningRange } from "./studioListening.types";
import type {
  StudioFormat,
  StudioGenre,
  StudioMood,
  StudioSearchType,
} from "./studio.types";

/** Every Studio query key starts with "studio" so one invalidation reaches
 *  them all, and carries `demoMode` so the two modes never share a cache. */
export const studioKeys = {
  all: ["studio"] as const,
  /** Every member's and both modes' access query. */
  meAll: ["studio", "me"] as const,
  me: (demoMode: boolean, userId: string | null) =>
    ["studio", "me", demoMode, userId] as const,
  releases: (demoMode: boolean) => ["studio", "releases", demoMode] as const,
  release: (demoMode: boolean, releaseId: string) =>
    ["studio", "release", demoMode, releaseId] as const,
  /** The publish checklist's sources, read once per release. The ids of the
   *  tracks with audio ride in the key, so a new track reads again. */
  releaseTrackSourcesAll: (demoMode: boolean) =>
    ["studio", "releaseTrackSources", demoMode] as const,
  releaseTrackSources: (
    demoMode: boolean,
    releaseId: string,
    trackIds: readonly string[],
  ) =>
    ["studio", "releaseTrackSources", demoMode, releaseId, trackIds] as const,
  track: (demoMode: boolean, trackId: string) =>
    ["studio", "track", demoMode, trackId] as const,
  /** Which id a readable link param (`<name>-<code>`) names, asked once per
   *  pasted param. The answer never changes, so it never goes stale. */
  link: (demoMode: boolean, kind: StudioLinkItemKind, linkParam: string) =>
    ["studio", "link", demoMode, kind, linkParam] as const,
  /** A track's stream analysis (peaks, loudness, peak) as the player last
   *  read it. Holds no URL. */
  streamAnalysis: (demoMode: boolean, trackId: string) =>
    ["studio", "streamAnalysis", demoMode, trackId] as const,
  artist: (demoMode: boolean, subprofileId: string) =>
    ["studio", "artist", demoMode, subprofileId] as const,
  /** Landing v2: the public landing read. */
  landing: (demoMode: boolean) => ["studio", "landing", demoMode] as const,
  /** Landing v2: the founding artists read (shelf and badge id set). */
  foundingArtists: (demoMode: boolean) =>
    ["studio", "foundingArtists", demoMode] as const,
  /** Landing v2: a persona's Studio page requests on the dashboard. */
  landingPreviews: (demoMode: boolean, subprofileId: string) =>
    ["studio", "landingPreviews", demoMode, subprofileId] as const,
  search: (
    demoMode: boolean,
    query: string,
    type: StudioSearchType,
    genre: StudioGenre | null,
    mood: StudioMood | null = null,
    format: StudioFormat | null = null,
  ) =>
    [
      "studio",
      "search",
      demoMode,
      query,
      type,
      genre ?? "any",
      mood ?? "any",
      format ?? "any",
    ] as const,
  // Studio v2. `browse` sits outside "releases" on purpose: the demo patches
  // the home grid under that key, and a genre list must not receive a card
  // of another genre.
  genres: (demoMode: boolean) => ["studio", "genres", demoMode] as const,
  browse: (
    demoMode: boolean,
    genre: StudioGenre | null,
    mood: StudioMood | null = null,
    format: StudioFormat | null = null,
  ) =>
    [
      "studio",
      "browse",
      demoMode,
      genre ?? "none",
      mood ?? "none",
      format ?? "none",
    ] as const,
  myPlaylists: (demoMode: boolean) =>
    ["studio", "playlists", "mine", demoMode] as const,
  playlist: (demoMode: boolean, playlistId: string) =>
    ["studio", "playlist", demoMode, playlistId] as const,
  memberPlaylists: (demoMode: boolean, memberSlug: string) =>
    ["studio", "memberPlaylists", demoMode, memberSlug] as const,
  /** The owner's own profile-playlists setting (shown flag, featured ids). */
  profilePlaylists: (demoMode: boolean) =>
    ["studio", "profilePlaylists", demoMode] as const,
  trackPlaylists: (demoMode: boolean, trackId: string) =>
    ["studio", "trackPlaylists", demoMode, trackId] as const,
  /** Collaborative playlists: who edits one playlist, and the persona
   *  co-owners its owner can pick, per search. */
  playlistEditors: (demoMode: boolean, playlistId: string) =>
    ["studio", "playlistEditors", demoMode, playlistId] as const,
  playlistEditorCandidatesAll: (demoMode: boolean, playlistId: string) =>
    ["studio", "playlistEditorCandidates", demoMode, playlistId] as const,
  playlistEditorCandidates: (
    demoMode: boolean,
    playlistId: string,
    searchQuery: string,
  ) =>
    [
      "studio",
      "playlistEditorCandidates",
      demoMode,
      playlistId,
      searchQuery,
    ] as const,
  /** Liked songs, the member's `studio_track` saves. The demo appends the
   *  saved ids, so a like or an unlike reads the list again. */
  likedTracks: (demoMode: boolean) =>
    ["studio", "likedTracks", demoMode] as const,
  /** One track's liked state, read from the server by a heart whose track
   *  the Saved store does not hold. The member's scope keeps one member's
   *  answer from another's on a shared device. */
  likedStatus: (scopeId: string | null, trackId: string) =>
    ["studio", "likedStatus", scopeId, trackId] as const,
  stats: (demoMode: boolean, subprofileId: string) =>
    ["studio", "stats", demoMode, subprofileId] as const,
  /** The public playlists holding a persona's tracks, one cursor list. */
  placements: (demoMode: boolean, subprofileId: string) =>
    ["studio", "placements", demoMode, subprofileId] as const,
  /** A persona's reached milestones, newest first. */
  milestones: (demoMode: boolean, subprofileId: string) =>
    ["studio", "milestones", demoMode, subprofileId] as const,
  /** The card a shared milestone link reads, keyed by the milestone alone. */
  milestoneCard: (demoMode: boolean, milestoneId: string) =>
    ["studio", "milestoneCard", demoMode, milestoneId] as const,
  // Dashboard Part 2: listening.
  /** One range of the listener's summary. */
  listeningSummary: (demoMode: boolean, range: StudioListeningRange) =>
    ["studio", "listeningSummary", demoMode, range] as const,
  /** Every range at once, for Clear. */
  listeningSummaries: (demoMode: boolean) =>
    ["studio", "listeningSummary", demoMode] as const,
  /** The listener's recent history pages. */
  listeningRecent: (demoMode: boolean) =>
    ["studio", "listeningRecent", demoMode] as const,
  /** The artists the listener supports. */
  listeningSupporting: (demoMode: boolean) =>
    ["studio", "listeningSupporting", demoMode] as const,
  /** The caller's supporter state for one artist persona. */
  supporter: (demoMode: boolean, subprofileId: string) =>
    ["studio", "supporter", demoMode, subprofileId] as const,
  /** An artist persona's plays per day. */
  artistPlays: (demoMode: boolean, subprofileId: string) =>
    ["studio", "artistPlays", demoMode, subprofileId] as const,
  /** An artist persona's top supporters. */
  topSupporters: (demoMode: boolean, subprofileId: string) =>
    ["studio", "topSupporters", demoMode, subprofileId] as const,
  followedArtists: (demoMode: boolean) =>
    ["studio", "followedArtists", demoMode] as const,
  // Studio open pages. Player settings are one row per member; the three
  // staff review queues are separate lists so a decision patches one of them
  // and re-reads the others.
  playback: (demoMode: boolean) => ["studio", "playback", demoMode] as const,
  /** The account's Studio welcome (seen bit and picks). Live only: the demo
   *  keeps its welcome in this device's storage. Carries the member id, so
   *  one member's answer is never read for the next on a shared browser. */
  welcome: (memberId: string | null) =>
    ["studio", "welcome", memberId] as const,
  reviewReports: (demoMode: boolean) =>
    ["studio", "review", "reports", demoMode] as const,
  reviewDisputes: (demoMode: boolean) =>
    ["studio", "review", "disputes", demoMode] as const,
  reviewWithdrawn: (demoMode: boolean) =>
    ["studio", "review", "withdrawn", demoMode] as const,
  // Studio discovery.
  moods: (demoMode: boolean) => ["studio", "moods", demoMode] as const,
  curation: (demoMode: boolean) => ["studio", "curation", demoMode] as const,
  scenes: (demoMode: boolean) => ["studio", "scenes", demoMode] as const,
  scene: (demoMode: boolean, slug: string) =>
    ["studio", "scene", demoMode, slug] as const,
  sceneReleases: (demoMode: boolean, slug: string) =>
    ["studio", "sceneReleases", demoMode, slug] as const,
  personaCredits: (demoMode: boolean, trackId: string) =>
    ["studio", "personaCredits", demoMode, trackId] as const,
  creditCandidate: (demoMode: boolean, handle: string) =>
    ["studio", "creditCandidate", demoMode, handle] as const,
  creditInbox: (demoMode: boolean) =>
    ["studio", "creditInbox", demoMode] as const,
  creditPendingCount: (demoMode: boolean) =>
    ["studio", "creditPendingCount", demoMode] as const,
  appearsOn: (demoMode: boolean, subprofileId: string) =>
    ["studio", "appearsOn", demoMode, subprofileId] as const,
  /** Every persona's Appears on in one mode: a credit write refreshes them
   *  all, since the remover does not know which persona page is cached. */
  appearsOnAll: (demoMode: boolean) =>
    ["studio", "appearsOn", demoMode] as const,
  relatedArtists: (demoMode: boolean, subprofileId: string) =>
    ["studio", "relatedArtists", demoMode, subprofileId] as const,
  // Studio artist kinds. `formatReleases` sits outside "releases" for the
  // reason `browse` does: the demo patches the home grid under that key.
  formats: (demoMode: boolean) => ["studio", "formats", demoMode] as const,
  formatReleases: (demoMode: boolean, format: StudioFormat) =>
    ["studio", "formatReleases", demoMode, format] as const,
  latestEpisodes: (demoMode: boolean) =>
    ["studio", "latestEpisodes", demoMode] as const,
  // Studio v3. A preview is keyed by its token alone: the page holds no
  // release id until the answer arrives.
  studioPreview: (demoMode: boolean, token: string) =>
    ["studio", "studioPreview", demoMode, token] as const,
  // "studioPressKit", apart from the org-level press kit (`usePressKit`,
  // `/about/press-kit`) that exists elsewhere in the app.
  studioPressKit: (demoMode: boolean, subprofileId: string) =>
    ["studio", "studioPressKit", demoMode, subprofileId] as const,
  // Studio purchases (contract 10.2).
  /** The buy panel's offer for one release or track. */
  offer: (demoMode: boolean, kind: "release" | "track", itemId: string) =>
    ["studio", "offer", demoMode, kind, itemId] as const,
  /** Every offer in one mode, for a purchase write or a price change. */
  offersAll: (demoMode: boolean) => ["studio", "offer", demoMode] as const,
  /** The supporter wall of one release, cursor pages. */
  releaseWall: (demoMode: boolean, releaseId: string) =>
    ["studio", "releaseWall", demoMode, releaseId] as const,
  /** Both lists in both modes, for a create, cancel or decision. */
  myPurchasesAll: ["studio", "myPurchases"] as const,
  /** The buyer's own purchases: every status, or confirmed for the account page. */
  myPurchases: (demoMode: boolean, status: "all" | "confirmed") =>
    ["studio", "myPurchases", demoMode, status] as const,
  /** The buyer's wall choice for one purchase. */
  purchaseWall: (demoMode: boolean, purchaseId: string) =>
    ["studio", "purchaseWall", demoMode, purchaseId] as const,
  /** One persona's ways to get paid. */
  paymentMethods: (demoMode: boolean, subprofileId: string) =>
    ["studio", "paymentMethods", demoMode, subprofileId] as const,
  /** One persona's payments to confirm, oldest first. */
  purchaseInbox: (demoMode: boolean, subprofileId: string) =>
    ["studio", "purchaseInbox", demoMode, subprofileId] as const,
  /** One persona's confirmed sales, newest first. */
  sales: (demoMode: boolean, subprofileId: string) =>
    ["studio", "sales", demoMode, subprofileId] as const,
  /** One persona's sales totals, last 28 days and all time. */
  salesTotals: (demoMode: boolean, subprofileId: string) =>
    ["studio", "salesTotals", demoMode, subprofileId] as const,
  /** Payments to confirm across every persona of the caller (the menu dot). */
  salesPendingCount: (demoMode: boolean) =>
    ["studio", "salesPendingCount", demoMode] as const,
};

/** A Studio request refused with `studio_access_required` means the grant was
 *  withdrawn since GET /studio/me answered. Reading it again flips the gate to
 *  the teaser, and the player stops on the same signal. */
export function onStudioAccessLost(
  queryClient: QueryClient,
  error: unknown,
): void {
  if (studioErrorCodeOf(error) !== "studio_access_required") return;
  void queryClient.invalidateQueries({ queryKey: studioKeys.meAll });
}

/** Runs one Studio read, reporting a withdrawn grant before it rethrows. */
export async function readStudio<Result>(
  queryClient: QueryClient,
  read: () => Promise<Result>,
): Promise<Result> {
  try {
    return await read();
  } catch (error) {
    onStudioAccessLost(queryClient, error);
    throw error;
  }
}

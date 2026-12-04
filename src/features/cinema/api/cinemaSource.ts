import type { QueryClient } from "@tanstack/react-query";
import type { FeatureSourceBase } from "../../../shared/api/featureSourceSeam";
import type {
  CinemaBrowseFacets,
  CinemaCollection,
  CinemaCollectionCard,
  CinemaCurator,
  CinemaFilmmaker,
  CinemaHome,
  CinemaIdentityTag,
  CinemaMadeHere,
  CinemaMyCredit,
  CinemaOpenCall,
  CinemaPersonaFilms,
  CinemaPlaybackSession,
  CinemaProgressResult,
  CinemaSubmissionMine,
  CinemaTerms,
  CinemaTitleCard,
  CinemaTitleDetail,
  CinemaTitleKind,
  CreateCinemaSubmissionBody,
  Paginated,
} from "./cinema.types";
import type { CinemaBrowseQuery } from "./cinemaBrowseQuery";

/**
 * What a Cinema adapter needs at runtime. `useCinemaSource` builds it from
 * hooks, so adapters stay plain functions with no React inside. The demo
 * writes read the rows they act on from the cache.
 */
export interface CinemaSourceEnv {
  readonly queryClient: QueryClient;
}

/**
 * What the adapter behind the port can do, named after the UI each flag
 * enables. Hooks and pages read these to decide what to run and show.
 */
export interface CinemaSourceCapabilities {
  /**
   * The member's own submissions and credits live on a server: they go
   * stale, and the submissions list polls while a film file is processing.
   * Without it the list holds only what the demo writes put in the cache,
   * so it never goes stale and never polls.
   */
  readonly isServerKept: boolean;
  /**
   * Cinema renders the prototype showcase: the showcase route table, the
   * showcase pages with their sample films, the showcase nav and footer.
   * Without it the live route table answers, gated on the member's Cinema
   * grant, and a showcase page that has no live twin shows "coming soon".
   */
  readonly hasShowcasePages: boolean;
}

/** The hub, browse, single films and the persona shelf. */
export interface CinemaCatalogPort {
  readonly readHome: (signal?: AbortSignal) => Promise<CinemaHome>;
  /** One page of browse results for an already normalized query. */
  readonly readTitlesPage: (
    query: CinemaBrowseQuery,
    page: number,
    pageSize: number,
    signal?: AbortSignal,
  ) => Promise<Paginated<CinemaTitleCard>>;
  readonly readFacets: (
    kind: CinemaTitleKind | null,
    signal?: AbortSignal,
  ) => Promise<CinemaBrowseFacets>;
  /** Rejects with the API's 404 (`cinema_title_not_found`) for an unknown
   *  slug, in both adapters. */
  readonly readTitleBySlug: (
    slug: string,
    signal?: AbortSignal,
  ) => Promise<CinemaTitleDetail>;
  /** Rejects with the API's 404 (`cinema_title_not_found`) for an unknown id. */
  readonly readTitleById: (
    id: string,
    signal?: AbortSignal,
  ) => Promise<CinemaTitleCard>;
  readonly readMadeHere: (signal?: AbortSignal) => Promise<CinemaMadeHere>;
  readonly readPersonaFilms: (
    subprofileId: string,
    signal?: AbortSignal,
  ) => Promise<CinemaPersonaFilms>;
}

/** Collections, the people pages and the open calls. Each single read
 *  rejects with the API's own 404 code for an unknown slug or handle. */
export interface CinemaProgrammePort {
  readonly readCollections: (
    signal?: AbortSignal,
  ) => Promise<CinemaCollectionCard[]>;
  readonly readCollection: (
    slug: string,
    signal?: AbortSignal,
  ) => Promise<CinemaCollection>;
  readonly readFilmmaker: (
    handle: string,
    signal?: AbortSignal,
  ) => Promise<CinemaFilmmaker>;
  readonly readCurator: (
    handle: string,
    signal?: AbortSignal,
  ) => Promise<CinemaCurator>;
  readonly readOpenCalls: (signal?: AbortSignal) => Promise<CinemaOpenCall[]>;
  readonly readOpenCall: (
    slug: string,
    signal?: AbortSignal,
  ) => Promise<CinemaOpenCall>;
}

/** The submit wizard and the member's own submissions. */
export interface CinemaSubmissionsPort {
  readonly readSubmissionTerms: (signal?: AbortSignal) => Promise<CinemaTerms>;
  readonly readMySubmissions: (
    signal?: AbortSignal,
  ) => Promise<CinemaSubmissionMine[]>;
  readonly createSubmission: (
    body: CreateCinemaSubmissionBody,
  ) => Promise<CinemaSubmissionMine>;
  /** Answers the withdrawn row. */
  readonly withdrawSubmission: (id: string) => Promise<CinemaSubmissionMine>;
  /** Answers the updated row. */
  readonly setSubmissionScreener: (
    submissionId: string,
    screenerUrl: string,
  ) => Promise<CinemaSubmissionMine>;
  /**
   * What a write lands on when the submissions list was never read: the
   * demo fixtures (demo never fetches, so they are the list), or undefined
   * live (the list stays unread so the first read fetches all of it).
   */
  readonly submissionsBeforeFirstRead: () => CinemaSubmissionMine[] | undefined;
}

/** The credits on personas the member owns. Identity tags travel only in
 *  the request body and the answered row. */
export interface CinemaCreditsPort {
  readonly readMyCredits: (signal?: AbortSignal) => Promise<CinemaMyCredit[]>;
  /** `identityTags` arrive already deduplicated. Answers the updated row. */
  readonly setCreditIdentityTags: (
    creditId: string,
    identityTags: CinemaIdentityTag[],
  ) => Promise<CinemaMyCredit>;
  readonly removeCredit: (creditId: string) => Promise<void>;
}

/** Watching a film. A playback session is never cached. */
export interface CinemaPlaybackPort {
  /** Demo has no playable asset and rejects with the API's 404
   *  (`cinema_title_no_playable_asset`). */
  readonly createPlaybackSession: (
    titleId: string,
  ) => Promise<CinemaPlaybackSession>;
  readonly reportProgress: (
    titleId: string,
    positionSeconds: number,
  ) => Promise<CinemaProgressResult>;
}

/**
 * Cinema's member-facing data port (ADR 0002). `useCinemaSource` picks the
 * HTTP or the demo adapter once; each area file in `source/` holds one
 * area's port slice with both adapters. Access to Cinema is read through
 * `useCinemaAccess` (the granted-area module), outside this port.
 */
export interface CinemaSource
  extends
    FeatureSourceBase,
    CinemaCatalogPort,
    CinemaProgrammePort,
    CinemaSubmissionsPort,
    CinemaCreditsPort,
    CinemaPlaybackPort {
  readonly capabilities: CinemaSourceCapabilities;
}

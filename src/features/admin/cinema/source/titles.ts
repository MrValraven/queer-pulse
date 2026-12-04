import type {
  AdminCinemaCounts,
  AdminCinemaTitle,
  AdminCinemaTitleRow,
  AdminCinemaTitlesQuery,
  CinemaPersonaRef,
  CinemaPlaybackSession,
  CinemaTakedownBody,
  CreateCinemaTitleBody,
  Paginated,
  UpdateCinemaTitleBody,
} from "../../../cinema/api/cinema.types";
import type {
  CinemaMuxUploadHandle,
  CinemaMuxUploadOptions,
} from "../../api/cinemaMuxUpload";

/** What a film upload needs from the editor: the film, the file and where
 *  its progress goes. The adapter decides whether the bytes go to Mux. */
export type CinemaAdminVideoUploadRequest = Omit<
  CinemaMuxUploadOptions,
  "demoMode"
>;

/**
 * The films area of the Cinema staff console: the tab badges, the Films tab
 * and the film editor's read, every write on the film itself, the staff
 * preview session, the persona search and the film upload. Every write
 * answers the film as it now stands, except the delete.
 */
export interface CinemaAdminTitlesPort {
  /** The tab badges: submissions received and members waiting for access. */
  readonly readTitleCounts: () => Promise<AdminCinemaCounts>;
  /** One page of the Films tab for a filter, a page number and a search. */
  readonly readTitles: (
    query: AdminCinemaTitlesQuery,
  ) => Promise<Paginated<AdminCinemaTitleRow>>;
  /** The film editor's read of one film. */
  readonly readTitle: (titleId: string) => Promise<AdminCinemaTitle>;
  /** Creates a draft film. */
  readonly createTitle: (
    body: CreateCinemaTitleBody,
  ) => Promise<AdminCinemaTitle>;
  /** Saves the editor's metadata fields. */
  readonly updateTitle: (
    titleId: string,
    body: UpdateCinemaTitleBody,
  ) => Promise<AdminCinemaTitle>;
  /** Publishes the film; refused with the first blocker's code. */
  readonly publishTitle: (titleId: string) => Promise<AdminCinemaTitle>;
  /** Takes the film back off the public catalogue. */
  readonly unpublishTitle: (titleId: string) => Promise<AdminCinemaTitle>;
  /** Takes the film down with a reason code and an optional note. */
  readonly takeDownTitle: (
    titleId: string,
    body: CinemaTakedownBody,
  ) => Promise<AdminCinemaTitle>;
  /** Restores a film that was taken down. */
  readonly restoreTitle: (titleId: string) => Promise<AdminCinemaTitle>;
  /** Deletes the film (Admin). Answers nothing. */
  readonly deleteTitle: (titleId: string) => Promise<void>;
  /** A staff preview session that records no progress and no view. */
  readonly createTitlePreview: (
    titleId: string,
  ) => Promise<CinemaPlaybackSession>;
  /** Up to 20 listenable personas for a credit or a curator seat. `kind`
   *  narrows to one persona kind, or null for every kind. */
  readonly searchListenablePersonas: (
    searchTerm: string,
    kind: string | null,
  ) => Promise<CinemaPersonaRef[]>;
  /** Starts sending a film file. The handle resolves once every byte has
   *  arrived and aborts the transfer on request. */
  readonly uploadTitleVideo: (
    request: CinemaAdminVideoUploadRequest,
  ) => CinemaMuxUploadHandle;
  /** The film's state once its upload has every byte. */
  readonly readTitleAfterUpload: (titleId: string) => Promise<AdminCinemaTitle>;
}

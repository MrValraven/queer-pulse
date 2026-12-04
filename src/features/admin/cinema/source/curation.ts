import type {
  AdminCinemaCollection,
  AdminCinemaOpenCall,
  AdminCinemaProgrammeWeek,
  CinemaCollectionBody,
  CinemaOpenCallBody,
  ReorderCinemaCollectionsBody,
  ReplaceCinemaCollectionCuratorsBody,
  ReplaceCinemaCollectionTitlesBody,
  SaveCinemaProgrammeWeekBody,
} from "../../../cinema/api/cinema.types";

/**
 * The curation area of the Cinema staff console: the collections, the
 * weekly programme and the open calls. Every write answers the record as it
 * now stands, except the deletes.
 */
export interface CinemaAdminCurationPort {
  /** Every collection, by position. */
  readonly readCollections: () => Promise<AdminCinemaCollection[]>;
  /** Creates a draft collection in the last position. */
  readonly createCollection: (
    body: CinemaCollectionBody,
  ) => Promise<AdminCinemaCollection>;
  /** Saves the collection's own fields. */
  readonly updateCollection: (
    collectionId: string,
    body: CinemaCollectionBody,
  ) => Promise<AdminCinemaCollection>;
  /** Replaces the collection's films; their order is their position. */
  readonly replaceCollectionTitles: (
    collectionId: string,
    body: ReplaceCinemaCollectionTitlesBody,
  ) => Promise<AdminCinemaCollection>;
  /** Replaces the collection's curators. */
  readonly replaceCollectionCurators: (
    collectionId: string,
    body: ReplaceCinemaCollectionCuratorsBody,
  ) => Promise<AdminCinemaCollection>;
  /** Puts every collection in the given order and answers the whole list. */
  readonly reorderCollections: (
    body: ReorderCinemaCollectionsBody,
  ) => Promise<AdminCinemaCollection[]>;
  /** Publishes the collection. */
  readonly publishCollection: (
    collectionId: string,
  ) => Promise<AdminCinemaCollection>;
  /** Takes the collection back off the public catalogue. */
  readonly unpublishCollection: (
    collectionId: string,
  ) => Promise<AdminCinemaCollection>;
  /** Deletes a draft collection. Answers nothing. */
  readonly deleteCollection: (collectionId: string) => Promise<void>;
  /** One page of the programme, newest first: the weeks before `before`
   *  (a date), or the latest weeks when it is null. */
  readonly readProgramme: (
    before: string | null,
  ) => Promise<AdminCinemaProgrammeWeek[]>;
  /** Replaces the week that starts on `weekStartsOn`. */
  readonly saveProgrammeWeek: (
    weekStartsOn: string,
    body: SaveCinemaProgrammeWeekBody,
  ) => Promise<AdminCinemaProgrammeWeek>;
  /** Clears the week that starts on `weekStartsOn`. Answers nothing. */
  readonly deleteProgrammeWeek: (weekStartsOn: string) => Promise<void>;
  /** Every open call, deadline descending. */
  readonly readOpenCalls: () => Promise<AdminCinemaOpenCall[]>;
  /** Creates a draft open call. */
  readonly createOpenCall: (
    body: CinemaOpenCallBody,
  ) => Promise<AdminCinemaOpenCall>;
  /** Saves the open call's fields. */
  readonly updateOpenCall: (
    openCallId: string,
    body: CinemaOpenCallBody,
  ) => Promise<AdminCinemaOpenCall>;
  /** Publishes the open call. */
  readonly publishOpenCall: (
    openCallId: string,
  ) => Promise<AdminCinemaOpenCall>;
  /** Takes the open call down; submissions that name it stay. */
  readonly unpublishOpenCall: (
    openCallId: string,
  ) => Promise<AdminCinemaOpenCall>;
  /** Deletes a draft open call. Answers nothing. */
  readonly deleteOpenCall: (openCallId: string) => Promise<void>;
}

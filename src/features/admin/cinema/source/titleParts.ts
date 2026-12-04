import type {
  AdminCinemaTitle,
  CinemaCreditBody,
  CreateCinemaCaptionTrackBody,
  ReorderCinemaCreditsBody,
  ReplaceCinemaCaptionFileBody,
  ReplaceCinemaContentNotesBody,
  UpdateCinemaCaptionTrackBody,
} from "../../../cinema/api/cinema.types";
import { readCinemaCaptionFileProblem } from "../../api/cinemaCaptionUpload";
import { CinemaCaptionFileError } from "../cinemaAdmin.model";

/**
 * The parts of a film the editor writes one by one: credits, content notes,
 * caption tracks and the caption files behind them. Every write answers the
 * film as it now stands.
 */
export interface CinemaAdminTitlePartsPort {
  /** Adds a credit at the end of the film's credits. */
  readonly addCredit: (
    titleId: string,
    body: CinemaCreditBody,
  ) => Promise<AdminCinemaTitle>;
  /** Changes one credit's role, name or persona. */
  readonly updateCredit: (
    creditId: string,
    body: Partial<CinemaCreditBody>,
  ) => Promise<AdminCinemaTitle>;
  /** Removes one credit; the rest close up. */
  readonly removeCredit: (creditId: string) => Promise<AdminCinemaTitle>;
  /** Puts every credit of the film in the given order; refused with
   *  `cinema_credit_order_mismatch` when the set changed. */
  readonly reorderCredits: (
    titleId: string,
    body: ReorderCinemaCreditsBody,
  ) => Promise<AdminCinemaTitle>;
  /** Replaces the film's content notes; array order is position. */
  readonly replaceContentNotes: (
    titleId: string,
    body: ReplaceCinemaContentNotesBody,
  ) => Promise<AdminCinemaTitle>;
  /** Checks a caption file on this device, then stores it and answers its
   *  storage key. A local problem rejects with `CinemaCaptionFileError`
   *  before any request is made; a refused storage PUT rejects with an Error
   *  carrying a numeric `status`; a PUT that stalls or gets no answer rejects
   *  with the `UploadTransferError`. */
  readonly storeCaptionFile: (file: File) => Promise<string>;
  /** Adds a caption track for a stored caption file. */
  readonly addCaptionTrack: (
    titleId: string,
    body: CreateCinemaCaptionTrackBody,
  ) => Promise<AdminCinemaTitle>;
  /** Changes a caption track's label or closed captions flag. */
  readonly updateCaptionTrack: (
    trackId: string,
    body: UpdateCinemaCaptionTrackBody,
  ) => Promise<AdminCinemaTitle>;
  /** Points a caption track at a newly stored caption file. */
  readonly replaceCaptionFile: (
    trackId: string,
    body: ReplaceCinemaCaptionFileBody,
  ) => Promise<AdminCinemaTitle>;
  /** Removes a caption track. */
  readonly removeCaptionTrack: (trackId: string) => Promise<AdminCinemaTitle>;
}

/** The device check both adapters run before storing a caption file, so a
 *  wrong file reads the same in both. */
export async function assertCaptionFileAccepted(file: File): Promise<void> {
  const problem = await readCinemaCaptionFileProblem(file);
  if (problem !== null) throw new CinemaCaptionFileError(problem);
}

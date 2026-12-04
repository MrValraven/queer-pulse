import { useMutation, type UseMutationResult } from "@tanstack/react-query";
import type {
  AdminCinemaTitle,
  ReplaceCinemaContentNotesBody,
  UpdateCinemaCaptionTrackBody,
} from "../../../cinema/api/cinema.types";
import { CinemaCaptionFileError } from "../cinemaAdmin.model";
import { useCinemaAdminWorkspace } from "../source/useCinemaAdminWorkspace";
import { useCinemaAdminTitleWriter } from "./useCinemaAdminTitleMutations";

// A caption file refused on this device. Its copy key is
// `admin:cinema.captions.problem.<problem>` (see `cinemaFailureCopyOf`).
export { CinemaCaptionFileError };

const SILENT = { silentError: true } as const;

interface AddCaptionTrackVariables {
  file: File;
  language: string;
  label: string;
  isClosedCaptions: boolean;
}

/** Checks and stores the caption file first (`storeCaptionFile`), then adds
 *  the track for the stored key. A wrong file reads the same whichever
 *  adapter answers. */
export function useAddCinemaAdminCaptionTrack(
  titleId: string,
): UseMutationResult<AdminCinemaTitle, unknown, AddCaptionTrackVariables> {
  const { source } = useCinemaAdminWorkspace();
  const { keepTitle } = useCinemaAdminTitleWriter();
  return useMutation<AdminCinemaTitle, unknown, AddCaptionTrackVariables>({
    meta: SILENT,
    mutationFn: async ({ file, language, label, isClosedCaptions }) => {
      const vttKey = await source.storeCaptionFile(file);
      return source.addCaptionTrack(titleId, {
        language,
        label,
        isClosedCaptions,
        vttKey,
      });
    },
    onSuccess: keepTitle,
  });
}

export function useUpdateCinemaAdminCaptionTrack(
  titleId: string,
): UseMutationResult<
  AdminCinemaTitle,
  unknown,
  { trackId: string; body: UpdateCinemaCaptionTrackBody }
> {
  void titleId;
  const { source } = useCinemaAdminWorkspace();
  const { keepTitle } = useCinemaAdminTitleWriter();
  return useMutation<
    AdminCinemaTitle,
    unknown,
    { trackId: string; body: UpdateCinemaCaptionTrackBody }
  >({
    meta: SILENT,
    mutationFn: ({ trackId, body }) => source.updateCaptionTrack(trackId, body),
    onSuccess: keepTitle,
  });
}

export function useReplaceCinemaAdminCaptionFile(
  titleId: string,
): UseMutationResult<
  AdminCinemaTitle,
  unknown,
  { trackId: string; file: File }
> {
  void titleId;
  const { source } = useCinemaAdminWorkspace();
  const { keepTitle } = useCinemaAdminTitleWriter();
  return useMutation<
    AdminCinemaTitle,
    unknown,
    { trackId: string; file: File }
  >({
    meta: SILENT,
    mutationFn: async ({ trackId, file }) => {
      const vttKey = await source.storeCaptionFile(file);
      return source.replaceCaptionFile(trackId, { vttKey });
    },
    onSuccess: keepTitle,
  });
}

export function useRemoveCinemaAdminCaptionTrack(
  titleId: string,
): UseMutationResult<AdminCinemaTitle, unknown, { trackId: string }> {
  void titleId;
  const { source } = useCinemaAdminWorkspace();
  const { keepTitle } = useCinemaAdminTitleWriter();
  return useMutation<AdminCinemaTitle, unknown, { trackId: string }>({
    meta: SILENT,
    mutationFn: ({ trackId }) => source.removeCaptionTrack(trackId),
    onSuccess: keepTitle,
  });
}

export function useReplaceCinemaAdminContentNotes(
  titleId: string,
): UseMutationResult<AdminCinemaTitle, unknown, ReplaceCinemaContentNotesBody> {
  const { source } = useCinemaAdminWorkspace();
  const { keepTitle } = useCinemaAdminTitleWriter();
  return useMutation<AdminCinemaTitle, unknown, ReplaceCinemaContentNotesBody>({
    meta: SILENT,
    mutationFn: (body) => source.replaceContentNotes(titleId, body),
    onSuccess: keepTitle,
  });
}

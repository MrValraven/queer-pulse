import type { UseMutationResult } from "@tanstack/react-query";
import type {
  AdminCinemaTitle,
  ReplaceCinemaContentNotesBody,
  UpdateCinemaCaptionTrackBody,
} from "../../../cinema/api/cinema.types";
import {
  addAdminCinemaCaptionTrack,
  removeAdminCinemaCaptionTrack,
  replaceAdminCinemaCaptionFile,
  replaceAdminCinemaContentNotes,
  updateAdminCinemaCaptionTrack,
} from "../../api/cinemaAdminTitles.api";
import {
  readCinemaCaptionFileProblem,
  uploadCinemaCaptionFile,
} from "../../api/cinemaCaptionUpload";
import { useDemoAwareMutation } from "../../api/demoAwareMutation";
import { CinemaCaptionFileError } from "../cinemaAdmin.model";
import { useCinemaAdminTitleWriter } from "./useCinemaAdminTitleMutations";

// A caption file refused on this device. Its copy key is
// `admin:cinema.captions.problem.<problem>` (see `cinemaFailureCopyOf`).
export { CinemaCaptionFileError };

const SILENT = { silentError: true } as const;

const demoTitles = () => import("../demo/cinemaAdminDemoTitles");

/** Checks the file on this device, then stores it. A local problem rejects
 *  with `CinemaCaptionFileError` before any request is made. A refused storage
 *  PUT rejects with an Error carrying a numeric `status`. */
async function storedCaptionKey(
  file: File,
  demoMode: boolean,
): Promise<string> {
  const problem = await readCinemaCaptionFileProblem(file);
  if (problem !== null) throw new CinemaCaptionFileError(problem);
  return uploadCinemaCaptionFile(file, demoMode);
}

interface AddCaptionTrackVariables {
  file: File;
  language: string;
  label: string;
  isClosedCaptions: boolean;
}

export function useAddCinemaAdminCaptionTrack(
  titleId: string,
): UseMutationResult<AdminCinemaTitle, unknown, AddCaptionTrackVariables> {
  const { demoMode, keepTitle } = useCinemaAdminTitleWriter();
  return useDemoAwareMutation<
    AdminCinemaTitle,
    unknown,
    AddCaptionTrackVariables
  >({
    demoMode,
    meta: SILENT,
    // The demo store checks the file like the live path does, so a wrong file
    // reads the same in both modes.
    demoLatencyMs: 0,
    demoResult: async ({ file, language, label, isClosedCaptions }) => {
      const vttKey = await storedCaptionKey(file, true);
      return (await demoTitles()).demoAddAdminCinemaCaptionTrack(titleId, {
        language,
        label,
        isClosedCaptions,
        vttKey,
      });
    },
    live: async ({ file, language, label, isClosedCaptions }) => {
      const vttKey = await storedCaptionKey(file, false);
      return addAdminCinemaCaptionTrack(titleId, {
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
  const { demoMode, keepTitle } = useCinemaAdminTitleWriter();
  return useDemoAwareMutation<
    AdminCinemaTitle,
    unknown,
    { trackId: string; body: UpdateCinemaCaptionTrackBody }
  >({
    demoMode,
    meta: SILENT,
    demoResult: async ({ trackId, body }) =>
      (await demoTitles()).demoUpdateAdminCinemaCaptionTrack(trackId, body),
    live: ({ trackId, body }) => updateAdminCinemaCaptionTrack(trackId, body),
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
  const { demoMode, keepTitle } = useCinemaAdminTitleWriter();
  return useDemoAwareMutation<
    AdminCinemaTitle,
    unknown,
    { trackId: string; file: File }
  >({
    demoMode,
    meta: SILENT,
    demoLatencyMs: 0,
    demoResult: async ({ trackId, file }) => {
      const vttKey = await storedCaptionKey(file, true);
      return (await demoTitles()).demoReplaceAdminCinemaCaptionFile(trackId, {
        vttKey,
      });
    },
    live: async ({ trackId, file }) => {
      const vttKey = await storedCaptionKey(file, false);
      return replaceAdminCinemaCaptionFile(trackId, { vttKey });
    },
    onSuccess: keepTitle,
  });
}

export function useRemoveCinemaAdminCaptionTrack(
  titleId: string,
): UseMutationResult<AdminCinemaTitle, unknown, { trackId: string }> {
  void titleId;
  const { demoMode, keepTitle } = useCinemaAdminTitleWriter();
  return useDemoAwareMutation<AdminCinemaTitle, unknown, { trackId: string }>({
    demoMode,
    meta: SILENT,
    demoResult: async ({ trackId }) =>
      (await demoTitles()).demoRemoveAdminCinemaCaptionTrack(trackId),
    live: ({ trackId }) => removeAdminCinemaCaptionTrack(trackId),
    onSuccess: keepTitle,
  });
}

export function useReplaceCinemaAdminContentNotes(
  titleId: string,
): UseMutationResult<AdminCinemaTitle, unknown, ReplaceCinemaContentNotesBody> {
  const { demoMode, keepTitle } = useCinemaAdminTitleWriter();
  return useDemoAwareMutation<
    AdminCinemaTitle,
    unknown,
    ReplaceCinemaContentNotesBody
  >({
    demoMode,
    meta: SILENT,
    demoResult: async (body) =>
      (await demoTitles()).demoReplaceAdminCinemaContentNotes(titleId, body),
    live: (body) => replaceAdminCinemaContentNotes(titleId, body),
    onSuccess: keepTitle,
  });
}

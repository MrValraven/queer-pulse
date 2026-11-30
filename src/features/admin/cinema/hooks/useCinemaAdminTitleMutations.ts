import { useQueryClient, type UseMutationResult } from "@tanstack/react-query";
import { useDemoMode } from "../../../../app/providers/DemoModeProvider";
import type {
  AdminCinemaTitle,
  CinemaTakedownBody,
  CreateCinemaTitleBody,
  UpdateCinemaTitleBody,
} from "../../../cinema/api/cinema.types";
import { cinemaAdminKeys } from "../../api/cinemaAdmin.keys";
import {
  createAdminCinemaTitle,
  deleteAdminCinemaTitle,
  publishAdminCinemaTitle,
  restoreAdminCinemaTitle,
  takeDownAdminCinemaTitle,
  unpublishAdminCinemaTitle,
  updateAdminCinemaTitle,
} from "../../api/cinemaAdminTitles.api";
import { useDemoAwareMutation } from "../../api/demoAwareMutation";

// The editor names the cause inline (cinemaFailureLine), so the global error
// toast stays off for every write in the console.
const SILENT = { silentError: true } as const;

const demoTitles = () => import("../demo/cinemaAdminDemoTitles");

/**
 * Writes a film the server just answered into the editor's cache and marks
 * every list page stale, so the Films tab, the editor and the collections
 * picker agree. Shared by every film write in the console.
 */
export function useCinemaAdminTitleWriter(): {
  demoMode: boolean;
  keepTitle: (title: AdminCinemaTitle) => void;
} {
  const { demoMode } = useDemoMode();
  const queryClient = useQueryClient();
  const keepTitle = (title: AdminCinemaTitle) => {
    queryClient.setQueryData(cinemaAdminKeys.title(demoMode, title.id), title);
    void queryClient.invalidateQueries({
      queryKey: cinemaAdminKeys.titlesAll(demoMode),
    });
  };
  return { demoMode, keepTitle };
}

export function useCreateCinemaAdminTitle(): UseMutationResult<
  AdminCinemaTitle,
  unknown,
  CreateCinemaTitleBody
> {
  const { demoMode, keepTitle } = useCinemaAdminTitleWriter();
  return useDemoAwareMutation<AdminCinemaTitle, unknown, CreateCinemaTitleBody>(
    {
      demoMode,
      meta: SILENT,
      demoResult: async (body) =>
        (await demoTitles()).demoCreateAdminCinemaTitle(body),
      live: createAdminCinemaTitle,
      onSuccess: keepTitle,
    },
  );
}

export function useUpdateCinemaAdminTitle(
  titleId: string,
): UseMutationResult<AdminCinemaTitle, unknown, UpdateCinemaTitleBody> {
  const { demoMode, keepTitle } = useCinemaAdminTitleWriter();
  return useDemoAwareMutation<AdminCinemaTitle, unknown, UpdateCinemaTitleBody>(
    {
      demoMode,
      meta: SILENT,
      demoResult: async (body) =>
        (await demoTitles()).demoUpdateAdminCinemaTitle(titleId, body),
      live: (body) => updateAdminCinemaTitle(titleId, body),
      onSuccess: keepTitle,
    },
  );
}

/** Publish (`isPublished: true`) or Unpublish; the server refuses a publish
 *  with the first blocker's code. */
export function useSetCinemaAdminTitlePublished(
  titleId: string,
): UseMutationResult<AdminCinemaTitle, unknown, { isPublished: boolean }> {
  const { demoMode, keepTitle } = useCinemaAdminTitleWriter();
  return useDemoAwareMutation<
    AdminCinemaTitle,
    unknown,
    { isPublished: boolean }
  >({
    demoMode,
    meta: SILENT,
    demoResult: async ({ isPublished }) => {
      const store = await demoTitles();
      return isPublished
        ? store.demoPublishAdminCinemaTitle(titleId)
        : store.demoUnpublishAdminCinemaTitle(titleId);
    },
    live: ({ isPublished }) =>
      isPublished
        ? publishAdminCinemaTitle(titleId)
        : unpublishAdminCinemaTitle(titleId),
    onSuccess: keepTitle,
  });
}

export function useTakeDownCinemaAdminTitle(
  titleId: string,
): UseMutationResult<AdminCinemaTitle, unknown, CinemaTakedownBody> {
  const { demoMode, keepTitle } = useCinemaAdminTitleWriter();
  return useDemoAwareMutation<AdminCinemaTitle, unknown, CinemaTakedownBody>({
    demoMode,
    meta: SILENT,
    demoResult: async (body) =>
      (await demoTitles()).demoTakeDownAdminCinemaTitle(titleId, body),
    live: (body) => takeDownAdminCinemaTitle(titleId, body),
    onSuccess: keepTitle,
  });
}

export function useRestoreCinemaAdminTitle(
  titleId: string,
): UseMutationResult<AdminCinemaTitle, unknown, void> {
  const { demoMode, keepTitle } = useCinemaAdminTitleWriter();
  return useDemoAwareMutation<AdminCinemaTitle, unknown, void>({
    demoMode,
    meta: SILENT,
    demoResult: async () =>
      (await demoTitles()).demoRestoreAdminCinemaTitle(titleId),
    live: () => restoreAdminCinemaTitle(titleId),
    onSuccess: keepTitle,
  });
}

/** Delete film (Admin). The title query leaves the cache and every list page
 *  reads again. */
export function useDeleteCinemaAdminTitle(): UseMutationResult<
  void,
  unknown,
  { titleId: string }
> {
  const { demoMode } = useDemoMode();
  const queryClient = useQueryClient();
  return useDemoAwareMutation<void, unknown, { titleId: string }>({
    demoMode,
    meta: SILENT,
    demoResult: async ({ titleId }) => {
      (await demoTitles()).demoDeleteAdminCinemaTitle(titleId);
    },
    live: ({ titleId }) => deleteAdminCinemaTitle(titleId),
    onSuccess: (_data, { titleId }) => {
      queryClient.removeQueries({
        queryKey: cinemaAdminKeys.title(demoMode, titleId),
      });
      void queryClient.invalidateQueries({
        queryKey: cinemaAdminKeys.titlesAll(demoMode),
      });
    },
  });
}

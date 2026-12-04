import {
  useMutation,
  useQueryClient,
  type UseMutationResult,
} from "@tanstack/react-query";
import type {
  AdminCinemaTitle,
  CinemaTakedownBody,
  CreateCinemaTitleBody,
  UpdateCinemaTitleBody,
} from "../../../cinema/api/cinema.types";
import { useCinemaAdminWorkspace } from "../source/useCinemaAdminWorkspace";
import { useCinemaAdminTitleWriter } from "./useCinemaAdminTitleWriter";

// Kept on this path for the caption and credit hooks that import it here.
export { useCinemaAdminTitleWriter };

// The editor names the cause inline (cinemaFailureLine), so the global error
// toast stays off for every write in the console.
const SILENT = { silentError: true } as const;

export function useCreateCinemaAdminTitle(): UseMutationResult<
  AdminCinemaTitle,
  unknown,
  CreateCinemaTitleBody
> {
  const { source } = useCinemaAdminWorkspace();
  const { keepTitle } = useCinemaAdminTitleWriter();
  return useMutation<AdminCinemaTitle, unknown, CreateCinemaTitleBody>({
    meta: SILENT,
    mutationFn: (body) => source.createTitle(body),
    onSuccess: keepTitle,
  });
}

export function useUpdateCinemaAdminTitle(
  titleId: string,
): UseMutationResult<AdminCinemaTitle, unknown, UpdateCinemaTitleBody> {
  const { source } = useCinemaAdminWorkspace();
  const { keepTitle } = useCinemaAdminTitleWriter();
  return useMutation<AdminCinemaTitle, unknown, UpdateCinemaTitleBody>({
    meta: SILENT,
    mutationFn: (body) => source.updateTitle(titleId, body),
    onSuccess: keepTitle,
  });
}

/** Publish (`isPublished: true`) or Unpublish; the server refuses a publish
 *  with the first blocker's code. */
export function useSetCinemaAdminTitlePublished(
  titleId: string,
): UseMutationResult<AdminCinemaTitle, unknown, { isPublished: boolean }> {
  const { source } = useCinemaAdminWorkspace();
  const { keepTitle } = useCinemaAdminTitleWriter();
  return useMutation<AdminCinemaTitle, unknown, { isPublished: boolean }>({
    meta: SILENT,
    mutationFn: ({ isPublished }) =>
      isPublished
        ? source.publishTitle(titleId)
        : source.unpublishTitle(titleId),
    onSuccess: keepTitle,
  });
}

export function useTakeDownCinemaAdminTitle(
  titleId: string,
): UseMutationResult<AdminCinemaTitle, unknown, CinemaTakedownBody> {
  const { source } = useCinemaAdminWorkspace();
  const { keepTitle } = useCinemaAdminTitleWriter();
  return useMutation<AdminCinemaTitle, unknown, CinemaTakedownBody>({
    meta: SILENT,
    mutationFn: (body) => source.takeDownTitle(titleId, body),
    onSuccess: keepTitle,
  });
}

export function useRestoreCinemaAdminTitle(
  titleId: string,
): UseMutationResult<AdminCinemaTitle, unknown, void> {
  const { source } = useCinemaAdminWorkspace();
  const { keepTitle } = useCinemaAdminTitleWriter();
  return useMutation<AdminCinemaTitle, unknown, void>({
    meta: SILENT,
    mutationFn: () => source.restoreTitle(titleId),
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
  const { source, keys } = useCinemaAdminWorkspace();
  const queryClient = useQueryClient();
  return useMutation<void, unknown, { titleId: string }>({
    meta: SILENT,
    mutationFn: ({ titleId }) => source.deleteTitle(titleId),
    onSuccess: (_data, { titleId }) => {
      queryClient.removeQueries({
        queryKey: keys.title(titleId),
      });
      void queryClient.invalidateQueries({
        queryKey: keys.titlesAll(),
      });
    },
  });
}

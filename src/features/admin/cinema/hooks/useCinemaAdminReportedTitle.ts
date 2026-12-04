import {
  useMutation,
  useQuery,
  type UseMutationResult,
  type UseQueryResult,
} from "@tanstack/react-query";
import type {
  AdminCinemaTitle,
  CinemaTakedownBody,
} from "../../../cinema/api/cinema.types";
import { useCinemaAdminPartsWorkspace } from "../source/useCinemaAdminPartsWorkspace";
import { useCinemaAdminTitleWriter } from "./useCinemaAdminTitleWriter";

/**
 * The moderation report panel's film hooks. They read through the narrow
 * seam (`useCinemaAdminPartsWorkspace`), so the panel loads the films adapter
 * only when it reads; the keys are the console's, so a takedown here shows in
 * the film editor and the Films tab.
 */

/** The reported film. Shares the film editor's cache entry; the editor's own
 *  read keeps polling while a film ingests, which this panel does not need. */
export function useReportedCinemaAdminTitle(
  titleId: string,
): UseQueryResult<AdminCinemaTitle> {
  const { source, keys } = useCinemaAdminPartsWorkspace();
  return useQuery({
    queryKey: keys.title(titleId),
    queryFn: () => source.readTitle(titleId),
  });
}

/** Takes the reported film down; the panel names a refusal inline, so the
 *  global error toast stays off. */
export function useTakeDownReportedCinemaAdminTitle(
  titleId: string,
): UseMutationResult<AdminCinemaTitle, unknown, CinemaTakedownBody> {
  const { source } = useCinemaAdminPartsWorkspace();
  const { keepTitle } = useCinemaAdminTitleWriter();
  return useMutation<AdminCinemaTitle, unknown, CinemaTakedownBody>({
    meta: { silentError: true },
    mutationFn: (body) => source.takeDownTitle(titleId, body),
    onSuccess: keepTitle,
  });
}

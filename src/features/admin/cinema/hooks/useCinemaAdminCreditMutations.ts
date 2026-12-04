import {
  useMutation,
  useQueryClient,
  type UseMutationResult,
} from "@tanstack/react-query";
import type {
  AdminCinemaTitle,
  CinemaCreditBody,
} from "../../../cinema/api/cinema.types";
import { cinemaErrorCodeOf } from "../../../cinema/cinemaErrors.data";
import { orderedByIds } from "../../studioAdmin.model";
import { useCinemaAdminWorkspace } from "../source/useCinemaAdminWorkspace";
import { useCinemaAdminTitleWriter } from "./useCinemaAdminTitleMutations";

const SILENT = { silentError: true } as const;

export function useAddCinemaAdminCredit(
  titleId: string,
): UseMutationResult<AdminCinemaTitle, unknown, CinemaCreditBody> {
  const { source } = useCinemaAdminWorkspace();
  const { keepTitle } = useCinemaAdminTitleWriter();
  return useMutation<AdminCinemaTitle, unknown, CinemaCreditBody>({
    meta: SILENT,
    mutationFn: (body) => source.addCredit(titleId, body),
    onSuccess: keepTitle,
  });
}

export function useUpdateCinemaAdminCredit(
  titleId: string,
): UseMutationResult<
  AdminCinemaTitle,
  unknown,
  { creditId: string; body: Partial<CinemaCreditBody> }
> {
  void titleId;
  const { source } = useCinemaAdminWorkspace();
  const { keepTitle } = useCinemaAdminTitleWriter();
  return useMutation<
    AdminCinemaTitle,
    unknown,
    { creditId: string; body: Partial<CinemaCreditBody> }
  >({
    meta: SILENT,
    mutationFn: ({ creditId, body }) => source.updateCredit(creditId, body),
    onSuccess: keepTitle,
  });
}

export function useRemoveCinemaAdminCredit(
  titleId: string,
): UseMutationResult<AdminCinemaTitle, unknown, { creditId: string }> {
  void titleId;
  const { source } = useCinemaAdminWorkspace();
  const { keepTitle } = useCinemaAdminTitleWriter();
  return useMutation<AdminCinemaTitle, unknown, { creditId: string }>({
    meta: SILENT,
    mutationFn: ({ creditId }) => source.removeCredit(creditId),
    onSuccess: keepTitle,
  });
}

interface ReorderContext {
  previousTitle: AdminCinemaTitle | undefined;
}

/** Reorders at once in the cache and puts the old order back when the server
 *  refuses; on `cinema_credit_order_mismatch` it also reads the film again. */
export function useReorderCinemaAdminCredits(
  titleId: string,
): UseMutationResult<
  AdminCinemaTitle,
  unknown,
  { creditIds: string[] },
  ReorderContext
> {
  const { source, keys } = useCinemaAdminWorkspace();
  const { keepTitle } = useCinemaAdminTitleWriter();
  const queryClient = useQueryClient();
  const titleKey = keys.title(titleId);
  return useMutation<
    AdminCinemaTitle,
    unknown,
    { creditIds: string[] },
    ReorderContext
  >({
    meta: SILENT,
    mutationFn: ({ creditIds }) =>
      source.reorderCredits(titleId, { creditIds }),
    onMutate: async ({ creditIds }) => {
      await queryClient.cancelQueries({ queryKey: titleKey });
      const previousTitle =
        queryClient.getQueryData<AdminCinemaTitle>(titleKey);
      if (previousTitle) {
        queryClient.setQueryData<AdminCinemaTitle>(titleKey, {
          ...previousTitle,
          credits: orderedByIds(previousTitle.credits, creditIds).map(
            (credit, position) => ({ ...credit, position }),
          ),
        });
      }
      return { previousTitle };
    },
    onError: (error, _variables, context) => {
      if (context?.previousTitle) {
        queryClient.setQueryData(titleKey, context.previousTitle);
      }
      // The credits changed on the server since this list was read, so the
      // kept copy is stale too: read the film again.
      if (cinemaErrorCodeOf(error) === "cinema_credit_order_mismatch") {
        void queryClient.invalidateQueries({ queryKey: titleKey });
      }
    },
    onSuccess: keepTitle,
  });
}

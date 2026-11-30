import { useQueryClient, type UseMutationResult } from "@tanstack/react-query";
import type {
  AdminCinemaTitle,
  CinemaCreditBody,
} from "../../../cinema/api/cinema.types";
import { cinemaErrorCodeOf } from "../../../cinema/cinemaErrors.data";
import { cinemaAdminKeys } from "../../api/cinemaAdmin.keys";
import {
  addAdminCinemaCredit,
  removeAdminCinemaCredit,
  reorderAdminCinemaCredits,
  updateAdminCinemaCredit,
} from "../../api/cinemaAdminTitles.api";
import { useDemoAwareMutation } from "../../api/demoAwareMutation";
import { orderedByIds } from "../../studioAdmin.model";
import { useCinemaAdminTitleWriter } from "./useCinemaAdminTitleMutations";

const SILENT = { silentError: true } as const;

const demoTitles = () => import("../demo/cinemaAdminDemoTitles");

export function useAddCinemaAdminCredit(
  titleId: string,
): UseMutationResult<AdminCinemaTitle, unknown, CinemaCreditBody> {
  const { demoMode, keepTitle } = useCinemaAdminTitleWriter();
  return useDemoAwareMutation<AdminCinemaTitle, unknown, CinemaCreditBody>({
    demoMode,
    meta: SILENT,
    demoResult: async (body) =>
      (await demoTitles()).demoAddAdminCinemaCredit(titleId, body),
    live: (body) => addAdminCinemaCredit(titleId, body),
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
  const { demoMode, keepTitle } = useCinemaAdminTitleWriter();
  return useDemoAwareMutation<
    AdminCinemaTitle,
    unknown,
    { creditId: string; body: Partial<CinemaCreditBody> }
  >({
    demoMode,
    meta: SILENT,
    demoResult: async ({ creditId, body }) =>
      (await demoTitles()).demoUpdateAdminCinemaCredit(creditId, body),
    live: ({ creditId, body }) => updateAdminCinemaCredit(creditId, body),
    onSuccess: keepTitle,
  });
}

export function useRemoveCinemaAdminCredit(
  titleId: string,
): UseMutationResult<AdminCinemaTitle, unknown, { creditId: string }> {
  void titleId;
  const { demoMode, keepTitle } = useCinemaAdminTitleWriter();
  return useDemoAwareMutation<AdminCinemaTitle, unknown, { creditId: string }>({
    demoMode,
    meta: SILENT,
    demoResult: async ({ creditId }) =>
      (await demoTitles()).demoRemoveAdminCinemaCredit(creditId),
    live: ({ creditId }) => removeAdminCinemaCredit(creditId),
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
  const { demoMode, keepTitle } = useCinemaAdminTitleWriter();
  const queryClient = useQueryClient();
  const titleKey = cinemaAdminKeys.title(demoMode, titleId);
  return useDemoAwareMutation<
    AdminCinemaTitle,
    unknown,
    { creditIds: string[] },
    ReorderContext
  >({
    demoMode,
    meta: SILENT,
    demoResult: async ({ creditIds }) =>
      (await demoTitles()).demoReorderAdminCinemaCredits(titleId, {
        creditIds,
      }),
    live: ({ creditIds }) => reorderAdminCinemaCredits(titleId, { creditIds }),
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

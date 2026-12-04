import { useMutation, useQueryClient } from "@tanstack/react-query";
import type {
  CreatePartnerApplicationDto,
  PartnerApplicationDTO,
} from "./partners.api";
import { usePartnershipSource } from "./usePartnershipSource";

/**
 * POST /partner-applications: the public "Apply to partner" submit. Any member
 * may submit; the application lands as `pending` for an admin to triage.
 *
 * The demo adapter keeps a short "sending…" beat and resolves with no network,
 * so the page shows its plum success panel exactly as the prototype would.
 * The live adapter calls the API, and the hook invalidates the admin
 * applications query so a freshly submitted application appears in triage.
 */
export function useSubmitPartnerApplication() {
  const source = usePartnershipSource();
  const queryClient = useQueryClient();
  return useMutation<
    PartnerApplicationDTO | null,
    Error,
    CreatePartnerApplicationDto
  >({
    mutationFn: (dto) => source.submitPartnerApplication(dto),
    onSuccess: () => {
      void queryClient.invalidateQueries({
        queryKey: ["partner-applications"],
      });
    },
    meta: { silentError: true }, // SubmitPartnerApplicationPage toasts locally
  });
}

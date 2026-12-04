import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { isDemoScope } from "../../../shared/api/sourceScope";
import type { OwnedPartnerDTO, UpdatePartnerProfileDto } from "./partners.api";
import { usePartnershipSource } from "./usePartnershipSource";

export const MY_PARTNERS_KEY = "my-partners";

/**
 * The partner profiles the signed-in member MAINTAINS (PRD-263).
 *
 * Until this existed an approved partner could not change one character of its
 * own partner page: staff could reach the featured flag and a testimonial, and
 * nothing else, so a partner whose phone number or address changed kept the
 * wrong one on its support page until an engineer edited the row by hand.
 *
 * NOT collapsed into an empty state on failure. "You maintain no partner
 * profile" and "we could not reach the server" are opposite answers, and an
 * organisation reading the first when the second is true would conclude its
 * listing had been taken down. Callers branch on `isError`.
 *
 * `enabled` is for surfaces that render before sign-in settles: the route sits
 * behind `ActiveMemberGuard` and 401s a signed-out visitor.
 */
export function useMyPartners(options: { enabled?: boolean } = {}) {
  const source = usePartnershipSource();
  return useQuery<OwnedPartnerDTO[]>({
    queryKey: [MY_PARTNERS_KEY, isDemoScope(source.scope)],
    enabled: options.enabled ?? true,
    queryFn: () => source.readMyPartners(),
  });
}

export interface UpdateMyPartnerVars {
  id: string;
  dto: UpdatePartnerProfileDto;
}

/**
 * A partner saving its own profile. The demo adapter touches no network (the
 * editor still runs its full save/success path against the mock), and the
 * partner queries are invalidated alongside the owner's own, because the
 * edit changes the page members see, which is the whole point of it.
 */
export function useUpdateMyPartner() {
  const source = usePartnershipSource();
  const queryClient = useQueryClient();
  return useMutation<OwnedPartnerDTO | null, Error, UpdateMyPartnerVars>({
    mutationFn: ({ id, dto }) => source.updateMyPartner(id, dto),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: [MY_PARTNERS_KEY] });
      void queryClient.invalidateQueries({ queryKey: ["partners"] });
      void queryClient.invalidateQueries({ queryKey: ["partner"] });
      void queryClient.invalidateQueries({ queryKey: ["featured-partners"] });
    },
    // The editor toasts locally, with the field-level detail a generic
    // handler cannot know about.
    meta: { silentError: true },
  });
}

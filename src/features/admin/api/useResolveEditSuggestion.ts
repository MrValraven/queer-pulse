import { useQueryClient } from "@tanstack/react-query";
import { useDemoMode } from "../../../app/providers/DemoModeProvider";
import {
  patchEditSuggestionStatus,
  type EditSuggestionDTO,
} from "./editSuggestions.api";
import { EDIT_SUGGESTIONS_KEY } from "./useEditSuggestions";
import { useDemoAwareMutation } from "./demoAwareMutation";
import { isAlreadyDecidedRefusal } from "../staffActionRefusals";

export interface ResolveEditSuggestionVars {
  suggestion: EditSuggestionDTO;
  status: "accepted" | "dismissed";
  /** An admin's typed replacement, sent only on an accept. */
  value?: string;
}

/**
 * A moderator accepts or dismisses a member's edit suggestion. Demo mode
 * resolves after a short simulated delay and never touches the network — the
 * fixture must not appear to mutate platform truth (mirrors
 * `useSetListingStatus`). Live mode PATCHes
 * `/admin/listings/edit-suggestions/:id` and invalidates the list query.
 *
 * The row names its own refusal (`staffActionRefusals.ts`), so the global
 * error toast is silenced. A suggestion somebody else already decided
 * (`EDIT_SUGGESTION_ALREADY_DECIDED`) also refetches the queue, so the stale
 * row shows its real status and loses its Accept and Dismiss buttons.
 */
export function useResolveEditSuggestion() {
  const { demoMode } = useDemoMode();
  const queryClient = useQueryClient();
  return useDemoAwareMutation<
    EditSuggestionDTO,
    Error,
    ResolveEditSuggestionVars
  >({
    demoMode,
    meta: { silentError: true },
    logLabel: "admin.editSuggestion.resolve",
    logContext: ({ suggestion, status }) => ({ id: suggestion.id, status }),
    demoResult: ({ suggestion, status }) => ({ ...suggestion, status }),
    live: ({ suggestion, status, value }) =>
      patchEditSuggestionStatus(
        suggestion.id,
        status,
        status === "accepted" ? value?.trim() || undefined : undefined,
      ),
    onLiveSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: [EDIT_SUGGESTIONS_KEY] });
    },
    onLiveError: (error) => {
      if (isAlreadyDecidedRefusal(error)) {
        void queryClient.invalidateQueries({
          queryKey: [EDIT_SUGGESTIONS_KEY],
        });
      }
    },
  });
}

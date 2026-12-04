import {
  useMutation,
  useQueryClient,
  type QueryClient,
  type QueryKey,
  type UseMutationResult,
} from "@tanstack/react-query";
import { useDemoMode } from "../../app/providers/DemoModeProvider";
import { useAuth } from "../../app/providers/authContext";
import type { GrantedArea, GrantedAreaReadBase } from "./grantedArea.types";

// The CTA under the button names the failure's reason, so the global toast
// stays off.
const SILENT = { silentError: true } as const;
/** The demo has no server; a short wait lets the busy state be reviewed. */
export const DEMO_REQUEST_LATENCY_MS = 300;

const waitForDemo = () =>
  new Promise<void>((resolve) => {
    setTimeout(resolve, DEMO_REQUEST_LATENCY_MS);
  });

/** Writes the request fields into the cached me read, so every CTA that
 *  reads it flips at once. A missing read stays missing. */
function patchMeRead<Read extends object>(
  queryClient: QueryClient,
  meKey: QueryKey,
  patch: Partial<Read>,
): void {
  queryClient.setQueryData<Read>(meKey, (current) =>
    current ? { ...current, ...patch } : current,
  );
}

function useMeKey(
  keyOf: (demoMode: boolean, userId: string | null) => QueryKey,
) {
  const { demoMode } = useDemoMode();
  const { user } = useAuth();
  return { demoMode, meKey: keyOf(demoMode, user?.id ?? null) };
}

/**
 * Puts the member on the area's list. In demo the request lands in the
 * area's in-memory store after a short wait. A 409 `existsCode` reads the
 * request back from the member's me read; a 409 `alreadyGrantedCode` reads
 * every access query again, so the page opens into the area.
 */
export function useRequestGrantedArea<
  Read extends GrantedAreaReadBase,
  View,
  Failure,
  RequestState,
  Variables,
  Answer,
  DemoRequest,
>(
  area: GrantedArea<
    Read,
    View,
    Failure,
    RequestState,
    Variables,
    Answer,
    DemoRequest
  >,
): UseMutationResult<Answer, unknown, Variables> {
  const { demoMode, meKey } = useMeKey(area.keys.me);
  const queryClient = useQueryClient();
  return useMutation<Answer, unknown, Variables>({
    meta: SILENT,
    mutationFn: async (variables) => {
      if (demoMode) {
        await waitForDemo();
        area.demo.saveRequest(variables);
        return area.demo.answer(variables);
      }
      return area.request.create(variables);
    },
    onSuccess: (answer) => {
      if (demoMode) return;
      patchMeRead<Read>(
        queryClient,
        meKey,
        area.request.patchOnRequest(answer),
      );
    },
    onError: (error) => {
      const code = area.request.errorCodeOf(error);
      if (code === area.request.existsCode) {
        void queryClient.invalidateQueries({ queryKey: meKey });
      } else if (code === area.request.alreadyGrantedCode) {
        void queryClient.invalidateQueries({ queryKey: area.keys.meAll });
      }
    },
  });
}

/** Takes the member off the area's list. The server answers 204 whether or
 *  not a request exists, so a repeat cancel needs no special case. */
export function useCancelGrantedAreaRequest<
  Read extends GrantedAreaReadBase,
  View,
  Failure,
  RequestState,
  Variables,
  Answer,
  DemoRequest,
>(
  area: GrantedArea<
    Read,
    View,
    Failure,
    RequestState,
    Variables,
    Answer,
    DemoRequest
  >,
): UseMutationResult<void, unknown, void> {
  const { demoMode, meKey } = useMeKey(area.keys.me);
  const queryClient = useQueryClient();
  return useMutation<void, unknown, void>({
    meta: SILENT,
    mutationFn: async () => {
      if (demoMode) {
        await waitForDemo();
        area.demo.clearRequest();
        return;
      }
      await area.request.cancel();
    },
    onSuccess: () => {
      if (demoMode) return;
      patchMeRead<Read>(queryClient, meKey, area.request.patchOnCancel);
    },
  });
}

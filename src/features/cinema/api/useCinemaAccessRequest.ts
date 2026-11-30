import {
  useMutation,
  useQueryClient,
  type UseMutationResult,
} from "@tanstack/react-query";
import { useDemoMode } from "../../../app/providers/DemoModeProvider";
import { useAuth } from "../../../app/providers/authContext";
import { cinemaErrorCodeOf } from "../cinemaErrors.data";
import type { CinemaAccessRequestState } from "./cinema.types";
import {
  cancelCinemaAccessRequest,
  createCinemaAccessRequest,
} from "./cinemaAccess.api";
import { cinemaAccessKeys } from "./cinemaAccess.keys";
import { setDemoCinemaAccessRequest } from "./cinemaDemoAccessRequest";

// The CTA under the button names the failure's reason, so the global toast
// stays off.
const SILENT = { silentError: true } as const;
/** The demo has no server; a short wait lets the busy state be reviewed. */
const DEMO_LATENCY_MS = 300;

const waitForDemo = () =>
  new Promise<void>((resolve) => {
    setTimeout(resolve, DEMO_LATENCY_MS);
  });

/** Writes the request flag into the cached GET /cinema/me read, so every CTA
 *  that reads it flips at once. A missing read stays missing. */
function patchedMeRead<Read extends object>(
  current: Read | undefined,
  hasPendingRequest: boolean,
): Read | undefined {
  return current ? { ...current, hasPendingRequest } : current;
}

/** Puts the member on the list (copies `useRequestStudioAccess`). A 409
 *  `cinema_access_request_exists` reads the request back from GET
 *  /cinema/me; a 409 `cinema_access_already_granted` reads every access query
 *  again, so the routes open into the hub. */
export function useRequestCinemaAccess(): UseMutationResult<
  CinemaAccessRequestState,
  unknown,
  void
> {
  const { demoMode } = useDemoMode();
  const { user } = useAuth();
  const queryClient = useQueryClient();
  const meKey = cinemaAccessKeys.me(demoMode, user?.id ?? null);
  return useMutation<CinemaAccessRequestState, unknown, void>({
    meta: SILENT,
    mutationFn: async () => {
      if (demoMode) {
        await waitForDemo();
        setDemoCinemaAccessRequest(true);
        return {
          hasPendingRequest: true,
          requestedAt: new Date().toISOString(),
        };
      }
      return createCinemaAccessRequest();
    },
    onSuccess: () => {
      if (demoMode) return;
      queryClient.setQueryData(meKey, (current: object | undefined) =>
        patchedMeRead(current, true),
      );
    },
    onError: (error) => {
      const code = cinemaErrorCodeOf(error);
      if (code === "cinema_access_request_exists") {
        void queryClient.invalidateQueries({ queryKey: meKey });
      } else if (code === "cinema_access_already_granted") {
        void queryClient.invalidateQueries({
          queryKey: cinemaAccessKeys.meAll,
        });
      }
    },
  });
}

/** Takes the member off the list (copies `useCancelStudioAccessRequest`). The
 *  server answers 204 whether or not a request exists, so a repeat cancel
 *  needs no special case. */
export function useCancelCinemaAccessRequest(): UseMutationResult<
  void,
  unknown,
  void
> {
  const { demoMode } = useDemoMode();
  const { user } = useAuth();
  const queryClient = useQueryClient();
  const meKey = cinemaAccessKeys.me(demoMode, user?.id ?? null);
  return useMutation<void, unknown, void>({
    meta: SILENT,
    mutationFn: async () => {
      if (demoMode) {
        await waitForDemo();
        setDemoCinemaAccessRequest(false);
        return;
      }
      await cancelCinemaAccessRequest();
    },
    onSuccess: () => {
      if (demoMode) return;
      queryClient.setQueryData(meKey, (current: object | undefined) =>
        patchedMeRead(current, false),
      );
    },
  });
}

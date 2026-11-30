import { useCallback, useEffect, useState, type RefObject } from "react";
import { useTranslation } from "../../shared/i18n/useTranslation";
import type { CinemaErrorCode } from "./api/cinema.types";
import { useCinemaAccessRequestState } from "./api/useCinemaAccess";
import {
  useCancelCinemaAccessRequest,
  useRequestCinemaAccess,
} from "./api/useCinemaAccessRequest";
import {
  cinemaErrorCodeOf,
  cinemaErrorMessageKeyOf,
} from "./cinemaErrors.data";

type TranslateFunction = ReturnType<typeof useTranslation>["t"];

/** Where focus goes once the state a member's action asked for has mounted:
 *  the on-list line after sending, the request button after cancelling. */
export type CinemaTeaserFocusTarget = "onList" | "request";

/** Answers the request hooks settle by reading GET /cinema/me again: the
 *  state that comes back (on the list, or the hub) says it, so no failure
 *  line shows for them. */
const SETTLED_BY_REFETCH: ReadonlySet<CinemaErrorCode> = new Set([
  "cinema_access_request_exists",
  "cinema_access_already_granted",
]);

/** The failure line under a button: what failed, then the server's reason. */
function failureLineOf(
  t: TranslateFunction,
  error: unknown,
  actionKey: string,
): string | null {
  if (error === null || error === undefined) return null;
  const code = cinemaErrorCodeOf(error);
  if (code !== null && SETTLED_BY_REFETCH.has(code)) return null;
  const copy = cinemaErrorMessageKeyOf(error);
  return `${t(actionKey)}. ${t(copy.key, copy.values)}`;
}

/**
 * The member side of the Cinema teaser's request block: where the member
 * stands on the Cinema access list (GET /cinema/me), the send and cancel
 * actions, their failure lines, the line the status region speaks, and where
 * focus should land once the new state has mounted. Copies
 * `useStudioLandingAccessActions` without the artist wish.
 */
export function useCinemaTeaserAccessActions() {
  const { t } = useTranslation();
  const requestState = useCinemaAccessRequestState();
  const requestAccess = useRequestCinemaAccess();
  const cancelRequest = useCancelCinemaAccessRequest();
  const [announcementKey, setAnnouncementKey] = useState<string | null>(null);
  const [focusTarget, setFocusTarget] =
    useState<CinemaTeaserFocusTarget | null>(null);
  const clearFocusTarget = useCallback(() => setFocusTarget(null), []);

  function sendRequest() {
    if (requestAccess.isPending) return;
    cancelRequest.reset();
    requestAccess.mutate(undefined, {
      onSuccess: () => {
        setAnnouncementKey("cinema:access.teaser.requestSent");
        setFocusTarget("onList");
      },
    });
  }

  function cancel() {
    if (cancelRequest.isPending) return;
    requestAccess.reset();
    cancelRequest.mutate(undefined, {
      onSuccess: () => {
        setAnnouncementKey("cinema:access.teaser.requestCancelled");
        setFocusTarget("request");
      },
    });
  }

  return {
    isChecking: !requestState.isKnown,
    isOnList: requestState.isKnown && requestState.hasPendingRequest,
    hasNoRequest: requestState.isKnown && !requestState.hasPendingRequest,
    isRequestPending: requestAccess.isPending,
    isCancelPending: cancelRequest.isPending,
    requestFailure: failureLineOf(
      t,
      requestAccess.error,
      "cinema:access.teaser.requestFailed",
    ),
    cancelFailure: failureLineOf(
      t,
      cancelRequest.error,
      "cinema:access.teaser.cancelFailed",
    ),
    announcement: announcementKey ? t(announcementKey) : "",
    focusTarget,
    clearFocusTarget,
    sendRequest,
    cancel,
  };
}

/**
 * Moves focus to `element` once the state the member's action asked for has
 * mounted, since the control they pressed folded away with the old state.
 */
export function useCinemaTeaserFocusOnArrival(
  actions: ReturnType<typeof useCinemaTeaserAccessActions>,
  target: CinemaTeaserFocusTarget,
  isShown: boolean,
  element: RefObject<HTMLElement | null>,
) {
  const { focusTarget, clearFocusTarget } = actions;
  useEffect(() => {
    if (focusTarget !== target || !isShown) return;
    element.current?.focus({ preventScroll: true });
    clearFocusTarget();
  }, [focusTarget, target, isShown, element, clearFocusTarget]);
}

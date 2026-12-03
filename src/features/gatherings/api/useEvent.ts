import { useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { eventKeysFor } from "./eventKeys";
import type { GatheringDetail } from "../data";
import type { GuestPreviewRole } from "../guestPreview/guestPreview";
import { useEventHostScope } from "../eventHostScope";
import { useEventSource } from "./useEventSource";

export interface EventResult {
  gathering: GatheringDetail;
}

/**
 * Single event detail, read through the events source port
 * (`useEventSource`). The demo adapter resolves the `:slug` route param
 * against the mock registry; the live one calls GET /events/:slug and adapts
 * it to the same `GatheringDetail` view model the GatheringPage renders.
 *
 * `param` is the raw route param, either our own `<slug>-<shortId>` or the
 * bare slug that backend-built links carry. The adapter strips a trailing
 * segment only when it is that slug's real short id, so the backend always
 * gets the real slug.
 *
 * `options.enabled` (default `true`) lets a caller that calls this
 * unconditionally for a stable hook order, like the chat link card, switch the
 * query off outright. Otherwise the source decides (`canReadDetail`): live
 * never reads without a slug, demo reads even with no `param`.
 */
export function useEvent(
  param: string | undefined,
  options: { enabled?: boolean } = {},
) {
  const { enabled: isEnabledByCaller = true } = options;
  const source = useEventSource();
  const { apiTarget } = useEventHostScope();
  const keys = eventKeysFor(source.scope);
  return useQuery<EventResult>({
    queryKey: keys.detail(param, apiTarget),
    enabled: isEnabledByCaller && source.canReadDetail(param),
    queryFn: async () => ({
      gathering: await source.readDetail(param, apiTarget),
    }),
  });
}

/**
 * The detail as a guest would read it, for a host previewing their own
 * gathering (`GET /events/:slug?viewAs=`). Only where the source can read a
 * preview (`canReadGuestPreview`), and only while a perspective is chosen;
 * the server refuses anyone who is not an organiser. The previous perspective
 * stays on screen while the next one loads, so switching views does not flash
 * the skeleton. Always stale: an edit invalidates only the host's own detail,
 * so a preview opened after one refetches and shows the gathering as it now
 * stands.
 */
export function useEventPreview(
  param: string | undefined,
  viewAs: GuestPreviewRole | null,
) {
  const source = useEventSource();
  const keys = eventKeysFor(source.scope);
  return useQuery<EventResult>({
    queryKey: keys.detailPreview(param, viewAs ?? "member"),
    enabled: source.canReadGuestPreview(param) && viewAs !== null,
    retry: false,
    staleTime: 0,
    placeholderData: (previous) => previous,
    queryFn: async () => ({
      gathering: await source.readGuestPreview(param, viewAs ?? "member"),
    }),
  });
}

/**
 * Other events to suggest under this one (the page's "more events" rail).
 * Empty wherever the source has no list to draw them from.
 */
export function useMoreEvents(gathering: GatheringDetail): GatheringDetail[] {
  const source = useEventSource();
  return useMemo(() => source.moreEvents(gathering), [source, gathering]);
}

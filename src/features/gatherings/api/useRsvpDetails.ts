import { useQuery } from "@tanstack/react-query";
import { eventKeysFor } from "./eventKeys";
import type {
  RsvpDetailsQuestionsData,
  RsvpDetailsRead,
} from "./source/attendees";
import { useEventSource } from "./useEventSource";

// The shape moved beside the adapters that read it; callers still import it
// from here.
export type { RsvpDetailsQuestionsData };

/** What one detail fetch gives the details forms: the caller's own answers
 *  and the questions the gathering asks. */
type RsvpDetailsQueryData = RsvpDetailsRead;

// Module-level selectors, so React Query keeps each selected value's identity
// for as long as the cached data is unchanged. The modals re-seed their form
// when `details` changes identity, so an inline selector would re-seed them on
// every render.
const selectDetails = (data: RsvpDetailsQueryData) => data.details;
const selectQuestions = (
  data: RsvpDetailsQueryData,
): RsvpDetailsQuestionsData => ({
  rsvpQuestions: data.rsvpQuestions,
  customRsvpQuestion: data.customRsvpQuestion,
  rsvpClosesAt: data.rsvpClosesAt,
  isOrganizer: data.isOrganizer,
});

/**
 * One `GET /events/:slug` behind both hooks below, cached under a single key,
 * so reading the questions costs no request beyond the details read.
 */
function useRsvpDetailsQuery<Selected>(
  slug: string | undefined,
  select: (data: RsvpDetailsQueryData) => Selected,
) {
  const source = useEventSource();
  const keys = eventKeysFor(source.scope);
  return useQuery<RsvpDetailsQueryData, Error, Selected>({
    queryKey: keys.rsvpDetails(slug),
    enabled: source.canReadRsvpDetails(slug),
    queryFn: () => source.readRsvpDetails(slug),
    select,
  });
}

/**
 * The caller's own RSVP details ("Anything we should know?": guest count,
 * access/dietary needs, pronouns, the answer to the host's question,
 * visibility) for one event, read via `GET /events/:slug`.
 * `EventDetail.myRsvpDetails` rides free on the detail fetch; see
 * `RsvpService.updateRsvpDetails`'s doc for why there's no dedicated GET.
 * `null` means either the event has no active RSVP for the caller, or (where
 * the source cannot read the details) there is nothing real to load, and
 * `RsvpDetailsModal` keeps its own local starting state there.
 *
 * `slug` here is the real backend slug (`MyEvent.slug`, or the gathering
 * detail's own slug), the form `useEvent` produces after stripping the
 * `<slug>-<shortId>` route-param composite.
 */
export function useRsvpDetails(slug: string | undefined) {
  return useRsvpDetailsQuery(slug, selectDetails);
}

/**
 * The questions that event's details form asks (ruling R8), off the same
 * cached fetch as `useRsvpDetails`. Undefined in demo and while loading; the
 * caller falls back to what the form always asked.
 */
export function useRsvpDetailsQuestions(slug: string | undefined) {
  return useRsvpDetailsQuery(slug, selectQuestions);
}

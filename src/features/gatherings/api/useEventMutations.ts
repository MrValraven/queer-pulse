import { useMutation, useQueryClient } from "@tanstack/react-query";
import type {
  CreateCohostInviteDto,
  CreateEventDto,
  EventDetailDTO,
  RsvpDetailsDTO,
  RsvpStatus,
  SeriesScope,
  UpdateEventDto,
  UpdateRsvpDetailsDto,
} from "./events.api";
import { goTogetherKeys } from "../../goTogether/api/goTogetherKeys";
import { eventKeysFor } from "./eventKeys";
import type {
  CreatedEventSlugs,
  InviteMembersOutcome,
  RsvpIntent,
  UpdateEventResult,
} from "./source/commands";
import type { AttendeesResult } from "./useAttendees";
import type { EventResult } from "./useEvent";
import { useEventSource } from "./useEventSource";
import { useEventHostScope } from "../eventHostScope";
import { useToast } from "../../../shared/components/feedback/useToast";
import { useTranslation } from "../../../shared/i18n/useTranslation";
import { cohostInviteErrorMessage } from "../cohostInviteErrors";
import { MUSIC_ADMIN_LIST_KEY_ROOT } from "./eventApiTarget";

export type { InviteMembersOutcome, RsvpIntent, UpdateEventResult };

/** Rollback context carried from onMutate → onError for the attendee-count optimism. */
interface RsvpContext {
  key: readonly unknown[];
  prev: AttendeesResult | undefined;
}

/**
 * Every mutation crosses the events source port (`useEventSource`). The demo
 * adapter sends nothing and answers the canned value the prototype always
 * showed (the calling component keeps the optimistic change in local state);
 * the live adapter calls the API. The cache steps stay here. Where no server
 * reconciles a write (`isServerReconciled` off), a hook keeps its optimistic
 * patch and skips the refetch. Demo mode must never hit the network.
 *
 * Organizer hooks read the event host scope: its `apiTarget` picks the route
 * and the key segment, and a house event also refreshes the music admin list
 * after a create, an edit or a cancel. Outside a scope every path and key is
 * the member one.
 */

/** POST /events — create-gathering wizard submit. */
export function useCreateEvent() {
  const source = useEventSource();
  const keys = eventKeysFor(source.scope);
  const { apiTarget, isHouseEvent } = useEventHostScope();
  const queryClient = useQueryClient();
  return useMutation<CreatedEventSlugs, Error, CreateEventDto>({
    // CreateGatheringPage toasts its own error, so silence the global duplicate.
    meta: { silentError: true },
    mutationFn: (dto) => source.createEvent(dto, apiTarget),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: keys.listRoot });
      if (isHouseEvent) {
        void queryClient.invalidateQueries({
          queryKey: MUSIC_ADMIN_LIST_KEY_ROOT,
        });
      }
    },
  });
}

/** PATCH /events/:slug — edit details / inline edits / manage page.
 *  `seriesScope` (MSG-10, optional) rides on the mutation variables rather
 *  than as a separate hook argument, so every existing plain-`UpdateEventDto`
 *  call site keeps working unchanged (defaults to `"this"`) — only the
 *  manage dashboard's "this vs. this and future" prompt needs to set it.
 *
 *  Renaming an event gives it a new slug. `onRenamed` hears about it once the
 *  save lands, after the caches are invalidated, so the page can move to the
 *  new address (`useFollowRenamedEvent`). */
export function useUpdateEvent(
  slug: string,
  options: {
    onRenamed?: (
      previousSlug: string,
      renamedSlug: string,
      updatedEvent: EventDetailDTO | null,
    ) => void;
  } = {},
) {
  const { onRenamed } = options;
  const source = useEventSource();
  const keys = eventKeysFor(source.scope);
  const { apiTarget, isHouseEvent } = useEventHostScope();
  const queryClient = useQueryClient();
  return useMutation<
    UpdateEventResult,
    Error,
    UpdateEventDto & { seriesScope?: SeriesScope }
  >({
    mutationFn: ({ seriesScope, ...dto }) =>
      source.updateEvent(slug, dto, seriesScope, apiTarget),
    // The detail query is keyed on the raw route param (`<slug>-<shortId>`),
    // which may differ from this mutation's `slug`, so invalidate the whole
    // detail root — guaranteed to match the mounted detail regardless of mode.
    onSuccess: (data, variables) => {
      void queryClient.invalidateQueries({ queryKey: keys.detailRoot });
      void queryClient.invalidateQueries({ queryKey: keys.listRoot });
      // A new capacity moves the attendees bar ("N of capacity spots
      // filled"), and a higher one promotes people off the waitlist on the
      // server. Scoped to THIS event's attendees (see useRsvp), and only when
      // the patch carried a capacity, so a title edit leaves the list's
      // `loadMore` paging alone.
      if (variables.capacity !== undefined) {
        void queryClient.invalidateQueries({
          queryKey: keys.attendees(slug, apiTarget),
        });
      }
      if (isHouseEvent) {
        void queryClient.invalidateQueries({
          queryKey: MUSIC_ADMIN_LIST_KEY_ROOT,
        });
      }
      // Last, so the detail the page moves to is seeded after the
      // invalidation above and opens without a second read.
      const renamedSlug = data.updatedEvent?.slug;
      if (renamedSlug && renamedSlug !== slug) {
        onRenamed?.(slug, renamedSlug, data.updatedEvent ?? null);
      }
    },
  });
}

/** POST /events/:slug/cancel — manage → GatheringCancelledPage. `scope`
 *  (MSG-10, optional — pass `undefined` for the plain "this occurrence
 *  only" case) mirrors `cancelEvent`'s own optional `scope`. */
export function useCancelEvent(slug: string) {
  const source = useEventSource();
  const keys = eventKeysFor(source.scope);
  const { apiTarget, isHouseEvent } = useEventHostScope();
  const queryClient = useQueryClient();
  return useMutation<void, Error, SeriesScope | undefined>({
    mutationFn: (scope) => source.cancelEvent(slug, scope, apiTarget),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: keys.detailRoot });
      void queryClient.invalidateQueries({ queryKey: keys.listRoot });
      if (isHouseEvent) {
        void queryClient.invalidateQueries({
          queryKey: MUSIC_ADMIN_LIST_KEY_ROOT,
        });
      }
    },
  });
}

/**
 * DELETE /events/:slug, the hard delete behind `GatheringHostBar`.
 *
 * The counterpart to `useCancelEvent` above and deliberately the harder of the
 * two to reach: cancel keeps the gathering on the board and tells everyone
 * holding a seat, while this removes it and its RSVPs, photos and
 * announcements outright and tells nobody. The server refuses a delete with a
 * 409 while a published gathering still has live RSVPs or pending invites, so
 * the host cancels first and the people who signed up hear about it.
 *
 * `silentError` because the host bar renders these failures itself: the 409
 * needs to say "cancel it first" rather than the generic retry line the global
 * handler would raise.
 */
export function useDeleteEvent(slug: string) {
  const source = useEventSource();
  const keys = eventKeysFor(source.scope);
  const queryClient = useQueryClient();
  return useMutation<void, Error, void>({
    meta: { silentError: true },
    mutationFn: () => source.deleteEvent(slug),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: keys.detailRoot });
      void queryClient.invalidateQueries({ queryKey: keys.listRoot });
      // My Events keeps its own merged query outside the events key factory
      // (`["my-events", demoMode, language]`, see `useMyEventsData`), and the
      // host's "Hosting" tab is exactly where a deleted gathering must stop
      // appearing. `useMyEventsRsvpMutations` invalidates the same root.
      void queryClient.invalidateQueries({ queryKey: ["my-events"] });
    },
  });
}

/**
 * POST /events/:slug/rsvp: GatheringRsvpControl / GatheringPage.
 *
 * Optimistic: the going head-count bumps immediately (and rolls back if the
 * request fails), then `onSettled` re-syncs from the server. The attendees
 * query is keyed via `eventKeysFor(scope).attendees(slug)`, so we patch that
 * exact key. Only a `"going"` intent bumps it (see `RsvpIntent`).
 */
export function useRsvp(slug: string) {
  const source = useEventSource();
  const keys = eventKeysFor(source.scope);
  const isServerReconciled = source.capabilities.isServerReconciled;
  const queryClient = useQueryClient();
  // Resolves with the standing the server gave (a full event answers "going" with
  // "waitlisted"); null in demo, where no server answers.
  return useMutation<RsvpStatus | null, Error, RsvpIntent, RsvpContext>({
    // The caller words this failure itself (gatheringActionErrors.ts), so the
    // app-wide mutation toast would only repeat it.
    meta: { silentError: true },
    mutationFn: (intent) => source.rsvp(slug, intent),
    onMutate: async (intent) => {
      const key = keys.attendees(slug);
      await queryClient.cancelQueries({ queryKey: key });
      const prev = queryClient.getQueryData<AttendeesResult>(key);
      if (prev && intent === "going") {
        queryClient.setQueryData<AttendeesResult>(key, {
          ...prev,
          goingCount: prev.goingCount + 1,
        });
      }
      return { key, prev };
    },
    onError: (_e, _intent, ctx) => {
      if (ctx) queryClient.setQueryData(ctx.key, ctx.prev);
    },
    onSettled: () => {
      // Demo keeps the optimistic head-count patch (no server to reconcile
      // with, see useToggleEventBookmark below); refetching would overwrite it
      // from the static mock's untouched goingCount.
      if (!isServerReconciled) return;
      void queryClient.invalidateQueries({ queryKey: keys.detailRoot });
      // Scope to THIS event's attendees only — the app-wide `attendeesRoot`
      // prefix would refetch every mounted attendees dashboard and reset each
      // one's `loadMore` paging (including this one's) back to page 1.
      void queryClient.invalidateQueries({
        queryKey: keys.attendees(slug),
      });
      void queryClient.invalidateQueries({ queryKey: keys.listRoot });
      // The Go together card depends on the RSVP (only members going see it),
      // so it refetches once the server has the new standing.
      void queryClient.invalidateQueries({ queryKey: goTogetherKeys.cardRoot });
    },
  });
}

/** DELETE /events/:slug/rsvp — cancel an RSVP. Optimistic head-count decrement. */
export function useUnrsvp(slug: string) {
  const source = useEventSource();
  const keys = eventKeysFor(source.scope);
  const isServerReconciled = source.capabilities.isServerReconciled;
  const queryClient = useQueryClient();
  return useMutation<void, Error, void, RsvpContext>({
    // The caller words this failure itself (gatheringActionErrors.ts), so the
    // app-wide mutation toast would only repeat it.
    meta: { silentError: true },
    mutationFn: () => source.unrsvp(slug),
    onMutate: async () => {
      const key = keys.attendees(slug);
      await queryClient.cancelQueries({ queryKey: key });
      const prev = queryClient.getQueryData<AttendeesResult>(key);
      if (prev) {
        queryClient.setQueryData<AttendeesResult>(key, {
          ...prev,
          goingCount: Math.max(0, prev.goingCount - 1),
        });
      }
      return { key, prev };
    },
    onError: (_e, _v, ctx) => {
      if (ctx) queryClient.setQueryData(ctx.key, ctx.prev);
    },
    onSettled: () => {
      // Demo keeps the optimistic head-count patch (see useRsvp above).
      if (!isServerReconciled) return;
      void queryClient.invalidateQueries({ queryKey: keys.detailRoot });
      // Scope to THIS event's attendees only (see useRsvp) — avoids resetting
      // every mounted attendees dashboard's `loadMore` paging.
      void queryClient.invalidateQueries({
        queryKey: keys.attendees(slug),
      });
      void queryClient.invalidateQueries({ queryKey: keys.listRoot });
      // The Go together card depends on the RSVP (only members going see it),
      // so it refetches once the server has the new standing.
      void queryClient.invalidateQueries({ queryKey: goTogetherKeys.cardRoot });
    },
  });
}

/** Rollback context for the optimistic bookmark patch on the detail query. */
interface BookmarkContext {
  key: readonly unknown[];
  prev: EventResult | undefined;
}

/**
 * POST/DELETE /events/:slug/bookmark — the event-detail "Save" toggle.
 *
 * `next` is the desired saved state. Optimistic: the mounted detail query's
 * `gathering.bookmarked` flips immediately (rolling back on error), then live
 * mode re-syncs from the server and refreshes the `filter=saved` list so the
 * My Events "Saved" tab reflects the change. `param` is the raw route param the
 * detail query is keyed on (`<slug>-<shortId>`); `slug` is the real slug the API
 * expects. Demo mode never hits the network and skips the invalidation, so the
 * optimistic patch simply persists in local cache — demo behaviour unchanged.
 */
export function useToggleEventBookmark(
  slug: string,
  param: string | undefined,
) {
  const source = useEventSource();
  const keys = eventKeysFor(source.scope);
  const isServerReconciled = source.capabilities.isServerReconciled;
  const queryClient = useQueryClient();
  return useMutation<void, Error, boolean, BookmarkContext>({
    mutationFn: (next) => source.setBookmarked(slug, next),
    onMutate: async (next) => {
      const key = keys.detail(param);
      await queryClient.cancelQueries({ queryKey: key });
      const prev = queryClient.getQueryData<EventResult>(key);
      if (prev) {
        queryClient.setQueryData<EventResult>(key, {
          ...prev,
          gathering: { ...prev.gathering, bookmarked: next },
        });
      }
      return { key, prev };
    },
    onError: (_e, _next, ctx) => {
      if (ctx) queryClient.setQueryData(ctx.key, ctx.prev);
    },
    onSettled: () => {
      // Demo keeps the optimistic local patch (no server to reconcile with);
      // refetching would overwrite it from the static mock. Live re-syncs the
      // detail and the Saved (filter=saved) list.
      if (!isServerReconciled) return;
      void queryClient.invalidateQueries({ queryKey: keys.detailRoot });
      void queryClient.invalidateQueries({ queryKey: keys.listRoot });
    },
  });
}

/** DELETE /events/:slug/cohosts/:cohostSlug — remove a cohost. */
export function useRemoveCohost(slug: string) {
  const source = useEventSource();
  const keys = eventKeysFor(source.scope);
  const { apiTarget } = useEventHostScope();
  const queryClient = useQueryClient();
  return useMutation<void, Error, string>({
    mutationFn: (cohostSlug) =>
      source.removeCohost(slug, cohostSlug, apiTarget),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: keys.detailRoot });
    },
  });
}

/** POST /events/:slug/cohost-invites: send a cohost invite (manage to cohost composer). */
export function useSendCohostInvite(slug: string) {
  const source = useEventSource();
  const { t } = useTranslation();
  const { showToast } = useToast();
  return useMutation<void, Error, CreateCohostInviteDto>({
    // The refusal is named here (`cohostInviteErrors.ts`), so the shared
    // mutation toast stays quiet. Hook level, so it still shows after the
    // composer has closed.
    meta: { silentError: true },
    mutationFn: (dto) => source.sendCohostInvite(slug, dto),
    onError: (error) => {
      showToast(cohostInviteErrorMessage(error, t), "error");
    },
  });
}

/** PATCH /event-cohost-invites/:id: accept / decline an incoming cohost invite. */
export function useRespondCohostInvite() {
  const source = useEventSource();
  const keys = eventKeysFor(source.scope);
  const { t } = useTranslation();
  const { showToast } = useToast();
  const queryClient = useQueryClient();
  return useMutation<void, Error, { id: string; action: "accept" | "decline" }>(
    {
      meta: { silentError: true },
      onError: (error) => {
        showToast(cohostInviteErrorMessage(error, t), "error");
        // A refusal can mean the invite changed under the member (answered,
        // withdrawn, event gone); reload it so the page shows where it stands.
        void queryClient.invalidateQueries({
          queryKey: keys.cohostInviteRoot,
        });
      },
      mutationFn: ({ id, action }) => source.respondCohostInvite(id, action),
      onSuccess: (_data, { action }) => {
        void queryClient.invalidateQueries({
          queryKey: keys.cohostInviteRoot,
        });
        if (action === "accept") {
          void queryClient.invalidateQueries({
            queryKey: keys.detailRoot,
          });
        }
      },
    },
  );
}

/** POST /events/:slug/invites, invite members (≤100 slugs). Demo mode sends
 *  nothing and reports every pick as a fresh invite. */
export function useInviteMembers(slug: string) {
  const source = useEventSource();
  const keys = eventKeysFor(source.scope);
  const { apiTarget } = useEventHostScope();
  const queryClient = useQueryClient();
  return useMutation<InviteMembersOutcome, Error, string[]>({
    // The caller words this failure itself (gatheringActionErrors.ts), so the
    // app-wide mutation toast would only repeat it.
    meta: { silentError: true },
    mutationFn: (slugs) => source.inviteMembers(slug, slugs, apiTarget),
    onSuccess: () => {
      // Scope to THIS event's attendees only (see useRsvp).
      void queryClient.invalidateQueries({
        queryKey: keys.attendees(slug, apiTarget),
      });
    },
  });
}

/** DELETE /events/:slug/attendees/:memberSlug — manage-attendees "Remove". */
export function useRemoveAttendee(slug: string) {
  const source = useEventSource();
  const keys = eventKeysFor(source.scope);
  const isServerReconciled = source.capabilities.isServerReconciled;
  const { apiTarget } = useEventHostScope();
  const queryClient = useQueryClient();
  return useMutation<void, Error, string>({
    // The caller words this failure itself (gatheringActionErrors.ts), so the
    // app-wide mutation toast would only repeat it.
    meta: { silentError: true },
    mutationFn: (memberSlug) =>
      source.removeAttendee(slug, memberSlug, apiTarget),
    onSuccess: () => {
      if (!isServerReconciled) return;
      void queryClient.invalidateQueries({
        queryKey: keys.attendees(slug, apiTarget),
      });
      void queryClient.invalidateQueries({ queryKey: keys.detailRoot });
    },
  });
}

/** POST /events/:slug/waitlist/:memberSlug/promote — manage-attendees /
 *  guest-list "Promote". */
export function usePromoteAttendee(slug: string) {
  const source = useEventSource();
  const keys = eventKeysFor(source.scope);
  const isServerReconciled = source.capabilities.isServerReconciled;
  const { apiTarget } = useEventHostScope();
  const queryClient = useQueryClient();
  return useMutation<void, Error, string>({
    // The caller words this failure itself (gatheringActionErrors.ts), so the
    // app-wide mutation toast would only repeat it.
    meta: { silentError: true },
    mutationFn: (memberSlug) =>
      source.promoteAttendee(slug, memberSlug, apiTarget),
    onSuccess: () => {
      if (!isServerReconciled) return;
      void queryClient.invalidateQueries({
        queryKey: keys.attendees(slug, apiTarget),
      });
      void queryClient.invalidateQueries({ queryKey: keys.detailRoot });
    },
  });
}

/** PATCH /events/:slug/rsvp/details — `RsvpDetailsModal`'s "Save". `slug` may
 *  be `undefined` briefly while the modal's target event is still resolving;
 *  the mutation simply no-ops until it's set. */
export function useUpdateRsvpDetails(slug: string | undefined) {
  const source = useEventSource();
  const keys = eventKeysFor(source.scope);
  const isServerReconciled = source.capabilities.isServerReconciled;
  const queryClient = useQueryClient();
  return useMutation<RsvpDetailsDTO | void, Error, UpdateRsvpDetailsDto>({
    // The caller words this failure itself (gatheringActionErrors.ts), so the
    // app-wide mutation toast would only repeat it.
    meta: { silentError: true },
    mutationFn: (dto) =>
      slug ? source.updateRsvpDetails(slug, dto) : Promise.resolve(undefined),
    onSuccess: () => {
      if (!isServerReconciled || !slug) return;
      void queryClient.invalidateQueries({
        queryKey: keys.rsvpDetails(slug),
      });
    },
  });
}

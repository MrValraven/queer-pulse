import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useAuth } from "../../../app/providers/authContext";
import type { EventLineupDTO, EventLineupEntryDTO } from "./events.api";
import { eventKeysFor } from "./eventKeys";
import { useEventSource } from "./useEventSource";
import { useGatheringPreview } from "../guestPreview/gatheringPreviewContext";
import { useEventHostScope } from "../eventHostScope";
import {
  eventKeySegment,
  MUSIC_ADMIN_LIST_KEY_ROOT,
  type EventApiTarget,
} from "./eventApiTarget";
import type { EventSource } from "./eventSource";

/** Who the host is inviting, as the picker knows them. */
export interface LineupPerson {
  slug: string;
  name: string;
  avatarUrl: string | null;
}

/**
 * An event's lineup: `GET /events/:slug/lineup`. Organizers receive every
 * row with its status, everyone else accepted rows only, and `viewerEntry`
 * is the caller's own row in any status. Fires only for an active session
 * (the route sits behind `ActiveMemberGuard`). Where no server reconciles
 * writes (`isServerReconciled` off) it never goes stale, so the host's demo
 * edits survive a remount. Inside a host's guest preview it reads the lineup
 * a guest gets, under its own key.
 */
export function useEventLineup(slug: string | undefined) {
  const source = useEventSource();
  const keys = eventKeysFor(source.scope);
  const { viewAs } = useGatheringPreview();
  const { apiTarget } = useEventHostScope();
  const { loggedIn, checking, status } = useAuth();
  const isActiveSession = !checking && loggedIn && status === "active";

  return useQuery<EventLineupDTO>({
    queryKey: viewAs
      ? keys.lineupPreview(slug, viewAs)
      : keys.lineup(slug, apiTarget),
    enabled: source.canReadLineup(slug, isActiveSession),
    retry: false,
    // A guest preview always refetches: lineup edits invalidate only the
    // host's own lineup, so a cached preview could show it as it was.
    ...(!source.capabilities.isServerReconciled
      ? { staleTime: Infinity }
      : viewAs
        ? { staleTime: 0 }
        : {}),
    queryFn: () =>
      source.readLineup(slug ?? "", viewAs ?? undefined, apiTarget),
  });
}

/**
 * Shared shape of every organizer or performer lineup write: patch the
 * cached lineup at once, roll back on failure, take the server's lineup when
 * it returns one, and refetch afterwards when a server reconciles the write.
 * Demo sends nothing and skips the refetch, so the optimistic state is the
 * state.
 */
function useLineupWrite<TVariables>(
  slug: string,
  request: (
    source: EventSource,
    variables: TVariables,
    apiTarget: EventApiTarget,
  ) => Promise<EventLineupDTO | { ok: true } | undefined>,
  optimisticUpdate: (
    lineup: EventLineupDTO,
    variables: TVariables,
  ) => EventLineupDTO,
) {
  const source = useEventSource();
  const keys = eventKeysFor(source.scope);
  const { apiTarget, isHouseEvent } = useEventHostScope();
  const queryClient = useQueryClient();
  const lineupKey = keys.lineup(slug, apiTarget);
  const writeMutationKey = [
    "event-lineup-write",
    slug,
    ...eventKeySegment(apiTarget),
  ];
  // Inside a mutation's own callbacks it still counts as pending, so a count
  // of one means no other lineup write is in flight.
  const isLastWriteInFlight = () =>
    queryClient.isMutating({ mutationKey: writeMutationKey }) <= 1;

  return useMutation<
    EventLineupDTO | { ok: true } | undefined,
    Error,
    TVariables,
    { previous: EventLineupDTO | undefined }
  >({
    mutationKey: writeMutationKey,
    // Callers toast their own errors, so silence the global duplicate.
    meta: { silentError: true },
    mutationFn: (variables) => request(source, variables, apiTarget),
    onMutate: async (variables) => {
      await queryClient.cancelQueries({ queryKey: lineupKey });
      const previous = queryClient.getQueryData<EventLineupDTO>(lineupKey);
      if (previous) {
        queryClient.setQueryData(
          lineupKey,
          optimisticUpdate(previous, variables),
        );
      }
      return { previous };
    },
    // With other writes in flight a rollback would wipe their patches, so
    // the last write's invalidation reconciles instead.
    onError: (_error, _variables, context) => {
      if (context?.previous && isLastWriteInFlight()) {
        queryClient.setQueryData(lineupKey, context.previous);
      }
    },
    onSuccess: (data) => {
      if (data && "entries" in data && isLastWriteInFlight()) {
        queryClient.setQueryData(lineupKey, data);
      }
    },
    onSettled: () => {
      if (source.capabilities.isServerReconciled && isLastWriteInFlight()) {
        void queryClient.invalidateQueries({ queryKey: keys.lineupRoot });
        // The admin list shows each house event's lineup counts.
        if (isHouseEvent) {
          void queryClient.invalidateQueries({
            queryKey: MUSIC_ADMIN_LIST_KEY_ROOT,
          });
        }
      }
    },
  });
}

function withEntry(
  lineup: EventLineupDTO,
  slug: string,
  update: (entry: EventLineupEntryDTO) => EventLineupEntryDTO,
): EventLineupDTO {
  const entries = lineup.entries.map((entry) =>
    entry.slug === slug ? update(entry) : entry,
  );
  const viewerEntry =
    lineup.viewerEntry?.slug === slug
      ? update(lineup.viewerEntry)
      : lineup.viewerEntry;
  return { entries, viewerEntry };
}

/** POST /events/:slug/lineup. Re-inviting a declined row flips it back to
 *  pending in place; anyone else is appended as pending. */
export function useInviteToLineup(slug: string) {
  return useLineupWrite<{ person: LineupPerson; role: string }>(
    slug,
    (source, { person, role }, apiTarget) =>
      source.inviteToLineup(slug, { memberSlug: person.slug, role }, apiTarget),
    (lineup, { person, role }) => {
      const isAlreadyListed = lineup.entries.some(
        (entry) => entry.slug === person.slug,
      );
      if (isAlreadyListed) {
        return withEntry(lineup, person.slug, (entry) => ({
          ...entry,
          role,
          status: "pending",
        }));
      }
      return {
        ...lineup,
        entries: [
          ...lineup.entries,
          {
            id: `optimistic-${person.slug}`,
            slug: person.slug,
            name: person.name,
            avatarUrl: person.avatarUrl,
            role,
            status: "pending",
          },
        ],
      };
    },
  );
}

/** PATCH /events/:slug/lineup/:memberSlug. */
export function useChangeLineupRole(slug: string) {
  return useLineupWrite<{ memberSlug: string; role: string }>(
    slug,
    (source, { memberSlug, role }, apiTarget) =>
      source.changeLineupRole(slug, memberSlug, role, apiTarget),
    (lineup, { memberSlug, role }) =>
      withEntry(lineup, memberSlug, (entry) => ({ ...entry, role })),
  );
}

/** DELETE /events/:slug/lineup/:memberSlug: remove a row or withdraw an
 *  invite. Callers host any confirm dialog OUTSIDE the row, because this
 *  drops the row from the cache before the request settles. */
export function useRemoveFromLineup(slug: string) {
  return useLineupWrite<{ memberSlug: string }>(
    slug,
    (source, { memberSlug }, apiTarget) =>
      source.removeFromLineup(slug, memberSlug, apiTarget),
    (lineup, { memberSlug }) => ({
      entries: lineup.entries.filter((entry) => entry.slug !== memberSlug),
      viewerEntry:
        lineup.viewerEntry?.slug === memberSlug ? null : lineup.viewerEntry,
    }),
  );
}

/** POST /events/:slug/lineup/leave: the performer takes themselves off. */
export function useLeaveLineup(slug: string) {
  return useLineupWrite<void>(
    slug,
    (source) => source.leaveLineup(slug),
    (lineup) => {
      const viewerSlug = lineup.viewerEntry?.slug;
      return {
        entries: lineup.entries.filter((entry) => entry.slug !== viewerSlug),
        viewerEntry: null,
      };
    },
  );
}

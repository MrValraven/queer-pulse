import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { EventLineupDTO, LineupInviteDTO } from "./events.api";
import { eventKeysFor } from "./eventKeys";
import { useEventSource } from "./useEventSource";

/** The lineup with the viewer's own row set to the answered status. */
function answerViewerEntry(
  lineup: EventLineupDTO,
  outcome: "accepted" | "declined",
): EventLineupDTO {
  if (!lineup.viewerEntry) return lineup;
  const answered = { ...lineup.viewerEntry, status: outcome };
  const isListed = lineup.entries.some((entry) => entry.slug === answered.slug);
  const entries = isListed
    ? lineup.entries.map((entry) =>
        entry.slug === answered.slug ? answered : entry,
      )
    : outcome === "accepted"
      ? [...lineup.entries, answered]
      : lineup.entries;
  return { entries, viewerEntry: answered };
}

/** `GET /event-lineup-invites/:id`. Demo resolves any id to the mock invite,
 *  loaded lazily so it ships in its own chunk that live sessions never
 *  fetch. Where no server reconciles the answer it never goes stale. */
export function useLineupInvite(entryId: string | undefined) {
  const source = useEventSource();
  const keys = eventKeysFor(source.scope);
  return useQuery<LineupInviteDTO>({
    queryKey: keys.lineupInvite(entryId),
    enabled: Boolean(entryId),
    retry: false,
    ...(!source.capabilities.isServerReconciled ? { staleTime: Infinity } : {}),
    queryFn: () => source.readLineupInvite(entryId ?? "demo"),
  });
}

/**
 * Accept or decline a lineup invite, from the invite page or the gathering
 * page banner. On success, patches both the invite and the gathering's
 * lineup cache so either surface updates at once. Demo also records the
 * answer in the mock, so a surface whose cache never loaded builds it
 * answered. Where a server reconciles the answer both refetch once settled,
 * so a failed answer (already answered, withdrawn) also refreshes the stale
 * invite.
 */
export function useRespondLineupInvite() {
  const source = useEventSource();
  const keys = eventKeysFor(source.scope);
  const queryClient = useQueryClient();

  return useMutation<
    unknown,
    Error,
    { entryId: string; slug: string; outcome: "accepted" | "declined" }
  >({
    meta: { silentError: true },
    mutationFn: ({ entryId, slug, outcome }) =>
      source.respondLineupInvite(entryId, slug, outcome),
    onSuccess: (_data, { entryId, slug, outcome }) => {
      queryClient.setQueryData<LineupInviteDTO>(
        keys.lineupInvite(entryId),
        (invite) => (invite ? { ...invite, status: outcome } : invite),
      );
      queryClient.setQueryData<EventLineupDTO>(keys.lineup(slug), (lineup) =>
        lineup ? answerViewerEntry(lineup, outcome) : lineup,
      );
    },
    onSettled: () => {
      if (source.capabilities.isServerReconciled) {
        void queryClient.invalidateQueries({ queryKey: keys.lineupRoot });
        void queryClient.invalidateQueries({
          queryKey: keys.lineupInviteRoot,
        });
      }
    },
  });
}

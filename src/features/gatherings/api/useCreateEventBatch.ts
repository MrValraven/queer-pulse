import {
  useMutation,
  useQueryClient,
  type UseMutationResult,
} from "@tanstack/react-query";
import type {
  CreateEventBatchDto,
  CreatedEventBatchDTO,
} from "./eventBatch.api";
import { eventKeysFor } from "./eventKeys";
import { useEventSource } from "./useEventSource";

/** The My Events dashboard's key root (`useMyEventsData`). */
const MY_EVENTS_KEY_ROOT = ["my-events"] as const;

/**
 * Publishes a month of events in one all-or-nothing request
 * (`POST /events/batch`). The page names every failure reason itself, so the
 * global error toast stays quiet. On success it refreshes every events list
 * (the hosting list, profile events through `byMember`, the starting-event
 * picker) and My Events. The demo source publishes through the stand-in in
 * `addMonth/eventBatchDemo.ts`.
 */
export function useCreateEventBatch(): UseMutationResult<
  CreatedEventBatchDTO,
  Error,
  CreateEventBatchDto
> {
  const source = useEventSource();
  const keys = eventKeysFor(source.scope);
  const queryClient = useQueryClient();
  return useMutation<CreatedEventBatchDTO, Error, CreateEventBatchDto>({
    meta: { silentError: true },
    mutationFn: (dto) => source.createEventBatch(dto),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: keys.listRoot });
      void queryClient.invalidateQueries({ queryKey: MY_EVENTS_KEY_ROOT });
    },
  });
}

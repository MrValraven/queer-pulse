import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { isDemoScope, type SourceScope } from "../../../shared/api/sourceScope";
import type { EventPhotoDTO } from "./events.api";
import { useEventSource } from "./useEventSource";

/** The one cache key the album reads and both album mutations patch. */
function eventPhotosKeyFor(scope: SourceScope, slug: string) {
  return ["event-photos", isDemoScope(scope), slug];
}

/**
 * Event photo album for `/gatherings/:slug/photos`. Demo mode returns the
 * page's own mock (network-free); live mode calls GET /events/:slug/photos,
 * which the backend gates to participants (host/cohosts/going).
 */
export function useEventPhotos(slug: string) {
  const source = useEventSource();
  const query = useQuery({
    queryKey: eventPhotosKeyFor(source.scope, slug),
    // The fixture lives in the demo adapter alone. A live album with no slug
    // yet never reads and never falls back to the mock: its ids are
    // `demo-photo-0`, so a report or a delete raised against one could not
    // work.
    enabled: source.canReadPhotos(slug),
    queryFn: (): Promise<EventPhotoDTO[]> => source.readPhotos(slug),
  });
  return {
    photos: query.data ?? [],
    isLoading: query.isLoading,
    isError: query.isError,
    refetch: () => void query.refetch(),
  };
}

/** Attach an uploaded photo (organizers only, enforced server-side). */
export function useAttachEventPhoto(slug: string) {
  const source = useEventSource();
  const client = useQueryClient();
  return useMutation({
    // GatheringPhotosLive toasts its own error, so silence the global duplicate.
    meta: { silentError: true },
    mutationFn: (body: { key: string; caption?: string }) =>
      source.attachPhoto(slug, body),
    onSuccess: () => client.invalidateQueries({ queryKey: ["event-photos"] }),
  });
}

/**
 * Take one photo out of the album. The backend allows the photo's uploader or
 * an organizer (host or co-host); the caller decides who sees the control, and
 * the server is the authority.
 *
 * These are photographs of people at a queer gathering, so the removal is
 * optimistic: the tile goes the instant the member confirms, rather than after
 * a round trip. `onMutate` cancels any in-flight album fetch (which would
 * otherwise land afterwards and paint the photo back) and snapshots the list;
 * `onError` restores that snapshot, so a failed delete visibly returns the
 * photo instead of leaving a hole that a later refetch quietly refills. The
 * caller pairs that rollback with an error toast. `meta.silentError` keeps the
 * global mutation toast from doubling it.
 *
 * Demo mode drops the tile from the cache and never calls the network: the
 * album fixture is not persisted, so a live DELETE has nothing to act on.
 */
export function useRemoveEventPhoto(slug: string) {
  const source = useEventSource();
  const client = useQueryClient();
  const queryKey = eventPhotosKeyFor(source.scope, slug);

  return useMutation<
    void,
    unknown,
    { photoId: string },
    { previousPhotos: EventPhotoDTO[] | undefined }
  >({
    meta: { silentError: true },
    mutationFn: ({ photoId }) => source.removePhoto(slug, photoId),
    onMutate: async ({ photoId }) => {
      await client.cancelQueries({ queryKey });
      const previousPhotos = client.getQueryData<EventPhotoDTO[]>(queryKey);
      client.setQueryData<EventPhotoDTO[]>(queryKey, (current) =>
        current?.filter((photo) => photo.id !== photoId),
      );
      return { previousPhotos };
    },
    onError: (_error, _variables, context) => {
      if (context) client.setQueryData(queryKey, context.previousPhotos);
    },
    onSettled: () => {
      // Without a server to reconcile, a refetch would resolve the fixture
      // and undo the optimistic removal.
      if (!source.capabilities.isServerReconciled) return;
      void client.invalidateQueries({ queryKey });
    },
  });
}

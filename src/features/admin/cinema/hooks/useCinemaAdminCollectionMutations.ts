import { useMutation, useQueryClient } from "@tanstack/react-query";
import type {
  AdminCinemaCollection,
  CinemaCollectionBody,
  ReorderCinemaCollectionsBody,
  ReplaceCinemaCollectionCuratorsBody,
  ReplaceCinemaCollectionTitlesBody,
} from "../../../cinema/api/cinema.types";
import { useCinemaAdminWorkspace } from "../source/useCinemaAdminWorkspace";

/** Every console mutation shows its own line, so the global toast stays quiet. */
const SILENT_META = { silentError: true } as const;

/** `collections` in `ids` order, positions renumbered from 0. Rows the ids
 *  leave out keep their relative order after the listed ones. */
function collectionsInOrder(
  collections: AdminCinemaCollection[],
  ids: string[],
): AdminCinemaCollection[] {
  const rank = (collection: AdminCinemaCollection) => {
    const index = ids.indexOf(collection.id);
    return index === -1 ? ids.length + collection.position : index;
  };
  return [...collections]
    .sort((left, right) => rank(left) - rank(right))
    .map((collection, position) => ({ ...collection, position }));
}

function useCollectionsCache() {
  const { source, keys } = useCinemaAdminWorkspace();
  const queryClient = useQueryClient();
  const queryKey = keys.collections();
  const write = (collections: AdminCinemaCollection[]) =>
    queryClient.setQueryData<AdminCinemaCollection[]>(queryKey, collections);
  /** The answer replaces its row by id, or joins the end when it is new.
   *  An unloaded list stays unloaded, so the next read fetches it whole. */
  const upsert = (collection: AdminCinemaCollection) =>
    queryClient.setQueryData<AdminCinemaCollection[]>(queryKey, (current) => {
      if (!current) return current;
      const isKnown = current.some((row) => row.id === collection.id);
      return isKnown
        ? current.map((row) => (row.id === collection.id ? collection : row))
        : [...current, collection];
    });
  const remove = (collectionId: string) =>
    queryClient.setQueryData<AdminCinemaCollection[]>(queryKey, (current) =>
      current
        ? collectionsInOrder(
            current.filter((row) => row.id !== collectionId),
            [],
          )
        : current,
    );
  const refetch = () => {
    void queryClient.invalidateQueries({ queryKey });
  };
  return { source, queryClient, queryKey, write, upsert, remove, refetch };
}

/** POST /admin/cinema/collections: a draft in the last position. */
export function useCreateCinemaAdminCollection() {
  const { source, upsert } = useCollectionsCache();
  return useMutation<AdminCinemaCollection, unknown, CinemaCollectionBody>({
    meta: SILENT_META,
    mutationFn: (body) => source.createCollection(body),
    onSuccess: (collection) => {
      upsert(collection);
    },
  });
}

export interface UpdateCinemaAdminCollectionVariables {
  collectionId: string;
  body: CinemaCollectionBody;
}

/** PATCH /admin/cinema/collections/:id */
export function useUpdateCinemaAdminCollection() {
  const { source, upsert } = useCollectionsCache();
  return useMutation<
    AdminCinemaCollection,
    unknown,
    UpdateCinemaAdminCollectionVariables
  >({
    meta: SILENT_META,
    mutationFn: ({ collectionId, body }) =>
      source.updateCollection(collectionId, body),
    onSuccess: (collection) => {
      upsert(collection);
    },
  });
}

export interface ReplaceCinemaAdminCollectionTitlesVariables {
  collectionId: string;
  body: ReplaceCinemaCollectionTitlesBody;
}

/** PUT /admin/cinema/collections/:id/titles: the order is the position. */
export function useReplaceCinemaAdminCollectionTitles() {
  const { source, upsert } = useCollectionsCache();
  return useMutation<
    AdminCinemaCollection,
    unknown,
    ReplaceCinemaAdminCollectionTitlesVariables
  >({
    meta: SILENT_META,
    mutationFn: ({ collectionId, body }) =>
      source.replaceCollectionTitles(collectionId, body),
    onSuccess: (collection) => {
      upsert(collection);
    },
  });
}

export interface ReplaceCinemaAdminCollectionCuratorsVariables {
  collectionId: string;
  body: ReplaceCinemaCollectionCuratorsBody;
}

/** PUT /admin/cinema/collections/:id/curators */
export function useReplaceCinemaAdminCollectionCurators() {
  const { source, upsert } = useCollectionsCache();
  return useMutation<
    AdminCinemaCollection,
    unknown,
    ReplaceCinemaAdminCollectionCuratorsVariables
  >({
    meta: SILENT_META,
    mutationFn: ({ collectionId, body }) =>
      source.replaceCollectionCurators(collectionId, body),
    onSuccess: (collection) => {
      upsert(collection);
    },
  });
}

interface ReorderContext {
  previous: AdminCinemaCollection[] | undefined;
}

/** PUT /admin/cinema/collection-order. Optimistic: the list reads in the new
 *  order at once, a refusal puts the old order back, and a server-kept
 *  source then reads the server's own order again in case another console
 *  moved something. */
export function useReorderCinemaAdminCollections() {
  const { source, queryClient, queryKey, write, refetch } =
    useCollectionsCache();
  return useMutation<
    AdminCinemaCollection[],
    unknown,
    ReorderCinemaCollectionsBody,
    ReorderContext
  >({
    meta: SILENT_META,
    mutationFn: (body) => source.reorderCollections(body),
    onMutate: async ({ collectionIds }) => {
      await queryClient.cancelQueries({ queryKey });
      const previous =
        queryClient.getQueryData<AdminCinemaCollection[]>(queryKey);
      if (previous) write(collectionsInOrder(previous, collectionIds));
      return { previous };
    },
    onError: (_error, _body, context) => {
      if (context?.previous) write(context.previous);
      if (source.capabilities.isServerKept) refetch();
    },
    onSuccess: (collections) => {
      write(collections);
    },
  });
}

export interface SetCinemaAdminCollectionPublishedVariables {
  collectionId: string;
  isPublished: boolean;
}

/** POST /admin/cinema/collections/:id/publish or /unpublish. */
export function useSetCinemaAdminCollectionPublished() {
  const { source, upsert } = useCollectionsCache();
  return useMutation<
    AdminCinemaCollection,
    unknown,
    SetCinemaAdminCollectionPublishedVariables
  >({
    meta: SILENT_META,
    mutationFn: ({ collectionId, isPublished }) =>
      isPublished
        ? source.publishCollection(collectionId)
        : source.unpublishCollection(collectionId),
    onSuccess: (collection) => {
      upsert(collection);
    },
  });
}

export interface DeleteCinemaAdminCollectionVariables {
  collectionId: string;
}

/** DELETE /admin/cinema/collections/:id: drafts only. */
export function useDeleteCinemaAdminCollection() {
  const { source, remove } = useCollectionsCache();
  return useMutation<void, unknown, DeleteCinemaAdminCollectionVariables>({
    meta: SILENT_META,
    mutationFn: ({ collectionId }) => source.deleteCollection(collectionId),
    onSuccess: (_result, { collectionId }) => {
      remove(collectionId);
    },
  });
}

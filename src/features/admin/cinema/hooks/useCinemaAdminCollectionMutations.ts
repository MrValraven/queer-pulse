import { useQueryClient } from "@tanstack/react-query";
import { useDemoMode } from "../../../../app/providers/DemoModeProvider";
import type {
  AdminCinemaCollection,
  CinemaCollectionBody,
  ReorderCinemaCollectionsBody,
  ReplaceCinemaCollectionCuratorsBody,
  ReplaceCinemaCollectionTitlesBody,
} from "../../../cinema/api/cinema.types";
import {
  createAdminCinemaCollection,
  deleteAdminCinemaCollection,
  publishAdminCinemaCollection,
  reorderAdminCinemaCollections,
  replaceAdminCinemaCollectionCurators,
  replaceAdminCinemaCollectionTitles,
  unpublishAdminCinemaCollection,
  updateAdminCinemaCollection,
} from "../../api/cinemaAdminCuration.api";
import { cinemaAdminKeys } from "../../api/cinemaAdmin.keys";
import { useDemoAwareMutation } from "../../api/demoAwareMutation";

const loadDemo = () => import("../demo/cinemaAdminDemoCuration");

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
  const { demoMode } = useDemoMode();
  const queryClient = useQueryClient();
  const queryKey = cinemaAdminKeys.collections(demoMode);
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
  return { demoMode, queryClient, queryKey, write, upsert, remove, refetch };
}

/** POST /admin/cinema/collections: a draft in the last position. */
export function useCreateCinemaAdminCollection() {
  const { demoMode, upsert } = useCollectionsCache();
  return useDemoAwareMutation<
    AdminCinemaCollection,
    unknown,
    CinemaCollectionBody
  >({
    demoMode,
    demoLatencyMs: 0,
    meta: SILENT_META,
    demoResult: async (body) =>
      (await loadDemo()).demoCreateAdminCinemaCollection(body),
    live: (body) => createAdminCinemaCollection(body),
    onSuccess: (collection) => upsert(collection),
  });
}

export interface UpdateCinemaAdminCollectionVariables {
  collectionId: string;
  body: CinemaCollectionBody;
}

/** PATCH /admin/cinema/collections/:id */
export function useUpdateCinemaAdminCollection() {
  const { demoMode, upsert } = useCollectionsCache();
  return useDemoAwareMutation<
    AdminCinemaCollection,
    unknown,
    UpdateCinemaAdminCollectionVariables
  >({
    demoMode,
    demoLatencyMs: 0,
    meta: SILENT_META,
    demoResult: async ({ collectionId, body }) =>
      (await loadDemo()).demoUpdateAdminCinemaCollection(collectionId, body),
    live: ({ collectionId, body }) =>
      updateAdminCinemaCollection(collectionId, body),
    onSuccess: (collection) => upsert(collection),
  });
}

export interface ReplaceCinemaAdminCollectionTitlesVariables {
  collectionId: string;
  body: ReplaceCinemaCollectionTitlesBody;
}

/** PUT /admin/cinema/collections/:id/titles: the order is the position. */
export function useReplaceCinemaAdminCollectionTitles() {
  const { demoMode, upsert } = useCollectionsCache();
  return useDemoAwareMutation<
    AdminCinemaCollection,
    unknown,
    ReplaceCinemaAdminCollectionTitlesVariables
  >({
    demoMode,
    demoLatencyMs: 0,
    meta: SILENT_META,
    demoResult: async ({ collectionId, body }) =>
      (await loadDemo()).demoReplaceAdminCinemaCollectionTitles(
        collectionId,
        body,
      ),
    live: ({ collectionId, body }) =>
      replaceAdminCinemaCollectionTitles(collectionId, body),
    onSuccess: (collection) => upsert(collection),
  });
}

export interface ReplaceCinemaAdminCollectionCuratorsVariables {
  collectionId: string;
  body: ReplaceCinemaCollectionCuratorsBody;
}

/** PUT /admin/cinema/collections/:id/curators */
export function useReplaceCinemaAdminCollectionCurators() {
  const { demoMode, upsert } = useCollectionsCache();
  return useDemoAwareMutation<
    AdminCinemaCollection,
    unknown,
    ReplaceCinemaAdminCollectionCuratorsVariables
  >({
    demoMode,
    demoLatencyMs: 0,
    meta: SILENT_META,
    demoResult: async ({ collectionId, body }) =>
      (await loadDemo()).demoReplaceAdminCinemaCollectionCurators(
        collectionId,
        body,
      ),
    live: ({ collectionId, body }) =>
      replaceAdminCinemaCollectionCurators(collectionId, body),
    onSuccess: (collection) => upsert(collection),
  });
}

interface ReorderContext {
  previous: AdminCinemaCollection[] | undefined;
}

/** PUT /admin/cinema/collection-order. Optimistic: the list reads in the new
 *  order at once, a refusal puts the old order back, and a live refusal reads
 *  the server's own order again in case another console moved something. */
export function useReorderCinemaAdminCollections() {
  const { demoMode, queryClient, queryKey, write, refetch } =
    useCollectionsCache();
  return useDemoAwareMutation<
    AdminCinemaCollection[],
    unknown,
    ReorderCinemaCollectionsBody,
    ReorderContext
  >({
    demoMode,
    demoLatencyMs: 0,
    meta: SILENT_META,
    demoResult: async (body) =>
      (await loadDemo()).demoReorderAdminCinemaCollections(body),
    live: (body) => reorderAdminCinemaCollections(body),
    onMutate: async ({ collectionIds }) => {
      await queryClient.cancelQueries({ queryKey });
      const previous =
        queryClient.getQueryData<AdminCinemaCollection[]>(queryKey);
      if (previous) write(collectionsInOrder(previous, collectionIds));
      return { previous };
    },
    onError: (_error, _body, context) => {
      if (context?.previous) write(context.previous);
    },
    onLiveError: () => refetch(),
    onSuccess: (collections) => write(collections),
  });
}

export interface SetCinemaAdminCollectionPublishedVariables {
  collectionId: string;
  isPublished: boolean;
}

/** POST /admin/cinema/collections/:id/publish or /unpublish. */
export function useSetCinemaAdminCollectionPublished() {
  const { demoMode, upsert } = useCollectionsCache();
  return useDemoAwareMutation<
    AdminCinemaCollection,
    unknown,
    SetCinemaAdminCollectionPublishedVariables
  >({
    demoMode,
    demoLatencyMs: 0,
    meta: SILENT_META,
    demoResult: async ({ collectionId, isPublished }) => {
      const demo = await loadDemo();
      return isPublished
        ? demo.demoPublishAdminCinemaCollection(collectionId)
        : demo.demoUnpublishAdminCinemaCollection(collectionId);
    },
    live: ({ collectionId, isPublished }) =>
      isPublished
        ? publishAdminCinemaCollection(collectionId)
        : unpublishAdminCinemaCollection(collectionId),
    onSuccess: (collection) => upsert(collection),
  });
}

export interface DeleteCinemaAdminCollectionVariables {
  collectionId: string;
}

/** DELETE /admin/cinema/collections/:id: drafts only. */
export function useDeleteCinemaAdminCollection() {
  const { demoMode, remove } = useCollectionsCache();
  return useDemoAwareMutation<
    void,
    unknown,
    DeleteCinemaAdminCollectionVariables
  >({
    demoMode,
    demoLatencyMs: 0,
    meta: SILENT_META,
    demoResult: async ({ collectionId }) =>
      (await loadDemo()).demoDeleteAdminCinemaCollection(collectionId),
    live: ({ collectionId }) => deleteAdminCinemaCollection(collectionId),
    onSuccess: (_result, { collectionId }) => remove(collectionId),
  });
}

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type {
  AdminCinemaOpenCall,
  CinemaOpenCallBody,
} from "../../../cinema/api/cinema.types";
import { useCinemaAdminWorkspace } from "../source/useCinemaAdminWorkspace";

/** Every console mutation shows its own line, so the global toast stays quiet. */
const SILENT_META = { silentError: true } as const;

/** The staff open calls, deadline descending. */
export function useCinemaAdminOpenCalls() {
  const { source, keys, storeStaleTimeMs } = useCinemaAdminWorkspace();
  return useQuery<AdminCinemaOpenCall[]>({
    queryKey: keys.openCalls(),
    staleTime: storeStaleTimeMs,
    queryFn: () => source.readOpenCalls(),
  });
}

/** The list reads deadline descending; a write keeps it that way. */
function byDeadlineDescending(rows: AdminCinemaOpenCall[]) {
  return [...rows].sort(
    (first, second) =>
      new Date(second.deadlineAt).getTime() -
      new Date(first.deadlineAt).getTime(),
  );
}

function useOpenCallsCache() {
  const { source, keys } = useCinemaAdminWorkspace();
  const queryClient = useQueryClient();
  const queryKey = keys.openCalls();
  /** The answer replaces its row by id, or joins the list when it is new. An
   *  unloaded list stays unloaded, so the next read fetches it whole. */
  const upsert = (openCall: AdminCinemaOpenCall) =>
    queryClient.setQueryData<AdminCinemaOpenCall[]>(queryKey, (current) => {
      if (!current) return current;
      const isKnown = current.some((row) => row.id === openCall.id);
      const next = isKnown
        ? current.map((row) => (row.id === openCall.id ? openCall : row))
        : [openCall, ...current];
      return byDeadlineDescending(next);
    });
  const remove = (openCallId: string) =>
    queryClient.setQueryData<AdminCinemaOpenCall[]>(queryKey, (current) =>
      current?.filter((row) => row.id !== openCallId),
    );
  return { source, upsert, remove };
}

/** POST /admin/cinema/open-calls: a draft. */
export function useCreateCinemaAdminOpenCall() {
  const { source, upsert } = useOpenCallsCache();
  return useMutation<AdminCinemaOpenCall, unknown, CinemaOpenCallBody>({
    meta: SILENT_META,
    mutationFn: (body) => source.createOpenCall(body),
    onSuccess: (openCall) => {
      upsert(openCall);
    },
  });
}

export interface UpdateCinemaAdminOpenCallVariables {
  openCallId: string;
  body: CinemaOpenCallBody;
}

/** PATCH /admin/cinema/open-calls/:id */
export function useUpdateCinemaAdminOpenCall() {
  const { source, upsert } = useOpenCallsCache();
  return useMutation<
    AdminCinemaOpenCall,
    unknown,
    UpdateCinemaAdminOpenCallVariables
  >({
    meta: SILENT_META,
    mutationFn: ({ openCallId, body }) =>
      source.updateOpenCall(openCallId, body),
    onSuccess: (openCall) => {
      upsert(openCall);
    },
  });
}

export interface SetCinemaAdminOpenCallPublishedVariables {
  openCallId: string;
  isPublished: boolean;
}

/** POST /admin/cinema/open-calls/:id/publish or /unpublish. */
export function useSetCinemaAdminOpenCallPublished() {
  const { source, upsert } = useOpenCallsCache();
  return useMutation<
    AdminCinemaOpenCall,
    unknown,
    SetCinemaAdminOpenCallPublishedVariables
  >({
    meta: SILENT_META,
    mutationFn: ({ openCallId, isPublished }) =>
      isPublished
        ? source.publishOpenCall(openCallId)
        : source.unpublishOpenCall(openCallId),
    onSuccess: (openCall) => {
      upsert(openCall);
    },
  });
}

export interface DeleteCinemaAdminOpenCallVariables {
  openCallId: string;
}

/** DELETE /admin/cinema/open-calls/:id: drafts only. */
export function useDeleteCinemaAdminOpenCall() {
  const { source, remove } = useOpenCallsCache();
  return useMutation<void, unknown, DeleteCinemaAdminOpenCallVariables>({
    meta: SILENT_META,
    mutationFn: ({ openCallId }) => source.deleteOpenCall(openCallId),
    onSuccess: (_result, { openCallId }) => {
      remove(openCallId);
    },
  });
}

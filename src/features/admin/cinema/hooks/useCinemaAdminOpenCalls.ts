import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useDemoMode } from "../../../../app/providers/DemoModeProvider";
import type {
  AdminCinemaOpenCall,
  CinemaOpenCallBody,
} from "../../../cinema/api/cinema.types";
import {
  createAdminCinemaOpenCall,
  deleteAdminCinemaOpenCall,
  getAdminCinemaOpenCalls,
  publishAdminCinemaOpenCall,
  unpublishAdminCinemaOpenCall,
  updateAdminCinemaOpenCall,
} from "../../api/cinemaAdminCuration.api";
import { cinemaAdminKeys } from "../../api/cinemaAdmin.keys";
import { useDemoAwareMutation } from "../../api/demoAwareMutation";

const loadDemo = () => import("../demo/cinemaAdminDemoCuration");

/** Every console mutation shows its own line, so the global toast stays quiet. */
const SILENT_META = { silentError: true } as const;

/** The staff open calls, deadline descending. */
export function useCinemaAdminOpenCalls() {
  const { demoMode } = useDemoMode();
  return useQuery<AdminCinemaOpenCall[]>({
    queryKey: cinemaAdminKeys.openCalls(demoMode),
    staleTime: demoMode ? Number.POSITIVE_INFINITY : 30_000,
    queryFn: async () =>
      demoMode
        ? (await loadDemo()).demoGetAdminCinemaOpenCalls()
        : getAdminCinemaOpenCalls(),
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
  const { demoMode } = useDemoMode();
  const queryClient = useQueryClient();
  const queryKey = cinemaAdminKeys.openCalls(demoMode);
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
  return { demoMode, upsert, remove };
}

/** POST /admin/cinema/open-calls: a draft. */
export function useCreateCinemaAdminOpenCall() {
  const { demoMode, upsert } = useOpenCallsCache();
  return useDemoAwareMutation<AdminCinemaOpenCall, unknown, CinemaOpenCallBody>(
    {
      demoMode,
      demoLatencyMs: 0,
      meta: SILENT_META,
      demoResult: async (body) =>
        (await loadDemo()).demoCreateAdminCinemaOpenCall(body),
      live: (body) => createAdminCinemaOpenCall(body),
      onSuccess: (openCall) => upsert(openCall),
    },
  );
}

export interface UpdateCinemaAdminOpenCallVariables {
  openCallId: string;
  body: CinemaOpenCallBody;
}

/** PATCH /admin/cinema/open-calls/:id */
export function useUpdateCinemaAdminOpenCall() {
  const { demoMode, upsert } = useOpenCallsCache();
  return useDemoAwareMutation<
    AdminCinemaOpenCall,
    unknown,
    UpdateCinemaAdminOpenCallVariables
  >({
    demoMode,
    demoLatencyMs: 0,
    meta: SILENT_META,
    demoResult: async ({ openCallId, body }) =>
      (await loadDemo()).demoUpdateAdminCinemaOpenCall(openCallId, body),
    live: ({ openCallId, body }) => updateAdminCinemaOpenCall(openCallId, body),
    onSuccess: (openCall) => upsert(openCall),
  });
}

export interface SetCinemaAdminOpenCallPublishedVariables {
  openCallId: string;
  isPublished: boolean;
}

/** POST /admin/cinema/open-calls/:id/publish or /unpublish. */
export function useSetCinemaAdminOpenCallPublished() {
  const { demoMode, upsert } = useOpenCallsCache();
  return useDemoAwareMutation<
    AdminCinemaOpenCall,
    unknown,
    SetCinemaAdminOpenCallPublishedVariables
  >({
    demoMode,
    demoLatencyMs: 0,
    meta: SILENT_META,
    demoResult: async ({ openCallId, isPublished }) => {
      const demo = await loadDemo();
      return isPublished
        ? demo.demoPublishAdminCinemaOpenCall(openCallId)
        : demo.demoUnpublishAdminCinemaOpenCall(openCallId);
    },
    live: ({ openCallId, isPublished }) =>
      isPublished
        ? publishAdminCinemaOpenCall(openCallId)
        : unpublishAdminCinemaOpenCall(openCallId),
    onSuccess: (openCall) => upsert(openCall),
  });
}

export interface DeleteCinemaAdminOpenCallVariables {
  openCallId: string;
}

/** DELETE /admin/cinema/open-calls/:id: drafts only. */
export function useDeleteCinemaAdminOpenCall() {
  const { demoMode, remove } = useOpenCallsCache();
  return useDemoAwareMutation<
    void,
    unknown,
    DeleteCinemaAdminOpenCallVariables
  >({
    demoMode,
    demoLatencyMs: 0,
    meta: SILENT_META,
    demoResult: async ({ openCallId }) =>
      (await loadDemo()).demoDeleteAdminCinemaOpenCall(openCallId),
    live: ({ openCallId }) => deleteAdminCinemaOpenCall(openCallId),
    onSuccess: (_result, { openCallId }) => remove(openCallId),
  });
}

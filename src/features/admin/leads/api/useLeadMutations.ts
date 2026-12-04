import {
  useIsMutating,
  useMutation,
  useQueryClient,
  type UseMutationResult,
} from "@tanstack/react-query";
import { putStaffRecordIfNotOlder } from "../../staffWorkspace/staffCache";
import {
  leadReasonOf,
  type CreateLeadBody,
  type LeadDTO,
  type LeadReasonCode,
  type LeadStage,
  type UpdateLeadBody,
} from "./leads.types";
import { useLeadWorkspace } from "./useLeadWorkspace";

/** Every lead write shares this key, so a page can tell a write is in
 *  flight and ignore a second press. */
export const LEAD_WRITE_KEY = ["admin", "leads", "write"] as const;

/** Refusals that mean the cached lead is stale: the lead, a note or a
 *  history line changed in another tab. */
const STALE_LEAD_REASONS: ReadonlySet<LeadReasonCode> = new Set([
  "LEAD_NOT_FOUND",
  "LEAD_NOTE_NOT_FOUND",
  "LEAD_ENTRY_NOT_FOUND",
  "LEAD_ENTRY_NOT_REVERTIBLE",
]);

/** Refusals that mean the staff search showed someone who can no longer
 *  hold a lead. */
const STALE_STAFF_REASONS: ReadonlySet<LeadReasonCode> = new Set([
  "LEAD_ASSIGNEE_NOT_STAFF",
  "LEAD_ASSIGNEE_NOT_FOUND",
]);

/** Each control shows its own reason line, so the global toast stays quiet.
 *  No write passes a `logLabel`: lead text never reaches a log. */
const SILENT_META = { silentError: true } as const;

/**
 * The leads cache and the source every write goes through. A write that
 * answers with the lead puts it in the detail cache, then the list and the
 * due count read again. In demo the store is the source, so this runs in
 * both modes.
 */
function useLeadCache() {
  const { source, keys } = useLeadWorkspace();
  const queryClient = useQueryClient();
  const invalidate = (queryKey: readonly unknown[]) => {
    void queryClient.invalidateQueries({ queryKey });
  };
  // An answer older than the cached lead (a slow write settling after a
  // newer one) leaves the cache alone, so the newer lead stays on screen.
  const putLead = (lead: LeadDTO) => {
    putStaffRecordIfNotOlder(queryClient, keys.detail(lead.id), lead);
  };
  const saveLead = (lead: LeadDTO) => {
    putLead(lead);
    invalidate(keys.listRoot);
    invalidate(keys.dueCountRoot);
  };
  // A list row write waits for the list to read again before it settles,
  // so the row keeps its pending value until the new one arrives and never
  // shows the old stage in between.
  const saveLeadAndReread = async (lead: LeadDTO): Promise<LeadDTO> => {
    putLead(lead);
    await Promise.all([
      queryClient.invalidateQueries({ queryKey: keys.listRoot }),
      queryClient.invalidateQueries({ queryKey: keys.dueCountRoot }),
    ]);
    return lead;
  };
  const refreshPersonaSearch = () => invalidate(keys.personaSearchRoot);
  const dropLead = (leadId: string) => {
    queryClient.removeQueries({ queryKey: [...keys.detailRoot, leadId] });
    invalidate(keys.listRoot);
    invalidate(keys.dueCountRoot);
    invalidate(keys.personaSearchRoot);
  };
  // A lead, a note or a history line changed in another tab: the page reads
  // the lead again (a deleted lead lands on its not-found state), and the
  // list follows.
  const refetchIfGone = (cause: unknown, leadId: string) => {
    const reason = leadReasonOf(cause);
    if (reason === null || !STALE_LEAD_REASONS.has(reason)) return;
    invalidate([...keys.detailRoot, leadId]);
    invalidate(keys.listRoot);
    invalidate(keys.dueCountRoot);
  };
  // An assignee refusal means the picker or the lead was stale: the person
  // left staff or is gone, so the staff search reads again; the lead filled
  // up in another tab, so the lead reads again.
  const refreshAfterAssigneeRefusal = (cause: unknown, leadId: string) => {
    refetchIfGone(cause, leadId);
    const reason = leadReasonOf(cause);
    if (reason !== null && STALE_STAFF_REASONS.has(reason)) {
      invalidate(keys.staffSearchRoot);
    }
    if (reason === "LEAD_TOO_MANY_ASSIGNEES") {
      invalidate([...keys.detailRoot, leadId]);
    }
  };
  return {
    source,
    saveLead,
    saveLeadAndReread,
    refreshPersonaSearch,
    dropLead,
    refetchIfGone,
    refreshAfterAssigneeRefusal,
  };
}

/** True while any lead write is in flight. */
export function useLeadIsWriting(): boolean {
  return useIsMutating({ mutationKey: LEAD_WRITE_KEY }) > 0;
}

/** POST /admin/leads. */
export function useCreateLead(): UseMutationResult<
  LeadDTO,
  Error,
  CreateLeadBody
> {
  const { source, saveLead } = useLeadCache();
  return useMutation<LeadDTO, Error, CreateLeadBody>({
    meta: SILENT_META,
    mutationKey: LEAD_WRITE_KEY,
    mutationFn: (body) => source.createLead(body),
    onSuccess: (lead) => saveLead(lead),
  });
}

/** Refusals that mean the persona search shows a stale link or state: the
 *  persona was linked elsewhere or left the directory meanwhile. */
const STALE_PERSONA_REASONS: ReadonlySet<string> = new Set([
  "LEAD_PERSONA_TAKEN",
  "LEAD_PERSONA_NOT_LISTED",
]);

/** PATCH /admin/leads/:id. A link, an unlink or a new name also refreshes
 *  the persona search, whose results name the lead each persona is linked
 *  to; so does a persona refusal, since the search showed a stale state. */
export function useUpdateLead(
  leadId: string,
): UseMutationResult<LeadDTO, Error, UpdateLeadBody> {
  const { source, saveLead, refreshPersonaSearch, refetchIfGone } =
    useLeadCache();
  return useMutation<LeadDTO, Error, UpdateLeadBody>({
    meta: SILENT_META,
    mutationKey: LEAD_WRITE_KEY,
    mutationFn: (body) => source.updateLead(leadId, body),
    onError: (cause) => {
      refetchIfGone(cause, leadId);
      if (STALE_PERSONA_REASONS.has(leadReasonOf(cause) ?? "")) {
        refreshPersonaSearch();
      }
    },
    onSuccess: (lead, body) => {
      saveLead(lead);
      const isPersonaSearchStale =
        body.linkedSubprofileId !== undefined || body.name !== undefined;
      if (isPersonaSearchStale) refreshPersonaSearch();
    },
  });
}

/** What a quick update from the list sends: the lead and its change. */
export interface LeadQuickUpdate {
  leadId: string;
  body: UpdateLeadBody;
}

/**
 * PATCH /admin/leads/:id from the list, for any row. The list page holds
 * one of these, so a write (and its Undo) still settles after its row
 * leaves the view, for example when the new stage no longer matches the
 * stage filter. It sends only the stage or the follow-up, so the persona
 * search never goes stale here.
 */
export function useQuickUpdateLead(): UseMutationResult<
  LeadDTO,
  Error,
  LeadQuickUpdate
> {
  const { source, saveLeadAndReread, refetchIfGone } = useLeadCache();
  return useMutation<LeadDTO, Error, LeadQuickUpdate>({
    meta: SILENT_META,
    mutationKey: LEAD_WRITE_KEY,
    mutationFn: async ({ leadId, body }) =>
      saveLeadAndReread(await source.updateLead(leadId, body)),
    onError: (cause, { leadId }) => refetchIfGone(cause, leadId),
  });
}

/** What a stage change revert sends: the lead and the `stage_changed` line
 *  to take back. `fromStage` is the stage the lead goes back to, for the
 *  row's pending state; the route reads only the ids. */
export interface LeadStageRevert {
  leadId: string;
  entryId: string;
  fromStage: LeadStage;
}

/**
 * POST /admin/leads/:id/entries/:entryId/revert, the Undo of a stage move
 * from the list. Held by the list page, as {@link useQuickUpdateLead} is,
 * so it settles after its row leaves the view. It answers with the lead, so
 * the caches update as after any other lead write.
 */
export function useRevertLeadStageChange(): UseMutationResult<
  LeadDTO,
  Error,
  LeadStageRevert
> {
  const { source, saveLeadAndReread, refetchIfGone } = useLeadCache();
  return useMutation<LeadDTO, Error, LeadStageRevert>({
    meta: SILENT_META,
    mutationKey: LEAD_WRITE_KEY,
    mutationFn: async ({ leadId, entryId }) =>
      saveLeadAndReread(await source.revertStageChange(leadId, entryId)),
    onError: (cause, { leadId }) => refetchIfGone(cause, leadId),
  });
}

/** DELETE /admin/leads/:id: the detail query goes with the lead. */
export function useDeleteLead(): UseMutationResult<
  { ok: true },
  Error,
  { leadId: string }
> {
  const { source, dropLead, refetchIfGone } = useLeadCache();
  return useMutation<{ ok: true }, Error, { leadId: string }>({
    meta: SILENT_META,
    mutationKey: LEAD_WRITE_KEY,
    mutationFn: ({ leadId }) => source.deleteLead(leadId),
    onError: (cause, { leadId }) => refetchIfGone(cause, leadId),
    onSuccess: (_answer, { leadId }) => dropLead(leadId),
  });
}

/** POST /admin/leads/:id/entries. */
export function useAddLeadNote(
  leadId: string,
): UseMutationResult<LeadDTO, Error, { body: string }> {
  const { source, saveLead, refetchIfGone } = useLeadCache();
  return useMutation<LeadDTO, Error, { body: string }>({
    meta: SILENT_META,
    mutationKey: LEAD_WRITE_KEY,
    mutationFn: (body) => source.addNote(leadId, body),
    onError: (cause) => refetchIfGone(cause, leadId),
    onSuccess: (lead) => saveLead(lead),
  });
}

/** PATCH /admin/leads/:id/entries/:entryId. */
export function useEditLeadNote(
  leadId: string,
): UseMutationResult<LeadDTO, Error, { entryId: string; body: string }> {
  const { source, saveLead, refetchIfGone } = useLeadCache();
  return useMutation<LeadDTO, Error, { entryId: string; body: string }>({
    meta: SILENT_META,
    mutationKey: LEAD_WRITE_KEY,
    mutationFn: ({ entryId, body }) =>
      source.editNote(leadId, entryId, { body }),
    onError: (cause) => refetchIfGone(cause, leadId),
    onSuccess: (lead) => saveLead(lead),
  });
}

/** DELETE /admin/leads/:id/entries/:entryId. */
export function useDeleteLeadNote(
  leadId: string,
): UseMutationResult<LeadDTO, Error, { entryId: string }> {
  const { source, saveLead, refetchIfGone } = useLeadCache();
  return useMutation<LeadDTO, Error, { entryId: string }>({
    meta: SILENT_META,
    mutationKey: LEAD_WRITE_KEY,
    mutationFn: ({ entryId }) => source.deleteNote(leadId, entryId),
    onError: (cause) => refetchIfGone(cause, leadId),
    onSuccess: (lead) => saveLead(lead),
  });
}

/** POST /admin/leads/:id/assignees. The staff search stays as it is after
 *  a success, since an assignment changes no picker row. */
export function useAssignLeadStaff(
  leadId: string,
): UseMutationResult<LeadDTO, Error, { userId: string }> {
  const { source, saveLead, refreshAfterAssigneeRefusal } = useLeadCache();
  return useMutation<LeadDTO, Error, { userId: string }>({
    meta: SILENT_META,
    mutationKey: LEAD_WRITE_KEY,
    mutationFn: ({ userId }) => source.assignStaff(leadId, { userId }),
    onError: (cause) => refreshAfterAssigneeRefusal(cause, leadId),
    onSuccess: (lead) => saveLead(lead),
  });
}

/** DELETE /admin/leads/:id/assignees/:userId. */
export function useUnassignLeadStaff(
  leadId: string,
): UseMutationResult<LeadDTO, Error, { userId: string }> {
  const { source, saveLead, refreshAfterAssigneeRefusal } = useLeadCache();
  return useMutation<LeadDTO, Error, { userId: string }>({
    meta: SILENT_META,
    mutationKey: LEAD_WRITE_KEY,
    mutationFn: ({ userId }) => source.unassignStaff(leadId, userId),
    onError: (cause) => refreshAfterAssigneeRefusal(cause, leadId),
    onSuccess: (lead) => saveLead(lead),
  });
}

import type { StaffWorkspaceSourceBase } from "../../staffWorkspace/createStaffWorkspaceSeam";
import type {
  CreateLeadBody,
  LeadDTO,
  LeadListFilters,
  LeadListPageDTO,
  LeadPersonaSearchResultDTO,
  LeadStaffSummaryDTO,
  UpdateLeadBody,
} from "./leads.types";

/**
 * The leads workspace port (ADR 0002). `useLeadWorkspace` picks the adapter
 * once; every leads hook reads and writes through it and never asks which
 * one it got. One method per data call; each answers what the matching
 * `leads.api.ts` route answers. Every write but `deleteLead` answers with
 * the whole refreshed lead.
 */
export interface LeadSource extends StaffWorkspaceSourceBase {
  /** One page of the leads list for these filters. `cursor` is null for
   *  the first page. Demo answers every match in one page. */
  readLeads(
    filters: LeadListFilters,
    cursor: string | null,
    signal?: AbortSignal,
  ): Promise<LeadListPageDTO>;
  /** One lead with every history line, newest first. */
  readLead(leadId: string, signal?: AbortSignal): Promise<LeadDTO>;
  /** How many open leads have a follow-up due today or earlier and are the
   *  caller's or nobody's. */
  readDueCount(signal?: AbortSignal): Promise<number>;
  /** Staff who can hold a lead. A blank term answers the preview list. */
  searchStaff(
    term: string,
    signal?: AbortSignal,
  ): Promise<LeadStaffSummaryDTO[]>;
  /** Listed personas for the Link persona dialog, each with the lead it is
   *  linked to. */
  searchPersonas(
    term: string,
    signal?: AbortSignal,
  ): Promise<LeadPersonaSearchResultDTO[]>;
  /** The new lead, its created line and its first note. */
  createLead(body: CreateLeadBody): Promise<LeadDTO>;
  /** Changes only the properties sent. */
  updateLead(leadId: string, body: UpdateLeadBody): Promise<LeadDTO>;
  /** Takes back a stage change: the stage goes back to the line's
   *  `fromStage` and the line is deleted. */
  revertStageChange(leadId: string, entryId: string): Promise<LeadDTO>;
  /** Deletes the lead and its whole history. */
  deleteLead(leadId: string): Promise<{ ok: true }>;
  /** A note by the caller. */
  addNote(leadId: string, body: { body: string }): Promise<LeadDTO>;
  /** A note's new text. */
  editNote(
    leadId: string,
    entryId: string,
    body: { body: string },
  ): Promise<LeadDTO>;
  /** Removes a note. */
  deleteNote(leadId: string, entryId: string): Promise<LeadDTO>;
  /** Puts a staff member in charge of the lead. */
  assignStaff(leadId: string, body: { userId: string }): Promise<LeadDTO>;
  /** Takes a staff member off the lead. */
  unassignStaff(leadId: string, userId: string): Promise<LeadDTO>;
}

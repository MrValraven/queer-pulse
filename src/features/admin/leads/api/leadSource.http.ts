import {
  addLeadNote,
  assignLeadStaff,
  createLead,
  deleteLead,
  deleteLeadNote,
  editLeadNote,
  getLead,
  getLeadDueCount,
  getLeads,
  revertLeadStageChange,
  searchLeadPersonas,
  searchLeadStaff,
  unassignLeadStaff,
  updateLead,
} from "./leads.api";
import type { LeadSource } from "./leadSource";

/** Live: every method calls its `/admin/leads` route. The records live on
 *  the server, so reads go stale and race refusals read again. */
export function createHttpLeadSource(): LeadSource {
  return {
    scope: "live",
    capabilities: { isServerKept: true },
    readLeads: (filters, cursor, signal) => getLeads(filters, cursor, signal),
    readLead: (leadId, signal) => getLead(leadId, signal),
    readDueCount: async (signal) => (await getLeadDueCount(signal)).count,
    searchStaff: (term, signal) => searchLeadStaff(term, signal),
    searchPersonas: (term, signal) => searchLeadPersonas(term, signal),
    createLead: (body) => createLead(body),
    updateLead: (leadId, body) => updateLead(leadId, body),
    revertStageChange: (leadId, entryId) =>
      revertLeadStageChange(leadId, entryId),
    deleteLead: (leadId) => deleteLead(leadId),
    addNote: (leadId, body) => addLeadNote(leadId, body),
    editNote: (leadId, entryId, body) => editLeadNote(leadId, entryId, body),
    deleteNote: (leadId, entryId) => deleteLeadNote(leadId, entryId),
    assignStaff: (leadId, body) => assignLeadStaff(leadId, body),
    unassignStaff: (leadId, userId) => unassignLeadStaff(leadId, userId),
  };
}

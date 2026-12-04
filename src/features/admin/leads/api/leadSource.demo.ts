import type { LeadSource } from "./leadSource";

/** The demo store loads on first use, so it stays out of the live chunk. */
function loadDemoStore() {
  return import("../leadsDemoStore");
}

/**
 * Demo: every method answers from the demo leads store, which follows the
 * server's rules and refusals. Only demo writes change the store, so its
 * reads never go stale and nothing reads again after a refusal race. The
 * signal is unused: a store call is synchronous once loaded.
 */
export function createDemoLeadSource(): LeadSource {
  return {
    scope: "demo",
    capabilities: { isServerKept: false },
    // The store answers every match in one page, so the cursor is unused.
    readLeads: async (filters) =>
      (await loadDemoStore()).demoListLeads(filters),
    readLead: async (leadId) => (await loadDemoStore()).demoGetLead(leadId),
    readDueCount: async () => (await loadDemoStore()).demoLeadDueCount().count,
    searchStaff: async (term) =>
      (await loadDemoStore()).demoSearchLeadStaff(term),
    searchPersonas: async (term) =>
      (await loadDemoStore()).demoSearchLeadPersonas(term),
    createLead: async (body) => (await loadDemoStore()).demoCreateLead(body),
    updateLead: async (leadId, body) =>
      (await loadDemoStore()).demoUpdateLead(leadId, body),
    revertStageChange: async (leadId, entryId) =>
      (await loadDemoStore()).demoRevertLeadStageChange(leadId, entryId),
    deleteLead: async (leadId) =>
      (await loadDemoStore()).demoDeleteLead(leadId),
    addNote: async (leadId, body) =>
      (await loadDemoStore()).demoAddLeadNote(leadId, body),
    editNote: async (leadId, entryId, body) =>
      (await loadDemoStore()).demoEditLeadNote(leadId, entryId, body),
    deleteNote: async (leadId, entryId) =>
      (await loadDemoStore()).demoDeleteLeadNote(leadId, entryId),
    assignStaff: async (leadId, body) =>
      (await loadDemoStore()).demoAssignLeadStaff(leadId, body),
    unassignStaff: async (leadId, userId) =>
      (await loadDemoStore()).demoUnassignLeadStaff(leadId, userId),
  };
}

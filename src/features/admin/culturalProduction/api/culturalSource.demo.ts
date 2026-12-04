import type { CulturalSource } from "./culturalSource";

/** The demo store loads on first use, so it stays out of the live chunk. */
function loadDemoStore() {
  return import("../culturalProductionDemoStore");
}

/**
 * Demo: every method answers from the demo Cultural Production store, which
 * follows the server's rules and refusals. Only demo writes change the
 * store, so its reads never go stale. The signal is unused: a store call is
 * synchronous once loaded.
 */
export function createDemoCulturalSource(): CulturalSource {
  return {
    scope: "demo",
    capabilities: { isServerKept: false },
    readIdeas: async () => (await loadDemoStore()).demoListCulturalIdeas(),
    readIdea: async (ideaId) =>
      (await loadDemoStore()).demoGetCulturalIdea(ideaId),
    createIdea: async (body) =>
      (await loadDemoStore()).demoCreateCulturalIdea(body),
    updateIdea: async (ideaId, body) =>
      (await loadDemoStore()).demoUpdateCulturalIdea(ideaId, body),
    deleteIdea: async (ideaId) =>
      (await loadDemoStore()).demoDeleteCulturalIdea(ideaId),
    backIdea: async (ideaId) =>
      (await loadDemoStore()).demoBackCulturalIdea(ideaId),
    unbackIdea: async (ideaId) =>
      (await loadDemoStore()).demoUnbackCulturalIdea(ideaId),
    addIdeaComment: async (ideaId, body) =>
      (await loadDemoStore()).demoAddCulturalIdeaComment(ideaId, body),
    deleteIdeaComment: async (ideaId, commentId) =>
      (await loadDemoStore()).demoDeleteCulturalIdeaComment(ideaId, commentId),
    readTasks: async (filters) =>
      (await loadDemoStore()).demoListCulturalTasks(filters),
    readTask: async (taskId) =>
      (await loadDemoStore()).demoGetCulturalTask(taskId),
    readTaskDueCount: async () =>
      (await loadDemoStore()).demoCulturalTaskDueCount().count,
    createTask: async (body) =>
      (await loadDemoStore()).demoCreateCulturalTask(body),
    updateTask: async (taskId, body) =>
      (await loadDemoStore()).demoUpdateCulturalTask(taskId, body),
    deleteTask: async (taskId) =>
      (await loadDemoStore()).demoDeleteCulturalTask(taskId),
    assignTask: async (taskId, body) =>
      (await loadDemoStore()).demoAssignCulturalTask(taskId, body),
    unassignTask: async (taskId, userId) =>
      (await loadDemoStore()).demoUnassignCulturalTask(taskId, userId),
    readGuides: async () => (await loadDemoStore()).demoListCulturalGuides(),
    readGuide: async (guideId) =>
      (await loadDemoStore()).demoGetCulturalGuide(guideId),
    createGuide: async (body) =>
      (await loadDemoStore()).demoCreateCulturalGuide(body),
    replaceGuide: async (guideId, body) =>
      (await loadDemoStore()).demoReplaceCulturalGuide(guideId, body),
    deleteGuide: async (guideId) =>
      (await loadDemoStore()).demoDeleteCulturalGuide(guideId),
    createTaskBatch: async (guideId, body) =>
      (await loadDemoStore()).demoCreateCulturalTaskBatch(guideId, body),
    searchStaff: async (term) =>
      (await loadDemoStore()).demoSearchCulturalStaff(term),
  };
}

import {
  addCulturalIdeaComment,
  assignCulturalTask,
  backCulturalIdea,
  createCulturalGuide,
  createCulturalIdea,
  createCulturalTask,
  createCulturalTaskBatch,
  deleteCulturalGuide,
  deleteCulturalIdea,
  deleteCulturalIdeaComment,
  deleteCulturalTask,
  getCulturalGuide,
  getCulturalGuides,
  getCulturalIdea,
  getCulturalIdeas,
  getCulturalTask,
  getCulturalTaskDueCount,
  getCulturalTasks,
  replaceCulturalGuide,
  searchCulturalStaff,
  unassignCulturalTask,
  unbackCulturalIdea,
  updateCulturalIdea,
  updateCulturalTask,
} from "./culturalProduction.api";
import type { CulturalSource } from "./culturalSource";

/** Live: every method calls its `/admin/cultural-production` route. The
 *  records live on the server, so reads go stale after 30 seconds. */
export function createHttpCulturalSource(): CulturalSource {
  return {
    scope: "live",
    capabilities: { isServerKept: true },
    readIdeas: (signal) => getCulturalIdeas(signal),
    readIdea: (ideaId, signal) => getCulturalIdea(ideaId, signal),
    createIdea: (body) => createCulturalIdea(body),
    updateIdea: (ideaId, body) => updateCulturalIdea(ideaId, body),
    deleteIdea: (ideaId) => deleteCulturalIdea(ideaId),
    backIdea: (ideaId) => backCulturalIdea(ideaId),
    unbackIdea: (ideaId) => unbackCulturalIdea(ideaId),
    addIdeaComment: (ideaId, body) => addCulturalIdeaComment(ideaId, body),
    deleteIdeaComment: (ideaId, commentId) =>
      deleteCulturalIdeaComment(ideaId, commentId),
    readTasks: (filters, signal) => getCulturalTasks(filters, signal),
    readTask: (taskId, signal) => getCulturalTask(taskId, signal),
    readTaskDueCount: async (signal) =>
      (await getCulturalTaskDueCount(signal)).count,
    createTask: (body) => createCulturalTask(body),
    updateTask: (taskId, body) => updateCulturalTask(taskId, body),
    deleteTask: (taskId) => deleteCulturalTask(taskId),
    assignTask: (taskId, body) => assignCulturalTask(taskId, body),
    unassignTask: (taskId, userId) => unassignCulturalTask(taskId, userId),
    readGuides: (signal) => getCulturalGuides(signal),
    readGuide: (guideId, signal) => getCulturalGuide(guideId, signal),
    createGuide: (body) => createCulturalGuide(body),
    replaceGuide: (guideId, body) => replaceCulturalGuide(guideId, body),
    deleteGuide: (guideId) => deleteCulturalGuide(guideId),
    createTaskBatch: (guideId, body) => createCulturalTaskBatch(guideId, body),
    searchStaff: (term, signal) => searchCulturalStaff(term, signal),
  };
}

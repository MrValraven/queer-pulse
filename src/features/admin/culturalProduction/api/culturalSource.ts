import type { StaffWorkspaceSourceBase } from "../../staffWorkspace/createStaffWorkspaceSeam";
import type {
  CreateCulturalGuideBody,
  CreateCulturalIdeaBody,
  CreateCulturalTaskBatchBody,
  CreateCulturalTaskBody,
  CulturalGuideDTO,
  CulturalGuideListDTO,
  CulturalIdeaDTO,
  CulturalIdeaListDTO,
  CulturalStaffSummaryDTO,
  CulturalTaskBatchDTO,
  CulturalTaskDTO,
  CulturalTaskFilters,
  CulturalTaskListDTO,
  ReplaceCulturalGuideBody,
  UpdateCulturalIdeaBody,
  UpdateCulturalTaskBody,
} from "./culturalProduction.types";

/**
 * The Cultural Production workspace port (ADR 0002). `useCulturalWorkspace`
 * picks the adapter once; every Cultural Production hook reads and writes
 * through it and never asks which one it got. One method per data call;
 * each answers what the matching `culturalProduction.api.ts` route answers.
 * Idea writes answer the whole idea, task writes the whole task, guide
 * writes the whole guide; deletes answer `{ ok: true }`.
 */
export interface CulturalSource extends StaffWorkspaceSourceBase {
  // Ideas

  /** Every idea, newest first. */
  readIdeas(signal?: AbortSignal): Promise<CulturalIdeaListDTO>;
  /** One idea with every backer, comment and linked task. */
  readIdea(ideaId: string, signal?: AbortSignal): Promise<CulturalIdeaDTO>;
  /** A new idea by the caller. */
  createIdea(body: CreateCulturalIdeaBody): Promise<CulturalIdeaDTO>;
  /** Changes only the properties sent. */
  updateIdea(
    ideaId: string,
    body: UpdateCulturalIdeaBody,
  ): Promise<CulturalIdeaDTO>;
  /** Deletes the idea; its linked tasks stay and lose the link. */
  deleteIdea(ideaId: string): Promise<{ ok: true }>;
  /** The caller backs the idea (idempotent). */
  backIdea(ideaId: string): Promise<CulturalIdeaDTO>;
  /** The caller takes their backing back. */
  unbackIdea(ideaId: string): Promise<CulturalIdeaDTO>;
  /** A comment by the caller. */
  addIdeaComment(
    ideaId: string,
    body: { body: string },
  ): Promise<CulturalIdeaDTO>;
  /** Removes a comment. */
  deleteIdeaComment(
    ideaId: string,
    commentId: string,
  ): Promise<CulturalIdeaDTO>;

  // Tasks

  /** The task list for these filters, with the todo, doing and done counts
   *  under `assignedTo`. */
  readTasks(
    filters: CulturalTaskFilters,
    signal?: AbortSignal,
  ): Promise<CulturalTaskListDTO>;
  /** One task with its notes. */
  readTask(taskId: string, signal?: AbortSignal): Promise<CulturalTaskDTO>;
  /** How many of the caller's open tasks are due today or earlier (the
   *  Lisbon day): the nav badge's number. */
  readTaskDueCount(signal?: AbortSignal): Promise<number>;
  /** A new task. */
  createTask(body: CreateCulturalTaskBody): Promise<CulturalTaskDTO>;
  /** Changes only the properties sent. */
  updateTask(
    taskId: string,
    body: UpdateCulturalTaskBody,
  ): Promise<CulturalTaskDTO>;
  /** Deletes the task. */
  deleteTask(taskId: string): Promise<{ ok: true }>;
  /** Puts a staff member on the task. */
  assignTask(
    taskId: string,
    body: { userId: string },
  ): Promise<CulturalTaskDTO>;
  /** Takes a staff member off the task. */
  unassignTask(taskId: string, userId: string): Promise<CulturalTaskDTO>;

  // Guides

  /** Every guide in both languages. */
  readGuides(signal?: AbortSignal): Promise<CulturalGuideListDTO>;
  /** One guide with its sections, steps and revision. */
  readGuide(guideId: string, signal?: AbortSignal): Promise<CulturalGuideDTO>;
  /** A new guide by the caller. */
  createGuide(body: CreateCulturalGuideBody): Promise<CulturalGuideDTO>;
  /** The whole guide, sent with the revision it started from. A newer save
   *  refuses with CULTURAL_GUIDE_EDIT_CONFLICT. */
  replaceGuide(
    guideId: string,
    body: ReplaceCulturalGuideBody,
  ): Promise<CulturalGuideDTO>;
  /** Deletes the guide; its tasks stay and lose the link. */
  deleteGuide(guideId: string): Promise<{ ok: true }>;
  /** One task per checklist step, each due its step's days before
   *  `eventOn`. */
  createTaskBatch(
    guideId: string,
    body: CreateCulturalTaskBatchBody,
  ): Promise<CulturalTaskBatchDTO>;

  // Staff

  /** Staff who can be assigned a task. A blank term answers the short
   *  preview list (the viewer first). */
  searchStaff(
    term: string,
    signal?: AbortSignal,
  ): Promise<CulturalStaffSummaryDTO[]>;
}

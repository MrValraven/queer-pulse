import {
  isDemoScope,
  type SourceScope,
} from "../../../../shared/api/sourceScope";
import type { CulturalTaskFilters } from "./culturalProduction.types";

/** Every Cultural Production query key (contract section 12.2). The mode
 *  rides at the end, since a demo/live switch keeps the query cache. No key
 *  holds idea, task, comment or guide text; the staff search term is typed
 *  text, so that query marks its key private. */
export const culturalKeys = {
  root: ["admin", "culturalProduction"] as const,
  ideasRoot: ["admin", "culturalProduction", "ideas"] as const,
  ideas: (isDemoMode: boolean) =>
    ["admin", "culturalProduction", "ideas", { demo: isDemoMode }] as const,
  ideaRoot: ["admin", "culturalProduction", "idea"] as const,
  idea: (ideaId: string, isDemoMode: boolean) =>
    [
      "admin",
      "culturalProduction",
      "idea",
      ideaId,
      { demo: isDemoMode },
    ] as const,
  tasksRoot: ["admin", "culturalProduction", "tasks"] as const,
  tasks: (filters: CulturalTaskFilters, isDemoMode: boolean) =>
    [
      "admin",
      "culturalProduction",
      "tasks",
      filters,
      { demo: isDemoMode },
    ] as const,
  taskRoot: ["admin", "culturalProduction", "task"] as const,
  task: (taskId: string, isDemoMode: boolean) =>
    [
      "admin",
      "culturalProduction",
      "task",
      taskId,
      { demo: isDemoMode },
    ] as const,
  dueCountRoot: ["admin", "culturalProduction", "dueCount"] as const,
  dueCount: (isDemoMode: boolean) =>
    ["admin", "culturalProduction", "dueCount", { demo: isDemoMode }] as const,
  guidesRoot: ["admin", "culturalProduction", "guides"] as const,
  guides: (isDemoMode: boolean) =>
    ["admin", "culturalProduction", "guides", { demo: isDemoMode }] as const,
  guideRoot: ["admin", "culturalProduction", "guide"] as const,
  guide: (guideId: string, isDemoMode: boolean) =>
    [
      "admin",
      "culturalProduction",
      "guide",
      guideId,
      { demo: isDemoMode },
    ] as const,
  staffSearchRoot: ["admin", "culturalProduction", "staffSearch"] as const,
  staffSearch: (term: string, isDemoMode: boolean) =>
    [
      "admin",
      "culturalProduction",
      "staffSearch",
      term,
      { demo: isDemoMode },
    ] as const,
};

/** The Cultural Production keys of one source scope, byte for byte the keys
 *  `culturalKeys` builds from the demo flag, so a caller outside the
 *  workspace that still passes the flag matches the same cache entries. The
 *  roots carry no scope: an invalidation by root reaches both modes. */
export function culturalKeysFor(scope: SourceScope) {
  const isDemoMode = isDemoScope(scope);
  return {
    root: culturalKeys.root,
    ideasRoot: culturalKeys.ideasRoot,
    ideas: () => culturalKeys.ideas(isDemoMode),
    ideaRoot: culturalKeys.ideaRoot,
    idea: (ideaId: string) => culturalKeys.idea(ideaId, isDemoMode),
    tasksRoot: culturalKeys.tasksRoot,
    tasks: (filters: CulturalTaskFilters) =>
      culturalKeys.tasks(filters, isDemoMode),
    taskRoot: culturalKeys.taskRoot,
    task: (taskId: string) => culturalKeys.task(taskId, isDemoMode),
    dueCountRoot: culturalKeys.dueCountRoot,
    dueCount: () => culturalKeys.dueCount(isDemoMode),
    guidesRoot: culturalKeys.guidesRoot,
    guides: () => culturalKeys.guides(isDemoMode),
    guideRoot: culturalKeys.guideRoot,
    guide: (guideId: string) => culturalKeys.guide(guideId, isDemoMode),
    staffSearchRoot: culturalKeys.staffSearchRoot,
    staffSearch: (term: string) => culturalKeys.staffSearch(term, isDemoMode),
  };
}

/** The keys a Cultural Production hook reads from `useCulturalWorkspace()`. */
export type CulturalKeys = ReturnType<typeof culturalKeysFor>;

/** Every Cultural Production write shares this mutation key, so a page can
 *  tell a write is in flight and ignore a second press. */
export const CULTURAL_WRITE_KEY = [
  "admin",
  "culturalProduction",
  "write",
] as const;

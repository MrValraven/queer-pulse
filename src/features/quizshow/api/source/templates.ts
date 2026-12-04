import type {
  QuizshowTemplateCard,
  QuizshowTemplateDetail,
  QuizshowTemplateInput,
  QuizshowTemplatePreview,
  QuizshowTemplateRow,
} from "../../../../shared/contracts/quizshow";
import {
  createQuizshowTemplate,
  deleteQuizshowTemplate,
  duplicateQuizshowTemplate,
  getQuizshowTemplate,
  getQuizshowTemplateCards,
  getQuizshowTemplatePreview,
  getQuizshowTemplateRows,
  publishQuizshowTemplate,
  putQuizshowTemplate,
  unpublishQuizshowTemplate,
} from "../quizshowTemplates.api";

/** Templates: the published cards hosts pick from and the staff library. */
export interface QuizshowTemplatesPort {
  readonly readTemplateCards: () => Promise<{ items: QuizshowTemplateCard[] }>;
  /** Item 23: a published template's card and round prompts. `signal`
   *  cancels the live read; the demo answers at once. */
  readonly readTemplatePreview: (
    templateId: string,
    signal?: AbortSignal,
  ) => Promise<QuizshowTemplatePreview>;
  /** The staff list of every template, drafts included. */
  readonly readTemplateRows: () => Promise<{ items: QuizshowTemplateRow[] }>;
  /** A blank draft. */
  readonly createTemplate: () => Promise<QuizshowTemplateDetail>;
  /** The raw staff detail; the builder adapts it with
   *  `quizResponseOfTemplate`. */
  readonly readTemplate: (
    templateId: string,
  ) => Promise<QuizshowTemplateDetail>;
  /** Saves the card, the staff notes and the quiz in one write. */
  readonly saveTemplate: (
    templateId: string,
    body: QuizshowTemplateInput,
  ) => Promise<QuizshowTemplateDetail>;
  readonly duplicateTemplate: (
    templateId: string,
  ) => Promise<QuizshowTemplateDetail>;
  readonly publishTemplate: (
    templateId: string,
  ) => Promise<QuizshowTemplateDetail>;
  readonly unpublishTemplate: (
    templateId: string,
  ) => Promise<QuizshowTemplateDetail>;
  readonly deleteTemplate: (templateId: string) => Promise<void>;
}

/**
 * The demo templates store loads on first use from this port. The quiz store
 * (which imports the games store) loads first: both register a listener for
 * deleted templates when their module runs, and that listener must be in
 * place before any template write.
 */
async function loadDemoTemplates() {
  await import("../quizshowDemoStore");
  return import("../quizshowDemoTemplates");
}

/** Live: hosts read the published cards, staff manage the library. */
export function httpQuizshowTemplates(): QuizshowTemplatesPort {
  return {
    readTemplateCards: () => getQuizshowTemplateCards(),
    readTemplatePreview: (templateId, signal) =>
      getQuizshowTemplatePreview(templateId, signal),
    readTemplateRows: () => getQuizshowTemplateRows(),
    createTemplate: () => createQuizshowTemplate(),
    readTemplate: (templateId) => getQuizshowTemplate(templateId),
    saveTemplate: (templateId, body) => putQuizshowTemplate(templateId, body),
    duplicateTemplate: (templateId) => duplicateQuizshowTemplate(templateId),
    publishTemplate: (templateId) => publishQuizshowTemplate(templateId),
    unpublishTemplate: (templateId) => unpublishQuizshowTemplate(templateId),
    deleteTemplate: (templateId) => deleteQuizshowTemplate(templateId),
  };
}

/** Demo: every call answers from the demo templates store, refusals included. */
export function demoQuizshowTemplates(): QuizshowTemplatesPort {
  return {
    readTemplateCards: async () =>
      (await loadDemoTemplates()).demoTemplateCards(),
    readTemplatePreview: async (templateId) =>
      (await loadDemoTemplates()).demoTemplatePreview(templateId),
    readTemplateRows: async () =>
      (await loadDemoTemplates()).demoListTemplates(),
    createTemplate: async () =>
      (await loadDemoTemplates()).demoCreateTemplate(),
    readTemplate: async (templateId) =>
      (await loadDemoTemplates()).demoGetTemplate(templateId),
    saveTemplate: async (templateId, body) =>
      (await loadDemoTemplates()).demoPutTemplate(templateId, body),
    duplicateTemplate: async (templateId) =>
      (await loadDemoTemplates()).demoDuplicateTemplate(templateId),
    publishTemplate: async (templateId) =>
      (await loadDemoTemplates()).demoPublishTemplate(templateId),
    unpublishTemplate: async (templateId) =>
      (await loadDemoTemplates()).demoUnpublishTemplate(templateId),
    deleteTemplate: async (templateId) =>
      (await loadDemoTemplates()).demoDeleteTemplate(templateId),
  };
}

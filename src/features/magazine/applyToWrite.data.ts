import type { WriterApplicationDTO } from "./api/writerApplications.api";

/**
 * Demo-mode fixture for `useMyWriterApplication` — `null` means "no
 * application yet", so the demo `ApplyToWritePage` shows the form (the demo
 * defaults to a simulated admin, who holds every staff role, so that visitor
 * lands on `/magazine/submit-story` directly and sees this page only by
 * navigating to it).
 */
export const DEMO_MY_WRITER_APPLICATION: WriterApplicationDTO | null = null;

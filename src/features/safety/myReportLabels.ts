import type { BadgeTone } from "../../shared/components/ui";
import type { ReportSubjectType } from "./reportReasons";

/** `ReportDTO.status` (open/resolved/escalated, per `reports.api.ts`) → the
 *  shared `<Badge>` tone + a copy key. An unrecognised status still renders
 *  (falls back to `ghost`/a raw-key label) rather than throwing. */
export const REPORT_STATUS_TONE: Record<string, BadgeTone> = {
  open: "amber",
  resolved: "jade",
  escalated: "danger",
};

export const REPORT_STATUS_LABEL_KEY: Record<string, string> = {
  open: "safety:myReports.status.open",
  resolved: "safety:myReports.status.resolved",
  escalated: "safety:myReports.status.escalated",
};

/**
 * PRD-460: what kind of thing a filed report is about, shown as the first
 * item of `MyReportRow`'s meta line ("About a message · QPR-2026-4A1C ·
 * Filed 2 days ago"). i18n Pattern A. A full `Record` over `ReportSubjectType`
 * on purpose: a new subject type added to the union fails to compile here
 * until it has a label, so a missing case fails loudly at build time.
 *
 * Deliberately stays at "what kind of thing": naming the actual person or
 * post would need a server-resolved `subjectLabel` with its own privacy
 * rules (an erased author, hidden content), which is a follow-up.
 * Unlinked public-form filings (ENG-483) always carry `member` or `venue`
 * here, which reads true even with no linked account: "About a member" /
 * "About a place".
 */
export const REPORT_SUBJECT_LABEL_KEY: Record<ReportSubjectType, string> = {
  member: "safety:myReports.subject.member",
  post: "safety:myReports.subject.post",
  reply: "safety:myReports.subject.reply",
  venue: "safety:myReports.subject.venue",
  message: "safety:myReports.subject.message",
  community: "safety:myReports.subject.community",
  housing: "safety:myReports.subject.housing",
  flatmate: "safety:myReports.subject.flatmate",
  landlord: "safety:myReports.subject.landlord",
  listing: "safety:myReports.subject.listing",
  event: "safety:myReports.subject.event",
  business: "safety:myReports.subject.business",
  company: "safety:myReports.subject.company",
  job: "safety:myReports.subject.job",
  subprofile: "safety:myReports.subject.subprofile",
  review: "safety:myReports.subject.review",
  magazine_comment: "safety:myReports.subject.magazine_comment",
  event_photo: "safety:myReports.subject.event_photo",
  landlord_recommendation: "safety:myReports.subject.landlord_recommendation",
  volunteering: "safety:myReports.subject.volunteering",
  conversation: "safety:myReports.subject.conversation",
  identity: "safety:myReports.subject.identity",
  group_listing: "safety:myReports.subject.group_listing",
  studio_release: "safety:myReports.subject.studio_release",
  persona_post: "safety:myReports.subject.persona_post",
  studio_track: "safety:myReports.subject.studio_track",
  quizshow_answer: "safety:myReports.subject.quizshow_answer",
  quizshow_game: "safety:myReports.subject.quizshow_game",
  community_gift: "safety:myReports.subject.community_gift",
  cinema_title: "safety:myReports.subject.cinema_title",
};

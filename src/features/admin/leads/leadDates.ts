import { lisbonStaffDay, shiftStaffDay } from "../staffWorkspace/staffDays";
import {
  LEAD_FOLLOW_UP_MAX,
  LEAD_FOLLOW_UP_MIN,
  OPEN_LEAD_STAGES,
  type LeadStage,
} from "./api/leads.types";

const DAY_PATTERN = /^(\d{4})-(\d{2})-(\d{2})$/;

/** The `YYYY-MM-DD` of `now` in Europe/Lisbon: the day a follow-up is read
 *  against, as the server reads it. The lead name of `lisbonStaffDay`. */
export const lisbonLeadDay = lisbonStaffDay;

/** The UTC midnight of a `YYYY-MM-DD` day, or null when the text is no real
 *  calendar day (a 30 February rolls over, so it fails the round trip). */
function utcMidnightOf(day: string): number | null {
  const match = DAY_PATTERN.exec(day);
  if (match === null) return null;
  const year = Number(match[1]);
  const monthIndex = Number(match[2]) - 1;
  const dayOfMonth = Number(match[3]);
  const date = new Date(Date.UTC(year, monthIndex, dayOfMonth));
  const isRealDay =
    date.getUTCFullYear() === year &&
    date.getUTCMonth() === monthIndex &&
    date.getUTCDate() === dayOfMonth;
  return isRealDay ? date.getTime() : null;
}

/** The day `offsetDays` after `day` (negative goes back), by calendar
 *  arithmetic in UTC so no time zone shift can skip or repeat a day. The
 *  lead name of `shiftStaffDay`. */
export const shiftLeadDay = shiftStaffDay;

/** A real `YYYY-MM-DD` day inside the follow-up range the server accepts. */
export function isLeadFollowUpDay(value: unknown): value is string {
  if (typeof value !== "string") return false;
  if (utcMidnightOf(value) === null) return false;
  return value >= LEAD_FOLLOW_UP_MIN && value <= LEAD_FOLLOW_UP_MAX;
}

/** A follow-up counts as due only in an open stage, on or before today. */
export function isLeadFollowUpDue(
  stage: LeadStage,
  followUpOn: string | null,
  today: string,
): boolean {
  if (followUpOn === null) return false;
  const isOpenStage = (OPEN_LEAD_STAGES as readonly LeadStage[]).includes(
    stage,
  );
  return isOpenStage && followUpOn <= today;
}

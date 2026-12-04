import type { VerificationRequestStatus } from "../economy/api/verification.api";
import type {
  AdminVerificationRequestDetailDTO,
  AdminVerificationRequestDTO,
} from "./api/adminVerifications.api";
import {
  DEMO_VERIFICATION_REQUESTS,
  DEMO_VERIFICATION_REQUEST_DETAIL,
} from "./verificationRequests.data";

/**
 * The demo review queue's decisions for this browser session. The fixture
 * stays as written; a decision is kept here, and every demo read (the queue
 * pages with their status counts, the drawer detail) answers the fixture
 * with the decisions applied. So a demo decision can refetch the queue the
 * way live does, and the tab counts move with the row.
 */
interface DemoDecision {
  status: VerificationRequestStatus;
  reason: string | null;
  decidedAt: string;
}

const decisionsById = new Map<string, DemoDecision>();

/** Keeps a demo decision for the rest of the session. */
export function recordDemoVerificationDecision(
  id: string,
  status: VerificationRequestStatus,
  reason?: string,
): void {
  decisionsById.set(id, {
    status,
    reason: reason ?? null,
    decidedAt: new Date().toISOString(),
  });
}

/** Forgets every demo decision. For specs, which share the module. */
export function resetDemoVerificationDecisions(): void {
  decisionsById.clear();
}

function withDecision<Row extends AdminVerificationRequestDTO>(row: Row): Row {
  const decision = decisionsById.get(row.id);
  if (!decision) return row;
  return { ...row, status: decision.status, updatedAt: decision.decidedAt };
}

/** The demo request rows with this session's decisions applied. */
export function demoVerificationRequests(): AdminVerificationRequestDTO[] {
  return DEMO_VERIFICATION_REQUESTS.map(withDecision);
}

/** One demo request's detail with this session's decision applied, or null
 *  when the fixture has none. */
export function demoVerificationRequestDetail(
  id: string,
): AdminVerificationRequestDetailDTO | null {
  const detail = DEMO_VERIFICATION_REQUEST_DETAIL[id];
  if (!detail) return null;
  const decided = withDecision(detail);
  const reason = decisionsById.get(id)?.reason;
  return reason ? { ...decided, decisionReason: reason } : decided;
}

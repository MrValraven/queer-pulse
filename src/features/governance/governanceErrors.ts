import {
  refusalCauseOverrides,
  USE_SHARED_CAUSE,
  type CauseErrorCopy,
  type RefusalCauseKey,
} from "../../shared/api/causeErrorKey";
import type { TFunction } from "../../shared/i18n/types";
import type { GovernanceRefusalCode } from "../../shared/refusals/refusalCodes.generated";
import {
  causeErrorKeyWithSentences,
  type SentenceRule,
} from "../communities/causeBySentence";

/**
 * The cause lines for every failed governance write: filing a motion,
 * co-signing or withdrawing a signature, casting a vote, raising a concern.
 *
 * Every governance route refusal carries a machine `code`, mapped by the
 * complete map below; its code union is generated from the backend's refusal
 * catalog (`shared/refusals/refusalCodes.generated.ts`), so a code the
 * backend adds fails the typecheck until it gets an entry here. Offline,
 * signed out, a moderation restriction (all four proposal writes sit behind
 * `NotRestrictedGuard`), an inactive membership (`ActiveMemberGuard`), rate
 * limited and a server fault resolve through the shared classifier. The 429
 * for a fourth open motion has its own code, so a plain throttle 429 still
 * reads as the shared rate-limit line.
 */
export const GOVERNANCE_REFUSAL_KEYS = {
  GOVERNANCE_TEXT_REQUIRED_BOTH_LANGUAGES: USE_SHARED_CAUSE,
  GOVERNANCE_TEXT_REQUIRED: USE_SHARED_CAUSE,
  GOVERNANCE_FINANCE_QUARTER_EXISTS: USE_SHARED_CAUSE,
  GOVERNANCE_LEDGER_ROW_INCOMPLETE: USE_SHARED_CAUSE,
  GOVERNANCE_FINANCE_HEADLINES_MISSING: USE_SHARED_CAUSE,
  GOVERNANCE_FINANCE_REPORT_NOT_FOUND: USE_SHARED_CAUSE,
  GOVERNANCE_OVERVIEW_NOT_FOUND: USE_SHARED_CAUSE,
  GOVERNANCE_LEDGER_ROW_NOT_FOUND: USE_SHARED_CAUSE,
  GOVERNANCE_FINANCE_NOTHING_TO_EDIT: USE_SHARED_CAUSE,
  GOVERNANCE_MOTION_NOT_AWAITING_SCREENING: USE_SHARED_CAUSE,
  GOVERNANCE_MOTION_NOT_REJECTABLE: USE_SHARED_CAUSE,
  GOVERNANCE_FINANCE_QUARTER_OUT_OF_ORDER: USE_SHARED_CAUSE,
  GOVERNANCE_PROPOSAL_NOT_FOUND: "governance:error.proposalGone",
  GOVERNANCE_SEAT_HELD_TWICE: USE_SHARED_CAUSE,
  GOVERNANCE_SEAT_HOLDER_NOT_STAFF: USE_SHARED_CAUSE,
  GOVERNANCE_LEDGER_AMOUNT_IS_SUM: USE_SHARED_CAUSE,
  GOVERNANCE_COSIGN_WINDOW_CLOSED: "governance:error.windowClosed",
  GOVERNANCE_FOUNDING_SIGNATURE_FIXED: "governance:error.founderSignature",
  GOVERNANCE_NOT_GATHERING: "governance:error.notGathering",
  GOVERNANCE_PARTNER_RESTRICTION_UNKNOWN: USE_SHARED_CAUSE,
  GOVERNANCE_VOTING_NOT_OPEN: "governance:error.votingNotOpen",
  GOVERNANCE_VOTING_CLOSED: "governance:error.votingClosed",
  GOVERNANCE_MOTION_CAP_REACHED: "governance:error.motionCap",
  GOVERNANCE_VOTE_ON_SELF: "governance:error.voteOnSelf",
  GOVERNANCE_CLOSING_BEFORE_OPENING: USE_SHARED_CAUSE,
  GOVERNANCE_REMOVAL_TARGET_REQUIRED: USE_SHARED_CAUSE,
} satisfies Record<GovernanceRefusalCode, RefusalCauseKey>;

/**
 * The one sentence another backend domain still sends without a `code`: the
 * barter routes throw "Proposal not found" as a plain string. A coded body
 * never reaches this rule; delete it once that sender gains a code.
 */
export const GOVERNANCE_SENTENCE_RULES: readonly SentenceRule[] = [
  { pattern: /^proposal not found/i, key: "governance:error.proposalGone" },
];

/** The cause line for a failed governance write. */
export function governanceCause(error: unknown): CauseErrorCopy {
  return causeErrorKeyWithSentences(error, {
    overrides: refusalCauseOverrides(GOVERNANCE_REFUSAL_KEYS),
    sentences: GOVERNANCE_SENTENCE_RULES,
  });
}

/** The ready-to-show text for a failed governance write. */
export function governanceErrorText(t: TFunction, error: unknown): string {
  const cause = governanceCause(error);
  return t(cause.key, cause.values);
}

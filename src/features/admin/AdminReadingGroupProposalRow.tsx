import { Link } from "react-router-dom";
import { FiExternalLink } from "react-icons/fi";
import { Button } from "../../shared/components/ui";
import { useTranslation } from "../../shared/i18n/useTranslation";
import { useFormat, type Formatters } from "../../shared/i18n/format";
import { communityHref } from "../../app/routeMap";
import {
  AdminChip,
  AdminRowActions,
  adminRowActionClasses,
  type AdminTone,
} from "./ui";
import { isDecisionAvailable } from "./readingGroupProposalDecisions";
import type {
  AdminReadingGroupProposalDTO,
  ReadingGroupFormat,
  ReadingGroupProposalDecision,
  ReadingGroupProposalStatus,
} from "./api/adminReadingGroupProposals.api";
import styles from "./AdminSubmissionList.module.css";

const FORMAT_TONE: Record<ReadingGroupFormat, AdminTone> = {
  "In-person": "jade",
  Online: "violet",
  Either: "plum",
};

const STATUS_TONE: Record<ReadingGroupProposalStatus, AdminTone> = {
  pending: "amber",
  approved: "jade",
  declined: "danger",
  archived: "ghost",
};

// The three action buttons, and the status each one lands its proposal in.
// Whether a given button is enabled for the current proposal is decided by
// isDecisionAvailable, so a proposal already past a decision never offers a
// button the server would answer with a conflict.
const ACTIONS: {
  decision: ReadingGroupProposalDecision;
  status: ReadingGroupProposalStatus;
}[] = [
  { decision: "approve", status: "approved" },
  { decision: "decline", status: "declined" },
  { decision: "archive", status: "archived" },
];

function shortDate(fmt: Formatters, iso: string): string {
  return fmt.date(new Date(iso), {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

/**
 * One proposal in the oversight queue.
 *
 * Approving creates the community the member proposed, owned by them, so an
 * approved row carries a link straight to it: the reviewer can see the outcome
 * of their own decision rather than trusting that a status word meant
 * something. A decided row also shows the note that went back to the proposer.
 */
export function AdminReadingGroupProposalRow({
  proposal,
  onDecide,
  pending,
}: {
  proposal: AdminReadingGroupProposalDTO;
  onDecide: (decision: ReadingGroupProposalDecision) => void;
  pending: boolean;
}) {
  const { t } = useTranslation();
  const fmt = useFormat();
  const memberName =
    proposal.member?.name ??
    t("admin:adminReadingGroupProposals.unknownMember");

  return (
    <div className={styles.row}>
      <div className={styles.rowMain}>
        <div className={styles.rowTop}>
          <span className={styles.rowName}>
            {proposal.clubName ?? proposal.book}
          </span>
          <AdminChip tone={FORMAT_TONE[proposal.format]} dot>
            {t(`admin:adminReadingGroupProposals.format.${proposal.format}`)}
          </AdminChip>
        </div>
        {/* A named club leads with its name, so the book it opens with moves
            to its own line and stays in view for the decision. */}
        {proposal.clubName && (
          <div className={styles.rowSubject}>
            {t("admin:adminReadingGroupProposals.row.firstBook", {
              book: proposal.book,
            })}
          </div>
        )}
        <div className={styles.rowMeta}>
          {t("admin:adminReadingGroupProposals.row.by", { name: memberName })}
          {" · "}
          {t("admin:adminReadingGroupProposals.row.maxPeople", {
            count: proposal.maxPeople,
          })}
        </div>
        {proposal.why && <div className={styles.rowNote}>“{proposal.why}”</div>}
        {proposal.decisionNote && (
          <div className={styles.rowNote}>
            {t("admin:adminReadingGroupProposals.row.decisionNote", {
              note: proposal.decisionNote,
            })}
          </div>
        )}
        <div className={styles.rowDates}>
          {t("admin:adminReadingGroupProposals.row.sent", {
            date: shortDate(fmt, proposal.createdAt),
          })}
          {proposal.decidedAt && (
            <>
              {" · "}
              {t("admin:adminReadingGroupProposals.row.decided", {
                date: shortDate(fmt, proposal.decidedAt),
              })}
            </>
          )}
        </div>
        {proposal.createdCommunitySlug && (
          <div className={styles.rowDates}>
            <Link
              to={communityHref({
                kind: proposal.createdCommunityKind,
                slug: proposal.createdCommunitySlug,
              })}
            >
              {t("admin:adminReadingGroupProposals.row.openCommunity")}
              <FiExternalLink aria-hidden />
            </Link>
          </div>
        )}
      </div>
      <div className={styles.rowActions}>
        <AdminChip tone={STATUS_TONE[proposal.status]} dot>
          {t(`admin:adminReadingGroupProposals.status.${proposal.status}`)}
        </AdminChip>
        <AdminRowActions className={styles.rowActionButtons}>
          {ACTIONS.map(({ decision }) => (
            <Button
              key={decision}
              variant={decision === "approve" ? "jade" : "ghost"}
              size="sm"
              className={
                decision === "decline"
                  ? adminRowActionClasses.danger
                  : undefined
              }
              disabled={pending || !isDecisionAvailable(proposal, decision)}
              onClick={() => onDecide(decision)}
            >
              {t(`admin:adminReadingGroupProposals.action.${decision}`)}
            </Button>
          ))}
        </AdminRowActions>
      </div>
    </div>
  );
}

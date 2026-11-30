import { useState } from "react";
import { AnimatePresence } from "motion/react";
import { FiInbox } from "react-icons/fi";
import {
  Button,
  Collapse,
  FilterChips,
  SkeletonBlock,
} from "../../../../shared/components/ui";
import { useTranslation } from "../../../../shared/i18n/useTranslation";
import {
  CINEMA_LIMITS,
  CINEMA_SUBMISSION_STATUSES,
  type CinemaSubmissionStatus,
} from "../../../cinema/api/cinema.types";
import { AdminEmptyState, AdminNotice } from "../../ui";
import {
  CINEMA_SUBMISSION_STATUS_LABEL_KEY,
  cinemaFailureCopyOf,
} from "../cinemaAdmin.model";
import { useCinemaAdminSubmissions } from "../hooks/useCinemaAdminSubmissions";
import { CinemaAdminSubmissionRow } from "./CinemaAdminSubmissionRow";
import { CinemaAdminSubmissionSheet } from "./CinemaAdminSubmissionSheet";
import css from "./CinemaAdminQueues.module.css";

const ALL_STATUSES = "all";
const DEFAULT_STATUS: CinemaSubmissionStatus = "received";

function statusOf(chipValue: string): CinemaSubmissionStatus | null {
  return (
    CINEMA_SUBMISSION_STATUSES.find((status) => status === chipValue) ?? null
  );
}

/** The Submissions tab: status chips (Received first), pages of 20 and a
 *  sheet per submission. Open statuses read oldest first, the order the
 *  server sends. */
export function CinemaAdminSubmissions() {
  const { t } = useTranslation();
  const [chipValue, setChipValue] = useState<string>(DEFAULT_STATUS);
  const [page, setPage] = useState(1);
  const [openSubmissionId, setOpenSubmissionId] = useState<string | null>(null);
  const status = statusOf(chipValue);
  const query = useCinemaAdminSubmissions({ status, page });
  const rows = query.data?.items ?? [];
  const total = query.data?.total ?? 0;
  const pageCount = Math.max(
    1,
    Math.ceil(total / CINEMA_LIMITS.adminSubmissionsPageSize),
  );
  const loadCopy = query.isError ? cinemaFailureCopyOf(query.error) : null;
  const chipOptions = [
    ...CINEMA_SUBMISSION_STATUSES.map((chipStatus) => ({
      value: chipStatus,
      label: t(CINEMA_SUBMISSION_STATUS_LABEL_KEY[chipStatus]),
    })),
    { value: ALL_STATUSES, label: t("admin:cinema.submissions.all") },
  ];

  return (
    <div className={css.queue}>
      <FilterChips
        label={t("admin:cinema.tabs.submissions")}
        options={chipOptions}
        value={chipValue}
        onChange={(next) => {
          setChipValue(next);
          setPage(1);
        }}
      />
      <Collapse isOpen={query.isLoading}>
        <SkeletonBlock className={css.loadingBlock} />
      </Collapse>
      <Collapse isOpen={query.isError && query.data === undefined}>
        <AdminNotice
          tone="error"
          action={
            <Button
              variant="ghost"
              size="sm"
              onClick={() => void query.refetch()}
            >
              {t("common:error.retry")}
            </Button>
          }
        >
          {loadCopy ? t(loadCopy.key, loadCopy.values) : null}
        </AdminNotice>
      </Collapse>
      <Collapse isOpen={query.data !== undefined && rows.length === 0}>
        <AdminEmptyState
          size="inline"
          icon={FiInbox}
          title={t("admin:cinema.submissions.empty")}
        />
      </Collapse>
      <Collapse isOpen={rows.length > 0}>
        <ul className={css.list}>
          {rows.map((row) => (
            <li key={row.id}>
              <CinemaAdminSubmissionRow
                submission={row}
                onOpen={() => setOpenSubmissionId(row.id)}
              />
            </li>
          ))}
        </ul>
      </Collapse>
      <Collapse isOpen={pageCount > 1}>
        <div className={css.pager}>
          <Button
            variant="ghost"
            size="sm"
            aria-disabled={page <= 1 || undefined}
            onClick={() => setPage((current) => Math.max(1, current - 1))}
          >
            {t("admin:governance.audit.prevPage")}
          </Button>
          <Button
            variant="ghost"
            size="sm"
            aria-disabled={page >= pageCount || undefined}
            onClick={() =>
              setPage((current) => Math.min(pageCount, current + 1))
            }
          >
            {t("admin:governance.audit.nextPage")}
          </Button>
        </div>
      </Collapse>
      <AnimatePresence>
        {openSubmissionId !== null && (
          <CinemaAdminSubmissionSheet
            key={openSubmissionId}
            submissionId={openSubmissionId}
            onClose={() => setOpenSubmissionId(null)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

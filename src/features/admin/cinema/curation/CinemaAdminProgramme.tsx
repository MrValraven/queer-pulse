import { useState } from "react";
import { AnimatePresence } from "motion/react";
import { FiCalendar } from "react-icons/fi";
import {
  Button,
  Collapse,
  SkeletonBlock,
} from "../../../../shared/components/ui";
import { useTranslation } from "../../../../shared/i18n/useTranslation";
import type { AdminCinemaProgrammeWeek } from "../../../cinema/api/cinema.types";
import { AdminEmptyState, AdminNotice, AdminPanel } from "../../ui";
import {
  addWeeksIso,
  cinemaFailureCopyOf,
  cinemaMondayOf,
} from "../cinemaAdmin.model";
import {
  programmeWeeksOf,
  useCinemaAdminProgramme,
} from "../hooks/useCinemaAdminProgramme";
import { CinemaAdminProgrammeWeekDialog } from "./CinemaAdminProgrammeWeekDialog";
import { CinemaAdminProgrammeWeekRow } from "./CinemaAdminProgrammeWeekRow";
import css from "./CinemaAdminCuration.module.css";

/** The Programme tab: the weekly picks the hub shows, newest week first.
 *  "Plan a week" opens on next Monday in Lisbon, the zone the hub reads. */
export function CinemaAdminProgramme() {
  const { t } = useTranslation();
  const {
    data,
    isLoading,
    isError,
    error,
    refetch,
    hasNextPage,
    fetchNextPage,
    isFetchingNextPage,
  } = useCinemaAdminProgramme();
  const [dialogWeek, setDialogWeek] = useState<AdminCinemaProgrammeWeek | null>(
    null,
  );
  const weeks = programmeWeeksOf(data);

  function planWeek() {
    const weekStartsOn = addWeeksIso(cinemaMondayOf(new Date()), 1);
    setDialogWeek(
      weeks.find((week) => week.weekStartsOn === weekStartsOn) ?? {
        weekStartsOn,
        picks: [],
        isCurrent: false,
      },
    );
  }

  if (isLoading) return <SkeletonBlock className={css.skeleton} />;
  if (isError && data === undefined) {
    const copy = cinemaFailureCopyOf(error);
    return (
      <AdminNotice
        tone="error"
        action={
          <Button variant="ghost" size="sm" onClick={() => void refetch()}>
            {t("admin:cinema.curation.retryCta")}
          </Button>
        }
      >
        {t(copy.key, copy.values)}
      </AdminNotice>
    );
  }

  return (
    <div className={css.curation}>
      <div className={css.toolbar}>
        <Button variant="primary" onClick={planWeek}>
          {t("admin:cinema.programme.planCta")}
        </Button>
      </div>
      <Collapse isOpen={weeks.length === 0}>
        <AdminEmptyState
          size="inline"
          icon={FiCalendar}
          title={t("admin:cinema.programme.empty")}
        />
      </Collapse>
      <Collapse isOpen={weeks.length > 0}>
        <AdminPanel>
          <ol className={css.list}>
            <AnimatePresence initial={false}>
              {weeks.map((week) => (
                <CinemaAdminProgrammeWeekRow
                  key={week.weekStartsOn}
                  week={week}
                  onEdit={() => setDialogWeek(week)}
                />
              ))}
            </AnimatePresence>
          </ol>
        </AdminPanel>
      </Collapse>
      <Collapse isOpen={hasNextPage}>
        <div className={css.toolbar}>
          <Button
            variant="ghost"
            aria-disabled={isFetchingNextPage || undefined}
            aria-busy={isFetchingNextPage || undefined}
            onClick={() => {
              if (!isFetchingNextPage) void fetchNextPage();
            }}
          >
            {t("admin:cinema.programme.showEarlier")}
          </Button>
        </div>
      </Collapse>
      <AnimatePresence>
        {dialogWeek && (
          <CinemaAdminProgrammeWeekDialog
            key={dialogWeek.weekStartsOn}
            week={dialogWeek}
            weeks={weeks}
            onClose={() => setDialogWeek(null)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

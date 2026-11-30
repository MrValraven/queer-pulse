import { useId } from "react";
import { FiEdit3 } from "react-icons/fi";
import {
  Button,
  CollapseListItem,
  ImageSlot,
} from "../../../../shared/components/ui";
import { useTranslation } from "../../../../shared/i18n/useTranslation";
import type { AdminCinemaProgrammeWeek } from "../../../cinema/api/cinema.types";
import { AdminChip, AdminRowActions } from "../../ui";
import css from "./CinemaAdminCuration.module.css";
import { programmeDateLabel } from "./programmeDateLabel";

/** One programme week: its date, the cover film, the pick count, a chip on
 *  the week the hub shows now, and Edit. */
export function CinemaAdminProgrammeWeekRow({
  week,
  onEdit,
}: {
  week: AdminCinemaProgrammeWeek;
  onEdit: () => void;
}) {
  const { t, language } = useTranslation();
  const nameId = useId();
  const coverPick = week.picks[0];
  return (
    <CollapseListItem>
      <div className={css.row}>
        <span className={css.thumb}>
          <ImageSlot
            src={coverPick?.title.coverImageUrl ?? undefined}
            tint="plum"
            width="100%"
            height="100%"
            placeholder=""
          />
        </span>
        <div className={css.rowMain}>
          <span id={nameId} className={css.rowName}>
            {t("admin:cinema.programme.weekOf", {
              date: programmeDateLabel(language, week.weekStartsOn),
            })}
          </span>
          {coverPick && (
            <span className={css.rowMeta}>{coverPick.title.title}</span>
          )}
          <span className={css.rowChips}>
            <AdminChip tone="plum">
              {t("admin:cinema.programme.pickCount", {
                count: week.picks.length,
              })}
            </AdminChip>
            {week.isCurrent && (
              <AdminChip tone="jade" dot>
                {t("admin:cinema.programme.current")}
              </AdminChip>
            )}
          </span>
        </div>
        <AdminRowActions className={css.rowActions}>
          <Button
            variant="ghost"
            size="sm"
            aria-describedby={nameId}
            onClick={onEdit}
          >
            <FiEdit3 aria-hidden /> {t("admin:common.edit")}
          </Button>
        </AdminRowActions>
      </div>
    </CollapseListItem>
  );
}

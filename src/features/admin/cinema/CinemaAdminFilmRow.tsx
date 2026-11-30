import { Link } from "react-router-dom";
import { ImageSlot } from "../../../shared/components/ui";
import { RollingNumber } from "../../../shared/components/ui/RollingNumber";
import { useFormat } from "../../../shared/i18n/format";
import { Translation } from "../../../shared/i18n/Translation";
import { useTranslation } from "../../../shared/i18n/useTranslation";
import { initialsFromName } from "../../../shared/lib/initials";
import type { AdminCinemaTitleRow } from "../../cinema/api/cinema.types";
import { adminCinemaFilmPath } from "../../cinema/cinemaPaths";
import {
  CINEMA_FORMAT_LABEL_KEY,
  CINEMA_TITLE_KIND_LABEL_KEY,
  cinemaAdminTitleStateOf,
} from "./cinemaAdmin.model";
import { CinemaAdminStateChip } from "./CinemaAdminStateChip";
import css from "./CinemaAdminPage.module.css";

const UPDATED_DATE_OPTIONS: Intl.DateTimeFormatOptions = {
  day: "numeric",
  month: "short",
  year: "numeric",
};

/** One film in the Films tab: cover (or an initials tile), the title linked to
 *  its editor, kind and format, the state chip, views and the last update. */
export function CinemaAdminFilmRow({ row }: { row: AdminCinemaTitleRow }) {
  const { t } = useTranslation();
  const fmt = useFormat();
  return (
    <li className={css.row}>
      <ImageSlot
        className={css.thumb}
        src={row.coverImageUrl ?? undefined}
        alt=""
        initials={initialsFromName(row.title, "?")}
        radius={8}
        width={56}
        height={42}
      />
      <div className={css.main}>
        <Link to={adminCinemaFilmPath(row.id)} className={css.name}>
          {row.title}
        </Link>
        <span className={css.meta}>
          <span>{t(CINEMA_TITLE_KIND_LABEL_KEY[row.kind])}</span>
          {row.format !== null && (
            <span>{t(CINEMA_FORMAT_LABEL_KEY[row.format])}</span>
          )}
        </span>
      </div>
      <CinemaAdminStateChip state={cinemaAdminTitleStateOf(row)} />
      <div className={css.facts}>
        <Translation
          i18nKey="admin:cinema.films.viewCount"
          values={{ count: row.viewCount }}
          slots={{
            count: (
              <RollingNumber
                value={fmt.number(row.viewCount)}
                numericValue={row.viewCount}
              />
            ),
          }}
        />
        <span>
          {t("admin:cinema.films.updated", {
            date: fmt.date(new Date(row.updatedAt), UPDATED_DATE_OPTIONS),
          })}
        </span>
      </div>
    </li>
  );
}

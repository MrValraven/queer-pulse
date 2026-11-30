import {
  Collapse,
  FilterChips,
  FormField,
} from "../../../shared/components/ui";
import { useCommunityCopy } from "../../communities/useCommunityCopy";
import {
  BOOK_CLUB_FORMATS,
  isMeetingInPerson,
  type StartBookClubDraft,
} from "./startBookClub.model";
import styles from "./StartBookClub.module.css";

const FORMAT_LABEL_ID = "start-book-club-format-label";

/** Where the club meets: three format chips, then the city for a club that
 *  meets in person (it folds away for an online club). */
export function StartBookClubPlaceFields({
  draft,
  onChange,
}: {
  draft: StartBookClubDraft;
  onChange: (patch: Partial<StartBookClubDraft>) => void;
}) {
  const { t } = useCommunityCopy();
  const formatOptions = BOOK_CLUB_FORMATS.map((format) => ({
    value: format,
    label: t(`communities:bookClub.start.format.${format}`),
  }));
  const pickFormat = (value: string) => {
    const pickedFormat = BOOK_CLUB_FORMATS.find((format) => format === value);
    if (pickedFormat) onChange({ format: pickedFormat });
  };

  return (
    <>
      <div className={styles.group}>
        <span id={FORMAT_LABEL_ID} className={styles.groupLabel}>
          {t("communities:bookClub.start.field.format")}
        </span>
        <FilterChips
          options={formatOptions}
          value={draft.format}
          onChange={pickFormat}
          labelledBy={FORMAT_LABEL_ID}
          size="touch"
        />
      </div>
      <Collapse isOpen={isMeetingInPerson(draft.format)}>
        <FormField label={t("communities:bookClub.start.field.city")}>
          <input
            type="text"
            autoComplete="address-level2"
            enterKeyHint="next"
            maxLength={120}
            value={draft.city}
            onChange={(event) => onChange({ city: event.target.value })}
          />
        </FormField>
      </Collapse>
    </>
  );
}

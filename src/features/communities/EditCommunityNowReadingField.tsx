import { FormField } from "../../shared/components/ui/FormField";
import { useCommunityCopy } from "./useCommunityCopy";
import { MAX_NOW_READING_LENGTH } from "./startCommunity/startCommunity.data";

interface EditCommunityNowReadingFieldProps {
  value: string;
  onChange: (nowReading: string) => void;
  /** True on a book club, the only kind that names the book it is on. */
  isVisible: boolean;
  /** True when a save needs the book, so the field carries the required mark. */
  isRequired: boolean;
  /** The cause line shown under the field, such as a held or refused save. */
  error?: string | null;
}

/** The edit modal's "Now reading" field. Only a book club names the book it
 *  is on, so the field follows the community kind and sits under the tagline. */
export function EditCommunityNowReadingField({
  value,
  onChange,
  isVisible,
  isRequired,
  error,
}: EditCommunityNowReadingFieldProps) {
  const { t } = useCommunityCopy();
  if (!isVisible) return null;
  return (
    <FormField
      label={t("communities:edit.field.nowReading")}
      helper={t("communities:edit.field.nowReadingHint")}
      required={isRequired}
      error={error ?? undefined}
    >
      <input
        type="text"
        value={value}
        maxLength={MAX_NOW_READING_LENGTH}
        placeholder={t("communities:edit.field.nowReadingPlaceholder")}
        onChange={(event) => onChange(event.target.value)}
      />
    </FormField>
  );
}

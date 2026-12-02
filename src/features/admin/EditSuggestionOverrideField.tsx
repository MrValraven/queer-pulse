import { FormField } from "../../shared/components/ui";
import { useTranslation } from "../../shared/i18n/useTranslation";
import { EDIT_SUGGESTION_OVERRIDE_MAX_LENGTH } from "./api/editSuggestions.api";
import styles from "./EditSuggestions.module.css";

/**
 * The admin's own replacement value for an accepted suggestion (SEC-143).
 * Typing a value is the same write the Admin-only direct listing edit makes,
 * so only admins see this field; everyone else accepts the suggestion as
 * filed. Left empty, Accept writes the member's proposal.
 */
export function EditSuggestionOverrideField({
  value,
  proposedValue,
  isDisabled,
  onChange,
}: {
  value: string;
  proposedValue: string | null;
  isDisabled: boolean;
  onChange: (value: string) => void;
}) {
  const { t } = useTranslation();
  return (
    <div className={styles.overrideField}>
      <FormField
        label={t("admin:editSuggestions.override.label")}
        helper={t("admin:editSuggestions.override.helper")}
      >
        <input
          type="text"
          value={value}
          maxLength={EDIT_SUGGESTION_OVERRIDE_MAX_LENGTH}
          placeholder={proposedValue ?? undefined}
          autoComplete="off"
          disabled={isDisabled}
          onChange={(event) => onChange(event.target.value)}
        />
      </FormField>
    </div>
  );
}

import { FEATURE_OPTIONS } from "./startCommunity/startCommunity.data";
import { useCommunityCopy } from "./useCommunityCopy";
import styles from "./EditCommunityModal.module.css";

interface EditCommunityFeatureFieldsProps {
  selectedFeatureIds: string[];
  toggleFeature: (id: string, locked?: boolean) => void;
}

/** The edit modal's "Features" checklist. */
export function EditCommunityFeatureFields({
  selectedFeatureIds,
  toggleFeature,
}: EditCommunityFeatureFieldsProps) {
  const { t } = useCommunityCopy();
  return (
    <fieldset className={[styles.block, styles.fieldset].join(" ")}>
      <legend className={styles.legend}>
        {t("communities:edit.field.features")}
      </legend>
      <div className={styles.featureList}>
        {FEATURE_OPTIONS.map((option) => (
          <label key={option.id} className={styles.featureRow}>
            <input
              type="checkbox"
              name={`feature-${option.id}`}
              checked={selectedFeatureIds.includes(option.id)}
              disabled={option.locked}
              onChange={() => toggleFeature(option.id, option.locked)}
            />
            <span className={styles.featureText}>{t(option.labelKey)}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

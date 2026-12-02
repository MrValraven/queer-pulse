import { useId } from "react";
import { FormField } from "../../shared/components/ui";
import { useTranslation } from "../../shared/i18n/useTranslation";
import type { LandingSection } from "./api/landingFeatures.api";
import {
  buildLandingCopy,
  isKickerSection,
  LANDING_BLURB_MAX_LENGTH,
  LANDING_CAUSE_MAX_LENGTH,
  LANDING_KICKER_MAX_LENGTH,
  LANDING_QUOTE_MAX_LENGTH,
  landingTagsProblemCopy,
  type LandingCopyFieldsValue,
} from "./adminLandingCopyFields.utils";
import styles from "./AdminLandingCopyFields.module.css";

/**
 * The per-section copy field group (member `quote` / community optional
 * `blurb` / changemaker `cause`+`blurb`+`tags` / gathering and story
 * optional short kicker line, stored as `blurb`) that
 * `LandingAddSlotCopyStep` asks for before a new slot is created. Edits to an
 * existing slot happen inline in the homepage preview.
 */
export function AdminLandingCopyFields({
  section,
  value,
  onChange,
}: {
  section: LandingSection;
  value: LandingCopyFieldsValue;
  onChange: (patch: Partial<LandingCopyFieldsValue>) => void;
}) {
  const { t } = useTranslation();
  const kickerCountId = useId();
  const tagsProblem =
    section === "changemaker"
      ? landingTagsProblemCopy(
          buildLandingCopy(section, value).tags as string[],
        )
      : null;

  return (
    <>
      {section === "member" && (
        <FormField
          className={styles.editorField}
          label={t("admin:landing.editor.quoteLabel")}
          required
          helper={t("admin:landing.editor.quoteHelper")}
        >
          <textarea
            rows={3}
            value={value.quote}
            maxLength={LANDING_QUOTE_MAX_LENGTH}
            placeholder={t("admin:landing.editor.quotePlaceholder")}
            onChange={(event) => onChange({ quote: event.target.value })}
          />
        </FormField>
      )}

      {section === "community" && (
        <FormField
          className={styles.editorField}
          label={t("admin:landing.editor.blurbLabel")}
          helper={t("admin:landing.editor.blurbHelperOptional")}
        >
          <textarea
            rows={3}
            value={value.blurb}
            maxLength={LANDING_BLURB_MAX_LENGTH}
            placeholder={t("admin:landing.editor.blurbPlaceholder")}
            onChange={(event) => onChange({ blurb: event.target.value })}
          />
        </FormField>
      )}

      {isKickerSection(section) && (
        <div className={styles.kickerGroup}>
          <FormField
            className={styles.editorField}
            label={t("admin:landing.editor.kickerLabel")}
            helper={t("admin:landing.editor.kickerHelper", {
              max: LANDING_KICKER_MAX_LENGTH,
            })}
          >
            <input
              type="text"
              value={value.blurb}
              maxLength={LANDING_KICKER_MAX_LENGTH}
              aria-describedby={kickerCountId}
              placeholder={t(
                `admin:landing.editor.kickerPlaceholder.${section}`,
              )}
              onChange={(event) => onChange({ blurb: event.target.value })}
            />
          </FormField>
          <span id={kickerCountId} className={styles.kickerCount}>
            {t("admin:landing.editor.kickerCount", {
              count: value.blurb.length,
              max: LANDING_KICKER_MAX_LENGTH,
            })}
          </span>
        </div>
      )}

      {section === "changemaker" && (
        <>
          <FormField
            className={styles.editorField}
            label={t("admin:landing.editor.causeLabel")}
            required
          >
            <input
              type="text"
              value={value.cause}
              maxLength={LANDING_CAUSE_MAX_LENGTH}
              placeholder={t("admin:landing.editor.causePlaceholder")}
              onChange={(event) => onChange({ cause: event.target.value })}
            />
          </FormField>
          <FormField
            className={styles.editorField}
            label={t("admin:landing.editor.blurbLabel")}
            required
          >
            <textarea
              rows={3}
              value={value.blurb}
              maxLength={LANDING_BLURB_MAX_LENGTH}
              placeholder={t("admin:landing.editor.blurbPlaceholder")}
              onChange={(event) => onChange({ blurb: event.target.value })}
            />
          </FormField>
          <FormField
            className={styles.editorField}
            label={t("admin:landing.editor.tagsLabel")}
            helper={t("admin:landing.editor.tagsHelper")}
            error={
              tagsProblem ? t(tagsProblem.key, tagsProblem.values) : undefined
            }
          >
            <input
              type="text"
              value={value.tagsText}
              placeholder={t("admin:landing.editor.tagsPlaceholder")}
              onChange={(event) => onChange({ tagsText: event.target.value })}
            />
          </FormField>
        </>
      )}
    </>
  );
}

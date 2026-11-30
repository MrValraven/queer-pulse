import { useId, useState } from "react";
import { FormField, Select } from "../../shared/components/ui";
import { useTranslation } from "../../shared/i18n/useTranslation";
import { cx } from "../../shared/lib/cx";
import { editFieldDomId } from "./editDetailsChanges";
import type { GatheringDetailsDraft } from "./editDetailsDraft";
import { useEditDetailsSections } from "./editDetailsSectionsContext";
import { EditDetailsGroup, EditDetailsSection } from "./EditDetailsSection";
import { ExternalRsvpLinkField } from "./fields/ExternalRsvpLinkField";
import { RsvpQuestionSwitches } from "./fields/RsvpQuestionSwitches";
import {
  MAX_CUSTOM_RSVP_QUESTION_LENGTH,
  optionValueToRsvpCutoff,
  rsvpCutoffToOptionValue,
  type RsvpQuestionKey,
} from "./gatheringExtras";
import { RSVP_CUTOFF_OPTIONS } from "./steps/whoChapter.data";
import fieldStyles from "./EditDetailsFields.module.css";

/**
 * "RSVPs" in the edit-details modal: whether guests RSVP on another site and
 * the link they use there, when they close, which questions the
 * RSVP details form asks, and the host's own question.
 *
 * "When it ends" is a cutoff of `null`, which the patch sends as an explicit
 * `null`; "When it starts" is the `at-start` cutoff. Access needs stay asked (ruling R8): the switch is locked
 * on and the draft keeps `access: true` through every toggle.
 *
 * The cutoff and the host's own question share a row; the switches run
 * across the full width under them, in two columns on a wide form.
 */
export function EditDetailsRsvp({
  draft,
  onChange,
}: {
  draft: GatheringDetailsDraft;
  /** Merged into the draft by the modal. */
  onChange: (patch: Partial<GatheringDetailsDraft>) => void;
}) {
  const { t } = useTranslation();
  const fallbackFieldId = useId();
  const sections = useEditDetailsSections();
  const cutoffLabel = t("gatherings:create.v2.who.rsvpCutoffLabel");
  // The draft holds only the link, so the switch lives here. It opens on
  // when a link is saved, and a link put back by "Undo section changes"
  // turns it on again.
  const [isExternalRsvpSwitchedOn, setIsExternalRsvpSwitchedOn] = useState(
    draft.externalRsvpUrl.trim() !== "",
  );
  const isExternalRsvpOn =
    isExternalRsvpSwitchedOn || draft.externalRsvpUrl.trim() !== "";

  const toggleQuestion = (key: RsvpQuestionKey) =>
    onChange({
      rsvpQuestions: {
        ...draft.rsvpQuestions,
        [key]: !draft.rsvpQuestions[key],
        access: true,
      },
    });

  return (
    <EditDetailsSection sectionKey="rsvp">
      <div className={fieldStyles.fieldGrid}>
        <ExternalRsvpLinkField
          className={cx(fieldStyles.fullRow, fieldStyles.flushFirstChild)}
          isOn={isExternalRsvpOn}
          isEmptyAnError={false}
          onToggle={setIsExternalRsvpSwitchedOn}
          value={draft.externalRsvpUrl}
          onChange={(value) => onChange({ externalRsvpUrl: value })}
          fieldId={
            sections
              ? editFieldDomId(sections.editorId, "externalRsvpUrl")
              : fallbackFieldId
          }
        />
        <FormField label={cutoffLabel}>
          <Select
            label={cutoffLabel}
            options={RSVP_CUTOFF_OPTIONS.map((option) => ({
              value: option.value,
              label: t(option.labelKey),
            }))}
            value={rsvpCutoffToOptionValue(draft.rsvpCutoff)}
            onChange={(value) => {
              const cutoff = optionValueToRsvpCutoff(value);
              if (cutoff !== undefined) onChange({ rsvpCutoff: cutoff });
            }}
          />
        </FormField>
        <FormField label={t("gatherings:create.v2.care.customQuestionLabel")}>
          <input
            type="text"
            maxLength={MAX_CUSTOM_RSVP_QUESTION_LENGTH}
            placeholder={t(
              "gatherings:create.v2.care.customQuestionPlaceholder",
            )}
            value={draft.customRsvpQuestion}
            onChange={(event) =>
              onChange({ customRsvpQuestion: event.target.value })
            }
          />
        </FormField>
        <EditDetailsGroup
          className={fieldStyles.fullRow}
          label={t("gatherings:create.v2.care.askOnRsvpLabel")}
        >
          {({ labelId }) => (
            <div className={fieldStyles.rsvpSwitchGrid}>
              <RsvpQuestionSwitches
                questions={draft.rsvpQuestions}
                onToggle={toggleQuestion}
                labelledBy={labelId}
              />
            </div>
          )}
        </EditDetailsGroup>
      </div>
    </EditDetailsSection>
  );
}

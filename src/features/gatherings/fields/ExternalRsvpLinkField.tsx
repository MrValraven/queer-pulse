import { useState } from "react";
import { FiLink } from "react-icons/fi";
import { Collapse } from "../../../shared/components/ui";
import { useTranslation } from "../../../shared/i18n/useTranslation";
import { Field, SwitchRow, TextInput } from "../CreateGatheringFields";
import {
  EXTERNAL_RSVP_LINK_EMPTY_KEY,
  EXTERNAL_RSVP_LINK_PROBLEM_KEYS,
  externalRsvpLinkProblem,
  MAX_EXTERNAL_RSVP_URL_LENGTH,
} from "../externalRsvpLink";
import { usePaymentLinkField } from "./usePaymentLinkField";

export interface ExternalRsvpLinkFieldProps {
  /** Whether RSVPs happen on another site. */
  isOn: boolean;
  onToggle: (isOn: boolean) => void;
  /** The link as typed, `""` for none. */
  value: string;
  onChange: (value: string) => void;
  /** Put on the link input itself, so a gate or "Show the field" lands focus
   *  on it. Also seeds the message ids (`${fieldId}-error`). */
  fieldId: string;
  /** Put on the wrapper, such as the edit modal's full-row class. */
  className?: string;
  /** Whether an empty link, with the switch on, shows the "empty" message.
   *  The wizard holds Continue on it; the edit modal saves it as no link,
   *  so there it says nothing. Defaults to true. */
  isEmptyAnError?: boolean;
}

/**
 * "RSVPs happen on another site": a switch and, while it is on, the link
 * where guests RSVP (Shotgun, Eventbrite). Shared by the create wizard's Who
 * chapter and the edit-details modal.
 *
 * Switching it off clears the link, so a link the host gave up on never rides
 * along on the save. DISPLAY ONLY: QueerPulse never learns who RSVP'd there.
 */
export function ExternalRsvpLinkField({
  isOn,
  onToggle,
  value,
  onChange,
  fieldId,
  className,
  isEmptyAnError = true,
}: ExternalRsvpLinkFieldProps) {
  const { t } = useTranslation();
  const handleToggle = (nextIsOn: boolean) => {
    if (!nextIsOn && value !== "") onChange("");
    onToggle(nextIsOn);
  };
  return (
    <div className={className}>
      <SwitchRow
        variant="compact"
        title={t("gatherings:create.v2.who.externalRsvpTitle")}
        description={t("gatherings:create.v2.who.externalRsvpDescription")}
        isChecked={isOn}
        onChange={handleToggle}
      />
      <Collapse isOpen={isOn}>
        <ExternalRsvpLinkInput
          value={value}
          onChange={onChange}
          fieldId={fieldId}
          isEmptyAnError={isEmptyAnError}
        />
      </Collapse>
    </div>
  );
}

/**
 * The link input under the switch. It mounts with the switch on, so its
 * focus and blur memory starts fresh every time the host switches it on.
 *
 * A malformed link follows the payment link's timing (`usePaymentLinkField`):
 * the message waits for the first blur while the host types, and a bare
 * domain gains `https://` on blur. An empty link says so only once the host
 * has left the field, so switching on does not open on a complaint.
 */
function ExternalRsvpLinkInput({
  value,
  onChange,
  fieldId,
  isEmptyAnError,
}: Pick<ExternalRsvpLinkFieldProps, "value" | "onChange" | "fieldId"> & {
  isEmptyAnError: boolean;
}) {
  const { t } = useTranslation();
  const [hasLeftField, setHasLeftField] = useState(false);
  const linkField = usePaymentLinkField(value, onChange);
  const problem = externalRsvpLinkProblem(value);
  const isEmpty = value.trim() === "";
  const errorKey =
    linkField.shouldShowError && problem
      ? EXTERNAL_RSVP_LINK_PROBLEM_KEYS[problem]
      : isEmptyAnError && isEmpty && hasLeftField
        ? EXTERNAL_RSVP_LINK_EMPTY_KEY
        : null;
  const errorId = `${fieldId}-error`;
  const handleBlur = () => {
    setHasLeftField(true);
    linkField.handleBlur();
  };
  return (
    <Field
      label={t("gatherings:create.v2.who.externalRsvpLinkLabel")}
      htmlFor={fieldId}
      error={errorKey ? t(errorKey) : undefined}
    >
      <TextInput
        id={fieldId}
        icon={FiLink}
        type="url"
        inputMode="url"
        autoComplete="url"
        maxLength={MAX_EXTERNAL_RSVP_URL_LENGTH}
        placeholder={t("gatherings:create.v2.who.externalRsvpLinkPlaceholder")}
        aria-invalid={errorKey !== null}
        aria-describedby={errorKey ? errorId : undefined}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        onFocus={linkField.handleFocus}
        onBlur={handleBlur}
      />
    </Field>
  );
}

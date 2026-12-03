import { useEffect, useRef, type ReactNode } from "react";
import { FormField } from "../../../shared/components/ui";
import { useAutoGrowTextarea } from "../../../shared/hooks/useAutoGrowTextarea";
import { intlLocale } from "../../../shared/i18n/locale";
import { useTranslation } from "../../../shared/i18n/useTranslation";
import type { MarketingMessageErrorField } from "../api/marketingMessageErrors";
import {
  MARKETING_MESSAGE_FIELD_LIMIT,
  type MarketingMessageFormValue,
} from "./marketingMessageEditor.utils";
import styles from "./AdminMarketingMessages.module.css";

const KEY = "admin:marketingMessages.editor";

/** The field the editor opens on, if a card asked for one. */
export type MarketingMessageFocusField = MarketingMessageErrorField;

/** Asks the fields to focus one of them. A new `requestNumber` repeats the
 *  request for the same field (a second Save on the same refusal). */
export interface MarketingMessageFocusRequest {
  field: MarketingMessageFocusField;
  requestNumber: number;
}

/** Visible label plus the limit, read out with the label so the limit is
 *  heard before anyone reaches it. The visible counter stays decorative. */
function LimitedLabel({
  field,
  limitText,
}: {
  field: MarketingMessageErrorField;
  limitText: string;
}) {
  const { t } = useTranslation();
  return (
    <>
      {t(`${KEY}.fields.${field}`)}
      <span className="visuallyHidden">
        {" "}
        {t(`${KEY}.limitHint`, { limit: limitText })}
      </span>
    </>
  );
}

/**
 * Title, Where to use it, English text and Portuguese text, each with its
 * character counter and the named refusal under it when one points there.
 * A refusal that belongs to no single field but names both texts (no text in
 * either language) marks both text fields invalid and points them at it.
 */
export function MarketingMessageEditorFields({
  value,
  onChange,
  fieldErrors,
  focusRequest,
  bodiesErrorId,
  isDisabled,
}: {
  value: MarketingMessageFormValue;
  onChange: (patch: Partial<MarketingMessageFormValue>) => void;
  fieldErrors: Partial<Record<MarketingMessageErrorField, ReactNode>>;
  focusRequest: MarketingMessageFocusRequest;
  /** The id of the form-level line naming both texts, while it shows. */
  bodiesErrorId: string | null;
  isDisabled: boolean;
}) {
  const { t, language } = useTranslation();
  const locale = intlLocale(language);
  const titleRef = useRef<HTMLInputElement>(null);
  const usageNoteRef = useRef<HTMLInputElement>(null);
  const bodyEnRef = useRef<HTMLTextAreaElement>(null);
  const bodyPtRef = useRef<HTMLTextAreaElement>(null);
  useAutoGrowTextarea(bodyEnRef, value.bodyEn);
  useAutoGrowTextarea(bodyPtRef, value.bodyPt);

  // The drawer moves focus to its first control as it opens; wait a frame so
  // the requested field wins. Focusing also scrolls it into view.
  useEffect(() => {
    const refs = {
      title: titleRef,
      usageNote: usageNoteRef,
      bodyEn: bodyEnRef,
      bodyPt: bodyPtRef,
    };
    const target = refs[focusRequest.field];
    const frame = requestAnimationFrame(() => target.current?.focus());
    return () => cancelAnimationFrame(frame);
  }, [focusRequest]);

  function fieldProps(field: MarketingMessageErrorField) {
    const limit = MARKETING_MESSAGE_FIELD_LIMIT[field];
    const length = value[field].length;
    return {
      className: styles.editorField,
      error: fieldErrors[field],
      label: (
        <LimitedLabel field={field} limitText={limit.toLocaleString(locale)} />
      ),
      labelAside: (
        <span
          className={styles.counter}
          data-over={value[field].trim().length > limit || undefined}
          aria-hidden
        >
          {t(`${KEY}.counter`, {
            length: length.toLocaleString(locale),
            limit: limit.toLocaleString(locale),
          })}
        </span>
      ),
    };
  }

  return (
    <div className={styles.editorFields}>
      <FormField {...fieldProps("title")} required>
        <input
          ref={titleRef}
          type="text"
          value={value.title}
          placeholder={t(`${KEY}.fields.titlePlaceholder`)}
          disabled={isDisabled}
          onChange={(event) => onChange({ title: event.target.value })}
        />
      </FormField>
      <FormField
        {...fieldProps("usageNote")}
        helper={t(`${KEY}.fields.usageNoteHelper`)}
      >
        <input
          ref={usageNoteRef}
          type="text"
          value={value.usageNote}
          placeholder={t(`${KEY}.fields.usageNotePlaceholder`)}
          disabled={isDisabled}
          onChange={(event) => onChange({ usageNote: event.target.value })}
        />
      </FormField>
      {(["bodyEn", "bodyPt"] as const).map((field) => (
        <FormField key={field} {...fieldProps(field)}>
          <textarea
            ref={field === "bodyEn" ? bodyEnRef : bodyPtRef}
            rows={6}
            value={value[field]}
            placeholder={t(`${KEY}.fields.${field}Placeholder`)}
            disabled={isDisabled}
            aria-invalid={bodiesErrorId ? true : undefined}
            aria-describedby={bodiesErrorId ?? undefined}
            onChange={(event) =>
              onChange(
                field === "bodyEn"
                  ? { bodyEn: event.target.value }
                  : { bodyPt: event.target.value },
              )
            }
          />
        </FormField>
      ))}
    </div>
  );
}

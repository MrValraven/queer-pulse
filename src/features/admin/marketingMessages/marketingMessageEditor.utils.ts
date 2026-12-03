import {
  MARKETING_MESSAGE_LIMITS,
  type MarketingMessageDTO,
  type MarketingMessageErrorCode,
  type MarketingMessageInput,
  type MarketingMessageLanguage,
} from "../api/marketingMessages.api";
import type { MarketingMessageErrorField } from "../api/marketingMessageErrors";

/** The editor's working copy: every field a plain string while typing. */
export interface MarketingMessageFormValue {
  title: string;
  usageNote: string;
  bodyEn: string;
  bodyPt: string;
}

/** A refusal the editor shows: its reason code and the field it sits under
 *  (`null` puts it above the actions). */
export interface MarketingMessageClientRefusal {
  code: MarketingMessageErrorCode;
  field: MarketingMessageErrorField | null;
}

export function formValueOf(
  message: MarketingMessageDTO | null,
): MarketingMessageFormValue {
  return {
    title: message?.title ?? "",
    usageNote: message?.usageNote ?? "",
    bodyEn: message?.bodyEn ?? "",
    bodyPt: message?.bodyPt ?? "",
  };
}

export function isFormValueChanged(
  initialValue: MarketingMessageFormValue,
  currentValue: MarketingMessageFormValue,
): boolean {
  return (
    initialValue.title !== currentValue.title ||
    initialValue.usageNote !== currentValue.usageNote ||
    initialValue.bodyEn !== currentValue.bodyEn ||
    initialValue.bodyPt !== currentValue.bodyPt
  );
}

/** A body is sent as typed (the server trims only its ends); a body that is
 *  only whitespace goes as `null`. */
function bodyPayloadOf(body: string): string | null {
  return body.trim().length > 0 ? body : null;
}

export function payloadOf(
  value: MarketingMessageFormValue,
): MarketingMessageInput {
  return {
    title: value.title.trim(),
    usageNote: value.usageNote.trim() || null,
    bodyEn: bodyPayloadOf(value.bodyEn),
    bodyPt: bodyPayloadOf(value.bodyPt),
  };
}

/** The character limit of each editor field, as the server enforces it. */
export const MARKETING_MESSAGE_FIELD_LIMIT: Record<
  MarketingMessageErrorField,
  number
> = {
  title: MARKETING_MESSAGE_LIMITS.title,
  usageNote: MARKETING_MESSAGE_LIMITS.usageNote,
  bodyEn: MARKETING_MESSAGE_LIMITS.body,
  bodyPt: MARKETING_MESSAGE_LIMITS.body,
};

const TOO_LONG_CODE: Record<
  MarketingMessageErrorField,
  MarketingMessageErrorCode
> = {
  title: "marketing_message_title_too_long",
  usageNote: "marketing_message_note_too_long",
  bodyEn: "marketing_message_text_too_long",
  bodyPt: "marketing_message_text_too_long",
};

const FIELD_ORDER: MarketingMessageErrorField[] = [
  "title",
  "usageNote",
  "bodyEn",
  "bodyPt",
];

/** Every field whose text has passed its limit, in field order. The editor
 *  shows these as the person types, so an over-limit counter never speaks
 *  through colour alone. */
export function overLimitRefusalsOf(
  value: MarketingMessageFormValue,
): MarketingMessageClientRefusal[] {
  return FIELD_ORDER.filter(
    (field) =>
      value[field].trim().length > MARKETING_MESSAGE_FIELD_LIMIT[field],
  ).map((field) => ({ code: TOO_LONG_CODE[field], field }));
}

/** The first rule the form breaks, checked in field order and mirroring the
 *  server's limits, or `null` when the form can be sent. */
export function clientRefusalOf(
  value: MarketingMessageFormValue,
): MarketingMessageClientRefusal | null {
  if (value.title.trim().length === 0) {
    return { code: "marketing_message_title_required", field: "title" };
  }
  const [firstOverLimit] = overLimitRefusalsOf(value);
  if (firstOverLimit) return firstOverLimit;
  if (!bodyPayloadOf(value.bodyEn) && !bodyPayloadOf(value.bodyPt)) {
    return { code: "marketing_message_text_required", field: null };
  }
  return null;
}

/** The languages a message has a text in, English first. */
export function filledLanguagesOf(
  message: MarketingMessageDTO,
): MarketingMessageLanguage[] {
  const languages: MarketingMessageLanguage[] = [];
  if (message.bodyEn) languages.push("en");
  if (message.bodyPt) languages.push("pt");
  return languages;
}

/** Case-insensitive match on the title, the note and both texts. */
export function isMessageMatchingSearch(
  message: MarketingMessageDTO,
  searchText: string,
): boolean {
  const needle = searchText.trim().toLocaleLowerCase();
  if (needle.length === 0) return true;
  return [message.title, message.usageNote, message.bodyEn, message.bodyPt]
    .filter((text): text is string => Boolean(text))
    .some((text) => text.toLocaleLowerCase().includes(needle));
}

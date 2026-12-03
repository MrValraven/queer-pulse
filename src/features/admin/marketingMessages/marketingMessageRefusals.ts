import {
  apiErrorCode,
  type CauseErrorCopy,
} from "../../../shared/api/causeErrorKey";
import type { TFunction } from "../../../shared/i18n/types";
import {
  MARKETING_MESSAGE_ERROR_KEY_BY_CODE,
  marketingMessageErrorField,
  marketingMessageErrorKey,
  type MarketingMessageErrorField,
} from "../api/marketingMessageErrors";
import {
  MARKETING_MESSAGE_FIELD_LIMIT,
  type MarketingMessageClientRefusal,
} from "./marketingMessageEditor.utils";

const TEXT_REQUIRED_CODE = "marketing_message_text_required";

/** A refusal the editor shows: the line naming it, the field it sits under
 *  (`null` puts it in the actions area) and whether it is about both texts
 *  at once, which marks both text fields invalid. */
export interface MarketingMessageEditorRefusal {
  field: MarketingMessageErrorField | null;
  copy: CauseErrorCopy;
  isAboutBothTexts: boolean;
}

export function refusalFromClient(
  clientRefusal: MarketingMessageClientRefusal,
): MarketingMessageEditorRefusal {
  return {
    field: clientRefusal.field,
    copy: { key: MARKETING_MESSAGE_ERROR_KEY_BY_CODE[clientRefusal.code] },
    isAboutBothTexts: clientRefusal.code === TEXT_REQUIRED_CODE,
  };
}

export function refusalFromServer(
  error: unknown,
): MarketingMessageEditorRefusal {
  return {
    field: marketingMessageErrorField(error),
    copy: marketingMessageErrorKey(error),
    isAboutBothTexts: apiErrorCode(error) === TEXT_REQUIRED_CODE,
  };
}

/** The refusal as display text. A field's limit is written the same way its
 *  counter writes it (`10,000` in English, `10 000` in Portuguese). */
export function refusalText(
  refusal: MarketingMessageEditorRefusal,
  translate: TFunction,
  locale: string,
): string {
  const limit = refusal.field
    ? MARKETING_MESSAGE_FIELD_LIMIT[refusal.field].toLocaleString(locale)
    : undefined;
  return translate(refusal.copy.key, { ...refusal.copy.values, limit });
}

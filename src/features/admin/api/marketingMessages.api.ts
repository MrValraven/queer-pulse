import {
  apiDelete,
  apiGet,
  apiPatch,
  apiPost,
} from "../../../shared/api/client";

/**
 * One saved piece of outreach copy (`/admin/marketing-messages`). Each message
 * carries an English and a Portuguese text; one of the two may be `null`, but
 * never both. Bodies keep their inner line breaks and emoji exactly as typed,
 * so the Copy button can hand them over unchanged.
 */
export interface MarketingMessageDTO {
  id: string;
  title: string;
  /** Where the message is meant to be used, e.g. "Post in group chats". */
  usageNote: string | null;
  bodyEn: string | null;
  bodyPt: string | null;
  position: number;
  /** ISO timestamp of the last write. */
  updatedAt: string;
}

/** The fields a new message is created with. */
export interface MarketingMessageInput {
  title: string;
  usageNote?: string | null;
  bodyEn?: string | null;
  bodyPt?: string | null;
}

/** Any subset of the create fields. */
export type MarketingMessagePatch = Partial<MarketingMessageInput>;

/** The two languages a message holds a text in. */
export type MarketingMessageLanguage = "en" | "pt";

/** The body field each language is stored under. */
export const MARKETING_MESSAGE_BODY_FIELD = {
  en: "bodyEn",
  pt: "bodyPt",
} as const satisfies Record<
  MarketingMessageLanguage,
  keyof MarketingMessageDTO
>;

/** The limits the backend enforces, mirrored for the editor's counters and
 *  client-side checks. */
export const MARKETING_MESSAGE_LIMITS = {
  title: 120,
  usageNote: 200,
  body: 10000,
} as const;

/** Every reason code the marketing-messages endpoints refuse with. */
export type MarketingMessageErrorCode =
  | "marketing_message_title_required"
  | "marketing_message_title_too_long"
  | "marketing_message_note_too_long"
  | "marketing_message_text_required"
  | "marketing_message_text_too_long"
  | "marketing_message_not_found"
  | "marketing_message_order_mismatch";

const BASE_PATH = "/admin/marketing-messages";

export const getAdminMarketingMessages = () =>
  apiGet<MarketingMessageDTO[]>(BASE_PATH);

export const createMarketingMessage = (body: MarketingMessageInput) =>
  apiPost<MarketingMessageDTO>(BASE_PATH, body);

export const updateMarketingMessage = (
  id: string,
  body: MarketingMessagePatch,
) => apiPatch<MarketingMessageDTO>(`${BASE_PATH}/${id}`, body);

export const deleteMarketingMessage = (id: string) =>
  apiDelete<void>(`${BASE_PATH}/${id}`);

export const reorderMarketingMessages = (body: { orderedIds: string[] }) =>
  apiPatch<MarketingMessageDTO[]>(`${BASE_PATH}/reorder`, body);

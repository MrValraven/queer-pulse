import { ApiError } from "../../../shared/api/client";
import type {
  MarketingMessageDTO,
  MarketingMessageInput,
  MarketingMessagePatch,
} from "../api/marketingMessages.api";
import { marketingMessagesSeed } from "./marketingMessages.seed";
import { aboutMarketingMessagesSeed } from "./marketingMessagesAbout.seed";
import { coldApproachMarketingMessagesSeed } from "./marketingMessagesColdApproach.seed";

/**
 * Demo-session registry for `/admin/marketing-messages`, shaped like
 * `adminPressKit.data.ts`: a module-scoped copy lazily cloned from the seed,
 * so adds, edits, deletes and reorders made this demo session stay visible
 * until a full page reload and never touch the network.
 *
 * The rows come from `marketingMessagesSeed`, then
 * `coldApproachMarketingMessagesSeed`, then `aboutMarketingMessagesSeed`,
 * untouched; only the server fields (`id`, `position`, `updatedAt`) are filled
 * in here.
 */

const DEMO_SEED_UPDATED_AT = "2026-12-02T09:00:00.000Z";

/** The seed messages as `GET /admin/marketing-messages` would answer. */
export const DEMO_MARKETING_MESSAGES: MarketingMessageDTO[] = [
  ...marketingMessagesSeed,
  ...coldApproachMarketingMessagesSeed,
  ...aboutMarketingMessagesSeed,
].map((seedMessage, index) => ({
  id: `demo-marketing-message-${index + 1}`,
  title: seedMessage.title,
  usageNote: seedMessage.usageNote,
  bodyEn: seedMessage.bodyEn,
  bodyPt: seedMessage.bodyPt,
  position: index,
  updatedAt: DEMO_SEED_UPDATED_AT,
}));

let demoRows: MarketingMessageDTO[] | null = null;

function ensureDemoRows(): MarketingMessageDTO[] {
  if (!demoRows) demoRows = DEMO_MARKETING_MESSAGES.map((row) => ({ ...row }));
  return demoRows;
}

/** Mirrors the server's normalisation: titles and notes trimmed, an empty
 *  note or body stored as `null`, bodies trimmed only at their ends. */
function normalisedFields(
  input: MarketingMessagePatch,
): Partial<MarketingMessageDTO> {
  const fields: Partial<MarketingMessageDTO> = {};
  if (input.title !== undefined) fields.title = input.title.trim();
  if (input.usageNote !== undefined) {
    fields.usageNote = input.usageNote?.trim() || null;
  }
  if (input.bodyEn !== undefined) fields.bodyEn = input.bodyEn?.trim() || null;
  if (input.bodyPt !== undefined) fields.bodyPt = input.bodyPt?.trim() || null;
  return fields;
}

export const getDemoMarketingMessages = (): MarketingMessageDTO[] =>
  [...ensureDemoRows()].sort((rowA, rowB) => rowA.position - rowB.position);

export function createDemoMarketingMessage(
  input: MarketingMessageInput,
): MarketingMessageDTO {
  const rows = ensureDemoRows();
  const highestPosition = rows.reduce(
    (highest, row) => Math.max(highest, row.position),
    -1,
  );
  const created: MarketingMessageDTO = {
    id: `demo-marketing-message-${Date.now()}`,
    title: "",
    usageNote: null,
    bodyEn: null,
    bodyPt: null,
    ...normalisedFields(input),
    position: highestPosition + 1,
    updatedAt: new Date().toISOString(),
  };
  rows.push(created);
  return created;
}

export function updateDemoMarketingMessage(
  id: string,
  patch: MarketingMessagePatch,
): MarketingMessageDTO {
  const rows = ensureDemoRows();
  const index = rows.findIndex((row) => row.id === id);
  const existing = rows[index];
  if (index === -1 || !existing) {
    // Shaped like the live 404, so the editor names the real reason.
    throw new ApiError(404, "Not Found", {
      statusCode: 404,
      code: "marketing_message_not_found",
      message: `Marketing message ${id} not found`,
    });
  }
  const updated: MarketingMessageDTO = {
    ...existing,
    ...normalisedFields(patch),
    updatedAt: new Date().toISOString(),
  };
  rows[index] = updated;
  return updated;
}

export function deleteDemoMarketingMessage(id: string): void {
  demoRows = getDemoMarketingMessages()
    .filter((row) => row.id !== id)
    .map((row, index) => ({ ...row, position: index }));
}

export function reorderDemoMarketingMessages(
  orderedIds: string[],
): MarketingMessageDTO[] {
  const rowsById = new Map(ensureDemoRows().map((row) => [row.id, row]));
  const reordered = orderedIds
    .map((id) => rowsById.get(id))
    .filter((row): row is MarketingMessageDTO => Boolean(row))
    .map((row, index) => ({ ...row, position: index }));
  demoRows = reordered;
  return reordered;
}

/** Reset the demo registry to the seed. Kept for tests wanting a clean
 *  slate; a page reload already clears the in-memory copy. */
export function resetDemoMarketingMessages(): void {
  demoRows = null;
}

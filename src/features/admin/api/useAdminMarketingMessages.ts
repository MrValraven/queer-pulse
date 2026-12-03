import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useDemoMode } from "../../../app/providers/DemoModeProvider";
import { useDemoAwareMutation } from "./demoAwareMutation";
import {
  createDemoMarketingMessage,
  deleteDemoMarketingMessage,
  getDemoMarketingMessages,
  reorderDemoMarketingMessages,
  updateDemoMarketingMessage,
} from "../marketingMessages/adminMarketingMessages.data";
import {
  createMarketingMessage,
  deleteMarketingMessage,
  getAdminMarketingMessages,
  reorderMarketingMessages,
  updateMarketingMessage,
  type MarketingMessageDTO,
  type MarketingMessageInput,
  type MarketingMessagePatch,
} from "./marketingMessages.api";

/** Shared key prefix for the marketing-messages query, so every mutation
 *  refreshes it with one `invalidateQueries`, like `ADMIN_PRESS_KIT_KEY`. */
const ADMIN_MARKETING_MESSAGES_KEY = "admin-marketing-messages";

const listQueryKey = (demoMode: boolean) => [
  ADMIN_MARKETING_MESSAGES_KEY,
  "list",
  demoMode,
];

/**
 * The saved marketing messages in `position` order. Demo mode reads the
 * module-scoped registry (`adminMarketingMessages.data.ts`); live mode calls
 * `GET /admin/marketing-messages`. `demoMode` sits in the key so a mode flip
 * refetches from the right source.
 */
export function useAdminMarketingMessages() {
  const { demoMode } = useDemoMode();
  const query = useQuery<MarketingMessageDTO[]>({
    queryKey: listQueryKey(demoMode),
    queryFn: async () =>
      demoMode ? getDemoMarketingMessages() : getAdminMarketingMessages(),
  });
  return { ...query, messages: query.data ?? [] };
}

/** Refetches the list and resolves once it has landed. Create, update and
 *  delete await it inside the mutation, so `isPending` covers the refetch and
 *  no control re-enables while the list on screen is stale. Demo mode needs
 *  it too: its registry write is synchronous, and the cached list would
 *  otherwise stay as it was. Callers show failures inline, so every mutation
 *  silences the global error toast. */
function useRefreshMarketingMessages() {
  const queryClient = useQueryClient();
  return () =>
    queryClient.invalidateQueries({ queryKey: [ADMIN_MARKETING_MESSAGES_KEY] });
}

export function useCreateMarketingMessage() {
  const { demoMode } = useDemoMode();
  const refreshList = useRefreshMarketingMessages();
  return useDemoAwareMutation<
    MarketingMessageDTO,
    unknown,
    MarketingMessageInput
  >({
    demoMode,
    demoLatencyMs: 0,
    meta: { silentError: true },
    mutationKey: [ADMIN_MARKETING_MESSAGES_KEY, "create"],
    demoResult: async (input) => {
      const created = createDemoMarketingMessage(input);
      await refreshList();
      return created;
    },
    live: async (input) => {
      const created = await createMarketingMessage(input);
      await refreshList();
      return created;
    },
  });
}

export function useUpdateMarketingMessage() {
  const { demoMode } = useDemoMode();
  const refreshList = useRefreshMarketingMessages();
  return useDemoAwareMutation<
    MarketingMessageDTO,
    unknown,
    { id: string; patch: MarketingMessagePatch }
  >({
    demoMode,
    demoLatencyMs: 0,
    meta: { silentError: true },
    mutationKey: [ADMIN_MARKETING_MESSAGES_KEY, "update"],
    demoResult: async ({ id, patch }) => {
      const updated = updateDemoMarketingMessage(id, patch);
      await refreshList();
      return updated;
    },
    live: async ({ id, patch }) => {
      const updated = await updateMarketingMessage(id, patch);
      await refreshList();
      return updated;
    },
  });
}

export function useDeleteMarketingMessage() {
  const { demoMode } = useDemoMode();
  const refreshList = useRefreshMarketingMessages();
  return useDemoAwareMutation<void, unknown, { id: string }>({
    demoMode,
    demoLatencyMs: 0,
    meta: { silentError: true },
    mutationKey: [ADMIN_MARKETING_MESSAGES_KEY, "delete"],
    demoResult: async ({ id }) => {
      deleteDemoMarketingMessage(id);
      await refreshList();
    },
    live: async ({ id }) => {
      await deleteMarketingMessage(id);
      await refreshList();
    },
  });
}

/**
 * Both modes answer a reorder with the full list in its new order, which is
 * written straight into the cache on success: the next Move builds its
 * `orderedIds` from the order on screen without waiting for a refetch. A
 * failure refetches so the list shows the server's order again.
 */
export function useReorderMarketingMessages() {
  const { demoMode } = useDemoMode();
  const queryClient = useQueryClient();
  const refreshList = useRefreshMarketingMessages();
  return useDemoAwareMutation<
    MarketingMessageDTO[],
    unknown,
    { orderedIds: string[] }
  >({
    demoMode,
    demoLatencyMs: 0,
    meta: { silentError: true },
    mutationKey: [ADMIN_MARKETING_MESSAGES_KEY, "reorder"],
    demoResult: ({ orderedIds }) => reorderDemoMarketingMessages(orderedIds),
    live: ({ orderedIds }) => reorderMarketingMessages({ orderedIds }),
    onSuccess: (orderedMessages) => {
      queryClient.setQueryData<MarketingMessageDTO[]>(
        listQueryKey(demoMode),
        orderedMessages,
      );
    },
    onError: () => {
      void refreshList();
    },
  });
}

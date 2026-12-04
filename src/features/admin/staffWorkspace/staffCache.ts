import type { QueryClient } from "@tanstack/react-query";

/** Puts a write's answer in the cache under `queryKey`. An answer whose
 *  `updatedAt` is older than the cached record's (a slow write settling
 *  after a newer one) leaves the cache alone, so the newer record stays on
 *  screen. */
export function putStaffRecordIfNotOlder<Answer extends { updatedAt: string }>(
  queryClient: QueryClient,
  queryKey: readonly unknown[],
  answer: Answer,
): void {
  const cached = queryClient.getQueryData<Answer>(queryKey);
  const isOlderAnswer =
    cached !== undefined &&
    Date.parse(cached.updatedAt) > Date.parse(answer.updatedAt);
  if (!isOlderAnswer) queryClient.setQueryData(queryKey, answer);
}

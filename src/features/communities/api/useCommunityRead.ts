import { useQuery, type QueryKey } from "@tanstack/react-query";

/**
 * What a read receives from the query. `signal` is a lazy getter: a read
 * that touches it opts its query into cancellation on unmount, and a read
 * that leaves it alone keeps react-query's default of letting the request
 * finish.
 */
export interface CommunityReadContext {
  readonly signal: AbortSignal;
}

export interface CommunityReadOptions<Data> {
  queryKey: QueryKey;
  /** The port's synchronous answer, read in render: the demo adapter's
   *  snapshot, or undefined when the adapter has to fetch. */
  snapshot: Data | undefined;
  /** The port's asynchronous read, run only while `snapshot` is undefined. */
  read: (context: CommunityReadContext) => Promise<Data>;
  /** The caller's own gate (a missing slug, say). Defaults to true. */
  enabled?: boolean;
}

export interface CommunityReadResult<Data> {
  data: Data | undefined;
  isLoading: boolean;
  isError: boolean;
  refetch: () => void;
}

const NOTHING_TO_REFETCH = () => {};

/**
 * One read through the communities port: a snapshot pair (ADR 0002). The
 * snapshot answers in render, so a demo read is synchronous with no loading
 * flash and never fetches. The query runs only when the snapshot is
 * undefined and the caller's `enabled` holds, which is the live path.
 */
export function useCommunityRead<Data>({
  queryKey,
  snapshot,
  read,
  enabled = true,
}: CommunityReadOptions<Data>): CommunityReadResult<Data> {
  const isSnapshotAnswered = snapshot !== undefined;
  const query = useQuery<Data>({
    queryKey,
    enabled: enabled && !isSnapshotAnswered,
    // The query context passes through whole, so `signal` stays a lazy
    // getter until the read asks for it.
    queryFn: (queryContext) => read(queryContext),
  });
  if (isSnapshotAnswered) {
    return {
      data: snapshot,
      isLoading: false,
      isError: false,
      refetch: NOTHING_TO_REFETCH,
    };
  }
  return {
    data: query.data,
    isLoading: query.isLoading,
    isError: query.isError,
    refetch: () => void query.refetch(),
  };
}

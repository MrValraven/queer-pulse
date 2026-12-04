import type { QueryKey } from "@tanstack/react-query";

/**
 * Where `demoMode` and the filter values sit in a queue's query key. Each
 * layout reproduces a key shape the admin queues already use, so no cached
 * entry, prefix invalidation or pinned test key changes.
 *
 * - `demoModeThenFilter`: `[prefix, demoMode, ...filter values]` (most queues)
 * - `filterThenDemoMode`: `[prefix, ...filter values, demoMode]` (ambassadors)
 * - `filterObject`: `[prefix, demoMode, filter]` (verification requests)
 */
export type KeyLayout =
  "demoModeThenFilter" | "filterThenDemoMode" | "filterObject";

export interface DecodedQueueKey<Filter> {
  demoMode: boolean;
  filter: Filter;
}

export interface KeyCodec<Filter> {
  /** The list key for one tab in one mode. */
  encode(demoMode: boolean, filter: Filter): QueryKey;
  /** The typed filter and mode of a list key this codec built, or undefined
   *  for any other key under the same prefix (detail, history, editable). */
  decode(queryKey: QueryKey): DecodedQueueKey<Filter> | undefined;
  /** `[prefix, demoMode, ...leading filter values]`: the partial key that
   *  matches every list of one mode whose first filter values are these. */
  leadingKey(demoMode: boolean, leadingFilter: Partial<Filter>): QueryKey;
}

/**
 * The only code in the admin queues that reads a key by position. Every
 * other reader asks the codec for a typed filter.
 */
export function createKeyCodec<Filter>(
  keyPrefix: string,
  filterFields: readonly (keyof Filter & string)[],
  keyLayout: KeyLayout,
): KeyCodec<Filter> {
  const filterSlotCount =
    keyLayout === "filterObject" ? 1 : filterFields.length;
  const keyLength = 2 + filterSlotCount;
  const demoModeSlot = keyLayout === "filterThenDemoMode" ? keyLength - 1 : 1;
  const firstFilterSlot = keyLayout === "filterThenDemoMode" ? 1 : 2;

  return {
    encode(demoMode, filter) {
      if (keyLayout === "filterObject") return [keyPrefix, demoMode, filter];
      const filterValues = filterFields.map((field) => filter[field]);
      return keyLayout === "filterThenDemoMode"
        ? [keyPrefix, ...filterValues, demoMode]
        : [keyPrefix, demoMode, ...filterValues];
    },
    decode(queryKey) {
      if (queryKey[0] !== keyPrefix || queryKey.length !== keyLength) {
        return undefined;
      }
      const demoMode = queryKey[demoModeSlot];
      if (typeof demoMode !== "boolean") return undefined;
      if (keyLayout === "filterObject") {
        return { demoMode, filter: queryKey[2] as Filter };
      }
      const filter = Object.fromEntries(
        filterFields.map((field, offset) => [
          field,
          queryKey[firstFilterSlot + offset],
        ]),
      ) as Filter;
      return { demoMode, filter };
    },
    leadingKey(demoMode, leadingFilter) {
      if (keyLayout !== "demoModeThenFilter") {
        throw new Error(
          `Queue "${keyPrefix}" uses the ${keyLayout} key layout, which has no per-mode leading key.`,
        );
      }
      const leadingValues: unknown[] = [];
      for (const field of filterFields) {
        if (!(field in leadingFilter)) break;
        leadingValues.push(leadingFilter[field]);
      }
      if (leadingValues.length !== Object.keys(leadingFilter).length) {
        throw new Error(
          `Queue "${keyPrefix}" leading key needs the first filter fields in key order (${filterFields.join(", ")}).`,
        );
      }
      return [keyPrefix, demoMode, ...leadingValues];
    },
  };
}

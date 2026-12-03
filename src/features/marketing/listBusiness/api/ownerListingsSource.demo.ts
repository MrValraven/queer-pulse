import type { OwnerListingsSource } from "./ownerListingsSource";

/** Demo: the local pending list is the whole store, so the grid shows it
 *  as it stands and nothing reads a server. */
export function createDemoOwnerListingsSource(): OwnerListingsSource {
  return {
    scope: "demo",
    capabilities: { isServerKept: false },
    readAll: () => Promise.resolve({ items: [], total: 0 }),
    composeSubmitted: ({ local }) => [...local],
  };
}

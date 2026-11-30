/** Every Cinema access query key starts with "cinema", "me" so one
 *  invalidation reaches every member's and both modes' read, and carries
 *  `demoMode` so the two modes never share a cache. */
export const cinemaAccessKeys = {
  /** Every member's and both modes' access query. */
  meAll: ["cinema", "me"] as const,
  me: (demoMode: boolean, userId: string | null) =>
    ["cinema", "me", demoMode, userId] as const,
};

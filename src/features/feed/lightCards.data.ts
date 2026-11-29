/**
 * Mock content for the feed's light cards (`LightCards.tsx`). The titles and
 * the publication name are member-facing content, never translated: live
 * mode fetches the saved article and the event recap from their own records.
 * The meta line's UI parts (issue, reading time, attendance, how long ago)
 * are stored as numbers, and the card builds each part in the reader's
 * language. The card wraps the meta line between parts on a narrow column.
 */
export const DEMO_SAVED_ARTICLE = {
  title: "The Quiet Politics of Chosen Family",
  publication: "QueerPulse Magazine",
  issueNumber: 17,
  minutesToRead: 6,
};

export const DEMO_RECAP = {
  title: "Pride Brunch, June Edition",
  attendedDaysAgo: 3,
  attendeeCount: 38,
};

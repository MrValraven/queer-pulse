/**
 * Catalog key for each category label a community card can show. The label
 * itself travels as English text on the view-model (`typeLabel`: the live
 * adapters' short label per `CommunityType`, or an audience label such as
 * "Trans & NB" on the demo cards), so the card translates it at display time
 * and both data paths get the same result.
 */
const TYPE_LABEL_KEY: Record<string, string> = {
  Social: "communities:category.social",
  Arts: "communities:category.arts",
  Activism: "communities:category.activism",
  Support: "communities:category.support",
  Sports: "communities:category.sports",
  Sport: "communities:category.sports",
  Professional: "communities:category.professional",
  Private: "communities:category.private",
  "Trans & NB": "communities:category.transNb",
  "Elders 50+": "communities:category.elders",
  "Youth 18–25": "communities:category.youth",
  "Queer POC": "communities:category.queerPoc",
  "Access & Care": "communities:category.accessCare",
};

/** The catalog key for a card's category label, or undefined for free text
 *  (a label no catalog entry covers renders as written). */
export function communityTypeLabelKey(typeLabel: string): string | undefined {
  return TYPE_LABEL_KEY[typeLabel];
}

import type { BoardInsightsDTO } from "../api/boardInsights.api";

/** Owner-only figures for the demo profile. */
export const DEMO_BOARD_INSIGHTS: BoardInsightsDTO = {
  hellos: 5,
  replies: 5,
  windowDays: 90,
  matches: {
    "zine-collab": [
      {
        slug: "beatriz",
        first: "Beatriz",
        kind: "offering",
        postSlug: "riso-printing-help",
      },
    ],
    "portfolio-reviews": [
      {
        slug: "carla",
        first: "Carla",
        kind: "looking",
        postSlug: "portfolio-feedback",
      },
    ],
  },
};

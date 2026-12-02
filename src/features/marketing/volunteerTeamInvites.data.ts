import type { VolunteerTeamInviteDTO } from "./api/volunteering.api";

/**
 * Demo-only team invites (SEC-112) for the "Team invites" card on the
 * volunteer page, so the accept and decline flow has something to show
 * standalone. Each slug is an opportunity in the demo registry
 * (`volunteerOpportunities.data.tsx`). Never surfaces in live mode.
 */
export const VOLUNTEER_TEAM_INVITES_DEMO: VolunteerTeamInviteDTO[] = [
  {
    slug: "mental-health-peer-support",
    role: "Mental Health Peer Support",
    org: "Maré Lilás",
    poster: {
      slug: "rowan-silva",
      firstName: "Rowan",
      lastName: "Silva",
      avatarUrl: null,
    },
  },
  {
    slug: "housing-advocate",
    role: "Community Housing Advocate",
    org: "Queer Housing Justice Network",
    poster: {
      slug: "jules-almeida",
      firstName: "Jules",
      lastName: "Almeida",
      avatarUrl: null,
    },
  },
];

import { portrait } from "../../adminPeople.data";
import type {
  AdminCinemaAccessRequest,
  CinemaAccessGrant,
} from "../../../cinema/api/cinema.types";
import { DEMO_CINEMA_STAFF_REF } from "./cinemaAdminTitles.data";

// 34 members waiting for Cinema access, oldest first, so the Waiting tab shows
// "Show more" after its first 30. Names come from the demo member pool; a name
// with no portrait stands for a member who keeps their photo hidden, so it
// reads as tinted initials. Members who already hold a grant (Sofia and Kai)
// are left out, and the demo member's own name never appears.
const DEMO_WAITING_NAMES: string[] = [
  "Lara Pinto",
  "Devon Okoro",
  "Théo Mendes",
  "Beatriz Neves",
  "Alba Teixeira",
  "Marco Vieira",
  "Rui Antunes",
  "Nadia Lopes",
  "Júlia Saraiva",
  "Mara L.",
  "Tomás R.",
  "Sofia D.",
  "Ana L.",
  "Beatriz Calado",
  "Lucas Ferraz",
  "Rita Moniz",
  "Hugo Pestana",
  "Clara Nogueira",
  "Duarte Simões",
  "Leonor Vaz",
  "Iara Bento",
  "Ravi Menon",
  "Matilde Casal",
  "Gil Tavares",
  "Noor Haddad",
  "Cristina Lobo",
  "Elias Rocha",
  "Vera Quintal",
  "Samir Costa",
  "Joana Barros",
  "Pedro Amaral",
  "Lia Fontes",
  "Afonso Reis",
  "Mia Duarte",
];

// Members the demo roster already has keep the roster's id and slug, so the
// member drawer and this list agree on who they are.
const ROSTER_ID_BY_NAME: Record<string, string> = {
  "Devon Okoro": "devon",
  "Théo Mendes": "theo",
};

const COMBINING_MARKS = new RegExp("[\\u0300-\\u036f]", "g");

const slugOf = (name: string) =>
  name
    .normalize("NFD")
    .replace(COMBINING_MARKS, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

const HOURS_BETWEEN_REQUESTS = 9;
const OLDEST_REQUEST_AT = Date.parse("2026-10-14T09:00:00.000Z");

export const DEMO_CINEMA_ACCESS_REQUESTS: AdminCinemaAccessRequest[] =
  DEMO_WAITING_NAMES.map((name, position) => {
    const rosterId = ROSTER_ID_BY_NAME[name];
    const slug = rosterId ?? slugOf(name);
    return {
      id: `demo-cinema-access-request-${slug}`,
      member: {
        id: rosterId ?? `demo-waiting-${slug}`,
        slug,
        displayName: name,
        avatarUrl: portrait(name) ?? null,
      },
      requestedAt: new Date(
        OLDEST_REQUEST_AT + position * HOURS_BETWEEN_REQUESTS * 3_600_000,
      ).toISOString(),
      isFromInvite: position % 3 === 0,
    };
  });

/** Two roster members already hold a grant, keyed by member id, and so does
 *  everyone who has a seeded submission (sending one needs a grant). */
export const DEMO_CINEMA_MEMBER_GRANTS: Record<string, CinemaAccessGrant> = {
  sofia: {
    userId: "sofia",
    grantedAt: "2026-11-03T14:00:00.000Z",
    grantedBy: DEMO_CINEMA_STAFF_REF,
  },
  kai: {
    userId: "kai",
    grantedAt: "2026-11-16T10:30:00.000Z",
    grantedBy: DEMO_CINEMA_STAFF_REF,
  },
  "demo-member-marta-esteves": {
    userId: "demo-member-marta-esteves",
    grantedAt: "2026-11-10T11:00:00.000Z",
    grantedBy: DEMO_CINEMA_STAFF_REF,
  },
  "demo-member-vasco-lemos": {
    userId: "demo-member-vasco-lemos",
    grantedAt: "2026-11-11T11:00:00.000Z",
    grantedBy: DEMO_CINEMA_STAFF_REF,
  },
  "demo-member-helena-prata": {
    userId: "demo-member-helena-prata",
    grantedAt: "2026-11-12T11:00:00.000Z",
    grantedBy: DEMO_CINEMA_STAFF_REF,
  },
  "demo-member-nuno-cardoso": {
    userId: "demo-member-nuno-cardoso",
    grantedAt: "2026-11-13T11:00:00.000Z",
    grantedBy: DEMO_CINEMA_STAFF_REF,
  },
  "demo-member-yara-salgado": {
    userId: "demo-member-yara-salgado",
    grantedAt: "2026-11-14T11:00:00.000Z",
    grantedBy: DEMO_CINEMA_STAFF_REF,
  },
};

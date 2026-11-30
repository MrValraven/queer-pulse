import type { CinemaPersonaRef } from "../../../cinema/api/cinema.types";

/**
 * Demo personas the staff pickers search: credits link to filmmakers and
 * artists, collections and programme picks link to curators. All names are
 * invented; none carries a photo, so every avatar reads as tinted initials.
 */
export const DEMO_CINEMA_ADMIN_PERSONAS: CinemaPersonaRef[] = [
  {
    id: "demo-persona-iara-valente",
    handle: "iara-valente",
    name: "Iara Valente",
    kind: "filmmaker",
    avatarUrl: null,
  },
  {
    id: "demo-persona-tobias-reinholt",
    handle: "tobias-reinholt",
    name: "Tobias Reinholt",
    kind: "filmmaker",
    avatarUrl: null,
  },
  {
    id: "demo-persona-noemie-castellan",
    handle: "noemie-castellan",
    name: "Noémie Castellan",
    kind: "filmmaker",
    avatarUrl: null,
  },
  {
    id: "demo-persona-dara-quince",
    handle: "dara-quince",
    name: "Dara Quince",
    kind: "filmmaker",
    avatarUrl: null,
  },
  {
    id: "demo-persona-lucien-marsh",
    handle: "lucien-marsh",
    name: "Lucien Marsh",
    kind: "filmmaker",
    avatarUrl: null,
  },
  {
    id: "demo-persona-anika-sorensen",
    handle: "anika-sorensen",
    name: "Anika Sørensen",
    kind: "filmmaker",
    avatarUrl: null,
  },
  {
    id: "demo-persona-odile-ferreira",
    handle: "odile-ferreira",
    name: "Odile Ferreira",
    kind: "curator",
    avatarUrl: null,
  },
  {
    id: "demo-persona-wren-abara",
    handle: "wren-abara",
    name: "Wren Abara",
    kind: "curator",
    avatarUrl: null,
  },
  {
    id: "demo-persona-caetano-lins",
    handle: "caetano-lins",
    name: "Caetano Lins",
    kind: "curator",
    avatarUrl: null,
  },
  {
    id: "demo-persona-yasmin-tolu",
    handle: "yasmin-tolu",
    name: "Yasmin Tolu",
    kind: "curator",
    avatarUrl: null,
  },
  {
    id: "demo-persona-pia-moreau",
    handle: "pia-moreau",
    name: "Pia Moreau",
    kind: "artist",
    avatarUrl: null,
  },
  {
    id: "demo-persona-zeke-halloran",
    handle: "zeke-halloran",
    name: "Zeke Halloran",
    kind: "artist",
    avatarUrl: null,
  },
];

/** A seeded persona by handle; a typo in a seed fails loudly at import. */
export function demoCinemaPersonaByHandle(handle: string): CinemaPersonaRef {
  const persona = DEMO_CINEMA_ADMIN_PERSONAS.find(
    (row) => row.handle === handle,
  );
  if (!persona) throw new Error(`Unknown demo Cinema persona ${handle}`);
  return persona;
}

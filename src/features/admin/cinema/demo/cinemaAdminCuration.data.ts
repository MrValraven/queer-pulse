import type {
  AdminCinemaCollection,
  AdminCinemaOpenCall,
  AdminCinemaProgrammeWeek,
  AdminCinemaTitleRow,
  CinemaPersonaRef,
} from "../../../cinema/api/cinema.types";
import { DEMO_CINEMA_ADMIN_PERSONAS } from "./cinemaAdminPersonas.data";
import {
  adminCinemaTitleRowOf,
  DEMO_CINEMA_ADMIN_TITLES,
} from "./cinemaAdminTitles.data";

function titleRow(titleId: string): AdminCinemaTitleRow {
  const title = DEMO_CINEMA_ADMIN_TITLES.find((row) => row.id === titleId);
  if (!title) throw new Error(`Unknown demo Cinema title ${titleId}`);
  return adminCinemaTitleRowOf(title);
}

function curatorPersona(handle: string): CinemaPersonaRef {
  const persona = DEMO_CINEMA_ADMIN_PERSONAS.find(
    (row) => row.handle === handle,
  );
  if (!persona) throw new Error(`Unknown demo Cinema persona ${handle}`);
  return persona;
}

const ODILE = curatorPersona("odile-ferreira");
const WREN = curatorPersona("wren-abara");
const CAETANO = curatorPersona("caetano-lins");
const YASMIN = curatorPersona("yasmin-tolu");

const THUNDER = "demo-title-a-quiet-kind-of-thunder";
const MARIGOLD = "demo-title-marigold-hours";
const NIGHT_BUS = "demo-title-night-bus-to-faro";
const GLASS_ORCHARD = "demo-title-the-glass-orchard";
const GARDEN_TAPES = "demo-title-winter-garden-tapes";

export const DEMO_CINEMA_ADMIN_COLLECTIONS: AdminCinemaCollection[] = [
  {
    id: "demo-collection-slow-tides",
    slug: "slow-tides",
    title: "Slow Tides",
    tagline: "Films that take their time and leave you somewhere softer.",
    essay:
      "These films let a scene run past the point where a different programme would cut away. Odile and Wren picked them for the quiet that follows the credits.",
    coverImageUrl:
      "https://images.unsplash.com/photo-1759547020777-14a1ca4c3fdf?q=80&w=400&auto=format&fit=crop",
    status: "published",
    isShortsShelf: false,
    position: 0,
    publishedAt: "2026-11-10T12:00:00.000Z",
    curators: [
      { persona: ODILE, role: "lead" },
      { persona: WREN, role: "co_curator" },
    ],
    entries: [
      {
        title: titleRow(NIGHT_BUS),
        position: 0,
        whyNote: "A long coach ride that turns into a letter to a grandmother.",
        whyCurator: ODILE,
      },
      {
        title: titleRow(THUNDER),
        position: 1,
        whyNote: null,
        whyCurator: null,
      },
    ],
    updatedAt: "2026-11-20T09:00:00.000Z",
  },
  {
    id: "demo-collection-letters-home",
    slug: "letters-home",
    title: "Letters Home",
    tagline: "Stories told to someone who is not in the room.",
    essay: null,
    coverImageUrl: null,
    status: "draft",
    isShortsShelf: false,
    position: 1,
    publishedAt: null,
    curators: [{ persona: CAETANO, role: "lead" }],
    entries: [
      {
        title: titleRow("demo-title-before-the-tide-turns"),
        position: 0,
        whyNote: null,
        whyCurator: null,
      },
    ],
    updatedAt: "2026-11-26T18:30:00.000Z",
  },
  {
    id: "demo-collection-short-nights",
    slug: "short-nights",
    title: "Short Nights",
    tagline: "Made here, in under twenty minutes.",
    essay: null,
    coverImageUrl:
      "https://images.unsplash.com/photo-1760031009842-9175946953c8?q=80&w=400&auto=format&fit=crop",
    status: "published",
    isShortsShelf: true,
    position: 2,
    publishedAt: "2026-11-12T12:30:00.000Z",
    curators: [{ persona: YASMIN, role: "lead" }],
    entries: [
      {
        title: titleRow(MARIGOLD),
        position: 0,
        whyNote: "Two strangers, one corner, a very small hello.",
        whyCurator: YASMIN,
      },
      {
        title: titleRow("demo-title-the-lighthouse-choir"),
        position: 1,
        whyNote: null,
        whyCurator: null,
      },
    ],
    updatedAt: "2026-11-24T13:20:00.000Z",
  },
];

// Mondays. The current week holds four picks (the last film was taken down
// after it was scheduled, so a pick that members no longer see shows up too).
export const DEMO_CINEMA_ADMIN_PROGRAMME: AdminCinemaProgrammeWeek[] = [
  {
    weekStartsOn: "2026-12-07",
    isCurrent: false,
    picks: [
      {
        title: titleRow(MARIGOLD),
        position: 0,
        note: "Our cover pick for the week.",
        curator: YASMIN,
      },
      { title: titleRow(NIGHT_BUS), position: 1, note: null, curator: null },
    ],
  },
  {
    weekStartsOn: "2026-11-30",
    isCurrent: true,
    picks: [
      {
        title: titleRow(NIGHT_BUS),
        position: 0,
        note: "A slow ride south, good for a quiet Monday evening.",
        curator: ODILE,
      },
      { title: titleRow(THUNDER), position: 1, note: null, curator: null },
      {
        title: titleRow(MARIGOLD),
        position: 2,
        note: "Fourteen minutes, a good place to start the week.",
        curator: YASMIN,
      },
      {
        title: titleRow(GARDEN_TAPES),
        position: 3,
        note: null,
        curator: null,
      },
    ],
  },
  {
    weekStartsOn: "2026-11-23",
    isCurrent: false,
    picks: [
      { title: titleRow(THUNDER), position: 0, note: null, curator: WREN },
      { title: titleRow(MARIGOLD), position: 1, note: null, curator: null },
    ],
  },
  {
    weekStartsOn: "2026-11-16",
    isCurrent: false,
    picks: [
      {
        title: titleRow(NIGHT_BUS),
        position: 0,
        note: "Newly added, and the one the team keeps talking about.",
        curator: ODILE,
      },
    ],
  },
  {
    weekStartsOn: "2026-11-09",
    isCurrent: false,
    picks: [
      {
        title: titleRow(GLASS_ORCHARD),
        position: 0,
        note: null,
        curator: null,
      },
      { title: titleRow(GARDEN_TAPES), position: 1, note: null, curator: WREN },
    ],
  },
];

export const DEMO_CINEMA_ADMIN_OPEN_CALLS: AdminCinemaOpenCall[] = [
  {
    id: "demo-open-call-residency",
    slug: "harbour-studio-residency",
    title: "Harbour Studio Residency",
    callType: "residency",
    brief:
      "Two weeks of studio time in a converted fish cannery, with the team on hand to talk through a work in progress. Bring a project you are stuck on.",
    details: [
      { label: "Length", value: "Two weeks, dates agreed with each artist" },
      { label: "Who can apply", value: "Filmmakers living in Portugal" },
    ],
    deadlineAt: "2027-03-15T23:59:00.000Z",
    status: "draft",
    isOpen: true,
    publishedAt: null,
    submissionCount: 0,
    updatedAt: "2026-11-27T11:00:00.000Z",
  },
  {
    id: "demo-open-call-winter-lantern",
    slug: "winter-lantern-night",
    title: "Short Films for Winter Lantern Night",
    callType: "commission",
    brief:
      "We are looking for new short films for an evening programme in January. Send us something finished or nearly finished, up to fifteen minutes long.",
    details: [
      { label: "Runtime", value: "Up to 15 minutes" },
      { label: "Languages", value: "Any, with English subtitles" },
      { label: "Support", value: "Mentoring from our programming team" },
    ],
    deadlineAt: "2027-01-31T23:59:00.000Z",
    status: "published",
    isOpen: true,
    publishedAt: "2026-11-15T12:00:00.000Z",
    submissionCount: 3,
    updatedAt: "2026-11-15T12:00:00.000Z",
  },
  {
    id: "demo-open-call-cuts-mentorship",
    slug: "rough-cuts-mentorship",
    title: "Rough Cuts Mentorship Round",
    callType: "mentorship",
    brief:
      "Five filmmakers each get three sessions with a programmer and an editor to shape a rough cut.",
    details: [{ label: "Sessions", value: "Three, one every two weeks" }],
    deadlineAt: "2026-10-31T23:59:00.000Z",
    status: "published",
    isOpen: false,
    publishedAt: "2026-09-15T12:00:00.000Z",
    submissionCount: 2,
    updatedAt: "2026-09-15T12:00:00.000Z",
  },
];

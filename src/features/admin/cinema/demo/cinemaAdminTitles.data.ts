import type {
  AdminCinemaCredit,
  AdminCinemaTitle,
  AdminCinemaTitleRow,
  CinemaStaffRef,
} from "../../../cinema/api/cinema.types";
import { demoCinemaPersonaByHandle } from "./cinemaAdminPersonas.data";

/** The staff member the demo console acts as and the one named on takedowns. */
export const DEMO_CINEMA_STAFF_REF: CinemaStaffRef = {
  id: "ines",
  displayName: "Inês Martins",
};

const COVER_TIDE =
  "https://images.unsplash.com/photo-1759547020777-14a1ca4c3fdf?q=80&w=400&auto=format&fit=crop";
const COVER_THUNDER =
  "https://images.unsplash.com/photo-1759773944717-0e3617799860?q=80&w=400&auto=format&fit=crop";
const COVER_MARIGOLD =
  "https://images.unsplash.com/photo-1760031009842-9175946953c8?q=80&w=400&auto=format&fit=crop";
const COVER_BUS =
  "https://images.unsplash.com/photo-1761142681497-b2dc51f4e28c?q=80&w=400&auto=format&fit=crop";
const COVER_ORCHARD =
  "https://images.unsplash.com/photo-1761948245703-cbf27a3e7502?q=80&w=400&auto=format&fit=crop";
const COVER_CHOIR =
  "https://images.unsplash.com/photo-1770902895934-b04a10daa893?q=80&w=400&auto=format&fit=crop";

type DemoTitleSeed = Pick<
  AdminCinemaTitle,
  "id" | "slug" | "kind" | "title" | "status" | "updatedAt"
> &
  Partial<AdminCinemaTitle>;

/** Every field a console row can show, so a seed names only what differs. */
function demoTitle(seed: DemoTitleSeed): AdminCinemaTitle {
  return {
    format: null,
    coverImageUrl: null,
    durationSeconds: null,
    publishedAt: null,
    removedAt: null,
    viewCount: 0,
    description: null,
    directorStatement: null,
    year: null,
    countries: [],
    spokenLanguages: [],
    moods: [],
    hasPhotosensitivityWarning: false,
    errorMessage: null,
    hasPendingReplacement: false,
    removedReasonCode: null,
    removedNote: null,
    removedBy: null,
    credits: [],
    contentNotes: [],
    captionTracks: [],
    sourceSubmissionId: null,
    createdAt: seed.updatedAt,
    ...seed,
  };
}

function unlinkedCredit(
  id: string,
  role: AdminCinemaCredit["role"],
  displayName: string,
  position: number,
): AdminCinemaCredit {
  return {
    id,
    role,
    displayName,
    persona: null,
    isPersonaLinkable: false,
    position,
    identityTags: [],
  };
}

const IARA = demoCinemaPersonaByHandle("iara-valente");

export const DEMO_CINEMA_ADMIN_TITLES: AdminCinemaTitle[] = [
  // Drafts: one never given a format, one made from an accepted submission.
  demoTitle({
    id: "demo-title-salt-road-letters",
    slug: "salt-road-letters",
    kind: "film",
    title: "Salt Road Letters",
    status: "draft",
    updatedAt: "2026-11-28T16:20:00.000Z",
  }),
  demoTitle({
    id: "demo-title-the-lighthouse-choir",
    slug: "the-lighthouse-choir",
    kind: "short",
    title: "The Lighthouse Choir",
    status: "draft",
    format: "documentary",
    coverImageUrl: COVER_CHOIR,
    description:
      "A choir of retired lighthouse keepers rehearses on a cliff above the sea, and one of them finally sings the song he wrote for his husband.",
    year: 2026,
    countries: ["PT"],
    spokenLanguages: ["pt"],
    moods: ["tender"],
    credits: [
      unlinkedCredit("demo-credit-choir-1", "director", "Tobias Reinholt", 0),
    ],
    sourceSubmissionId: "demo-submission-lighthouse-choir",
    updatedAt: "2026-11-27T10:05:00.000Z",
    createdAt: "2026-11-24T09:00:00.000Z",
  }),
  demoTitle({
    id: "demo-title-before-the-tide-turns",
    slug: "before-the-tide-turns",
    kind: "film",
    title: "Before the Tide Turns",
    status: "awaiting_upload",
    format: "narrative",
    coverImageUrl: COVER_TIDE,
    description:
      "Two sisters spend one last night in their late mother's boat shed and say what they never said at the funeral.",
    year: 2026,
    countries: ["PT", "ES"],
    spokenLanguages: ["pt", "es"],
    moods: ["slow", "healing"],
    credits: [
      unlinkedCredit("demo-credit-tide-1", "director", "Noémie Castellan", 0),
      unlinkedCredit("demo-credit-tide-2", "writer", "Noémie Castellan", 1),
    ],
    updatedAt: "2026-11-26T14:40:00.000Z",
    createdAt: "2026-11-20T11:00:00.000Z",
  }),
  demoTitle({
    id: "demo-title-paper-moons-over-setubal",
    slug: "paper-moons-over-setubal",
    kind: "short",
    title: "Paper Moons Over Setúbal",
    status: "processing",
    format: "animation",
    coverImageUrl: COVER_MARIGOLD,
    description:
      "Hand-cut paper figures dance through a harbour town while a grandmother teaches her grandchild the steps she was never allowed to dance in public.",
    year: 2025,
    countries: ["PT"],
    spokenLanguages: ["pt"],
    moods: ["joyful"],
    credits: [
      unlinkedCredit("demo-credit-moons-1", "director", "Dara Quince", 0),
    ],
    updatedAt: "2026-11-29T18:12:00.000Z",
    createdAt: "2026-11-18T08:30:00.000Z",
  }),
  demoTitle({
    id: "demo-title-hollow-season",
    slug: "hollow-season",
    kind: "film",
    title: "Hollow Season",
    status: "failed",
    format: "experimental",
    description:
      "An eighty minute study of an empty seaside resort in winter, shot on a single static lens.",
    year: 2024,
    countries: ["PT"],
    spokenLanguages: ["pt"],
    errorMessage:
      "Mux could not read the file because it holds no video stream. Upload the video again.",
    credits: [
      unlinkedCredit("demo-credit-hollow-1", "director", "Lucien Marsh", 0),
    ],
    updatedAt: "2026-11-25T20:55:00.000Z",
    createdAt: "2026-11-12T10:00:00.000Z",
  }),
  // Ready and published: the full editor state lives on the first one.
  demoTitle({
    id: "demo-title-a-quiet-kind-of-thunder",
    slug: "a-quiet-kind-of-thunder",
    kind: "film",
    title: "A Quiet Kind of Thunder",
    status: "ready",
    format: "documentary",
    coverImageUrl: COVER_THUNDER,
    durationSeconds: 5640,
    publishedAt: "2026-11-05T12:00:00.000Z",
    viewCount: 218,
    description:
      "Four years inside a roller derby league in Porto, told through the women who keep it running when the arena lights go off.",
    directorStatement:
      "I came to the league as a spectator and stayed because nobody asked me to explain myself. The film tries to give the audience the same permission.",
    year: 2025,
    countries: ["PT"],
    spokenLanguages: ["pt", "en"],
    moods: ["joyful", "political"],
    hasPhotosensitivityWarning: true,
    credits: [
      {
        id: "demo-credit-thunder-1",
        role: "director",
        displayName: "Iara Valente",
        persona: IARA,
        isPersonaLinkable: true,
        position: 0,
        identityTags: ["trans-woman", "queer"],
      },
      unlinkedCredit("demo-credit-thunder-2", "editor", "Mateus Brandão", 1),
      unlinkedCredit("demo-credit-thunder-3", "producer", "Rosário Lacerda", 2),
    ],
    contentNotes: [
      {
        id: "demo-note-thunder-1",
        topic: "Strobing arena lights",
        detail: "Flashing lights during the final match sequence.",
        startSeconds: 4980,
        endSeconds: 5160,
        position: 0,
      },
      {
        id: "demo-note-thunder-2",
        topic: "Discussion of family rejection",
        detail: null,
        startSeconds: null,
        endSeconds: null,
        position: 1,
      },
    ],
    captionTracks: [
      {
        id: "demo-track-thunder-en",
        language: "en",
        label: "English",
        isClosedCaptions: false,
        status: "ready",
        errorMessage: null,
        updatedAt: "2026-11-04T17:00:00.000Z",
      },
      {
        id: "demo-track-thunder-pt",
        language: "pt-BR",
        label: "Português (Brasil)",
        isClosedCaptions: true,
        status: "ready",
        errorMessage: null,
        updatedAt: "2026-11-04T17:10:00.000Z",
      },
      {
        id: "demo-track-thunder-fr",
        language: "fr",
        label: "Français",
        isClosedCaptions: false,
        status: "pending",
        errorMessage: null,
        updatedAt: "2026-11-29T09:30:00.000Z",
      },
    ],
    updatedAt: "2026-11-29T09:30:00.000Z",
    createdAt: "2026-10-30T10:00:00.000Z",
  }),
  demoTitle({
    id: "demo-title-marigold-hours",
    slug: "marigold-hours",
    kind: "short",
    title: "Marigold Hours",
    status: "ready",
    format: "narrative",
    coverImageUrl: COVER_MARIGOLD,
    durationSeconds: 840,
    publishedAt: "2026-11-12T12:00:00.000Z",
    viewCount: 143,
    description:
      "A night-shift florist and a delivery cyclist meet at 4 a.m. on the same corner, every Thursday, until one of them says hello.",
    year: 2026,
    countries: ["PT"],
    spokenLanguages: ["pt"],
    moods: ["tender", "funny"],
    credits: [
      unlinkedCredit("demo-credit-marigold-1", "director", "Anika Sørensen", 0),
    ],
    captionTracks: [
      {
        id: "demo-track-marigold-en",
        language: "en",
        label: "English",
        isClosedCaptions: false,
        status: "ready",
        errorMessage: null,
        updatedAt: "2026-11-11T15:00:00.000Z",
      },
    ],
    updatedAt: "2026-11-24T13:15:00.000Z",
    createdAt: "2026-11-02T10:00:00.000Z",
  }),
  demoTitle({
    id: "demo-title-night-bus-to-faro",
    slug: "night-bus-to-faro",
    kind: "film",
    title: "Night Bus to Faro",
    status: "ready",
    format: "essay",
    coverImageUrl: COVER_BUS,
    durationSeconds: 4260,
    publishedAt: "2026-11-18T12:00:00.000Z",
    viewCount: 87,
    description:
      "A filmmaker rides the overnight coach south and reads her grandmother's letters aloud to the strangers asleep around her.",
    year: 2025,
    countries: ["PT", "FR"],
    spokenLanguages: ["pt", "fr"],
    moods: ["slow", "healing"],
    credits: [
      unlinkedCredit("demo-credit-bus-1", "director", "Noémie Castellan", 0),
    ],
    updatedAt: "2026-11-23T08:45:00.000Z",
    createdAt: "2026-11-06T10:00:00.000Z",
  }),
  // Taken down. Restore works for the rights claim and is refused for the
  // filmmaker who withdrew.
  demoTitle({
    id: "demo-title-the-glass-orchard",
    slug: "the-glass-orchard",
    kind: "short",
    title: "The Glass Orchard",
    status: "ready",
    format: "narrative",
    coverImageUrl: COVER_ORCHARD,
    durationSeconds: 1080,
    publishedAt: "2026-11-09T12:00:00.000Z",
    removedAt: "2026-11-21T15:30:00.000Z",
    removedReasonCode: "filmmaker_withdrawn",
    removedNote: null,
    removedBy: null,
    viewCount: 61,
    description:
      "A greenhouse keeper in the Alentejo grows a garden of glass flowers for the neighbour who stopped speaking to her.",
    year: 2026,
    countries: ["PT"],
    spokenLanguages: ["pt"],
    moods: ["slow"],
    credits: [
      unlinkedCredit("demo-credit-orchard-1", "director", "Lucien Marsh", 0),
    ],
    sourceSubmissionId: "demo-submission-glass-orchard",
    updatedAt: "2026-11-21T15:30:00.000Z",
    createdAt: "2026-10-28T10:00:00.000Z",
  }),
  demoTitle({
    id: "demo-title-winter-garden-tapes",
    slug: "winter-garden-tapes",
    kind: "film",
    title: "Winter Garden Tapes",
    status: "ready",
    format: "hybrid",
    coverImageUrl: COVER_TIDE,
    durationSeconds: 3900,
    publishedAt: "2026-11-02T12:00:00.000Z",
    removedAt: "2026-11-22T11:10:00.000Z",
    removedReasonCode: "rights_claim",
    removedNote:
      "The owner of the archive footage asked us to pause screening while the claim is checked.",
    removedBy: DEMO_CINEMA_STAFF_REF,
    viewCount: 102,
    description:
      "Home video tapes from a Lisbon winter garden collide with new interviews about the people who used to gather there.",
    year: 2023,
    countries: ["PT"],
    spokenLanguages: ["pt"],
    moods: ["healing"],
    credits: [
      unlinkedCredit("demo-credit-garden-1", "director", "Dara Quince", 0),
    ],
    updatedAt: "2026-11-22T11:10:00.000Z",
    createdAt: "2026-10-20T10:00:00.000Z",
  }),
];

/** The console row a full title projects to. */
export function adminCinemaTitleRowOf(
  title: AdminCinemaTitle,
): AdminCinemaTitleRow {
  return {
    id: title.id,
    slug: title.slug,
    kind: title.kind,
    title: title.title,
    format: title.format,
    status: title.status,
    coverImageUrl: title.coverImageUrl,
    durationSeconds: title.durationSeconds,
    publishedAt: title.publishedAt,
    removedAt: title.removedAt,
    viewCount: title.viewCount,
    updatedAt: title.updatedAt,
  };
}

import { portrait } from "../../adminPeople.data";
import {
  NO_CINEMA_SUBMISSION_VIDEO,
  type AdminCinemaSubmission,
  type CinemaMemberRef,
  type CinemaOpenCallRef,
} from "../../../cinema/api/cinema.types";
import { demoCinemaPersonaByHandle } from "./cinemaAdminPersonas.data";
import { DEMO_CINEMA_STAFF_REF } from "./cinemaAdminTitles.data";

function submitter(
  id: string,
  slug: string,
  displayName: string,
): CinemaMemberRef {
  return { id, slug, displayName, avatarUrl: portrait(displayName) ?? null };
}

const WINTER_LANTERN: CinemaOpenCallRef = {
  id: "demo-open-call-winter-lantern",
  slug: "winter-lantern-night",
  title: "Short Films for Winter Lantern Night",
};
const ROUGH_CUTS: CinemaOpenCallRef = {
  id: "demo-open-call-cuts-mentorship",
  slug: "rough-cuts-mentorship",
  title: "Rough Cuts Mentorship Round",
};

const IARA = demoCinemaPersonaByHandle("iara-valente");

type DemoSubmissionSeed = Pick<
  AdminCinemaSubmission,
  | "id"
  | "status"
  | "title"
  | "directorName"
  | "format"
  | "submitter"
  | "createdAt"
  | "runtimeMinutes"
  | "synopsis"
  | "screenerUrl"
> &
  Partial<Omit<AdminCinemaSubmission, "hasScreenerLink">>;

function demoSubmission(seed: DemoSubmissionSeed): AdminCinemaSubmission {
  return {
    video: NO_CINEMA_SUBMISSION_VIDEO,
    openCall: null,
    decidedAt: null,
    persona: null,
    originalTitle: null,
    year: 2026,
    country: "PT",
    language: "pt",
    statement: null,
    contentNotes: [],
    captionAvailability: "have",
    captionLanguages: ["en"],
    posterUrl: null,
    notes: null,
    rightsConfirmedAt: seed.createdAt,
    termsVersion: "cinema-screening-2026-11",
    decidedBy: null,
    decisionNote: null,
    createdTitle: null,
    ...seed,
    hasScreenerLink: seed.screenerUrl !== null,
  };
}

export const DEMO_CINEMA_ADMIN_SUBMISSIONS: AdminCinemaSubmission[] = [
  demoSubmission({
    id: "demo-submission-cinderblock-summer",
    status: "received",
    title: "Cinderblock Summer",
    directorName: "Rafaela Duarte",
    format: "narrative",
    submitter: submitter("sofia", "sofia", "Sofia Almeida"),
    openCall: WINTER_LANTERN,
    createdAt: "2026-11-27T10:15:00.000Z",
    runtimeMinutes: 12,
    synopsis:
      "Three friends spend the last week of summer on a half-built rooftop, deciding which of them will tell their parents first.",
    statement:
      "I wanted a film where nobody is in danger and everybody is still afraid.",
    screenerUrl: "https://example.org/screener/cinderblock-summer",
    notes: "The screener stays online until the end of the open call.",
  }),
  demoSubmission({
    id: "demo-submission-tidewater-sundays",
    status: "received",
    title: "Tidewater Sundays",
    directorName: "Iara Valente",
    format: "documentary",
    submitter: submitter("kai", "kai", "Kai Sousa"),
    persona: IARA,
    openCall: WINTER_LANTERN,
    createdAt: "2026-11-28T08:40:00.000Z",
    runtimeMinutes: 14,
    synopsis:
      "A swimming club that meets every Sunday at the tidal pool, filmed across one winter.",
    captionAvailability: "help",
    captionLanguages: [],
    screenerUrl: null,
    video: {
      status: "ready",
      failureReason: null,
      durationSeconds: 1380,
      hasMovedToFilm: false,
    },
  }),
  demoSubmission({
    id: "demo-submission-soft-machines",
    status: "received",
    title: "Soft Machines",
    originalTitle: "Máquinas Suaves",
    directorName: "Joaquim Peres",
    format: "experimental",
    submitter: submitter(
      "demo-member-marta-esteves",
      "marta-esteves",
      "Marta Esteves",
    ),
    createdAt: "2026-11-29T19:05:00.000Z",
    runtimeMinutes: 9,
    synopsis:
      "Sewing machines, a laundromat and a voice-over that slowly stops describing the pictures.",
    captionAvailability: "none",
    captionLanguages: [],
    contentNotes: [
      {
        topic: "Flashing lights",
        detail: "Rapid cuts in the final two minutes.",
        startSeconds: 420,
        endSeconds: 540,
      },
    ],
    screenerUrl: null,
    video: {
      status: "processing",
      failureReason: null,
      durationSeconds: null,
      hasMovedToFilm: false,
    },
  }),
  demoSubmission({
    id: "demo-submission-quiet-harbour",
    status: "in_review",
    title: "Letters to a Quiet Harbour",
    directorName: "Beatriz Calado",
    format: "essay",
    submitter: submitter(
      "demo-member-vasco-lemos",
      "vasco-lemos",
      "Vasco Lemos",
    ),
    openCall: WINTER_LANTERN,
    createdAt: "2026-11-24T13:00:00.000Z",
    runtimeMinutes: 18,
    synopsis:
      "A voice recorded on a ferry reads a year of unsent letters to the town it left.",
    screenerUrl: "https://example.org/screener/quiet-harbour",
    video: {
      status: "failed",
      failureReason: "cinema_video_processing_failed",
      durationSeconds: null,
      hasMovedToFilm: false,
    },
  }),
  demoSubmission({
    id: "demo-submission-lighthouse-choir",
    status: "accepted",
    title: "The Lighthouse Choir",
    directorName: "Tobias Reinholt",
    format: "documentary",
    submitter: submitter(
      "demo-member-helena-prata",
      "helena-prata",
      "Helena Prata",
    ),
    openCall: ROUGH_CUTS,
    createdAt: "2026-10-22T09:30:00.000Z",
    decidedAt: "2026-11-24T09:00:00.000Z",
    decidedBy: DEMO_CINEMA_STAFF_REF,
    decisionNote:
      "We would love to screen this one. A draft title is ready for you.",
    runtimeMinutes: 11,
    synopsis:
      "A choir of retired lighthouse keepers rehearses on a cliff above the sea.",
    screenerUrl: null,
    video: {
      status: "ready",
      failureReason: null,
      durationSeconds: 4980,
      hasMovedToFilm: true,
    },
    createdTitle: {
      id: "demo-title-the-lighthouse-choir",
      slug: "the-lighthouse-choir",
      title: "The Lighthouse Choir",
    },
  }),
  demoSubmission({
    id: "demo-submission-seventeen-windows",
    status: "declined",
    title: "Seventeen Windows",
    directorName: "Samuel Aguiar",
    format: "hybrid",
    submitter: submitter(
      "demo-member-nuno-cardoso",
      "nuno-cardoso",
      "Nuno Cardoso",
    ),
    openCall: ROUGH_CUTS,
    createdAt: "2026-10-18T16:45:00.000Z",
    decidedAt: "2026-11-02T11:20:00.000Z",
    decidedBy: DEMO_CINEMA_STAFF_REF,
    decisionNote:
      "The screener link no longer opened, and the footage of the neighbours needs their written agreement before we can screen it.",
    runtimeMinutes: 22,
    synopsis:
      "A building seen through seventeen windows over one evening, with a soundtrack of overheard conversations.",
    screenerUrl: "https://example.org/screener/seventeen-windows",
  }),
  demoSubmission({
    id: "demo-submission-glass-orchard",
    status: "withdrawn",
    title: "The Glass Orchard",
    directorName: "Lucien Marsh",
    format: "narrative",
    submitter: submitter(
      "demo-member-yara-salgado",
      "yara-salgado",
      "Yara Salgado",
    ),
    createdAt: "2026-10-05T14:10:00.000Z",
    runtimeMinutes: 18,
    synopsis:
      "A greenhouse keeper grows a garden of glass flowers for the neighbour who stopped speaking to her.",
    screenerUrl: "https://example.org/screener/glass-orchard",
    createdTitle: {
      id: "demo-title-the-glass-orchard",
      slug: "the-glass-orchard",
      title: "The Glass Orchard",
    },
  }),
];

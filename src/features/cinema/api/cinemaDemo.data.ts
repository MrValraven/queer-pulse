import { browsePoster } from "../cinemaBrowse.data";
import { CURATORS } from "../cinemaCurator.data";
import { FILMMAKERS } from "../cinemaFilmmaker.data";
import {
  continueWatching as shortsContinueWatching,
  makers as shortsMakers,
  programmes as shortsProgrammes,
  shortFilms,
} from "../cinemaShorts.data";
import {
  collections as mockCollections,
  coverFilm,
  films,
  type CinemaFilm,
} from "../data";
import {
  normalizeBrowseQuery,
  type CinemaBrowseQuery,
} from "./cinemaBrowseQuery";
import {
  CINEMA_FORMATS,
  CINEMA_MADE_BY_VALUES,
  CINEMA_MOODS,
  CINEMA_TERMS_VERSION_CURRENT,
  NO_CINEMA_SUBMISSION_VIDEO,
  type CinemaBrowseFacets,
  type CinemaCollection,
  type CinemaCollectionCard,
  type CinemaContinueItem,
  type CinemaCredit,
  type CinemaCurator,
  type CinemaCuratorPick,
  type CinemaFacet,
  type CinemaFilmmaker,
  type CinemaFormat,
  type CinemaHome,
  type CinemaMadeBy,
  type CinemaMadeHere,
  type CinemaMood,
  type CinemaMyCredit,
  type CinemaOpenCall,
  type CinemaPersonaRef,
  type CinemaPick,
  type CinemaSubmissionMine,
  type CinemaTerms,
  type CinemaTitleCard,
  type CinemaTitleDetail,
  type CinemaTitleKind,
  type Paginated,
} from "./cinema.types";

/**
 * Contract-shaped demo fixtures for the Cinema member reads. Built from the
 * mocks the demo pages already render, so demo text matches. No string here
 * carries a currency sign or a money word (the live pages render none).
 */

const SECONDS_PER_MINUTE = 60;
const MILLISECONDS_PER_DAY = 86_400_000;

// ── Personas ────────────────────────────────────────────────────────────────

function demoPersona(
  handle: string,
  name: string,
  kind: string,
  avatarUrl: string | null = null,
): CinemaPersonaRef {
  return { id: `demo-persona-${handle}`, handle, name, kind, avatarUrl };
}

const MARIA_PERSONA = demoPersona(
  "maria-vasconcelos",
  "Maria Vasconcelos",
  "filmmaker",
  FILMMAKERS["maria-vasconcelos"]?.portrait ?? null,
);
const INES_PERSONA = demoPersona("ines-tavares", "Inês Tavares", "filmmaker");

const CURATOR_PERSONAS: Record<string, CinemaPersonaRef> = Object.fromEntries(
  Object.entries(CURATORS).map(([handle, curator]) => [
    handle,
    demoPersona(
      handle,
      `${curator.namePre}${curator.nameEm}`.trim(),
      "curator",
      curator.portrait ?? null,
    ),
  ]),
);
const JOAO_PERSONA = CURATOR_PERSONAS["joao-ribeiro"]!;

// ── Title cards ─────────────────────────────────────────────────────────────

const FORMAT_BY_MOCK_FORMAT: Record<string, CinemaFormat> = {
  Feature: "narrative",
  Documentary: "documentary",
  Short: "narrative",
  Series: "hybrid",
  Experimental: "experimental",
};

// Copied from `cinemaBrowse.data.ts`, whose map is not exported.
const DEMO_MOODS_BY_ID: Record<string, CinemaMood[]> = {
  cascais: ["slow", "tender", "healing"],
  paris: ["political", "joyful"],
  pharmacy: ["tender", "healing"],
  mother: ["slow", "tender"],
  archive: ["political", "slow"],
  carta: ["tender", "funny", "joyful"],
};

// The browse-only "made by" classification of `cinemaBrowse.data.ts`, on the contract values.
const DEMO_MADE_BY_BY_ID: Record<string, CinemaMadeBy[]> = {
  cascais: ["lesbian", "members"],
  paris: ["gay"],
  pharmacy: ["trans", "members"],
  mother: ["gay"],
  archive: ["non-binary"],
  carta: ["trans", "members"],
};

const PUBLISHED_AT_BY_ID: Record<string, string> = {
  cascais: "2026-05-04T09:00:00.000Z",
  paris: "2026-05-11T09:00:00.000Z",
  pharmacy: "2026-05-18T09:00:00.000Z",
  mother: "2026-05-25T09:00:00.000Z",
  archive: "2026-06-01T09:00:00.000Z",
  carta: "2026-06-08T09:00:00.000Z",
};

function joinTitle(parts: {
  titlePre: string;
  titleEm?: string;
  titlePost?: string;
}): string {
  return `${parts.titlePre}${parts.titleEm ?? ""}${parts.titlePost ?? ""}`;
}

function slugify(text: string): string {
  return text
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function lowerCaseMoods(values: readonly string[]): CinemaMood[] {
  return CINEMA_MOODS.filter((mood) => values.includes(mood));
}

/** "104 min" gives 104; "4×22 min" gives 88. */
function runtimeSecondsOf(meta: string): number | null {
  const match = /(?:(\d+)×)?(\d+)\s*min/.exec(meta);
  if (!match) return null;
  const episodes = match[1] ? Number(match[1]) : 1;
  return episodes * Number(match[2]) * SECONDS_PER_MINUTE;
}

function countriesOf(country: string): string[] {
  return country
    .split("/")
    .map((code) => (code === "UK" ? "GB" : code))
    .filter((code) => /^[A-Z]{2}$/.test(code));
}

function captionLanguagesOf(subs: readonly string[]): string[] {
  return subs
    .filter((entry) => entry.endsWith("subs"))
    .map((entry) => entry.slice(0, 2).toLowerCase());
}

function spokenLanguagesOf(subs: readonly string[]): string[] {
  return subs
    .filter((entry) => entry.endsWith("spoken"))
    .map((entry) => entry.slice(0, 2).toLowerCase());
}

function cardOfFilm(film: CinemaFilm): CinemaTitleCard {
  const directorName = film.meta.split("·")[0]!.trim();
  const runtime = runtimeSecondsOf(film.meta);
  return {
    id: `demo-title-${film.id}`,
    slug: film.id,
    kind: film.format === "Short" ? "short" : "film",
    title: joinTitle(film),
    format: FORMAT_BY_MOCK_FORMAT[film.format] ?? "narrative",
    year: Number(film.year),
    countries: countriesOf(film.country),
    durationSeconds: runtime,
    coverImageUrl: browsePoster(film) ?? null,
    directors: [{ name: directorName, persona: null }],
    captionLanguages: captionLanguagesOf(film.subs),
    moods: lowerCaseMoods(
      (DEMO_MOODS_BY_ID[film.id] ?? []).map((mood) => mood.toLowerCase()),
    ),
    publishedAt: PUBLISHED_AT_BY_ID[film.id] ?? "2026-05-01T09:00:00.000Z",
    myProgress:
      film.id === "cascais" && runtime !== null
        ? { positionSeconds: Math.round(runtime * 0.4), finished: false }
        : null,
  };
}

/** The cover film of the demo hub, directed by a linked persona. */
const COVER_CARD: CinemaTitleCard = {
  id: "demo-title-the-light-between-rooms",
  slug: "the-light-between-rooms",
  kind: "film",
  title: joinTitle(coverFilm),
  format: "documentary",
  year: 2025,
  countries: ["PT"],
  durationSeconds: 92 * SECONDS_PER_MINUTE,
  coverImageUrl: coverFilm.image,
  directors: [{ name: "Maria Vasconcelos", persona: MARIA_PERSONA }],
  captionLanguages: ["en", "pt"],
  moods: ["slow", "tender"],
  publishedAt: "2026-06-01T09:00:00.000Z",
  myProgress: null,
};

export const DEMO_CINEMA_TITLE_CARDS: CinemaTitleCard[] = films.map(cardOfFilm);

/** The earlier work listed on the demo filmmaker page, as cards. */
const MARIA_EARLIER_CARDS: CinemaTitleCard[] = (
  FILMMAKERS["maria-vasconcelos"]?.filmography ?? []
)
  .slice(1)
  .map((entry, index) => {
    const detail = /(\d{4})\s*·\s*(\d+)\s*min/.exec(entry.eyebrow);
    const isShort = entry.eyebrow.startsWith("Short");
    return {
      id: `demo-title-maria-${index}`,
      slug: slugify(joinTitle(entry)),
      kind: isShort ? "short" : "film",
      title: joinTitle(entry),
      format: "documentary",
      year: detail ? Number(detail[1]) : null,
      countries: ["PT"],
      durationSeconds: detail ? Number(detail[2]) * SECONDS_PER_MINUTE : null,
      coverImageUrl: entry.image ?? null,
      directors: [{ name: "Maria Vasconcelos", persona: MARIA_PERSONA }],
      captionLanguages: ["en", "pt"],
      moods: ["slow"],
      publishedAt: `2026-04-0${index + 1}T09:00:00.000Z`,
      myProgress: null,
    } satisfies CinemaTitleCard;
  });

function shortCardOf(short: (typeof shortFilms)[number]): CinemaTitleCard {
  const format: CinemaFormat =
    short.kind === "Documentary"
      ? "documentary"
      : short.kind === "Essay"
        ? "essay"
        : "narrative";
  return {
    id: `demo-title-${short.id}`,
    slug: short.id,
    kind: "short",
    title: joinTitle(short),
    format,
    year: short.year,
    countries: short.lang.split("/").filter((code) => /^[A-Z]{2}$/.test(code)),
    durationSeconds: short.runtime * SECONDS_PER_MINUTE,
    coverImageUrl: null,
    directors: [{ name: short.maker, persona: null }],
    captionLanguages: short.subs
      .map((code) => code.toLowerCase())
      .filter((code) => /^[a-z]{2}$/.test(code)),
    moods: lowerCaseMoods(short.moods),
    publishedAt: "2026-06-05T09:00:00.000Z",
    myProgress: null,
  };
}

const DEMO_SHORT_CARDS: CinemaTitleCard[] = shortFilms.map(shortCardOf);

/** Every card a demo link can resolve to. */
const ALL_DEMO_CARDS: CinemaTitleCard[] = [
  ...DEMO_CINEMA_TITLE_CARDS,
  COVER_CARD,
  ...MARIA_EARLIER_CARDS,
  ...DEMO_SHORT_CARDS,
];

function isIncluded<V>(selected: readonly V[], values: readonly V[]): boolean {
  return (
    selected.length === 0 || selected.some((entry) => values.includes(entry))
  );
}

function madeByOf(card: CinemaTitleCard): CinemaMadeBy[] {
  const id = card.slug;
  return DEMO_MADE_BY_BY_ID[id] ?? [];
}

// ── Titles page and facets ──────────────────────────────────────────────────

export function demoTitleById(id: string): CinemaTitleCard | null {
  return ALL_DEMO_CARDS.find((card) => card.id === id) ?? null;
}

function cardBySlug(slug: string): CinemaTitleCard | null {
  return ALL_DEMO_CARDS.find((card) => card.slug === slug) ?? null;
}

export function demoTitlesPage(
  query: CinemaBrowseQuery,
  page: number,
  pageSize: number,
): Paginated<CinemaTitleCard> {
  const normalized = normalizeBrowseQuery(query);
  const needle = normalized.q.toLowerCase();
  const matching = DEMO_CINEMA_TITLE_CARDS.filter((card) => {
    if (normalized.kind && card.kind !== normalized.kind) return false;
    if (!isIncluded(normalized.formats, card.format ? [card.format] : []))
      return false;
    if (!isIncluded(normalized.moods, card.moods)) return false;
    if (!isIncluded(normalized.countries, card.countries)) return false;
    if (!isIncluded(normalized.captions, card.captionLanguages)) return false;
    if (!isIncluded(normalized.madeBy, madeByOf(card))) return false;
    return needle.length === 0 || card.title.toLowerCase().includes(needle);
  });
  const sorted = [...matching];
  if (normalized.sort === "newest")
    sorted.sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
  if (normalized.sort === "oldest")
    sorted.sort((a, b) => a.publishedAt.localeCompare(b.publishedAt));
  if (normalized.sort === "az")
    sorted.sort((a, b) => a.title.localeCompare(b.title));
  const start = (page - 1) * pageSize;
  return {
    items: sorted.slice(start, start + pageSize),
    total: sorted.length,
    page,
    pageSize,
  };
}

function facetsOf<V extends string>(
  vocabulary: readonly V[],
  valuesOf: (card: CinemaTitleCard) => readonly V[],
  cards: readonly CinemaTitleCard[],
): CinemaFacet<V>[] {
  return vocabulary
    .map((value) => ({
      value,
      count: cards.filter((card) => valuesOf(card).includes(value)).length,
    }))
    .filter((facet) => facet.count > 0);
}

function openFacetsOf(
  valuesOf: (card: CinemaTitleCard) => readonly string[],
  cards: readonly CinemaTitleCard[],
): CinemaFacet<string>[] {
  const counts = new Map<string, number>();
  for (const card of cards)
    for (const value of valuesOf(card))
      counts.set(value, (counts.get(value) ?? 0) + 1);
  return [...counts.entries()]
    .sort(([left], [right]) => left.localeCompare(right))
    .map(([value, count]) => ({ value, count }));
}

export function demoFacets(kind: CinemaTitleKind | null): CinemaBrowseFacets {
  const cards = DEMO_CINEMA_TITLE_CARDS.filter(
    (card) => kind === null || card.kind === kind,
  );
  return {
    formats: facetsOf(
      CINEMA_FORMATS,
      (card) => (card.format ? [card.format] : []),
      cards,
    ),
    madeBy: facetsOf(CINEMA_MADE_BY_VALUES, madeByOf, cards),
    countries: openFacetsOf((card) => card.countries, cards),
    captionLanguages: openFacetsOf((card) => card.captionLanguages, cards),
    moods: facetsOf(CINEMA_MOODS, (card) => card.moods, cards),
  };
}

// ── Collections ─────────────────────────────────────────────────────────────

const COLLECTION_CURATOR_HANDLES: Record<
  string,
  { handle: string; role: "lead" | "co_curator" }[]
> = {
  "iberian-queer-cinema": [
    { handle: "joao-ribeiro", role: "lead" },
    { handle: "sofia-castro", role: "co_curator" },
  ],
  "trans-documentaries-2020s": [{ handle: "d-okoye", role: "lead" }],
  "films-our-parents-could-watch": [{ handle: "sara-marques", role: "lead" }],
  "lesbian-sci-fi": [{ handle: "yara-reis", role: "lead" }],
};

/** Each collection holds four of the six demo films, offset by its position. */
function entryCardsOf(collectionIndex: number): CinemaTitleCard[] {
  return [0, 1, 2, 3].map(
    (offset) =>
      DEMO_CINEMA_TITLE_CARDS[
        (collectionIndex + offset) % DEMO_CINEMA_TITLE_CARDS.length
      ]!,
  );
}

function curatorRefsOf(slug: string) {
  return (COLLECTION_CURATOR_HANDLES[slug] ?? []).flatMap((entry) => {
    const persona = CURATOR_PERSONAS[entry.handle];
    return persona ? [{ persona, role: entry.role }] : [];
  });
}

export const DEMO_CINEMA_COLLECTION_CARDS: CinemaCollectionCard[] =
  mockCollections.map((collection, index) => ({
    id: `demo-collection-${collection.slug}`,
    slug: collection.slug,
    title: joinTitle(collection),
    tagline: collection.desc,
    coverImageUrl: entryCardsOf(index)[0]?.coverImageUrl ?? null,
    isShortsShelf: false,
    titleCount: entryCardsOf(index).length,
    curators: curatorRefsOf(collection.slug),
    publishedAt: `2026-04-${String(index + 10)}T09:00:00.000Z`,
  }));

export function demoCollection(slug: string): CinemaCollection | null {
  const index = DEMO_CINEMA_COLLECTION_CARDS.findIndex(
    (card) => card.slug === slug,
  );
  const card = DEMO_CINEMA_COLLECTION_CARDS[index];
  if (!card) return null;
  const lead = card.curators[0]?.persona ?? null;
  const mock = mockCollections[index]!;
  return {
    ...card,
    essay: mock.desc,
    entries: entryCardsOf(index).map((title, position) => ({
      title,
      position,
      whyNote: films.find((film) => film.id === title.slug)?.note ?? null,
      whyCurator: lead,
    })),
  };
}

// ── People ──────────────────────────────────────────────────────────────────

export function demoFilmmaker(handle: string): CinemaFilmmaker | null {
  const mock = FILMMAKERS[handle];
  if (!mock || handle !== MARIA_PERSONA.handle) return null;
  const titles = [COVER_CARD, ...MARIA_EARLIER_CARDS];
  return {
    persona: {
      ...MARIA_PERSONA,
      bio: "Documentary filmmaker based in Marvila, Lisbon. Three features and seven shorts since 2014, mostly about the city she grew up in.",
      city: null,
      coverUrl: null,
    },
    filmography: titles.map((title) => ({ title, roles: ["director"] })),
  };
}

const CURATOR_WEEK_STARTS = ["2026-06-01", "2026-05-18", "2026-05-04"];

export function demoCurator(handle: string): CinemaCurator | null {
  const mock = CURATORS[handle];
  const persona = CURATOR_PERSONAS[handle];
  if (!mock || !persona) return null;
  const pool = [COVER_CARD, ...DEMO_CINEMA_TITLE_CARDS];
  const handleIndex = Object.keys(CURATORS).indexOf(handle);
  const picks: CinemaCuratorPick[] = CURATOR_WEEK_STARTS.map(
    (weekStartsOn, position) => {
      const title = pool[(handleIndex + position) % pool.length]!;
      return {
        title,
        position,
        note: films.find((film) => film.id === title.slug)?.note ?? null,
        curator: persona,
        weekStartsOn,
      };
    },
  );
  return {
    persona: {
      ...persona,
      bio: `Curator at QueerPulse Cinema. Focus: ${mock.focus.join(", ")}.`,
      city: null,
      coverUrl: null,
    },
    collections: DEMO_CINEMA_COLLECTION_CARDS.filter((card) =>
      card.curators.some((entry) => entry.persona.handle === handle),
    ),
    picks,
  };
}

// ── Title detail ────────────────────────────────────────────────────────────

export function demoTitleDetail(slug: string): CinemaTitleDetail | null {
  const card = cardBySlug(slug);
  if (!card) return null;
  const film = films.find((entry) => entry.id === card.slug);
  const credits: CinemaCredit[] = card.directors.map((director, position) => {
    const isMine = card.slug === "cascais";
    return {
      id: `demo-credit-${card.slug}-${position}`,
      role: "director",
      displayName: director.name,
      persona: isMine ? INES_PERSONA : director.persona,
      position,
      isMine,
      myIdentityTags: isMine ? ["lesbian"] : null,
    };
  });
  return {
    ...card,
    description: film?.note ?? coverFilm.curatorBody,
    directorStatement: null,
    spokenLanguages: film ? spokenLanguagesOf(film.subs) : ["pt"],
    captionTracks: card.captionLanguages.map((language) => ({
      id: `demo-track-${card.slug}-${language}`,
      language,
      label: language.toUpperCase(),
      isClosedCaptions: false,
    })),
    hasPhotosensitivityWarning: false,
    credits,
    contentNotes:
      card.slug === "paris"
        ? [
            {
              id: "demo-note-paris-0",
              topic: "Discussion of loss",
              detail: "Interviews recall friends lost to the epidemic.",
              startSeconds: null,
              endSeconds: null,
              position: 0,
            },
          ]
        : [],
    collections: DEMO_CINEMA_COLLECTION_CARDS.filter((entry) =>
      demoCollection(entry.slug)?.entries.some(
        (item) => item.title.slug === card.slug,
      ),
    ),
    related: DEMO_CINEMA_TITLE_CARDS.filter(
      (other) =>
        other.slug !== card.slug &&
        (other.format === card.format ||
          other.moods.some((mood) => card.moods.includes(mood))),
    ).slice(0, 8),
  };
}

// ── Home and made here ──────────────────────────────────────────────────────

function pickOf(title: CinemaTitleCard, position: number): CinemaPick {
  const film = films.find((entry) => entry.id === title.slug);
  return {
    title,
    position,
    note: film?.note ?? coverFilm.curatorBody,
    curator: position === 0 ? JOAO_PERSONA : null,
  };
}

const NEWEST_FIRST = [...DEMO_CINEMA_TITLE_CARDS].sort((a, b) =>
  b.publishedAt.localeCompare(a.publishedAt),
);

const CASCAIS_CARD = DEMO_CINEMA_TITLE_CARDS.find(
  (card) => card.slug === "cascais",
)!;

function continueItemOf(
  title: CinemaTitleCard,
  positionSeconds: number,
): CinemaContinueItem {
  return { title, positionSeconds, updatedAt: "2026-06-09T20:00:00.000Z" };
}

export const DEMO_CINEMA_OPEN_CALLS: CinemaOpenCall[] = [
  {
    id: "demo-open-call-after-the-flood",
    slug: "lisbon-after-the-flood",
    title: "Lisbon, after the flood",
    callType: "commission",
    brief:
      "A commissioned short film (10 to 25 minutes) responding to the January 2026 flooding of the Tagus plain from a queer perspective. The film does not have to be about the flood itself: it can be about what survives and what is still being built in the months after. Mentorship from a working documentary filmmaker is included.",
    details: [
      { label: "Format", value: "Short, 10 to 25 minutes" },
      { label: "Mentorship", value: "Included" },
      { label: "Territory", value: "Portugal" },
    ],
    deadlineAt: new Date(Date.now() + 30 * MILLISECONDS_PER_DAY).toISOString(),
    isOpen: true,
    publishedAt: "2026-05-20T09:00:00.000Z",
  },
  {
    id: "demo-open-call-home-movies",
    slug: "home-movies-residency",
    title: "Two weeks at Casa do Comum",
    callType: "residency",
    brief:
      "A two-week residency at Casa do Comum in Lisbon with working space and daily access to the queer archive. No deliverable is required: come to make, think or rest.",
    details: [
      { label: "Length", value: "Two weeks" },
      { label: "Places", value: "4" },
    ],
    deadlineAt: "2026-05-05T22:59:00.000Z",
    isOpen: false,
    publishedAt: "2026-04-01T09:00:00.000Z",
  },
];

export const DEMO_CINEMA_HOME: CinemaHome = {
  week: { startsOn: "2026-06-08" },
  cover: pickOf(COVER_CARD, 0),
  picks: [CASCAIS_CARD, ...NEWEST_FIRST.slice(0, 2)].map((title, index) =>
    pickOf(title, index + 1),
  ),
  newArrivals: NEWEST_FIRST.slice(0, 12),
  collections: DEMO_CINEMA_COLLECTION_CARDS.slice(0, 12),
  shorts: DEMO_SHORT_CARDS.slice(0, 12),
  openCalls: DEMO_CINEMA_OPEN_CALLS.filter((call) => call.isOpen),
  continueWatching: [
    continueItemOf(CASCAIS_CARD, CASCAIS_CARD.myProgress?.positionSeconds ?? 0),
  ],
};

const SHELF_COUNT = 3;
const SHELF_SIZE = 6;

export const DEMO_CINEMA_MADE_HERE: CinemaMadeHere = {
  shelves: shortsProgrammes.slice(0, SHELF_COUNT).map((programme, index) => ({
    collection: {
      id: `demo-shelf-${programme.id}`,
      slug: programme.id,
      title: joinTitle(programme),
      tagline: programme.curator,
      coverImageUrl: null,
      isShortsShelf: true,
      titleCount: SHELF_SIZE,
      curators: [],
      publishedAt: `2026-05-0${index + 1}T09:00:00.000Z`,
    },
    titles: DEMO_SHORT_CARDS.slice(
      index * SHELF_SIZE,
      index * SHELF_SIZE + SHELF_SIZE,
    ),
  })),
  makers: shortsMakers.map((maker) =>
    demoPersona(slugify(maker.name), maker.name, "filmmaker"),
  ),
  continueWatching: shortsContinueWatching.flatMap((entry) => {
    const title = DEMO_SHORT_CARDS.find((card) => card.slug === entry.id);
    if (!title) return [];
    return [
      continueItemOf(
        title,
        Math.round(((title.durationSeconds ?? 0) * entry.pct) / 100),
      ),
    ];
  }),
};

// ── Submissions, terms and credits ──────────────────────────────────────────

export const DEMO_CINEMA_TERMS: CinemaTerms = {
  version: CINEMA_TERMS_VERSION_CURRENT,
  effectiveFrom: "2026-11-01T00:00:00.000Z",
  text: "By submitting, you confirm that you hold the rights to the film and that you are allowed to share the screener link with our team. If the film is accepted, it streams free to invited members until you ask us to take it down, and you keep all rights to it. Our team reads every submission and replies to every one.",
};

export const DEMO_CINEMA_SUBMISSIONS: CinemaSubmissionMine[] = [
  {
    id: "demo-submission-1",
    status: "received",
    title: "Tides of Setúbal",
    format: "documentary",
    posterUrl: null,
    openCall: {
      id: DEMO_CINEMA_OPEN_CALLS[0]!.id,
      slug: DEMO_CINEMA_OPEN_CALLS[0]!.slug,
      title: DEMO_CINEMA_OPEN_CALLS[0]!.title,
    },
    persona: INES_PERSONA,
    createdAt: "2026-06-02T10:00:00.000Z",
    decidedAt: null,
    decisionNote: null,
    video: {
      status: "ready",
      failureReason: null,
      durationSeconds: 5520,
      hasMovedToFilm: false,
    },
    hasScreenerLink: false,
  },
  {
    id: "demo-submission-2",
    status: "declined",
    title: "Quarto 12",
    format: "narrative",
    posterUrl: null,
    openCall: null,
    persona: null,
    createdAt: "2026-04-14T10:00:00.000Z",
    decidedAt: "2026-04-28T15:00:00.000Z",
    decisionNote:
      "Thank you for sending Quarto 12. Our team loved the opening scene, and we could not place the film in this season's programme. Please send us your next one.",
    video: NO_CINEMA_SUBMISSION_VIDEO,
    hasScreenerLink: true,
  },
];

export const DEMO_CINEMA_MY_CREDITS: CinemaMyCredit[] = [
  {
    id: "demo-credit-cascais-0",
    role: "director",
    displayName: "Inês Tavares",
    persona: INES_PERSONA,
    identityTags: ["lesbian"],
    title: {
      id: CASCAIS_CARD.id,
      slug: CASCAIS_CARD.slug,
      title: CASCAIS_CARD.title,
      isVisible: true,
    },
  },
  {
    id: "demo-credit-carta-0",
    role: "writer",
    displayName: "Inês Tavares",
    persona: INES_PERSONA,
    identityTags: [],
    title: {
      id: "demo-title-carta",
      slug: "carta",
      title: "Carta a quem fica",
      isVisible: true,
    },
  },
];

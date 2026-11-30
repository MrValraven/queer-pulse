import {
  CINEMA_BROWSE_SORTS,
  CINEMA_FORMATS,
  CINEMA_LIMITS,
  CINEMA_MADE_BY_VALUES,
  CINEMA_MOODS,
  CINEMA_PATTERNS,
  CINEMA_TITLE_KINDS,
  type CinemaBrowseSort,
  type CinemaFormat,
  type CinemaMadeBy,
  type CinemaMood,
  type CinemaTitleKind,
} from "./cinema.types";

/** What the browse page asks `GET /cinema/titles` for. */
export interface CinemaBrowseQuery {
  kind: CinemaTitleKind | null;
  formats: CinemaFormat[];
  madeBy: CinemaMadeBy[];
  countries: string[];
  captions: string[];
  moods: CinemaMood[];
  q: string;
  sort: CinemaBrowseSort;
}

export const EMPTY_BROWSE_QUERY: CinemaBrowseQuery = {
  kind: null,
  formats: [],
  madeBy: [],
  countries: [],
  captions: [],
  moods: [],
  q: "",
  sort: "curated",
};

export const BROWSE_PAGE_SIZE = CINEMA_LIMITS.browsePageSizeDefault;
export const SEARCH_QUERY_MAX_LENGTH = CINEMA_LIMITS.searchQueryMax;

/** Keeps the values that belong to the vocabulary, once each, in vocabulary order. */
function inVocabularyOrder<V extends string>(
  vocabulary: readonly V[],
  values: readonly string[],
): V[] {
  return vocabulary.filter((entry) => values.includes(entry));
}

function uniqueSorted(values: Iterable<string>): string[] {
  return [...new Set(values)].sort();
}

/**
 * Makes any query safe to send: unknown values drop silently, country codes
 * read as upper case, caption languages as their lower-case base, `q` is
 * trimmed and capped. The API never sees a value it would answer 400 to.
 */
export function normalizeBrowseQuery(
  query: CinemaBrowseQuery,
): CinemaBrowseQuery {
  const kind =
    query.kind !== null && CINEMA_TITLE_KINDS.includes(query.kind)
      ? query.kind
      : null;
  const countries = uniqueSorted(
    query.countries
      .map((country) => country.trim().toUpperCase())
      .filter((country) => CINEMA_PATTERNS.country.test(country)),
  );
  const captions = uniqueSorted(
    query.captions
      .map((language) => language.trim().toLowerCase().split("-")[0] ?? "")
      .filter((language) => CINEMA_PATTERNS.spokenLanguage.test(language)),
  );
  return {
    kind,
    formats: inVocabularyOrder(CINEMA_FORMATS, query.formats),
    madeBy: inVocabularyOrder(CINEMA_MADE_BY_VALUES, query.madeBy),
    countries,
    captions,
    moods: inVocabularyOrder(CINEMA_MOODS, query.moods),
    q: query.q.trim().slice(0, SEARCH_QUERY_MAX_LENGTH).trim(),
    sort: CINEMA_BROWSE_SORTS.includes(query.sort) ? query.sort : "curated",
  };
}

/** Arrays go out as repeated keys; `sort` only when it differs from curated. */
export function toTitlesSearchParams(
  query: CinemaBrowseQuery,
  page: number,
  pageSize: number,
): URLSearchParams {
  const normalized = normalizeBrowseQuery(query);
  const params = new URLSearchParams();
  if (normalized.kind) params.append("kind", normalized.kind);
  for (const format of normalized.formats) params.append("format", format);
  for (const madeBy of normalized.madeBy) params.append("madeBy", madeBy);
  for (const country of normalized.countries) params.append("country", country);
  for (const language of normalized.captions)
    params.append("captions", language);
  for (const mood of normalized.moods) params.append("mood", mood);
  if (normalized.q.length > 0) params.append("q", normalized.q);
  if (normalized.sort !== "curated") params.append("sort", normalized.sort);
  params.append("page", String(page));
  params.append("pageSize", String(pageSize));
  return params;
}

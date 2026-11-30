import {
  EMPTY_BROWSE_QUERY,
  normalizeBrowseQuery,
  type CinemaBrowseQuery,
} from "../../api/cinemaBrowseQuery";
import type {
  CinemaBrowseSort,
  CinemaFormat,
  CinemaMadeBy,
  CinemaMood,
  CinemaTitleKind,
} from "../../api/cinema.types";

/** The browse filters that hold a list of values. */
export type BrowseListField =
  "formats" | "madeBy" | "countries" | "captions" | "moods";

export interface BrowseChip {
  field: BrowseListField | "q";
  value: string;
}

/** Query-string key for each list field. */
const PARAM_OF_FIELD: Record<BrowseListField, string> = {
  formats: "format",
  madeBy: "madeBy",
  countries: "country",
  captions: "captions",
  moods: "mood",
};

const LIST_FIELDS = Object.keys(PARAM_OF_FIELD) as BrowseListField[];

/**
 * Reads the browse query from the address bar. Anything an old or hand-edited
 * URL carries that the vocabulary does not know drops silently.
 */
export function parseBrowseSearchParams(
  params: URLSearchParams,
): CinemaBrowseQuery {
  return normalizeBrowseQuery({
    kind: params.get("kind") as CinemaTitleKind | null,
    formats: params.getAll("format") as CinemaFormat[],
    madeBy: params.getAll("madeBy") as CinemaMadeBy[],
    countries: params.getAll("country"),
    captions: params.getAll("captions"),
    moods: params.getAll("mood") as CinemaMood[],
    q: params.get("q") ?? "",
    sort: (params.get("sort") ?? "curated") as CinemaBrowseSort,
  });
}

/** Writes the query as repeated keys; empties and the curated sort are omitted. */
export function serializeBrowseSearchParams(
  query: CinemaBrowseQuery,
): URLSearchParams {
  const normalized = normalizeBrowseQuery(query);
  const params = new URLSearchParams();
  if (normalized.kind) params.append("kind", normalized.kind);
  for (const field of LIST_FIELDS) {
    for (const value of normalized[field])
      params.append(PARAM_OF_FIELD[field], value);
  }
  if (normalized.q.length > 0) params.append("q", normalized.q);
  if (normalized.sort !== "curated") params.append("sort", normalized.sort);
  return params;
}

/** Adds the value when it is absent and removes it when it is present. */
export function toggleBrowseValue(
  query: CinemaBrowseQuery,
  field: BrowseListField,
  value: string,
): CinemaBrowseQuery {
  const current: string[] = query[field];
  const next = current.includes(value)
    ? current.filter((entry) => entry !== value)
    : [...current, value];
  return normalizeBrowseQuery({ ...query, [field]: next });
}

/** Takes one value out of a list field, or empties the search text. */
export function removeBrowseValue(
  query: CinemaBrowseQuery,
  field: BrowseListField | "q",
  value: string,
): CinemaBrowseQuery {
  if (field === "q") return { ...query, q: "" };
  const current: string[] = query[field];
  return normalizeBrowseQuery({
    ...query,
    [field]: current.filter((entry) => entry !== value),
  });
}

/** Empties every filter and the search text; sort and kind stay. */
export function clearBrowseFilters(
  query: CinemaBrowseQuery,
): CinemaBrowseQuery {
  return { ...EMPTY_BROWSE_QUERY, sort: query.sort, kind: query.kind };
}

/** One chip per active filter value, plus one for the search text. */
export function activeBrowseChips(query: CinemaBrowseQuery): BrowseChip[] {
  const chips: BrowseChip[] = [];
  for (const field of LIST_FIELDS) {
    for (const value of query[field]) chips.push({ field, value });
  }
  if (query.q.length > 0) chips.push({ field: "q", value: query.q });
  return chips;
}

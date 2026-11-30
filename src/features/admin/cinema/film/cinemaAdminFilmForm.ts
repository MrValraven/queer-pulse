import {
  CINEMA_LIMITS,
  CINEMA_PATTERNS,
  type AdminCinemaTitle,
  type CinemaFormat,
  type CinemaMood,
  type CinemaTitleKind,
  type UpdateCinemaTitleBody,
} from "../../../cinema/api/cinema.types";

// The film editor's details form: values, the contract checks and the patch
// the editor sends. Pure, so the rules are testable without rendering.

export interface CinemaFilmFormValues {
  kind: CinemaTitleKind;
  title: string;
  slug: string;
  format: CinemaFormat | "";
  year: string;
  countries: string[];
  spokenLanguages: string[];
  moods: CinemaMood[];
  description: string;
  directorStatement: string;
  hasPhotosensitivityWarning: boolean;
}

/** One catalog key per field that fails; a form error map is the one place a
 *  Partial record is right, since a valid field has no entry. */
export type CinemaFilmFormErrors = Partial<
  Record<keyof CinemaFilmFormValues, string>
>;

/** The cap each length or count check uses, for the `{max}` in its copy. */
export const FILM_FORM_MAX = {
  title: CINEMA_LIMITS.titleMax,
  slug: CINEMA_LIMITS.slugMax,
  countries: CINEMA_LIMITS.countriesMax,
  spokenLanguages: CINEMA_LIMITS.spokenLanguagesMax,
  moods: CINEMA_LIMITS.moodsMax,
  description: CINEMA_LIMITS.descriptionMax,
  directorStatement: CINEMA_LIMITS.directorStatementMax,
} as const;

/** A two-letter code list: countries (`region`) or spoken languages. */
export type CinemaCodeMode = "region" | "language";

/** A code's name in `locale`, or the code itself when this browser has no
 *  name for it. */
export function codeDisplayNameOf(
  code: string,
  mode: CinemaCodeMode,
  locale: string,
): string {
  try {
    return new Intl.DisplayNames([locale], { type: mode }).of(code) ?? code;
  } catch {
    return code;
  }
}

const TITLE_REQUIRED_KEY = "admin:cinema.metadata.titleRequired";
const TOO_LONG_KEY = "admin:cinema.metadata.tooLong";
const SLUG_REQUIRED_KEY = "admin:cinema.metadata.slugRequired";
const SLUG_INVALID_KEY = "admin:cinema.metadata.slugInvalid";
const YEAR_INVALID_KEY = "admin:cinema.metadata.yearInvalid";
const LIST_FULL_KEY = "admin:cinema.codes.full";
const DUPLICATE_KEY = "admin:cinema.codes.duplicate";
const INVALID_REGION_KEY = "admin:cinema.codes.invalidRegion";
const INVALID_LANGUAGE_KEY = "admin:cinema.codes.invalidLanguage";

const YEAR_DIGITS = /^\d{1,4}$/;

export function filmFormValuesOf(
  title: AdminCinemaTitle,
): CinemaFilmFormValues {
  return {
    kind: title.kind,
    title: title.title,
    slug: title.slug,
    format: title.format ?? "",
    year: title.year === null ? "" : String(title.year),
    countries: [...title.countries],
    spokenLanguages: [...title.spokenLanguages],
    moods: [...title.moods],
    description: title.description ?? "",
    directorStatement: title.directorStatement ?? "",
    hasPhotosensitivityWarning: title.hasPhotosensitivityWarning,
  };
}

/** The first code in a list that breaks its pattern or repeats an earlier
 *  one, for the `{code}` and `{name}` in the list's error copy. */
export function firstCodeProblemOf(
  codes: readonly string[],
  pattern: RegExp,
): string | null {
  const seenCodes = new Set<string>();
  for (const code of codes) {
    if (!pattern.test(code) || seenCodes.has(code)) return code;
    seenCodes.add(code);
  }
  return null;
}

function codeListErrorOf(
  codes: readonly string[],
  pattern: RegExp,
  max: number,
  invalidKey: string,
): string | undefined {
  if (codes.length > max) return LIST_FULL_KEY;
  if (codes.some((code) => !pattern.test(code))) return invalidKey;
  if (new Set(codes).size !== codes.length) return DUPLICATE_KEY;
  return undefined;
}

function yearErrorOf(year: string, nowYear: number): string | undefined {
  const trimmedYear = year.trim();
  if (trimmedYear === "") return undefined;
  if (!YEAR_DIGITS.test(trimmedYear)) return YEAR_INVALID_KEY;
  const yearNumber = Number(trimmedYear);
  const maxYear = nowYear + CINEMA_LIMITS.yearMaxAheadOfCurrent;
  return yearNumber < CINEMA_LIMITS.yearMin || yearNumber > maxYear
    ? YEAR_INVALID_KEY
    : undefined;
}

function slugErrorOf(slug: string): string | undefined {
  const trimmedSlug = slug.trim();
  if (trimmedSlug === "") return SLUG_REQUIRED_KEY;
  if (trimmedSlug.length > FILM_FORM_MAX.slug) return TOO_LONG_KEY;
  return CINEMA_PATTERNS.slug.test(trimmedSlug) ? undefined : SLUG_INVALID_KEY;
}

/** The contract limits (section 2) checked before a request. */
export function filmFormErrorsOf(
  values: CinemaFilmFormValues,
  nowYear: number,
): CinemaFilmFormErrors {
  const errors: CinemaFilmFormErrors = {};
  const trimmedTitle = values.title.trim();
  if (trimmedTitle === "") errors.title = TITLE_REQUIRED_KEY;
  else if (trimmedTitle.length > FILM_FORM_MAX.title)
    errors.title = TOO_LONG_KEY;
  const slugError = slugErrorOf(values.slug);
  if (slugError) errors.slug = slugError;
  const yearError = yearErrorOf(values.year, nowYear);
  if (yearError) errors.year = yearError;
  const countriesError = codeListErrorOf(
    values.countries,
    CINEMA_PATTERNS.country,
    FILM_FORM_MAX.countries,
    INVALID_REGION_KEY,
  );
  if (countriesError) errors.countries = countriesError;
  const languagesError = codeListErrorOf(
    values.spokenLanguages,
    CINEMA_PATTERNS.spokenLanguage,
    FILM_FORM_MAX.spokenLanguages,
    INVALID_LANGUAGE_KEY,
  );
  if (languagesError) errors.spokenLanguages = languagesError;
  if (values.moods.length > FILM_FORM_MAX.moods) errors.moods = LIST_FULL_KEY;
  if (values.description.length > FILM_FORM_MAX.description)
    errors.description = TOO_LONG_KEY;
  if (values.directorStatement.length > FILM_FORM_MAX.directorStatement)
    errors.directorStatement = TOO_LONG_KEY;
  return errors;
}

function nullableTextOf(text: string): string | null {
  const trimmedText = text.trim();
  return trimmedText === "" ? null : trimmedText;
}

function yearOf(year: string): number | null {
  const trimmedYear = year.trim();
  return trimmedYear === "" ? null : Number(trimmedYear);
}

function isSameList(first: readonly string[], second: readonly string[]) {
  return (
    first.length === second.length &&
    first.every((entry, index) => entry === second[index])
  );
}

/**
 * The PATCH body: only the fields that changed. A cleared nullable field
 * sends `null`. The slug goes only when staff typed a different one; an
 * emptied slug is refused by `filmFormErrorsOf` and never sent.
 */
export function filmFormPatchOf(
  initial: CinemaFilmFormValues,
  values: CinemaFilmFormValues,
): UpdateCinemaTitleBody {
  const patch: UpdateCinemaTitleBody = {};
  if (values.kind !== initial.kind) patch.kind = values.kind;
  const trimmedTitle = values.title.trim();
  if (trimmedTitle !== initial.title.trim()) patch.title = trimmedTitle;
  const trimmedSlug = values.slug.trim();
  if (trimmedSlug !== "" && trimmedSlug !== initial.slug)
    patch.slug = trimmedSlug;
  if (values.format !== initial.format)
    patch.format = values.format === "" ? null : values.format;
  const year = yearOf(values.year);
  if (year !== yearOf(initial.year)) patch.year = year;
  if (!isSameList(values.countries, initial.countries))
    patch.countries = [...values.countries];
  if (!isSameList(values.spokenLanguages, initial.spokenLanguages))
    patch.spokenLanguages = [...values.spokenLanguages];
  if (!isSameList(values.moods, initial.moods)) patch.moods = [...values.moods];
  const description = nullableTextOf(values.description);
  if (description !== nullableTextOf(initial.description))
    patch.description = description;
  const directorStatement = nullableTextOf(values.directorStatement);
  if (directorStatement !== nullableTextOf(initial.directorStatement))
    patch.directorStatement = directorStatement;
  if (values.hasPhotosensitivityWarning !== initial.hasPhotosensitivityWarning)
    patch.hasPhotosensitivityWarning = values.hasPhotosensitivityWarning;
  return patch;
}

export function hasFilmFormErrors(errors: CinemaFilmFormErrors): boolean {
  return Object.keys(errors).length > 0;
}

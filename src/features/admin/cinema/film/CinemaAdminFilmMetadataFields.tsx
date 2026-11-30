import { useId } from "react";
import {
  ChipSelect,
  Collapse,
  FormField,
} from "../../../../shared/components/ui";
import { intlLocale } from "../../../../shared/i18n/locale";
import { useTranslation } from "../../../../shared/i18n/useTranslation";
import {
  CINEMA_FORMATS,
  CINEMA_LIMITS,
  CINEMA_MOODS,
  CINEMA_PATTERNS,
  CINEMA_TITLE_KINDS,
  type CinemaMood,
} from "../../../cinema/api/cinema.types";
import { AdminCheckLine, AdminSeg } from "../../ui";
import {
  CINEMA_FORMAT_LABEL_KEY,
  CINEMA_MOOD_LABEL_KEY,
  CINEMA_TITLE_KIND_LABEL_KEY,
} from "../cinemaAdmin.model";
import { CinemaAdminCodeListField } from "./CinemaAdminCodeListField";
import {
  codeDisplayNameOf,
  FILM_FORM_MAX,
  firstCodeProblemOf,
  type CinemaFilmFormErrors,
  type CinemaFilmFormValues,
} from "./cinemaAdminFilmForm";
import styles from "./CinemaAdminFilmEditor.module.css";

type FieldName = keyof CinemaFilmFormValues;
export type FilmFieldChange = <Field extends FieldName>(
  field: Field,
  value: CinemaFilmFormValues[Field],
) => void;

/** A field's error, folded open under it. */
function FieldError({ id, text }: { id: string; text: string | null }) {
  return (
    <Collapse isOpen={text !== null}>
      <p id={id} className={styles.fieldError} role="alert">
        {text}
      </p>
    </Collapse>
  );
}

interface FieldErrorHelpers {
  errorIdOf: (field: FieldName) => string;
  errorTextOf: (field: FieldName) => string | null;
  describedBy: (field: FieldName) => string | undefined;
  isInvalid: (field: FieldName) => true | undefined;
}

/** Each field's error in words, with the ids that tie it to its control. */
function useFieldErrors(
  values: CinemaFilmFormValues,
  errors: CinemaFilmFormErrors,
  slugServerError: string | null,
  nowYear: number,
): FieldErrorHelpers {
  const { t, language } = useTranslation();
  const locale = intlLocale(language);
  const errorIdPrefix = useId();
  const errorIdOf = (field: FieldName) => `${errorIdPrefix}-${field}`;
  const listProblem = (field: "countries" | "spokenLanguages") =>
    firstCodeProblemOf(
      values[field],
      field === "countries"
        ? CINEMA_PATTERNS.country
        : CINEMA_PATTERNS.spokenLanguage,
    ) ?? "";
  const errorTextOf = (field: FieldName): string | null => {
    const errorKey = errors[field];
    if (field === "slug" && !errorKey && slugServerError)
      return slugServerError;
    if (!errorKey) return null;
    const max =
      field in FILM_FORM_MAX
        ? FILM_FORM_MAX[field as keyof typeof FILM_FORM_MAX]
        : undefined;
    const isCodeList = field === "countries" || field === "spokenLanguages";
    const code = isCodeList ? listProblem(field) : "";
    const name = isCodeList
      ? codeDisplayNameOf(
          code,
          field === "countries" ? "region" : "language",
          locale,
        )
      : "";
    const maxYear = nowYear + CINEMA_LIMITS.yearMaxAheadOfCurrent;
    return t(errorKey, { max, maxYear, code, name });
  };
  const describedBy = (field: FieldName) =>
    errorTextOf(field) !== null ? errorIdOf(field) : undefined;
  const isInvalid = (field: FieldName) =>
    errorTextOf(field) !== null ? true : undefined;
  return { errorIdOf, errorTextOf, describedBy, isInvalid };
}

/** Countries, spoken languages and moods. */
function FilmListFields({
  values,
  onChange,
  fieldErrors,
}: {
  values: CinemaFilmFormValues;
  onChange: FilmFieldChange;
  fieldErrors: FieldErrorHelpers;
}) {
  const { t } = useTranslation();
  const moodsLabelId = useId();
  const { errorIdOf, errorTextOf, describedBy, isInvalid } = fieldErrors;
  return (
    <>
      <CinemaAdminCodeListField
        label={t("admin:cinema.metadata.countries")}
        mode="region"
        values={values.countries}
        max={FILM_FORM_MAX.countries}
        onChange={(countries) => onChange("countries", countries)}
        isInvalid={isInvalid("countries")}
        errorId={describedBy("countries")}
      />
      <FieldError id={errorIdOf("countries")} text={errorTextOf("countries")} />
      <CinemaAdminCodeListField
        label={t("admin:cinema.metadata.spokenLanguages")}
        mode="language"
        values={values.spokenLanguages}
        max={FILM_FORM_MAX.spokenLanguages}
        onChange={(languages) => onChange("spokenLanguages", languages)}
        isInvalid={isInvalid("spokenLanguages")}
        errorId={describedBy("spokenLanguages")}
      />
      <FieldError
        id={errorIdOf("spokenLanguages")}
        text={errorTextOf("spokenLanguages")}
      />
      <span id={moodsLabelId} className={styles.fieldLabel}>
        {t("admin:cinema.metadata.moods")}
      </span>
      <ChipSelect
        labelledBy={moodsLabelId}
        maxSelected={FILM_FORM_MAX.moods}
        options={CINEMA_MOODS.map((mood) => ({
          value: mood,
          label: t(CINEMA_MOOD_LABEL_KEY[mood]),
        }))}
        selected={new Set<string>(values.moods)}
        onToggle={(value) => {
          const mood = CINEMA_MOODS.find((entry) => entry === value);
          if (!mood) return;
          onChange("moods", toggledMoods(values.moods, mood));
        }}
      />
      <p className={styles.fieldHint}>{t("admin:cinema.metadata.moodsHint")}</p>
      <FieldError id={errorIdOf("moods")} text={errorTextOf("moods")} />
    </>
  );
}

/**
 * The film's details: kind, title, address, format, year, countries, spoken
 * languages, moods, synopsis, director's statement and the photosensitivity
 * flag. Each error names its cause under its own field.
 */
export function CinemaAdminFilmMetadataFields({
  values,
  errors,
  slugServerError,
  nowYear,
  onChange,
}: {
  values: CinemaFilmFormValues;
  errors: CinemaFilmFormErrors;
  /** The server's refusal of the address (`cinema_slug_taken`), already in words. */
  slugServerError: string | null;
  nowYear: number;
  onChange: FilmFieldChange;
}) {
  const { t } = useTranslation();
  const kindLabelId = useId();
  const fieldErrors = useFieldErrors(values, errors, slugServerError, nowYear);
  const { errorIdOf, errorTextOf, describedBy, isInvalid } = fieldErrors;

  return (
    <div className={styles.fields}>
      <span id={kindLabelId} className={styles.fieldLabel}>
        {t("admin:cinema.metadata.kind")}
      </span>
      <AdminSeg
        ariaLabelledby={kindLabelId}
        value={values.kind}
        options={CINEMA_TITLE_KINDS.map((kind) => ({
          value: kind,
          label: t(CINEMA_TITLE_KIND_LABEL_KEY[kind]),
        }))}
        onChange={(kind) =>
          onChange("kind", kind === "short" ? "short" : "film")
        }
      />
      <FormField label={t("admin:cinema.metadata.title")} required>
        <input
          type="text"
          value={values.title}
          aria-invalid={isInvalid("title")}
          aria-describedby={describedBy("title")}
          onChange={(event) => onChange("title", event.target.value)}
        />
      </FormField>
      <FieldError id={errorIdOf("title")} text={errorTextOf("title")} />
      <FormField
        label={t("admin:cinema.metadata.slug")}
        helper={t("admin:cinema.metadata.slugHint")}
      >
        <input
          type="text"
          value={values.slug}
          autoComplete="off"
          spellCheck={false}
          aria-invalid={isInvalid("slug")}
          aria-describedby={describedBy("slug")}
          onChange={(event) => onChange("slug", event.target.value)}
        />
      </FormField>
      <FieldError id={errorIdOf("slug")} text={errorTextOf("slug")} />
      <div className={styles.fieldPair}>
        <FormField label={t("admin:cinema.metadata.format")}>
          <select
            value={values.format}
            onChange={(event) => {
              const format = CINEMA_FORMATS.find(
                (entry) => entry === event.target.value,
              );
              onChange("format", format ?? "");
            }}
          >
            <option value="">{t("admin:cinema.metadata.formatNone")}</option>
            {CINEMA_FORMATS.map((format) => (
              <option key={format} value={format}>
                {t(CINEMA_FORMAT_LABEL_KEY[format])}
              </option>
            ))}
          </select>
        </FormField>
        <FormField label={t("admin:cinema.metadata.year")}>
          <input
            type="text"
            inputMode="numeric"
            value={values.year}
            maxLength={4}
            aria-invalid={isInvalid("year")}
            aria-describedby={describedBy("year")}
            onChange={(event) => onChange("year", event.target.value)}
          />
        </FormField>
      </div>
      <FieldError id={errorIdOf("year")} text={errorTextOf("year")} />
      <FilmListFields
        values={values}
        onChange={onChange}
        fieldErrors={fieldErrors}
      />
      <FormField label={t("admin:cinema.metadata.description")}>
        <textarea
          rows={6}
          value={values.description}
          aria-invalid={isInvalid("description")}
          aria-describedby={describedBy("description")}
          onChange={(event) => onChange("description", event.target.value)}
        />
      </FormField>
      <FieldError
        id={errorIdOf("description")}
        text={errorTextOf("description")}
      />
      <FormField label={t("admin:cinema.metadata.directorStatement")}>
        <textarea
          rows={5}
          value={values.directorStatement}
          aria-invalid={isInvalid("directorStatement")}
          aria-describedby={describedBy("directorStatement")}
          onChange={(event) =>
            onChange("directorStatement", event.target.value)
          }
        />
      </FormField>
      <FieldError
        id={errorIdOf("directorStatement")}
        text={errorTextOf("directorStatement")}
      />
      <AdminCheckLine
        checked={values.hasPhotosensitivityWarning}
        onChange={(isChecked) =>
          onChange("hasPhotosensitivityWarning", isChecked)
        }
        title={t("admin:cinema.metadata.photosensitivity")}
      />
    </div>
  );
}

function toggledMoods(moods: CinemaMood[], mood: CinemaMood): CinemaMood[] {
  return moods.includes(mood)
    ? moods.filter((entry) => entry !== mood)
    : [...moods, mood];
}

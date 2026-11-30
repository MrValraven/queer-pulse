import { FormField, Select } from "../../../../shared/components/ui";
import { Translation } from "../../../../shared/i18n/Translation";
import { useTranslation } from "../../../../shared/i18n/useTranslation";
import { ImageUploadField } from "../../../subprofiles/ImageUploadField";
import { useSubprofiles } from "../../../subprofiles/api/useSubprofiles";
import {
  CINEMA_LIMITS,
  CINEMA_UPLOAD_KIND,
  isCinemaSubmissionPersonaKind,
} from "../../api/cinema.types";
import type { CinemaFormat } from "../../api/cinema.types";
import { FbHead, FieldLabel, RadioGrid } from "../../CinemaSubmitParts";
import { ContentNotesBuilder } from "../../CinemaSubmitWidgets";
import styles from "../../CinemaSubmitPage.module.css";
import { LiveSubmitPersonaCreate } from "./LiveSubmitPersonaCreate";
import {
  LIVE_COUNTRY_OPTIONS,
  LIVE_FORMAT_OPTIONS,
  LIVE_LANGUAGE_OPTIONS,
  MAX_CONTENT_NOTES,
} from "./liveSubmit.data";
import {
  liveCountryLabel,
  liveLanguageLabel,
  type LiveSubmitForm,
} from "./liveSubmitForm";
import {
  fieldErrorKey,
  LIVE_SUBMIT_FIELD_IDS,
  type LiveSubmitBlockedField,
} from "./useBlockedField";

/** The "No persona" answer in the persona picker. */
const NO_PERSONA = "";

interface LiveSubmitStepProps {
  form: LiveSubmitForm;
  /** The blocker on show, or null; its field shows the error inline. */
  blockerKey: string | null;
}

/** The translated inline error for a field the shown blocker names. */
function useFieldError(blockerKey: string | null) {
  const { t } = useTranslation();
  return (...fields: LiveSubmitBlockedField[]): string | undefined => {
    const errorKey = fieldErrorKey(blockerKey, ...fields);
    return errorKey ? t(errorKey) : undefined;
  };
}

/** Step 1: the film. Identifying details first, then the story fields. */
export function LiveSubmitStepFilm({ form, blockerKey }: LiveSubmitStepProps) {
  const { t } = useTranslation();
  return (
    <div className={styles.formBlock}>
      <FbHead
        num={1}
        heading={
          <Translation
            i18nKey="cinema:submit.form.step1.heading"
            components={{ em: <em /> }}
          />
        }
        sub={t("cinema:live.submit.step.film.sub")}
      />
      <LiveFilmDetailsFields form={form} blockerKey={blockerKey} />
      <LiveFilmStoryFields form={form} blockerKey={blockerKey} />
    </div>
  );
}

/** Persona, title, original title, director, year, runtime, country,
 * language and format. */
function LiveFilmDetailsFields({ form, blockerKey }: LiveSubmitStepProps) {
  const { t, language } = useTranslation();
  const errorFor = useFieldError(blockerKey);
  const { draft, set } = form;
  const personas = useSubprofiles();
  // Only film and video personas can be credited on a film.
  const filmPersonas = (personas.data ?? []).filter((persona) =>
    isCinemaSubmissionPersonaKind(persona.kind),
  );
  const personaOptions = [
    { value: NO_PERSONA, label: t("cinema:live.submit.field.persona.none") },
    ...filmPersonas.map((persona) => ({
      value: persona.id,
      label: persona.displayName,
    })),
  ];
  return (
    <>
      <FormField label={t("cinema:live.submit.field.persona.label")}>
        <Select
          value={draft.personaId ?? NO_PERSONA}
          onChange={(value) => set("personaId", value ? value : null)}
          options={personaOptions}
          loading={personas.isPending}
        />
      </FormField>
      <LiveSubmitPersonaCreate
        onCreated={(personaId) => set("personaId", personaId)}
      />
      <FormField
        label={t("cinema:submit.form.step1.title.label")}
        required
        error={errorFor("title")}
      >
        <input
          id={LIVE_SUBMIT_FIELD_IDS.title}
          type="text"
          maxLength={CINEMA_LIMITS.submissionTitleMax}
          placeholder={t("cinema:submit.form.step1.title.placeholder")}
          value={draft.title}
          onChange={(event) => set("title", event.target.value)}
        />
      </FormField>
      <div className={styles.fieldRow}>
        <FormField
          label={
            <FieldLabel opt={t("cinema:submit.form.step1.originalTitle.opt")}>
              {t("cinema:submit.form.step1.originalTitle.label")}
            </FieldLabel>
          }
        >
          <input
            type="text"
            maxLength={CINEMA_LIMITS.submissionOriginalTitleMax}
            placeholder={t(
              "cinema:submit.form.step1.originalTitle.placeholder",
            )}
            value={draft.originalTitle}
            onChange={(event) => set("originalTitle", event.target.value)}
          />
        </FormField>
        <FormField
          label={t("cinema:live.submit.field.directorName.label")}
          required
          error={errorFor("directorName")}
        >
          <input
            id={LIVE_SUBMIT_FIELD_IDS.directorName}
            type="text"
            maxLength={CINEMA_LIMITS.submissionDirectorNameMax}
            placeholder={t("cinema:live.submit.field.directorName.placeholder")}
            value={draft.directorName}
            onChange={(event) => set("directorName", event.target.value)}
          />
        </FormField>
      </div>
      <div className={styles.fieldRow}>
        <FormField
          label={t("cinema:submit.form.step1.year.label")}
          error={errorFor("year")}
        >
          <input
            id={LIVE_SUBMIT_FIELD_IDS.year}
            type="text"
            inputMode="numeric"
            maxLength={4}
            value={draft.year}
            onChange={(event) => set("year", event.target.value)}
          />
        </FormField>
        <FormField
          label={t("cinema:submit.form.step1.runtime.label")}
          required
          error={errorFor("runtime")}
        >
          <input
            id={LIVE_SUBMIT_FIELD_IDS.runtime}
            type="text"
            inputMode="numeric"
            maxLength={3}
            value={draft.runtimeMinutes}
            onChange={(event) => set("runtimeMinutes", event.target.value)}
          />
        </FormField>
      </div>
      <div className={styles.fieldRow}>
        <FormField label={t("cinema:submit.form.step1.country.label")}>
          <Select
            value={draft.country}
            onChange={(value) => set("country", value ?? draft.country)}
            options={LIVE_COUNTRY_OPTIONS.map((option) => ({
              value: option.value,
              label: liveCountryLabel(option.value, language, t),
            }))}
          />
        </FormField>
        <FormField label={t("cinema:submit.form.step1.language.label")}>
          <Select
            value={draft.language}
            onChange={(value) => set("language", value ?? draft.language)}
            options={LIVE_LANGUAGE_OPTIONS.map((option) => ({
              value: option.value,
              label: liveLanguageLabel(option.value, language, t),
            }))}
          />
        </FormField>
      </div>
      <FormField
        label={t("cinema:submit.form.step1.format.label")}
        required
        error={errorFor("format")}
      >
        {/* The fragment keeps FormField from wiring aria-required onto the
            plain wrapper; useBlockedField marks the radio group itself. */}
        <>
          <div id={LIVE_SUBMIT_FIELD_IDS.format}>
            <RadioGrid
              options={LIVE_FORMAT_OPTIONS}
              value={draft.format}
              onChange={(format) => set("format", format as CinemaFormat)}
              ariaLabel={t("cinema:submit.form.step1.format.ariaLabel")}
            />
          </div>
        </>
      </FormField>
    </>
  );
}

/** Synopsis, statement, content notes, poster, screener link and notes for
 * our team. */
function LiveFilmStoryFields({ form, blockerKey }: LiveSubmitStepProps) {
  const { t } = useTranslation();
  const errorFor = useFieldError(blockerKey);
  const { draft, set, setNote, addNote, removeNote } = form;
  const optionalLabel = t("cinema:submit.form.step2.notes.opt");
  return (
    <>
      <FormField
        label={
          <FieldLabel why={t("cinema:live.submit.synopsisWhy")}>
            {t("cinema:submit.form.step1.synopsis.label")}
          </FieldLabel>
        }
        required
        error={errorFor("synopsis")}
      >
        <textarea
          id={LIVE_SUBMIT_FIELD_IDS.synopsis}
          rows={5}
          maxLength={CINEMA_LIMITS.submissionSynopsisMax}
          placeholder={t("cinema:submit.form.step1.synopsis.placeholder")}
          value={draft.synopsis}
          onChange={(event) => set("synopsis", event.target.value)}
        />
      </FormField>
      <FormField
        label={
          <FieldLabel
            opt={optionalLabel}
            why={t("cinema:live.submit.statementWhy")}
          >
            {t("cinema:submit.form.step1.statement.label")}
          </FieldLabel>
        }
      >
        <textarea
          rows={4}
          maxLength={CINEMA_LIMITS.submissionStatementMax}
          placeholder={t("cinema:submit.form.step1.statement.placeholder")}
          value={draft.statement}
          onChange={(event) => set("statement", event.target.value)}
        />
      </FormField>
      <FormField
        label={
          <FieldLabel why={t("cinema:submit.form.step1.contentNotes.why")}>
            {t("cinema:submit.form.step1.contentNotes.label")}
          </FieldLabel>
        }
        error={errorFor("noteTopic", "noteTimecode")}
      >
        <div id={LIVE_SUBMIT_FIELD_IDS.noteTopic}>
          <ContentNotesBuilder
            notes={draft.contentNotes}
            onChange={setNote}
            onAdd={addNote}
            onRemove={removeNote}
            maxNotes={MAX_CONTENT_NOTES}
          />
        </div>
      </FormField>
      <FormField
        label={
          <FieldLabel
            opt={optionalLabel}
            why={t("cinema:submit.form.step1.poster.why")}
          >
            {t("cinema:submit.form.step1.poster.label")}
          </FieldLabel>
        }
      >
        <ImageUploadField
          kind={CINEMA_UPLOAD_KIND.poster}
          value={draft.posterKey ?? ""}
          onChange={(key) => set("posterKey", key ? key : null)}
          isPosterAware
          buttonClassName={styles.uploadButtonHit}
        />
      </FormField>
      <FormField
        label={t("cinema:submit.form.step1.screener.label")}
        required
        error={errorFor("screener")}
      >
        <input
          id={LIVE_SUBMIT_FIELD_IDS.screener}
          type="url"
          inputMode="url"
          maxLength={CINEMA_LIMITS.submissionScreenerUrlMax}
          placeholder={t("cinema:submit.form.step1.screener.placeholder")}
          value={draft.screenerUrl}
          onChange={(event) => set("screenerUrl", event.target.value)}
        />
      </FormField>
      <FormField
        label={
          <FieldLabel opt={optionalLabel}>
            {t("cinema:live.submit.field.notesForTeam.label")}
          </FieldLabel>
        }
      >
        <textarea
          rows={3}
          maxLength={CINEMA_LIMITS.submissionNotesMax}
          placeholder={t("cinema:live.submit.field.notesForTeam.placeholder")}
          value={draft.notesForTeam}
          onChange={(event) => set("notesForTeam", event.target.value)}
        />
      </FormField>
    </>
  );
}

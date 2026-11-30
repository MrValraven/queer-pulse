import { useRef, type FormEvent } from "react";
import {
  Button,
  Collapse,
  FormField,
  Select,
} from "../../../shared/components/ui";
import { useCommunityCopy } from "../../communities/useCommunityCopy";
import {
  ACCESS_OPTIONS,
  MAX_NOW_READING_LENGTH,
} from "../../communities/startCommunity/startCommunity.data";
import { StartBookClubPlaceFields } from "./StartBookClubPlaceFields";
import { StartBookClubMoreFields } from "./StartBookClubMoreFields";
import { useStartBookClubForm } from "./useStartBookClubForm";
import styles from "./StartBookClub.module.css";

/** The whole "Start a book club" form: name, book, where, who can join, the
 *  optional extras, and the submit. A missing answer shows only once the
 *  member has tried to send the form. */
export function StartBookClubForm() {
  const { t } = useCommunityCopy();
  const form = useStartBookClubForm();
  const { draft, set, missing, hasTriedSubmit, isSubmitting } = form;
  const nameInputRef = useRef<HTMLInputElement>(null);
  const bookInputRef = useRef<HTMLInputElement>(null);

  const nameError =
    hasTriedSubmit && missing.includes("name")
      ? t("communities:bookClub.start.missing.name")
      : null;
  const accessOptions = ACCESS_OPTIONS.map((accessOption) => ({
    value: accessOption.tier,
    label: t(`communities:bookClub.start.access.${accessOption.tier}`),
  }));

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    form.submit();
    // The first missing answer takes focus, so its error is read out there.
    if (missing[0] === "name") nameInputRef.current?.focus();
    else if (missing[0] === "book") bookInputRef.current?.focus();
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate>
      <Collapse isOpen={form.isDraftRestored}>
        <div className={styles.restored}>
          <p className={styles.restoredText}>
            {t("communities:bookClub.start.draftRestored")}
          </p>
          <Button
            type="button"
            variant="ghost"
            size="sm"
            className={styles.restoredButton}
            onClick={form.clearDraft}
          >
            {t("communities:bookClub.start.clearDraft")}
          </Button>
        </div>
      </Collapse>

      <FormField
        label={t("communities:bookClub.start.field.name")}
        required
        error={nameError}
      >
        <input
          ref={nameInputRef}
          type="text"
          enterKeyHint="next"
          maxLength={80}
          placeholder={t("communities:bookClub.start.field.namePlaceholder")}
          value={draft.name}
          onChange={(event) => set({ name: event.target.value })}
        />
      </FormField>

      <FormField
        label={t("communities:bookClub.start.field.book")}
        required
        helper={t("communities:bookClub.start.field.bookHint")}
        error={form.bookError}
      >
        <input
          ref={bookInputRef}
          type="text"
          enterKeyHint="next"
          maxLength={MAX_NOW_READING_LENGTH}
          placeholder={t("communities:bookClub.start.field.bookPlaceholder")}
          value={draft.book}
          onChange={(event) => set({ book: event.target.value })}
        />
      </FormField>

      <StartBookClubPlaceFields draft={draft} onChange={set} />

      <FormField label={t("communities:bookClub.start.field.access")}>
        <Select
          options={accessOptions}
          value={draft.accessTier}
          searchable={false}
          onChange={(value) => {
            const pickedOption = ACCESS_OPTIONS.find(
              (accessOption) => accessOption.tier === value,
            );
            if (pickedOption) set({ accessTier: pickedOption.tier });
          }}
        />
      </FormField>

      <StartBookClubMoreFields
        draft={draft}
        onChange={set}
        handleError={form.handleError}
      />

      <Button
        type="submit"
        variant="primary"
        className={styles.submit}
        disabled={isSubmitting}
        aria-busy={isSubmitting}
      >
        {isSubmitting
          ? t("communities:bookClub.start.submitting")
          : t("communities:bookClub.start.submit")}
      </Button>
    </form>
  );
}

import { useEffect, useMemo, useRef, useState } from "react";
import { Button, Collapse } from "../../../../shared/components/ui";
import { useUnsavedChangesGuard } from "../../../../shared/hooks/useUnsavedChangesGuard";
import { useTranslation } from "../../../../shared/i18n/useTranslation";
import type { AdminCinemaTitle } from "../../../cinema/api/cinema.types";
import { cinemaErrorCodeOf } from "../../../cinema/cinemaErrors.data";
import { AdminPanel } from "../../ui";
import { cinemaFailureLine } from "../cinemaAdmin.model";
import { useUpdateCinemaAdminTitle } from "../hooks/useCinemaAdminTitleMutations";
import {
  CinemaAdminFilmMetadataFields,
  type FilmFieldChange,
} from "./CinemaAdminFilmMetadataFields";
import {
  filmFormErrorsOf,
  filmFormPatchOf,
  filmFormValuesOf,
  hasFilmFormErrors,
  type CinemaFilmFormValues,
} from "./cinemaAdminFilmForm";
import styles from "./CinemaAdminFilmEditor.module.css";

/**
 * The details form. Save stays off until something changed; a save with a
 * wrong field, or one the server refuses, moves focus to the first field that
 * names a problem. Leaving with unsaved changes asks first. A taken address lands on
 * the address field, any other refusal names its cause beside Save.
 */
export function CinemaAdminFilmMetadataForm({
  title,
}: {
  title: AdminCinemaTitle;
}) {
  const { t } = useTranslation();
  const update = useUpdateCinemaAdminTitle(title.id);
  const initial = useMemo(() => filmFormValuesOf(title), [title]);
  const [values, setValues] = useState<CinemaFilmFormValues>(initial);
  const [isSavedShown, setIsSavedShown] = useState(false);
  const nowYear = new Date().getFullYear();

  const errors = filmFormErrorsOf(values, nowYear);
  const patch = filmFormPatchOf(initial, values);
  const isDirty = Object.keys(patch).length > 0;
  const isSlugTaken = cinemaErrorCodeOf(update.error) === "cinema_slug_taken";
  const failureLine = isSlugTaken
    ? null
    : cinemaFailureLine(t, "admin:cinema.metadata.saveFailed", update.error);
  // Save stays pressable while a field is wrong, so a press (or Enter) takes
  // staff straight to the first field that needs them.
  const isSaveDisabled = !isDirty || update.isPending;
  const formRef = useRef<HTMLFormElement>(null);
  const [focusRequest, setFocusRequest] = useState(0);

  useEffect(() => {
    if (focusRequest === 0) return;
    formRef.current
      ?.querySelector<HTMLElement>('[aria-invalid="true"]')
      ?.focus();
  }, [focusRequest]);

  useUnsavedChangesGuard({
    active: isDirty,
    confirmMessage: t("admin:cinema.metadata.leaveGuard"),
  });

  const handleChange: FilmFieldChange = (field, value) => {
    setValues((current) => ({ ...current, [field]: value }));
    setIsSavedShown(false);
    if (update.error) update.reset();
  };

  const requestFocusOnFirstInvalid = () =>
    setFocusRequest((request) => request + 1);

  function save() {
    if (isSaveDisabled) return;
    if (hasFilmFormErrors(errors)) {
      requestFocusOnFirstInvalid();
      return;
    }
    update.mutate(patch, {
      onSuccess: (saved) => {
        setValues(filmFormValuesOf(saved));
        setIsSavedShown(true);
      },
      onError: requestFocusOnFirstInvalid,
    });
  }

  return (
    <AdminPanel title={t("admin:cinema.metadata.heading")}>
      <form
        ref={formRef}
        className={styles.form}
        noValidate
        onSubmit={(event) => {
          event.preventDefault();
          save();
        }}
      >
        <CinemaAdminFilmMetadataFields
          values={values}
          errors={errors}
          slugServerError={isSlugTaken ? t("cinema:errors.slugTaken") : null}
          nowYear={nowYear}
          onChange={handleChange}
        />
        <div className={styles.formFooter}>
          <Button type="submit" variant="primary" disabled={isSaveDisabled}>
            {t("admin:cinema.metadata.saveCta")}
          </Button>
          <Collapse isOpen={isSavedShown && !isDirty}>
            <p className={styles.statusNote} role="status">
              {t("admin:cinema.metadata.saved")}
            </p>
          </Collapse>
        </div>
        <Collapse isOpen={failureLine !== null}>
          <p className={styles.fieldError} role="alert">
            {failureLine}
          </p>
        </Collapse>
      </form>
    </AdminPanel>
  );
}

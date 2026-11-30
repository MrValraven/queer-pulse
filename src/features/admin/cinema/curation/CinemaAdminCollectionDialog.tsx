import { useId, useState } from "react";
import { Button, Collapse, Modal } from "../../../../shared/components/ui";
import { useTranslation } from "../../../../shared/i18n/useTranslation";
import {
  CINEMA_LIMITS,
  type AdminCinemaCollection,
} from "../../../cinema/api/cinema.types";
import { AdminToggle } from "../../ui";
import { cinemaFailureLine } from "../cinemaAdmin.model";
import { useCreateCinemaAdminCollection } from "../hooks/useCinemaAdminCollectionMutations";
import css from "./CinemaAdminCuration.module.css";

export interface CollectionFieldValues {
  title: string;
  slug: string;
  tagline: string;
  isShortsShelf: boolean;
}

/** The fields a collection is created and edited with: title, address,
 *  tagline and the Made here shelf switch. A missing title folds its line
 *  open under the field. */
export function CinemaAdminCollectionFields({
  values,
  isTitleMissing,
  onChange,
}: {
  values: CollectionFieldValues;
  isTitleMissing: boolean;
  onChange: (patch: Partial<CollectionFieldValues>) => void;
}) {
  const { t } = useTranslation();
  const titleId = useId();
  const slugId = useId();
  const taglineId = useId();
  return (
    <>
      <label htmlFor={titleId} className={css.fieldLabel}>
        {t("admin:cinema.collections.titleLabel")}
      </label>
      <input
        id={titleId}
        type="text"
        className={css.textInput}
        value={values.title}
        maxLength={CINEMA_LIMITS.collectionTitleMax}
        aria-invalid={isTitleMissing ? true : undefined}
        onChange={(event) => onChange({ title: event.target.value })}
      />
      <Collapse isOpen={isTitleMissing}>
        <p className={css.error} role="alert">
          {t("admin:cinema.collections.titleRequired")}
        </p>
      </Collapse>
      <label htmlFor={taglineId} className={css.fieldLabel}>
        {t("admin:cinema.collections.tagline")}
      </label>
      <input
        id={taglineId}
        type="text"
        className={css.textInput}
        value={values.tagline}
        maxLength={CINEMA_LIMITS.collectionTaglineMax}
        onChange={(event) => onChange({ tagline: event.target.value })}
      />
      <label htmlFor={slugId} className={css.fieldLabel}>
        {t("admin:cinema.collections.slug")}
      </label>
      <input
        id={slugId}
        type="text"
        className={css.textInput}
        value={values.slug}
        maxLength={CINEMA_LIMITS.slugMax}
        onChange={(event) => onChange({ slug: event.target.value })}
      />
      <div className={css.toggleLine}>
        <AdminToggle
          checked={values.isShortsShelf}
          onChange={(isShortsShelf) => onChange({ isShortsShelf })}
          inlineLabel={t("admin:cinema.collections.shortsShelfToggle")}
        />
      </div>
    </>
  );
}

/** Add a collection: a draft in the last position. Once it exists the
 *  caller opens its sheet to add curators and films. */
export function CinemaAdminCollectionDialog({
  onClose,
  onCreated,
}: {
  onClose: () => void;
  onCreated: (collection: AdminCinemaCollection) => void;
}) {
  const { t } = useTranslation();
  const create = useCreateCinemaAdminCollection();
  const [values, setValues] = useState<CollectionFieldValues>({
    title: "",
    slug: "",
    tagline: "",
    isShortsShelf: false,
  });
  const [isTitleMissing, setIsTitleMissing] = useState(false);

  function submit() {
    if (create.isPending) return;
    const title = values.title.trim();
    const slug = values.slug.trim();
    const tagline = values.tagline.trim();
    setIsTitleMissing(title === "");
    if (title === "") return;
    create.mutate(
      {
        title,
        isShortsShelf: values.isShortsShelf,
        ...(slug ? { slug } : {}),
        ...(tagline ? { tagline } : {}),
      },
      {
        onSuccess: (collection) => {
          onCreated(collection);
          onClose();
        },
      },
    );
  }

  return (
    <Modal
      title={t("admin:cinema.collections.dialogTitle")}
      onClose={onClose}
      footer={
        <>
          <Button variant="ghost" onClick={onClose}>
            {t("admin:common.cancel")}
          </Button>
          <Button
            variant="primary"
            aria-disabled={create.isPending || undefined}
            aria-busy={create.isPending || undefined}
            onClick={submit}
          >
            {t("admin:cinema.collections.saveCta")}
          </Button>
        </>
      }
    >
      <form
        className={css.dialogForm}
        noValidate
        onSubmit={(event) => {
          event.preventDefault();
          submit();
        }}
      >
        <CinemaAdminCollectionFields
          values={values}
          isTitleMissing={isTitleMissing}
          onChange={(patch) =>
            setValues((previous) => ({ ...previous, ...patch }))
          }
        />
        <Collapse isOpen={create.isError}>
          <p className={css.error} role="alert">
            {cinemaFailureLine(
              t,
              "admin:cinema.collections.saveFailed",
              create.error,
            )}
          </p>
        </Collapse>
      </form>
    </Modal>
  );
}

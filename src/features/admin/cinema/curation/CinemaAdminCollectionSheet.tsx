import { useId, useState } from "react";
import {
  Button,
  Collapse,
  ConfirmDialog,
  SideSheet,
} from "../../../../shared/components/ui";
import { useTranslation } from "../../../../shared/i18n/useTranslation";
import {
  CINEMA_LIMITS,
  type AdminCinemaCollection,
  type CinemaCollectionBody,
} from "../../../cinema/api/cinema.types";
import { ImageUploadField } from "../../../subprofiles/ImageUploadField";
import { cinemaFailureLine } from "../cinemaAdmin.model";
import { CinemaAdminStateChip } from "../CinemaAdminStateChip";
import {
  useDeleteCinemaAdminCollection,
  useSetCinemaAdminCollectionPublished,
  useUpdateCinemaAdminCollection,
} from "../hooks/useCinemaAdminCollectionMutations";
import {
  CinemaAdminCollectionFields,
  type CollectionFieldValues,
} from "./CinemaAdminCollectionDialog";
import { CinemaAdminCollectionCurators } from "./CinemaAdminCollectionCurators";
import { CinemaAdminCollectionEntries } from "./CinemaAdminCollectionEntries";
import css from "./CinemaAdminCuration.module.css";

/** The collection's state, Publish or Unpublish, and Delete for a draft. A
 *  refused publish names its cause under the buttons. */
function CollectionStateBar({
  collection,
  onDeleted,
}: {
  collection: AdminCinemaCollection;
  onDeleted: () => void;
}) {
  const { t } = useTranslation();
  const setPublished = useSetCinemaAdminCollectionPublished();
  const remove = useDeleteCinemaAdminCollection();
  const [isConfirming, setIsConfirming] = useState(false);
  const isPublished = collection.status === "published";
  const isBusy = setPublished.isPending || remove.isPending;
  const failure =
    cinemaFailureLine(
      t,
      "admin:cinema.collections.publishFailed",
      setPublished.error,
    ) ??
    cinemaFailureLine(t, "admin:cinema.collections.deleteFailed", remove.error);

  return (
    <div className={css.section}>
      <div className={css.publishBar}>
        <CinemaAdminStateChip state={collection.status} />
        <Button
          variant={isPublished ? "ghost" : "primary"}
          size="sm"
          aria-disabled={isBusy || undefined}
          aria-busy={setPublished.isPending || undefined}
          onClick={() => {
            if (isBusy) return;
            remove.reset();
            setPublished.mutate({
              collectionId: collection.id,
              isPublished: !isPublished,
            });
          }}
        >
          {t(
            isPublished
              ? "admin:cinema.collections.unpublishCta"
              : "admin:cinema.collections.publishCta",
          )}
        </Button>
        <Collapse isOpen={!isPublished}>
          <Button
            variant="ghost"
            size="sm"
            aria-disabled={isBusy || undefined}
            onClick={() => setIsConfirming(true)}
          >
            {t("admin:cinema.collections.deleteCta")}
          </Button>
        </Collapse>
      </div>
      <Collapse isOpen={failure !== null}>
        <p className={css.error} role="alert">
          {failure}
        </p>
      </Collapse>
      <ConfirmDialog
        open={isConfirming}
        tone="destructive"
        title={t("admin:cinema.collections.deleteTitle", {
          name: collection.title,
        })}
        description={t("admin:cinema.collections.deleteBody")}
        confirmLabel={t("admin:cinema.collections.deleteCta")}
        loading={remove.isPending}
        onClose={() => setIsConfirming(false)}
        onConfirm={() => {
          setPublished.reset();
          remove.mutate(
            { collectionId: collection.id },
            {
              onSuccess: onDeleted,
              onSettled: () => setIsConfirming(false),
            },
          );
        }}
      />
    </div>
  );
}

/** Title, tagline, address, essay with its count, cover and the shelf switch,
 *  saved together. */
function CollectionDetailsForm({
  collection,
}: {
  collection: AdminCinemaCollection;
}) {
  const { t } = useTranslation();
  const update = useUpdateCinemaAdminCollection();
  const essayId = useId();
  const essayCountId = useId();
  const [values, setValues] = useState<CollectionFieldValues>({
    title: collection.title,
    slug: collection.slug,
    tagline: collection.tagline ?? "",
    isShortsShelf: collection.isShortsShelf,
  });
  const [essay, setEssay] = useState(collection.essay ?? "");
  /** Undefined keeps the saved cover; null removes it. */
  const [coverKey, setCoverKey] = useState<string | null | undefined>(
    undefined,
  );
  const [isTitleMissing, setIsTitleMissing] = useState(false);

  function submit() {
    if (update.isPending) return;
    const title = values.title.trim();
    setIsTitleMissing(title === "");
    if (title === "") return;
    const slug = values.slug.trim();
    const body: CinemaCollectionBody = {
      title,
      tagline: values.tagline.trim() || null,
      essay: essay.trim() || null,
      isShortsShelf: values.isShortsShelf,
      ...(slug && slug !== collection.slug ? { slug } : {}),
      ...(coverKey === undefined ? {} : { coverImageUrl: coverKey }),
    };
    update.mutate(
      { collectionId: collection.id, body },
      { onSuccess: () => setCoverKey(undefined) },
    );
  }

  return (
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
      <label htmlFor={essayId} className={css.fieldLabel}>
        {t("admin:cinema.collections.essay")}
      </label>
      <textarea
        id={essayId}
        className={css.textarea}
        rows={8}
        value={essay}
        maxLength={CINEMA_LIMITS.collectionEssayMax}
        aria-describedby={essayCountId}
        onChange={(event) => setEssay(event.target.value)}
      />
      <p id={essayCountId} className={css.fieldHint}>
        {t("admin:cinema.collections.essayCount", { count: essay.length })}
      </p>
      <span className={css.fieldLabel}>
        {t("admin:cinema.collections.coverLabel")}
      </span>
      <ImageUploadField
        value={
          coverKey === undefined
            ? (collection.coverImageUrl ?? "")
            : (coverKey ?? "")
        }
        onChange={(key) => setCoverKey(key || null)}
        kind="cinema-poster"
        size={160}
        isPosterAware
      />
      <div className={css.formActions}>
        <Button
          variant="primary"
          aria-disabled={update.isPending || undefined}
          aria-busy={update.isPending || undefined}
          onClick={submit}
        >
          {t("admin:cinema.collections.saveCta")}
        </Button>
      </div>
      <Collapse isOpen={update.isError}>
        <p className={css.error} role="alert">
          {cinemaFailureLine(
            t,
            "admin:cinema.collections.saveFailed",
            update.error,
          )}
        </p>
      </Collapse>
    </form>
  );
}

/** One collection in a side sheet: state and Publish, details, curators and
 *  films. */
export function CinemaAdminCollectionSheet({
  collection,
  onClose,
}: {
  collection: AdminCinemaCollection;
  onClose: () => void;
}) {
  return (
    <SideSheet title={collection.title} onClose={onClose}>
      <div className={css.sheetBody}>
        <CollectionStateBar collection={collection} onDeleted={onClose} />
        <CollectionDetailsForm collection={collection} />
        <CinemaAdminCollectionCurators collection={collection} />
        <CinemaAdminCollectionEntries collection={collection} />
      </div>
    </SideSheet>
  );
}

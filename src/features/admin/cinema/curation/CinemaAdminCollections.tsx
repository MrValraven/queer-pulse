import { useState } from "react";
import { AnimatePresence } from "motion/react";
import { FiFilm } from "react-icons/fi";
import {
  Button,
  Collapse,
  SkeletonBlock,
} from "../../../../shared/components/ui";
import { useTranslation } from "../../../../shared/i18n/useTranslation";
import { movedIds } from "../../studioAdmin.model";
import { AdminEmptyState, AdminNotice, AdminPanel } from "../../ui";
import { cinemaFailureCopyOf, cinemaFailureLine } from "../cinemaAdmin.model";
import { useCinemaAdminCollections } from "../hooks/useCinemaAdminCollections";
import { useReorderCinemaAdminCollections } from "../hooks/useCinemaAdminCollectionMutations";
import { CinemaAdminCollectionDialog } from "./CinemaAdminCollectionDialog";
import { CinemaAdminCollectionRow } from "./CinemaAdminCollectionRow";
import { CinemaAdminCollectionSheet } from "./CinemaAdminCollectionSheet";
import css from "./CinemaAdminCuration.module.css";

/** The Collections tab: every collection by position with Move up and Move
 *  down, "Add collection", and a side sheet to edit one. */
export function CinemaAdminCollections() {
  const { t } = useTranslation();
  const { data, isLoading, isError, error, refetch } =
    useCinemaAdminCollections();
  const reorder = useReorderCinemaAdminCollections();
  const [isAdding, setIsAdding] = useState(false);
  const [sheetCollectionId, setSheetCollectionId] = useState<string | null>(
    null,
  );
  const collections = [...(data ?? [])].sort(
    (left, right) => left.position - right.position,
  );
  const sheetCollection = collections.find(
    (collection) => collection.id === sheetCollectionId,
  );

  function move(collectionId: string, targetIndex: number) {
    const collectionIds = movedIds(
      collections.map((collection) => collection.id),
      collectionId,
      targetIndex,
    );
    if (!collectionIds || reorder.isPending) return;
    reorder.mutate({ collectionIds });
  }

  if (isLoading) return <SkeletonBlock className={css.skeleton} />;
  if (isError && data === undefined) {
    const copy = cinemaFailureCopyOf(error);
    return (
      <AdminNotice
        tone="error"
        action={
          <Button variant="ghost" size="sm" onClick={() => void refetch()}>
            {t("admin:cinema.curation.retryCta")}
          </Button>
        }
      >
        {t(copy.key, copy.values)}
      </AdminNotice>
    );
  }

  return (
    <div className={css.curation}>
      <div className={css.toolbar}>
        <Button variant="primary" onClick={() => setIsAdding(true)}>
          {t("admin:cinema.collections.addCta")}
        </Button>
      </div>
      <Collapse isOpen={reorder.isError}>
        <p className={css.error} role="alert">
          {cinemaFailureLine(
            t,
            "admin:cinema.collections.reorderFailed",
            reorder.error,
          )}
        </p>
      </Collapse>
      <Collapse isOpen={collections.length === 0}>
        <AdminEmptyState
          size="inline"
          icon={FiFilm}
          title={t("admin:cinema.collections.empty")}
        />
      </Collapse>
      <Collapse isOpen={collections.length > 0}>
        <AdminPanel>
          <ol className={css.list}>
            <AnimatePresence initial={false}>
              {collections.map((collection, index) => (
                <CinemaAdminCollectionRow
                  key={collection.id}
                  collection={collection}
                  index={index}
                  count={collections.length}
                  isBusy={reorder.isPending}
                  onMove={(targetIndex) => move(collection.id, targetIndex)}
                  onEdit={() => setSheetCollectionId(collection.id)}
                />
              ))}
            </AnimatePresence>
          </ol>
        </AdminPanel>
      </Collapse>
      <AnimatePresence>
        {isAdding && (
          <CinemaAdminCollectionDialog
            onClose={() => setIsAdding(false)}
            onCreated={(collection) => setSheetCollectionId(collection.id)}
          />
        )}
      </AnimatePresence>
      <AnimatePresence>
        {sheetCollection && (
          <CinemaAdminCollectionSheet
            collection={sheetCollection}
            onClose={() => setSheetCollectionId(null)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

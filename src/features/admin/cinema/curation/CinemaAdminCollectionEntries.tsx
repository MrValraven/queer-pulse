import { useId, useState } from "react";
import { AnimatePresence } from "motion/react";
import { FiX } from "react-icons/fi";
import {
  Button,
  Collapse,
  CollapseListItem,
} from "../../../../shared/components/ui";
import { useTranslation } from "../../../../shared/i18n/useTranslation";
import {
  CINEMA_LIMITS,
  type AdminCinemaCollection,
  type AdminCinemaTitleRow,
  type CinemaPersonaRef,
} from "../../../cinema/api/cinema.types";
import { movedIds } from "../../studioAdmin.model";
import {
  cinemaAdminTitleStateOf,
  cinemaFailureLine,
} from "../cinemaAdmin.model";
import { CinemaAdminStateChip } from "../CinemaAdminStateChip";
import { useReplaceCinemaAdminCollectionTitles } from "../hooks/useCinemaAdminCollectionMutations";
import { CinemaAdminMoveButtons } from "./CinemaAdminCollectionRow";
import { CinemaAdminTitlePicker } from "./CinemaAdminTitlePicker";
import css from "./CinemaAdminCuration.module.css";

interface EntryDraft {
  title: AdminCinemaTitleRow;
  whyNote: string;
  /** "" names no curator. */
  whyCuratorId: string;
}

function EntryRow({
  entry,
  index,
  count,
  curators,
  onMove,
  onChange,
  onRemove,
}: {
  entry: EntryDraft;
  index: number;
  count: number;
  curators: readonly CinemaPersonaRef[];
  onMove: (targetIndex: number) => void;
  onChange: (
    patch: Partial<Pick<EntryDraft, "whyNote" | "whyCuratorId">>,
  ) => void;
  onRemove: () => void;
}) {
  const { t } = useTranslation();
  const noteId = useId();
  const curatorId = useId();
  const state = cinemaAdminTitleStateOf(entry.title);
  const selectedCuratorId = curators.some(
    (persona) => persona.id === entry.whyCuratorId,
  )
    ? entry.whyCuratorId
    : "";
  return (
    <CollapseListItem>
      <div className={css.subRow}>
        <div className={css.subRowHead}>
          <span className={css.subRowTitle}>
            {entry.title.title}
            <CinemaAdminStateChip state={state} />
          </span>
          <span className={css.rowActions}>
            <CinemaAdminMoveButtons
              name={entry.title.title}
              index={index}
              count={count}
              onMove={onMove}
            />
            <Button
              variant="ghost"
              size="sm"
              aria-label={t("admin:cinema.curation.removeAria", {
                name: entry.title.title,
              })}
              onClick={onRemove}
            >
              <FiX aria-hidden />
            </Button>
          </span>
        </div>
        <Collapse isOpen={state !== "published"}>
          <p className={css.fieldHint}>
            {t("admin:cinema.collections.draftEntryNote")}
          </p>
        </Collapse>
        <div className={css.subRowFields}>
          <div className={css.subRowFieldWide}>
            <label htmlFor={noteId} className={css.smallLabel}>
              {t("admin:cinema.collections.whyNote")}
            </label>
            <textarea
              id={noteId}
              className={css.textarea}
              rows={2}
              value={entry.whyNote}
              maxLength={CINEMA_LIMITS.whyNoteMax}
              onChange={(event) => onChange({ whyNote: event.target.value })}
            />
          </div>
          <div>
            <label htmlFor={curatorId} className={css.smallLabel}>
              {t("admin:cinema.collections.whyCurator")}
            </label>
            <select
              id={curatorId}
              className={css.select}
              value={selectedCuratorId}
              onChange={(event) =>
                onChange({ whyCuratorId: event.target.value })
              }
            >
              <option value="">
                {t("admin:cinema.collections.whyCuratorNone")}
              </option>
              {curators.map((persona) => (
                <option key={persona.id} value={persona.id}>
                  {persona.name}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>
    </CollapseListItem>
  );
}

/** Up to 100 films in order, each with a why note and a note-by chosen from
 *  the collection's saved curators. Sent whole with "Save films". */
export function CinemaAdminCollectionEntries({
  collection,
}: {
  collection: AdminCinemaCollection;
}) {
  const { t } = useTranslation();
  const save = useReplaceCinemaAdminCollectionTitles();
  const [entries, setEntries] = useState<EntryDraft[]>(
    collection.entries.map((entry) => ({
      title: entry.title,
      whyNote: entry.whyNote ?? "",
      whyCuratorId: entry.whyCurator?.id ?? "",
    })),
  );
  const curators = collection.curators.map((curator) => curator.persona);
  const isFull = entries.length >= CINEMA_LIMITS.collectionEntriesMax;

  function move(titleId: string, targetIndex: number) {
    const orderedIds = movedIds(
      entries.map((entry) => entry.title.id),
      titleId,
      targetIndex,
    );
    if (!orderedIds) return;
    setEntries((previous) =>
      orderedIds.flatMap((id) => previous.filter((row) => row.title.id === id)),
    );
  }

  function update(titleId: string, patch: Partial<EntryDraft>) {
    setEntries((previous) =>
      previous.map((row) =>
        row.title.id === titleId ? { ...row, ...patch } : row,
      ),
    );
  }

  function submit() {
    if (save.isPending) return;
    const curatorIds = curators.map((persona) => persona.id);
    save.mutate({
      collectionId: collection.id,
      body: {
        entries: entries.map((entry) => ({
          titleId: entry.title.id,
          whyNote: entry.whyNote.trim() || null,
          whyCuratorPersonaId: curatorIds.includes(entry.whyCuratorId)
            ? entry.whyCuratorId
            : null,
        })),
      },
    });
  }

  return (
    <section className={css.section}>
      <h3 className={css.sectionTitle}>
        {t("admin:cinema.collections.filmsHeading")}
      </h3>
      <ul className={css.subList}>
        <AnimatePresence initial={false}>
          {entries.map((entry, index) => (
            <EntryRow
              key={entry.title.id}
              entry={entry}
              index={index}
              count={entries.length}
              curators={curators}
              onMove={(targetIndex) => move(entry.title.id, targetIndex)}
              onChange={(patch) => update(entry.title.id, patch)}
              onRemove={() =>
                setEntries((previous) =>
                  previous.filter((row) => row.title.id !== entry.title.id),
                )
              }
            />
          ))}
        </AnimatePresence>
      </ul>
      <Collapse isOpen={!isFull}>
        <CinemaAdminTitlePicker
          label={t("admin:cinema.collections.addFilm")}
          filter="all"
          excludeIds={entries.map((entry) => entry.title.id)}
          onPick={(row) =>
            setEntries((previous) => [
              ...previous,
              { title: row, whyNote: "", whyCuratorId: "" },
            ])
          }
        />
      </Collapse>
      <Collapse isOpen={isFull}>
        <p className={css.fieldHint}>
          {t("admin:cinema.collections.filmsFull")}
        </p>
      </Collapse>
      <div className={css.formActions}>
        <Button
          variant="primary"
          size="sm"
          aria-disabled={save.isPending || undefined}
          aria-busy={save.isPending || undefined}
          onClick={submit}
        >
          {t("admin:cinema.collections.saveFilms")}
        </Button>
      </div>
      <Collapse isOpen={save.isError}>
        <p className={css.error} role="alert">
          {cinemaFailureLine(
            t,
            "admin:cinema.collections.saveFailed",
            save.error,
          )}
        </p>
      </Collapse>
    </section>
  );
}

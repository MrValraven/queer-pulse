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
  CINEMA_CURATOR_PERSONA_KIND,
  CINEMA_CURATOR_ROLES,
  CINEMA_LIMITS,
  type AdminCinemaCollection,
  type CinemaCuratorRef,
  type CinemaCuratorRole,
} from "../../../cinema/api/cinema.types";
import {
  CINEMA_CURATOR_ROLE_LABEL_KEY,
  cinemaFailureLine,
} from "../cinemaAdmin.model";
import { useReplaceCinemaAdminCollectionCurators } from "../hooks/useCinemaAdminCollectionMutations";
import { movedIds } from "../../studioAdmin.model";
import { CinemaAdminPersonaPicker } from "../CinemaAdminPersonaPicker";
import { CinemaAdminMoveButtons } from "./CinemaAdminCollectionRow";
import css from "./CinemaAdminCuration.module.css";

function CuratorRow({
  curator,
  index,
  count,
  onMove,
  onRoleChange,
  onRemove,
}: {
  curator: CinemaCuratorRef;
  index: number;
  count: number;
  onMove: (targetIndex: number) => void;
  onRoleChange: (role: CinemaCuratorRole) => void;
  onRemove: () => void;
}) {
  const { t } = useTranslation();
  const roleId = useId();
  return (
    <CollapseListItem>
      <div className={css.subRow}>
        <div className={css.subRowHead}>
          <span className={css.subRowTitle}>{curator.persona.name}</span>
          <span className={css.rowActions}>
            <CinemaAdminMoveButtons
              name={curator.persona.name}
              index={index}
              count={count}
              onMove={onMove}
            />
            <Button
              variant="ghost"
              size="sm"
              aria-label={t("admin:cinema.curation.removeAria", {
                name: curator.persona.name,
              })}
              onClick={onRemove}
            >
              <FiX aria-hidden />
            </Button>
          </span>
        </div>
        <div>
          <label htmlFor={roleId} className={css.smallLabel}>
            {t("admin:cinema.collections.roleLabel")}
          </label>
          <select
            id={roleId}
            className={css.select}
            value={curator.role}
            onChange={(event) => {
              const role = CINEMA_CURATOR_ROLES.find(
                (candidate) => candidate === event.target.value,
              );
              if (role) onRoleChange(role);
            }}
          >
            {CINEMA_CURATOR_ROLES.map((role) => (
              <option key={role} value={role}>
                {t(CINEMA_CURATOR_ROLE_LABEL_KEY[role])}
              </option>
            ))}
          </select>
        </div>
      </div>
    </CollapseListItem>
  );
}

/** Up to four curator personas, each lead or co-curator, in order. The list
 *  is edited here and sent whole with "Save curators". */
export function CinemaAdminCollectionCurators({
  collection,
}: {
  collection: AdminCinemaCollection;
}) {
  const { t } = useTranslation();
  const save = useReplaceCinemaAdminCollectionCurators();
  const [curators, setCurators] = useState<CinemaCuratorRef[]>(
    collection.curators,
  );
  const isFull = curators.length >= CINEMA_LIMITS.collectionCuratorsMax;

  function move(curatorId: string, targetIndex: number) {
    const orderedIds = movedIds(
      curators.map((curator) => curator.persona.id),
      curatorId,
      targetIndex,
    );
    if (!orderedIds) return;
    setCurators((previous) =>
      orderedIds.flatMap((personaId) =>
        previous.filter((curator) => curator.persona.id === personaId),
      ),
    );
  }

  return (
    <section className={css.section}>
      <h3 className={css.sectionTitle}>
        {t("admin:cinema.collections.curatorsHeading")}
      </h3>
      <ul className={css.subList}>
        <AnimatePresence initial={false}>
          {curators.map((curator, index) => (
            <CuratorRow
              key={curator.persona.id}
              curator={curator}
              index={index}
              count={curators.length}
              onMove={(targetIndex) => move(curator.persona.id, targetIndex)}
              onRoleChange={(role) =>
                setCurators((previous) =>
                  previous.map((row) =>
                    row.persona.id === curator.persona.id
                      ? { ...row, role }
                      : row,
                  ),
                )
              }
              onRemove={() =>
                setCurators((previous) =>
                  previous.filter(
                    (row) => row.persona.id !== curator.persona.id,
                  ),
                )
              }
            />
          ))}
        </AnimatePresence>
      </ul>
      <Collapse isOpen={!isFull}>
        <CinemaAdminPersonaPicker
          kind={CINEMA_CURATOR_PERSONA_KIND}
          label={t("admin:cinema.collections.addCurator")}
          excludeIds={curators.map((curator) => curator.persona.id)}
          onPick={(persona) =>
            setCurators((previous) => [
              ...previous,
              {
                persona,
                role: previous.length === 0 ? "lead" : "co_curator",
              },
            ])
          }
        />
      </Collapse>
      <Collapse isOpen={isFull}>
        <p className={css.fieldHint}>
          {t("admin:cinema.collections.curatorsFull")}
        </p>
      </Collapse>
      <div className={css.formActions}>
        <Button
          variant="primary"
          size="sm"
          aria-disabled={save.isPending || undefined}
          aria-busy={save.isPending || undefined}
          onClick={() => {
            if (save.isPending) return;
            save.mutate({
              collectionId: collection.id,
              body: {
                curators: curators.map((curator) => ({
                  personaId: curator.persona.id,
                  role: curator.role,
                })),
              },
            });
          }}
        >
          {t("admin:cinema.collections.saveCurators")}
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

import { useId, useRef, type RefObject } from "react";
import { FiArrowDown, FiArrowUp, FiEdit3 } from "react-icons/fi";
import {
  Button,
  CollapseListItem,
  ImageSlot,
} from "../../../../shared/components/ui";
import { useTranslation } from "../../../../shared/i18n/useTranslation";
import type { AdminCinemaCollection } from "../../../cinema/api/cinema.types";
import { AdminChip, AdminRowActions } from "../../ui";
import { CinemaAdminStateChip } from "../CinemaAdminStateChip";
import css from "./CinemaAdminCuration.module.css";

/** Move up and Move down for one row of an ordered list. Each keeps focus on
 *  the pressed button once the row lands, and a button at the end of the
 *  list stays focusable but inert. */
export function CinemaAdminMoveButtons({
  name,
  index,
  count,
  isBusy = false,
  onMove,
}: {
  name: string;
  index: number;
  count: number;
  isBusy?: boolean;
  onMove: (targetIndex: number) => void;
}) {
  const { t } = useTranslation();
  const moveUpRef = useRef<HTMLButtonElement>(null);
  const moveDownRef = useRef<HTMLButtonElement>(null);

  function press(
    targetIndex: number,
    buttonRef: RefObject<HTMLButtonElement | null>,
  ) {
    if (isBusy || targetIndex < 0 || targetIndex >= count) return;
    onMove(targetIndex);
    requestAnimationFrame(() => buttonRef.current?.focus());
  }

  return (
    <>
      <Button
        ref={moveUpRef}
        variant="ghost"
        size="sm"
        aria-label={t("admin:cinema.collections.moveUp", { name })}
        aria-disabled={isBusy || index === 0 || undefined}
        onClick={() => press(index - 1, moveUpRef)}
      >
        <FiArrowUp aria-hidden />
      </Button>
      <Button
        ref={moveDownRef}
        variant="ghost"
        size="sm"
        aria-label={t("admin:cinema.collections.moveDown", { name })}
        aria-disabled={isBusy || index === count - 1 || undefined}
        onClick={() => press(index + 1, moveDownRef)}
      >
        <FiArrowDown aria-hidden />
      </Button>
    </>
  );
}

/** One collection: cover, title, address, its state and whether it is a
 *  Made here shelf, with Move up, Move down and Edit. */
export function CinemaAdminCollectionRow({
  collection,
  index,
  count,
  isBusy,
  onMove,
  onEdit,
}: {
  collection: AdminCinemaCollection;
  index: number;
  count: number;
  isBusy: boolean;
  onMove: (targetIndex: number) => void;
  onEdit: () => void;
}) {
  const { t } = useTranslation();
  const nameId = useId();
  return (
    <CollapseListItem>
      <div className={css.row}>
        <span className={css.thumb}>
          <ImageSlot
            src={collection.coverImageUrl ?? undefined}
            tint="plum"
            width="100%"
            height="100%"
            placeholder=""
          />
        </span>
        <div className={css.rowMain}>
          <span id={nameId} className={css.rowName}>
            {collection.title}
          </span>
          <span className={css.rowMeta}>/{collection.slug}</span>
          <span className={css.rowChips}>
            <CinemaAdminStateChip state={collection.status} />
            {collection.isShortsShelf && (
              <AdminChip tone="violet">
                {t("admin:cinema.collections.shortsShelf")}
              </AdminChip>
            )}
          </span>
        </div>
        <AdminRowActions className={css.rowActions}>
          <CinemaAdminMoveButtons
            name={collection.title}
            index={index}
            count={count}
            isBusy={isBusy}
            onMove={onMove}
          />
          <Button
            variant="ghost"
            size="sm"
            aria-describedby={nameId}
            onClick={onEdit}
          >
            <FiEdit3 aria-hidden /> {t("admin:cinema.collections.editCta")}
          </Button>
        </AdminRowActions>
      </div>
    </CollapseListItem>
  );
}

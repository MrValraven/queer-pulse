import { FiArrowDown, FiArrowUp, FiEdit3, FiTrash2 } from "react-icons/fi";
import { Button } from "../../../../shared/components/ui";
import { useTranslation } from "../../../../shared/i18n/useTranslation";
import type { AdminCinemaCredit } from "../../../cinema/api/cinema.types";
import { IDENTITY_TAG_LABEL_KEYS } from "../../../cinema/cinemaLabels";
import { AdminChip, AdminRowActions, adminRowActionClasses } from "../../ui";
import { useStudioAdminReorderRow } from "../../useStudioAdminReorderRow";
import { CINEMA_CREDIT_ROLE_LABEL_KEY } from "../cinemaAdmin.model";
import css from "./CinemaAdminFilmParts.module.css";

const CREDIT_DRAG_TYPE = "application/x-cinema-admin-credit";

/** One credit: role, the name on the film, its persona link, the identity
 *  tags the persona's owners set (read only), and its actions. */
export function CinemaAdminCreditRow({
  credit,
  index,
  count,
  isBusy,
  onMove,
  onEdit,
  onRemove,
}: {
  credit: AdminCinemaCredit;
  index: number;
  count: number;
  isBusy: boolean;
  onMove: (targetIndex: number) => void;
  onEdit: () => void;
  onRemove: () => void;
}) {
  const { t } = useTranslation();
  const { moveUpRef, moveDownRef, moveUp, moveDown, isFirst, isLast } =
    useStudioAdminReorderRow({
      dragType: CREDIT_DRAG_TYPE,
      itemId: credit.id,
      index,
      count,
      isBusy,
      onMove,
      onDropAt: () => undefined,
    });
  const isUnlinkable = credit.persona !== null && !credit.isPersonaLinkable;

  return (
    <div className={css.row}>
      <div className={css.rowMain}>
        <span className={css.rowEyebrow}>
          {t(CINEMA_CREDIT_ROLE_LABEL_KEY[credit.role])}
        </span>
        <span className={css.rowName}>{credit.displayName}</span>
        {credit.persona && (
          <span className={css.rowMeta}>@{credit.persona.handle}</span>
        )}
        {isUnlinkable && (
          <p className={css.rowWarning}>
            {t("admin:cinema.credits.unlinkable")}
          </p>
        )}
        {credit.identityTags.length > 0 && (
          <div className={css.tagLine}>
            <span className={css.rowMeta}>
              {t("admin:cinema.credits.identityTags")}
            </span>
            <span className={css.chipRow}>
              {credit.identityTags.map((tag) => (
                <AdminChip key={tag} tone="ghost">
                  {t(IDENTITY_TAG_LABEL_KEYS[tag])}
                </AdminChip>
              ))}
            </span>
          </div>
        )}
      </div>
      <AdminRowActions className={css.actions}>
        <Button
          ref={moveUpRef}
          variant="ghost"
          size="sm"
          aria-label={t("admin:cinema.credits.moveUp", {
            name: credit.displayName,
          })}
          aria-disabled={isBusy || isFirst || undefined}
          onClick={moveUp}
        >
          <FiArrowUp aria-hidden />
        </Button>
        <Button
          ref={moveDownRef}
          variant="ghost"
          size="sm"
          aria-label={t("admin:cinema.credits.moveDown", {
            name: credit.displayName,
          })}
          aria-disabled={isBusy || isLast || undefined}
          onClick={moveDown}
        >
          <FiArrowDown aria-hidden />
        </Button>
        <Button variant="ghost" size="sm" onClick={onEdit}>
          <FiEdit3 aria-hidden /> {t("admin:cinema.credits.editCta")}
        </Button>
        <Button
          variant="ghost"
          size="sm"
          className={adminRowActionClasses.danger}
          aria-disabled={isBusy || undefined}
          onClick={() => {
            if (!isBusy) onRemove();
          }}
        >
          <FiTrash2 aria-hidden /> {t("admin:cinema.credits.removeCta")}
        </Button>
      </AdminRowActions>
    </div>
  );
}

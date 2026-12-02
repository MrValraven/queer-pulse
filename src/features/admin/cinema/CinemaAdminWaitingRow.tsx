import { Link } from "react-router-dom";
import { m, useIsPresent } from "motion/react";
import { FiCheck, FiX } from "react-icons/fi";
import { useMotionPrefs } from "../../../app/providers/motionPrefs";
import { routes } from "../../../app/routeMap";
import { Button } from "../../../shared/components/ui";
import { useFormat } from "../../../shared/i18n/format";
import { useTranslation } from "../../../shared/i18n/useTranslation";
import { initialsFromName } from "../../../shared/lib/initials";
import {
  STUDIO_DISCLOSURE,
  STUDIO_DISCLOSURE_EXIT,
} from "../../studio/studioMotion";
import type { AdminCinemaAccessRequest } from "../../cinema/api/cinema.types";
import { ageOf } from "../studioAdmin.model";
import { AdminAvatar, AdminChip, AdminRowActions } from "../ui";
import css from "./CinemaAdminPage.module.css";

/** One member waiting for Cinema: avatar, name (a link to the member), how
 *  long ago they asked, and Grant Cinema access and Dismiss request. The row
 *  folds away to nothing when it leaves the list. */
export function CinemaAdminWaitingRow({
  request,
  nowMs,
  isBusy,
  onGrant,
  onDismiss,
}: {
  request: AdminCinemaAccessRequest;
  /** The clock the age counts from, owned by the list so every row agrees. */
  nowMs: number;
  isBusy: boolean;
  onGrant: () => void;
  onDismiss: () => void;
}) {
  const { t } = useTranslation();
  const fmt = useFormat();
  const { reducedMotion } = useMotionPrefs();
  const isPresent = useIsPresent();
  const { member } = request;
  const age = ageOf(request.requestedAt, nowMs);
  return (
    <m.li
      className={css.waitingItem}
      initial={{ opacity: 0, height: 0, overflow: "hidden" }}
      animate={{
        opacity: 1,
        height: "auto",
        transitionEnd: { overflow: "visible" },
      }}
      exit={{ opacity: 0, height: 0, overflow: "hidden" }}
      transition={
        reducedMotion
          ? { duration: 0 }
          : isPresent
            ? STUDIO_DISCLOSURE
            : STUDIO_DISCLOSURE_EXIT
      }
      inert={!isPresent || undefined}
    >
      <div className={css.row}>
        <div className={css.identity}>
          <AdminAvatar
            size="md"
            src={member.avatarUrl ?? undefined}
            initials={initialsFromName(member.displayName, "?")}
            alt=""
          />
          <div className={css.identityText}>
            {member.slug ? (
              <Link
                to={`${routes.members}/${member.slug}`}
                className={css.name}
              >
                {member.displayName}
              </Link>
            ) : (
              <span className={css.name}>{member.displayName}</span>
            )}
            <span className={css.meta}>
              {t("admin:cinema.waiting.requested", {
                age: fmt.relativeTime(-age.value, age.unit),
              })}
            </span>
            {request.isFromInvite && (
              <span className={css.chips}>
                <AdminChip tone="violet">
                  {t("admin:cinema.waiting.fromInviteChip")}
                </AdminChip>
              </span>
            )}
          </div>
        </div>
        <AdminRowActions className={css.actions}>
          <Button
            variant="primary"
            size="sm"
            aria-label={t("admin:cinema.waiting.grantLabel", {
              name: member.displayName,
            })}
            aria-disabled={isBusy || undefined}
            data-waiting-grant
            onClick={onGrant}
          >
            <FiCheck aria-hidden /> {t("admin:cinema.waiting.grantCta")}
          </Button>
          <Button
            variant="ghost"
            size="sm"
            aria-label={t("admin:cinema.waiting.dismissLabel", {
              name: member.displayName,
            })}
            aria-disabled={isBusy || undefined}
            onClick={onDismiss}
          >
            <FiX aria-hidden /> {t("admin:cinema.waiting.dismissCta")}
          </Button>
        </AdminRowActions>
      </div>
    </m.li>
  );
}

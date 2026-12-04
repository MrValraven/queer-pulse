import { useEffect, useRef, useState } from "react";
import { Button, ConfirmDialog } from "../../shared/components/ui";
import { useTranslation } from "../../shared/i18n/useTranslation";
import { useFormat } from "../../shared/i18n/format";
import { useToast } from "../../shared/components/feedback/useToast";
import { cinemaFailureCopyOf } from "./cinema/cinemaAdmin.model";
import {
  useAdminMemberCinemaAccess,
  useGrantAdminMemberCinemaAccess,
  useRevokeAdminMemberCinemaAccess,
} from "./cinema/hooks/useAdminMemberCinemaAccess";
import { AdminAccessRow } from "./AdminAccessRow";

const DATE_OPTIONS: Intl.DateTimeFormatOptions = {
  day: "numeric",
  month: "long",
  year: "numeric",
};

/**
 * The member drawer's Cinema row, under the Studio row in the access panel:
 * who granted Cinema access and when, or that there is none, with Grant or
 * Revoke. The drawer is Moderator and Admin only, matching
 * `GET|POST|DELETE /admin/members/:id/cinema-access`. Renders nothing until the grant is read, so "Not granted"
 * never flashes for a member who has it. Grant is an outlined button: it is
 * a minor, reversible action in a drawer full of heavier ones.
 */
export function AdminMemberCinemaAccessLine({
  memberId,
}: {
  memberId: string;
}) {
  const { t } = useTranslation();
  const { showToast } = useToast();
  const formatters = useFormat();
  const access = useAdminMemberCinemaAccess(memberId);
  // The grant and revoke hooks keep the global toast quiet, so the reason
  // a write was refused is toasted here.
  const showRefusal = (cause: unknown) => {
    const copy = cinemaFailureCopyOf(cause);
    showToast(t(copy.key, copy.values), "error");
  };
  const grant = useGrantAdminMemberCinemaAccess();
  const revoke = useRevokeAdminMemberCinemaAccess();
  const [isConfirmingRevoke, setIsConfirmingRevoke] = useState(false);
  const actionRowRef = useRef<HTMLDivElement>(null);
  const shouldFocusSwappedButton = useRef(false);
  const hasGrant = Boolean(access.data);

  // Grant and Revoke swap in place, so the button that held focus (and the
  // confirm dialog's return target) unmounts. Once the swap lands, focus goes
  // to the button that replaced it.
  useEffect(() => {
    if (!shouldFocusSwappedButton.current) return;
    shouldFocusSwappedButton.current = false;
    const frame = requestAnimationFrame(() =>
      actionRowRef.current?.querySelector("button")?.focus(),
    );
    return () => cancelAnimationFrame(frame);
  }, [hasGrant]);

  // Retry on a never-loaded failed query resets it to pending, so the error
  // branch reads errorUpdateCount and stays mounted (focus on Retry) while
  // the retry is in flight.
  const hasLoadFailed =
    access.data === undefined && access.errorUpdateCount > 0;
  const isRetrying = hasLoadFailed && access.isFetching;
  if (access.isPending && !hasLoadFailed) return null;
  const record = access.data ?? null;
  const grantedOn = record
    ? formatters.date(new Date(record.grantedAt), DATE_OPTIONS)
    : "";

  return (
    <AdminAccessRow
      title={t("admin:cinema.access.label")}
      status={
        hasLoadFailed
          ? t("admin:cinema.access.loadFailed")
          : record
            ? record.grantedBy
              ? t("admin:cinema.access.grantedBy", {
                  staff: record.grantedBy.displayName,
                  date: grantedOn,
                })
              : t("admin:cinema.access.grantedOn", { date: grantedOn })
            : t("admin:cinema.access.none")
      }
      tone={hasLoadFailed ? "warn" : record ? "on" : "off"}
      footnote={t("admin:cinema.access.hint")}
      action={
        <div ref={actionRowRef}>
          {hasLoadFailed ? (
            <Button
              size="sm"
              variant="ghost"
              aria-disabled={isRetrying || undefined}
              onClick={() => {
                if (!isRetrying) void access.refetch();
              }}
            >
              {t("admin:cinema.access.retry")}
            </Button>
          ) : record ? (
            <Button
              size="sm"
              variant="ghost"
              onClick={() => setIsConfirmingRevoke(true)}
            >
              {t("admin:cinema.access.revokeCta")}
            </Button>
          ) : (
            <Button
              size="sm"
              variant="ghost"
              aria-disabled={grant.isPending || undefined}
              onClick={() => {
                if (grant.isPending) return;
                shouldFocusSwappedButton.current = true;
                grant.mutate(
                  { memberId },
                  {
                    onError: (cause) => {
                      shouldFocusSwappedButton.current = false;
                      showRefusal(cause);
                    },
                  },
                );
              }}
            >
              {t("admin:cinema.access.grantCta")}
            </Button>
          )}
        </div>
      }
    >
      <ConfirmDialog
        open={isConfirmingRevoke}
        onClose={() => setIsConfirmingRevoke(false)}
        onConfirm={() =>
          revoke.mutate(
            { memberId },
            {
              onSuccess: () => {
                shouldFocusSwappedButton.current = true;
                setIsConfirmingRevoke(false);
              },
              onError: showRefusal,
            },
          )
        }
        loading={revoke.isPending}
        tone="destructive"
        title={t("admin:cinema.access.revokeTitle")}
        description={t("admin:cinema.access.revokeBody")}
        confirmLabel={t("admin:cinema.access.revokeConfirm")}
      />
    </AdminAccessRow>
  );
}

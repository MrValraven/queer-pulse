import type { UseQueryResult } from "@tanstack/react-query";
import { FiX } from "react-icons/fi";
import { Button, Collapse } from "../../../../shared/components/ui";
import { useFormat } from "../../../../shared/i18n/format";
import { useTranslation } from "../../../../shared/i18n/useTranslation";
import type { CinemaOpenCall } from "../../api/cinema.types";
import { isCinemaNotFound } from "../../api/cinemaQueryKeys";
import { cinemaErrorMessageKeyOf } from "../../cinemaErrors.data";
import styles from "./LiveSubmit.module.css";

interface LiveSubmitCallBannerProps {
  /** The `?call=` slug, or null when the member is not applying to a call. */
  slug: string | null;
  call: UseQueryResult<CinemaOpenCall>;
  /** Drops the call from the URL so the film goes in as a general submission. */
  onRemove: () => void;
}

/** The line that says which open call this submission goes to. */
function CallLine({ call, onRemove }: Omit<LiveSubmitCallBannerProps, "slug">) {
  const { t } = useTranslation();
  const fmt = useFormat();
  if (call.data?.isOpen) {
    return (
      <div className={styles.callBanner}>
        <span>
          {t("cinema:live.submit.call.applying", { title: call.data.title })}
        </span>
        <Button variant="ghost" size="sm" onClick={onRemove}>
          <FiX aria-hidden /> {t("cinema:live.submit.call.removeCta")}
        </Button>
      </div>
    );
  }
  if (call.data) {
    return (
      <p className={styles.callNotice}>
        {t("cinema:live.submit.call.closed", {
          date: fmt.date(new Date(call.data.deadlineAt), {
            dateStyle: "long",
          }),
        })}
      </p>
    );
  }
  if (call.isError) {
    const copy = cinemaErrorMessageKeyOf(call.error);
    return (
      <p className={styles.callNotice}>
        {isCinemaNotFound(call.error)
          ? t("cinema:live.submit.call.notFound")
          : t(copy.key, copy.values)}
      </p>
    );
  }
  return null;
}

/**
 * The open call from `?call=<slug>`: an open call names itself with a way to
 * remove it; a closed or missing call says the film goes in as a general
 * submission. Nothing shows while the call loads or when there is no slug.
 */
export function LiveSubmitCallBanner({
  slug,
  call,
  onRemove,
}: LiveSubmitCallBannerProps) {
  const isShown = slug !== null && (call.data !== undefined || call.isError);
  return (
    <Collapse isOpen={isShown}>
      <CallLine call={call} onRemove={onRemove} />
    </Collapse>
  );
}

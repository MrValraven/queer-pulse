import { PageLoader } from "../../shared/components/feedback/PageLoader";
import { useTranslation } from "../../shared/i18n/useTranslation";

/** Held while GET /cinema/me answers, so a granted member never sees the
 *  teaser flash before their Cinema appears. It is the full-screen loader the
 *  session check already shows, so the wait from sign-in to Cinema reads as
 *  one. Copies `StudioGateSkeleton`. */
export function CinemaGateSkeleton() {
  const { t } = useTranslation();
  return (
    <PageLoader size="screen" label={t("cinema:access.gate.loadingLabel")} />
  );
}

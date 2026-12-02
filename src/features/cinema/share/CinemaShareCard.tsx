import type { ReactNode } from "react";
import type { UseQueryResult } from "@tanstack/react-query";
import { AnimatePresence, m, useIsPresent } from "motion/react";
import { useMotionPrefs } from "../../../app/providers/motionPrefs";
import { useTranslation } from "../../../shared/i18n/useTranslation";
import type { CinemaTitleDetail } from "../api/cinema.types";
import { useCinemaAccess, useCinemaAccessRetry } from "../api/useCinemaAccess";
import { useCinemaFilm } from "../api/useCinemaFilm";
import { CinemaShareCardFilm } from "./CinemaShareCardFilm";
import {
  CinemaShareCardError,
  CinemaShareCardFrame,
  CinemaShareCardPlaceholder,
  CinemaShareCardPlainLink,
  CinemaShareCardTeaser,
} from "./CinemaShareCardStates";
import {
  cinemaShareCardFailedRead,
  cinemaShareCardStatus,
  type CinemaShareCardProps,
  type CinemaShareCardStatus,
} from "./cinemaShareCardModel";
import styles from "./CinemaShareCard.module.css";

export type {
  CinemaShareCardProps,
  CinemaShareCardSurface,
} from "./cinemaShareCardModel";

const CROSSFADE_SECONDS = 0.2;

/** One state's layer. Mounted inside `AnimatePresence` with the state as its
 *  key, so the old layer fades out over the new one inside the fixed frame. */
function CinemaShareCardLayer({ children }: { children: ReactNode }) {
  const { reducedMotion } = useMotionPrefs();
  // The layer fading out stays on screen for the crossfade; inert keeps its
  // links out of reach meanwhile.
  const isPresent = useIsPresent();
  return (
    <m.div
      className={styles.layer}
      inert={!isPresent}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{
        duration: reducedMotion ? 0 : CROSSFADE_SECONDS,
        ease: "easeOut",
      }}
    >
      {children}
    </m.div>
  );
}

/** The read an error card names and retries. */
interface CinemaShareCardFailure {
  error: unknown;
  isRetrying: boolean;
  retry: () => void;
}

/** The body of one status; every status but "ready" draws nothing of the
 *  film. */
function CinemaShareCardBody({
  status,
  url,
  filmRead,
  failure,
}: {
  status: CinemaShareCardStatus;
  url: string;
  filmRead: UseQueryResult<CinemaTitleDetail>;
  failure: CinemaShareCardFailure;
}) {
  const { t } = useTranslation();
  if (status === "ready" && filmRead.data) {
    return <CinemaShareCardFilm film={filmRead.data} />;
  }
  if (status === "teaser") return <CinemaShareCardTeaser />;
  if (status === "plainLink") return <CinemaShareCardPlainLink url={url} />;
  if (status === "error") {
    return (
      <CinemaShareCardError
        error={failure.error}
        isRetrying={failure.isRetrying}
        onRetry={failure.retry}
      />
    );
  }
  return (
    <CinemaShareCardPlaceholder>
      <span className="visuallyHidden">{t("cinema:share.loading")}</span>
    </CinemaShareCardPlaceholder>
  );
}

/**
 * One shared Cinema film link as a card, resolved by the reader's own Cinema
 * read (the same grant and visibility rules as browse). Without a grant it
 * shows the teaser and makes no film read: the slug reaches `useCinemaFilm`
 * only once the grant is known. A film that is gone or hidden from this reader
 * (404) shows the link as plain text. A failed grant read (offline, timeout,
 * 5xx) shows the error naming that cause, and its Retry reads
 * GET /cinema/me again. Loaded through `LazyCinemaShareCard`.
 */
export function CinemaShareCard({
  target,
  url,
  surface,
}: CinemaShareCardProps) {
  const { t } = useTranslation();
  const access = useCinemaAccess();
  const accessRetry = useCinemaAccessRetry();
  const filmRead = useCinemaFilm(access.hasAccess ? target.slug : undefined);
  const status = cinemaShareCardStatus(access, {
    hasData: filmRead.data !== undefined,
    error: filmRead.error,
  });
  const failure: CinemaShareCardFailure =
    cinemaShareCardFailedRead(access) === "access"
      ? {
          error: access.readError,
          isRetrying: accessRetry.isRetrying,
          retry: accessRetry.retry,
        }
      : {
          error: filmRead.error,
          isRetrying: filmRead.isFetching,
          retry: () => {
            void filmRead.refetch();
          },
        };
  return (
    <CinemaShareCardFrame
      surface={surface}
      label={status === "plainLink" ? undefined : t("cinema:share.label")}
    >
      <AnimatePresence initial={false}>
        <CinemaShareCardLayer key={status}>
          <CinemaShareCardBody
            status={status}
            url={url}
            filmRead={filmRead}
            failure={failure}
          />
        </CinemaShareCardLayer>
      </AnimatePresence>
    </CinemaShareCardFrame>
  );
}

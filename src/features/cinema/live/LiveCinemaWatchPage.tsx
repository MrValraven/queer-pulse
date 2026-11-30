import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useQueryClient } from "@tanstack/react-query";
import { FiAlertCircle } from "react-icons/fi";
import { ApiError } from "../../../shared/api/client";
import { Collapse, EmptyState } from "../../../shared/components/ui";
import { useFormat } from "../../../shared/i18n/format";
import { useTranslation } from "../../../shared/i18n/useTranslation";
import { PageMeta } from "../../../shared/seo/PageMeta";
import { routes } from "../../../app/routeMap";
import type {
  CinemaPlaybackSession,
  CinemaTitleDetail,
} from "../api/cinema.types";
import { toFilmDetailView } from "../api/cinema.adapters";
import { cinemaAccessKeys } from "../api/cinemaAccess.keys";
import { isCinemaNotFound } from "../api/cinemaQueryKeys";
import { useCinemaFilm } from "../api/useCinemaFilm";
import { usePlaybackSession } from "../api/useCinemaPlayback";
import {
  cinemaErrorMessageKeyOf,
  isCinemaErrorCode,
} from "../cinemaErrors.data";
import { cinemaFilmPath } from "../cinemaPaths";
import { WatchNotice, WatchShell } from "../CinemaWatchShell";
import { CinemaPlayer } from "../player/CinemaPlayer";
import type { CinemaPlayerFailure } from "../player/cinemaPlayer.types";
import { useProgressReporter } from "../useWatchProgress";
import { CinemaQueryState } from "./CinemaQueryState";
import styles from "./LiveCinemaWatchPage.module.css";

/** The session on screen, with where it starts and whether the gate is behind the member. */
interface WatchSession {
  session: CinemaPlaybackSession;
  startPositionSeconds?: number;
  isGatePassed: boolean;
}

/** The mint in flight or its last failure, held by the page itself. */
interface MintState {
  isMinting: boolean;
  error: Error | null;
}

const INITIAL_MINT_STATE: MintState = { isMinting: true, error: null };
const SETTLED_MINT_STATE: MintState = { isMinting: false, error: null };

/** "This film isn't available" for a stale watch link, with a way back to browse. */
export function WatchUnavailableNotice() {
  return (
    <WatchNotice
      titleKey="cinema:live.notFound.title"
      descKey="cinema:live.notFound.description"
      ctaKey="cinema:live.notFound.cta"
      to={routes.cinemaBrowse}
    />
  );
}

/** The dark 16:9 block that holds the stage while a read or a mint is in flight. */
export function WatchStagePlaceholder() {
  return <div className={styles.placeholder} aria-hidden />;
}

/** Under the player: the format and year, the title, then the directors with
 *  the country and running time, the same lines the film page leads with. */
function WatchFilmHeading({ film }: { film: CinemaTitleDetail }) {
  const { t, language } = useTranslation();
  const fmt = useFormat();
  const hero = useMemo(
    () => toFilmDetailView(film, { t, language, fmt }).hero,
    [film, t, language, fmt],
  );
  const directorNames = hero.meta.people.map((person) => person.name);
  const metaLine = [directorNames.join(", "), hero.meta.detail]
    .filter((part) => part !== "")
    .join("\u00a0· ");
  return (
    <header className={styles.heading}>
      {hero.kicker.items.length > 0 && (
        <p className={styles.kicker}>{hero.kicker.items.join("\u00a0· ")}</p>
      )}
      <h1 className={styles.title}>{film.title}</h1>
      {metaLine !== "" && <p className={styles.meta}>{metaLine}</p>}
    </header>
  );
}

/**
 * Mints one playback session per film, renders the player and wires its
 * callbacks to the progress reporter. The session lives in component state
 * only, so leaving the page drops it.
 */
function LiveWatchStage({
  film,
  slug,
}: {
  film: CinemaTitleDetail;
  slug: string;
}) {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { mutateAsync: requestSession } = usePlaybackSession();
  const { reportPosition, seedPosition, flush } = useProgressReporter(film.id);
  const [watchSession, setWatchSession] = useState<WatchSession | null>(null);
  const [mintState, setMintState] = useState<MintState>(INITIAL_MINT_STATE);
  const [playerFailure, setPlayerFailure] =
    useState<CinemaPlayerFailure | null>(null);
  /** The film a session was minted for; guards StrictMode's second effect run. */
  const mintedTitleIdRef = useRef<string | null>(null);
  /** Where the last mint meant to start, so Retry picks up the same position. */
  const requestedStartRef = useRef<number | undefined>(undefined);
  /** Bumped per mint, so only the latest request's answer lands on screen. */
  const mintAttemptRef = useRef(0);

  /**
   * Sends the mint and settles it through the promise mutateAsync returns.
   * StrictMode's simulated unmount detaches the mutation observer from a
   * mutation already in flight, so the observer's data, error and per-call
   * callbacks never arrive; the promise resolves either way. The state lives
   * here for the same reason.
   */
  const requestMint = useCallback(
    (startPositionSeconds?: number) => {
      mintAttemptRef.current += 1;
      const attempt = mintAttemptRef.current;
      requestedStartRef.current = startPositionSeconds;
      const isResumingAfterExpiry = startPositionSeconds !== undefined;
      void requestSession(film.id).then(
        (session) => {
          if (attempt !== mintAttemptRef.current) return;
          setWatchSession({
            session,
            startPositionSeconds,
            isGatePassed: isResumingAfterExpiry,
          });
          setMintState(SETTLED_MINT_STATE);
        },
        (error: unknown) => {
          if (attempt !== mintAttemptRef.current) return;
          const mintError =
            error instanceof Error ? error : new Error(String(error));
          // A failed re-mint drops the expired session, so the stage holds the
          // placeholder and the page's panel is the only Retry on screen.
          if (isResumingAfterExpiry) setWatchSession(null);
          setMintState({ isMinting: false, error: mintError });
          if (!isCinemaErrorCode(mintError, "cinema_access_required")) return;
          void queryClient.invalidateQueries({
            queryKey: cinemaAccessKeys.meAll,
          });
        },
      );
    },
    [film.id, requestSession, queryClient],
  );

  /** A mint from a member action (Retry, an expired session): clears the last
   *  failure before asking again. */
  const mint = useCallback(
    (startPositionSeconds?: number) => {
      setMintState(INITIAL_MINT_STATE);
      requestMint(startPositionSeconds);
    },
    [requestMint],
  );

  // The first mint starts from INITIAL_MINT_STATE already, so the effect only
  // sends the request. The ref keeps it to one mint per film per mount.
  useEffect(() => {
    if (mintedTitleIdRef.current === film.id) return;
    mintedTitleIdRef.current = film.id;
    requestMint();
  }, [film.id, requestMint]);

  const remintAt = useCallback(
    (positionSeconds: number) => {
      flush(positionSeconds);
      mint(positionSeconds);
    },
    [flush, mint],
  );

  const markGatePassed = useCallback(() => {
    setWatchSession((current) =>
      current ? { ...current, isGatePassed: true } : current,
    );
  }, []);

  const { error: mintError, isMinting } = mintState;
  const mintErrorCopy = mintError ? cinemaErrorMessageKeyOf(mintError) : null;
  // A film gone or without a playable video stays that way, a revoked grant
  // swaps to the teaser, and an unsupported browser is named by the player
  // itself; none of them earns a Retry.
  const shouldOfferRetry =
    mintError !== null &&
    !isCinemaNotFound(mintError) &&
    !isCinemaErrorCode(mintError, "cinema_title_no_playable_asset") &&
    !isCinemaErrorCode(mintError, "cinema_access_required") &&
    playerFailure !== "unsupported";

  return (
    <div className={styles.frame}>
      <PageMeta
        title={`${t("cinema:live.watch.metaTitle", { title: film.title })} · ${t("cinema:brand.tag")}`}
        noIndex
      />
      {watchSession ? (
        <CinemaPlayer
          session={watchSession.session}
          title={film.title}
          contentNotes={film.contentNotes}
          hasPhotosensitivityWarning={film.hasPhotosensitivityWarning}
          startPositionSeconds={watchSession.startPositionSeconds}
          isGatePassed={watchSession.isGatePassed}
          onResumeApplied={seedPosition}
          onTimeUpdate={reportPosition}
          onPause={flush}
          onEnded={flush}
          onGatePassed={markGatePassed}
          onSessionExpired={remintAt}
          onFailure={setPlayerFailure}
          onLeaveGate={() => void navigate(cinemaFilmPath(slug))}
        />
      ) : (
        <WatchStagePlaceholder />
      )}
      <Collapse isOpen={mintErrorCopy !== null}>
        {mintErrorCopy && (
          <EmptyState
            compact
            headingLevel={2}
            icon={<FiAlertCircle />}
            title={t("cinema:live.watch.errorTitle")}
            description={t(mintErrorCopy.key, mintErrorCopy.values)}
            action={
              shouldOfferRetry
                ? {
                    label: t("cinema:live.watch.retryCta"),
                    onClick: () => mint(requestedStartRef.current),
                    isBusy: isMinting,
                  }
                : undefined
            }
          />
        )}
      </Collapse>
      <WatchFilmHeading film={film} />
    </div>
  );
}

/**
 * One film's watch page. The stage stays at one place in the tree once the
 * detail is loaded, so a background refetch never remounts the player and
 * mints a second session. A final refusal (403, 410) still replaces it.
 */
function LiveWatchForSlug({ slug }: { slug: string }) {
  const query = useCinemaFilm(slug);
  if (query.isError && isCinemaNotFound(query.error)) {
    return <WatchUnavailableNotice />;
  }
  const isFinalRefusal =
    query.isError &&
    query.error instanceof ApiError &&
    query.error.status < 500;
  return (
    <WatchShell backTo={cinemaFilmPath(slug)}>
      {query.data && !isFinalRefusal ? (
        <LiveWatchStage film={query.data} slug={slug} />
      ) : (
        <CinemaQueryState
          query={query}
          skeleton={<WatchStagePlaceholder />}
          errorTitleKey="cinema:live.watch.errorTitle"
        >
          {() => null}
        </CinemaQueryState>
      )}
    </WatchShell>
  );
}

/** /cinema/films/:slug/watch. Keyed by slug, so the session and the progress
 *  counters start fresh for every film. */
export function LiveCinemaWatchPage() {
  const { slug = "" } = useParams<{ slug: string }>();
  return <LiveWatchForSlug key={slug} slug={slug} />;
}

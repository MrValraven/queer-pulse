import { useEffect, type ReactNode } from "react";
import { useQueryClient, type UseQueryResult } from "@tanstack/react-query";
import { FiFilm } from "react-icons/fi";
import { EmptyState } from "../../../shared/components/ui/EmptyState";
import { LoadErrorState } from "../../../shared/components/ui/LoadErrorState";
import { useTranslation } from "../../../shared/i18n/useTranslation";
import { cinemaAccessKeys } from "../api/cinemaAccess.keys";
import { isCinemaNotFound } from "../api/cinemaQueryKeys";
import { ApiError } from "../../../shared/api/client";
import {
  cinemaErrorMessageKeyOf,
  isCinemaErrorCode,
} from "../cinemaErrors.data";
import styles from "./cinemaLive.module.css";

export interface CinemaNotFoundCopy {
  titleKey: string;
  bodyKey: string;
  ctaKey: string;
  /** Where the call to action leads (usually browse). */
  to: string;
}

interface CinemaQueryStateProps<T> {
  query: Pick<
    UseQueryResult<T>,
    "data" | "error" | "isPending" | "isError" | "refetch" | "isRefetching"
  >;
  /** Shown while the first read is in flight. */
  skeleton: ReactNode;
  /** Catalog key for the heading of a failed read; the body names the cause. */
  errorTitleKey: string;
  /** Copy for a 404 (a stale link). Without it a 404 reads as any other failure. */
  notFound?: CinemaNotFoundCopy;
  children: (data: T) => ReactNode;
}

/** The wrapper every settled-without-data panel sits in. The data attribute
 *  is the hook CinemaShell and WatchShell use to give a whole-page panel its
 *  stage (nav clearance, wrap width, height); inside a page section it is a
 *  plain block. `notice` marks the quiet stale-data notice. */
function QueryStage({
  isNotice = false,
  children,
}: {
  isNotice?: boolean;
  children: ReactNode;
}) {
  return (
    <div
      className={styles.queryStage}
      data-cinema-query-stage={isNotice ? "notice" : "panel"}
    >
      {children}
    </div>
  );
}

/**
 * The one place every live Cinema read settles into a screen. Order: pending
 * shows the skeleton; a 404 with `notFound` copy shows the named "not
 * available" state; a 403 `cinema_access_required` (access revoked
 * mid-session) invalidates the gate query once so the router swaps to the
 * teaser, and meanwhile names the cause; any other failure shows the error
 * panel with the cause and a Retry; data renders `children`. Data already on
 * screen stays, under a quiet notice naming the cause with a Retry, only when
 * a background refetch hit a server or network failure. Any 4xx answer (taken
 * down, restricted, inactive, revoked grant) replaces the stale page.
 */
export function CinemaQueryState<T>({
  query,
  skeleton,
  errorTitleKey,
  notFound,
  children,
}: CinemaQueryStateProps<T>) {
  const { t } = useTranslation();
  const queryClient = useQueryClient();
  const isAccessRevoked =
    query.isError && isCinemaErrorCode(query.error, "cinema_access_required");

  useEffect(() => {
    if (!isAccessRevoked) return;
    void queryClient.invalidateQueries({ queryKey: cinemaAccessKeys.meAll });
  }, [isAccessRevoked, queryClient]);

  const causeLine = (error: unknown): string => {
    const copy = cinemaErrorMessageKeyOf(error);
    return t(copy.key, copy.values);
  };

  const isFinalRefusal =
    query.isError &&
    query.error instanceof ApiError &&
    query.error.status < 500;
  if (query.isError && !isFinalRefusal && query.data !== undefined) {
    return (
      <>
        <QueryStage isNotice>
          <LoadErrorState
            compact
            headingLevel={2}
            className={styles.queryPanel}
            title={t("cinema:live.error.staleTitle")}
            description={causeLine(query.error)}
            onRetry={() => void query.refetch()}
            isRetrying={query.isRefetching}
          />
        </QueryStage>
        {children(query.data)}
      </>
    );
  }
  if (query.isError) {
    if (notFound && isCinemaNotFound(query.error)) {
      return (
        <QueryStage>
          <EmptyState
            icon={<FiFilm />}
            headingLevel={1}
            className={styles.queryPanel}
            title={t(notFound.titleKey)}
            description={t(notFound.bodyKey)}
            action={{ label: t(notFound.ctaKey), to: notFound.to }}
          />
        </QueryStage>
      );
    }
    return (
      <QueryStage>
        <LoadErrorState
          headingLevel={2}
          className={styles.queryPanel}
          title={t(errorTitleKey)}
          description={causeLine(query.error)}
          onRetry={() => void query.refetch()}
          isRetrying={query.isRefetching}
        />
      </QueryStage>
    );
  }
  if (query.isPending || query.data === undefined) return <>{skeleton}</>;
  return <>{children(query.data)}</>;
}

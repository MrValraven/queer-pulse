import { useId, useRef, useState } from "react";
import { AnimatePresence } from "motion/react";
import { useToast } from "../../../shared/components/feedback/useToast";
import {
  Collapse,
  ConfirmDialog,
  LoadErrorState,
  LoadMoreFooter,
  SkeletonLine,
} from "../../../shared/components/ui";
import { RollingNumber } from "../../../shared/components/ui/RollingNumber";
import { useFormat } from "../../../shared/i18n/format";
import { Translation } from "../../../shared/i18n/Translation";
import { useTranslation } from "../../../shared/i18n/useTranslation";
import { useNow } from "../../gatherings/checkin/useNow";
import type { AdminCinemaAccessRequest } from "../../cinema/api/cinema.types";
import { useStudioFocusFirstNewRow } from "../../studio/useStudioFocusFirstNewRow";
import { AdminPanel } from "../ui";
import { focusNeighbourControl } from "../useStudioAdminReorderRow";
import { cinemaFailureCopyOf, cinemaFailureLine } from "./cinemaAdmin.model";
import { CinemaAdminWaitingRow } from "./CinemaAdminWaitingRow";
import {
  useCinemaAdminAccessRequests,
  useDismissCinemaAccessRequest,
  useGrantCinemaAccessRequest,
} from "./hooks/useCinemaAdminAccessRequests";
import css from "./CinemaAdminPage.module.css";

const AGE_REFRESH_MS = 60_000;

/** The Waiting for Cinema tab: members who asked for Cinema access, longest
 *  wait first. Grant Cinema access and Dismiss request act at once; the next
 *  30 load on Show more members only. Dismiss request confirms; a refused
 *  action names its cause in a toast, which holds when the row it belonged to
 *  is already gone. */
export function CinemaAdminWaiting() {
  const { t } = useTranslation();
  const fmt = useFormat();
  const headingId = useId();
  const headingRef = useRef<HTMLHeadingElement>(null);
  const nowMs = useNow(AGE_REFRESH_MS).getTime();
  const query = useCinemaAdminAccessRequests();
  const grant = useGrantCinemaAccessRequest();
  const dismiss = useDismissCinemaAccessRequest();
  const { showToast } = useToast();
  const [dismissTarget, setDismissTarget] =
    useState<AdminCinemaAccessRequest | null>(null);
  const [statusMessage, setStatusMessage] = useState("");
  const { data, hasNextPage, isFetchingNextPage, isFetchNextPageError } = query;
  const requests = data?.pages.flatMap((page) => page.items) ?? [];
  const totalCount = data?.pages.at(-1)?.totalCount ?? 0;
  const isBusy = grant.isPending || dismiss.isPending;
  const loadFailure = cinemaFailureCopyOf(query.error);
  const { listRef, footerRef, markPageRequested } = useStudioFocusFirstNewRow({
    rowCount: requests.length,
    hasMore: hasNextPage,
    isSettled: !isFetchingNextPage && !isFetchNextPageError,
    focusSelector: "a, button",
    shouldFocusEveryPage: true,
  });

  const toastRefusal = (line: string | null) => {
    if (line !== null) showToast(line, "error");
  };

  function focusNeighbourOf(request: AdminCinemaAccessRequest) {
    focusNeighbourControl({
      list: listRef.current,
      index: requests.indexOf(request),
      findControl: (row) =>
        row.querySelector<HTMLElement>("[data-waiting-grant]"),
      fallback: headingRef.current,
    });
  }

  function grantRequest(request: AdminCinemaAccessRequest) {
    if (isBusy) return;
    grant.mutate(request, {
      onSuccess: () => {
        setStatusMessage(
          t("admin:cinema.waiting.granted", {
            name: request.member.displayName,
          }),
        );
        focusNeighbourOf(request);
      },
      onError: (cause) =>
        toastRefusal(
          cinemaFailureLine(t, "admin:cinema.waiting.grantFailed", cause),
        ),
    });
  }

  function confirmDismiss(request: AdminCinemaAccessRequest) {
    dismiss.mutate(request, {
      onSuccess: () => {
        setDismissTarget(null);
        setStatusMessage(
          t("admin:cinema.waiting.dismissed", {
            name: request.member.displayName,
          }),
        );
        focusNeighbourOf(request);
      },
      onError: (cause) => {
        setDismissTarget(null);
        toastRefusal(
          cinemaFailureLine(t, "admin:cinema.waiting.dismissFailed", cause),
        );
      },
    });
  }

  return (
    <AdminPanel
      title={t("admin:cinema.tabs.waiting")}
      titleId={headingId}
      titleRef={headingRef}
      isTitleFocusable
      bodyClassName={css.section}
    >
      <Collapse isOpen={query.isPending}>
        <div className={css.skeleton}>
          <SkeletonLine height={160} />
        </div>
      </Collapse>
      <Collapse isOpen={query.isError && data === undefined}>
        <LoadErrorState
          compact
          title={t("admin:cinema.waiting.loadFailed")}
          description={t(loadFailure.key, loadFailure.values)}
          onRetry={() => void query.refetch()}
          isRetrying={query.isFetching}
        />
      </Collapse>
      <Collapse isOpen={totalCount > 0}>
        <p className={css.total}>
          <Translation
            i18nKey="admin:cinema.waiting.total"
            values={{ count: totalCount }}
            slots={{
              count: (
                <RollingNumber
                  value={fmt.number(totalCount)}
                  numericValue={totalCount}
                />
              ),
            }}
          />
        </p>
      </Collapse>
      <Collapse isOpen={data !== undefined && requests.length === 0}>
        <p className={css.meta}>{t("admin:cinema.waiting.empty")}</p>
      </Collapse>
      <Collapse isOpen={requests.length > 0}>
        <ul ref={listRef} className={css.list} aria-labelledby={headingId}>
          <AnimatePresence initial={false}>
            {requests.map((request) => (
              <CinemaAdminWaitingRow
                key={request.id}
                request={request}
                nowMs={nowMs}
                isBusy={isBusy}
                onGrant={() => grantRequest(request)}
                onDismiss={() => setDismissTarget(request)}
              />
            ))}
          </AnimatePresence>
        </ul>
      </Collapse>
      <Collapse isOpen={hasNextPage || isFetchNextPageError}>
        <div ref={footerRef} className={css.footer}>
          <LoadMoreFooter
            isFetchingNextPage={isFetchingNextPage}
            isFetchNextPageError={isFetchNextPageError}
            onLoadMore={() => {
              markPageRequested();
              void query.fetchNextPage();
            }}
            label={t("admin:cinema.waiting.showMore")}
            loadingLabel={t("admin:cinema.waiting.loadingMore")}
            errorMessage={t(loadFailure.key, loadFailure.values)}
            aria-busy={isFetchingNextPage}
          />
        </div>
      </Collapse>
      <p className="visuallyHidden" role="status">
        {statusMessage}
      </p>
      <ConfirmDialog
        open={dismissTarget !== null}
        onClose={() => setDismissTarget(null)}
        onConfirm={() => {
          if (dismissTarget) confirmDismiss(dismissTarget);
        }}
        tone="destructive"
        loading={dismiss.isPending}
        title={t("admin:cinema.waiting.dismissConfirm.title", {
          name: dismissTarget?.member.displayName ?? "",
        })}
        description={t("admin:cinema.waiting.dismissConfirm.body", {
          name: dismissTarget?.member.displayName ?? "",
        })}
        confirmLabel={t("admin:cinema.waiting.dismissCta")}
      />
    </AdminPanel>
  );
}

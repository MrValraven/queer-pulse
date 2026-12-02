import { FiHome } from "react-icons/fi";
import { EmptyState, SkeletonLine } from "../../shared/components/ui";
import { useTranslation } from "../../shared/i18n/useTranslation";
import { ApiError } from "../../shared/api/client";
import styles from "./AdminHousingGroupListingsPage.module.css";

/** The group listing queue while its first page loads. */
export function GroupListingQueueSkeleton() {
  return (
    <div className={styles.skeletons} aria-hidden>
      {[0, 1, 2].map((skeletonIndex) => (
        <SkeletonLine
          key={skeletonIndex}
          height={280}
          style={{ borderRadius: 22 }}
        />
      ))}
    </div>
  );
}

/**
 * The queue's failed load. A 403 is a reviewer without access to this queue,
 * which no retry fixes, so only the other failures offer one.
 */
export function GroupListingQueueError({
  error,
  onRetry,
}: {
  error: unknown;
  onRetry: () => void;
}) {
  const { t } = useTranslation();
  const isForbidden = error instanceof ApiError && error.status === 403;
  return (
    <EmptyState
      icon={<FiHome />}
      title={t(
        isForbidden
          ? "admin:groupListingQueue.forbidden.title"
          : "admin:groupListingQueue.error.title",
      )}
      description={t(
        isForbidden
          ? "admin:groupListingQueue.forbidden.body"
          : "admin:groupListingQueue.error.body",
      )}
      action={
        isForbidden
          ? undefined
          : {
              label: t("admin:groupListingQueue.error.retry"),
              onClick: onRetry,
            }
      }
    />
  );
}

/** The queue with nothing in it for the chosen filter. */
export function GroupListingQueueEmpty() {
  const { t } = useTranslation();
  return (
    <EmptyState
      icon={<FiHome />}
      title={t("admin:groupListingQueue.empty.title")}
      description={t("admin:groupListingQueue.empty.body")}
    />
  );
}

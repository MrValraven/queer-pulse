import { FiCalendar } from "react-icons/fi";
import { useParams } from "react-router-dom";
import { PageShell } from "../../shared/components/layout";
import { EmptyState, SkeletonLine } from "../../shared/components/ui";
import { useTranslation } from "../../shared/i18n/useTranslation";
import { routes } from "../../app/routeMap";
import { ManageGatheringDashboard } from "./ManageGatheringDashboard";
import { useEvent } from "./api/useEvent";
import { useEventSource } from "./api/useEventSource";
import { useEventSlugRedirect } from "./useEventSlugRedirect";
import styles from "./ManageGatheringPage.module.css";

/**
 * The gathering-management dashboard. When the source names a static
 * dashboard (demo), it renders the Pride-Brunch prototype; otherwise it
 * resolves the real event off `:slug` and drives edit / cancel / attendees /
 * cohost / invite / announcements / bars against its real id
 * (organizer-gated server-side).
 */
export function ManageGatheringPage() {
  const { slug: param } = useParams();
  const source = useEventSource();
  const { data, isLoading } = useEvent(param);
  // An old link to a renamed event moves to its current slug.
  const isRedirecting = useEventSlugRedirect(data?.gathering.slug);

  const staticDashboardSlug = source.staticDashboardSlug();
  if (staticDashboardSlug !== undefined) {
    return (
      <ManageGatheringDashboard
        gathering={null}
        slug={staticDashboardSlug}
        routeParam={param}
      />
    );
  }

  if (isRedirecting) return <ManageUnavailable loading />;
  const gathering = data?.gathering ?? null;
  if (!gathering) return <ManageUnavailable loading={isLoading} />;
  // Only organizers can manage; the mutations are server-gated too, but this
  // keeps a non-organizer from landing on a dashboard whose writes would 403.
  if (!gathering.viewerIsOrganizer)
    return <ManageUnavailable loading={false} />;
  return (
    <ManageGatheringDashboard
      gathering={gathering}
      slug={gathering.slug}
      routeParam={param}
    />
  );
}

/** Live loading / not-authorized frame. */
function ManageUnavailable({ loading }: { loading: boolean }) {
  const { t } = useTranslation();
  return (
    <PageShell>
      <div className={styles.page}>
        <div className="wrap">
          {loading ? (
            <>
              <SkeletonLine width="30%" height={18} />
              <SkeletonLine width="60%" height={40} style={{ marginTop: 16 }} />
              <SkeletonLine width="90%" height={16} style={{ marginTop: 16 }} />
            </>
          ) : (
            <EmptyState
              icon={<FiCalendar />}
              title={t("gatherings:gathering.notFoundTitle")}
              description={t("gatherings:gathering.notFoundDescription")}
              action={{
                label: t("gatherings:prototypeComingSoon.browseCta"),
                to: routes.events,
              }}
            />
          )}
        </div>
      </div>
    </PageShell>
  );
}

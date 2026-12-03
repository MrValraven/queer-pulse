import { useParams } from "react-router-dom";
import { useEvent } from "../../gatherings/api/useEvent";
import { useEventSource } from "../../gatherings/api/useEventSource";
import { EventHostScopeContext } from "../../gatherings/eventHostScope";
import { ManageGatheringDashboard } from "../../gatherings/ManageGatheringDashboard";
import { useEventSlugRedirect } from "../../gatherings/useEventSlugRedirect";
import { isMusicEventNotFound } from "./api/musicEventErrors";
import {
  AdminMusicEventLoadError,
  AdminMusicEventManageSkeleton,
  AdminMusicEventNotFound,
} from "./AdminMusicEventStates";
import { AdminMusicEventFrame } from "./AdminMusicEventFrame";
import { MUSIC_ADMIN_HOST_SCOPE } from "./musicAdminHostScope";

/**
 * One QueerPulse music event's dashboard in the admin console. Everything
 * runs inside the music admin host scope, so the detail, the writes and the
 * pickers all go to the admin music events API.
 */
export function AdminMusicEventPage() {
  return (
    <EventHostScopeContext.Provider value={MUSIC_ADMIN_HOST_SCOPE}>
      <AdminMusicEventBody />
    </EventHostScopeContext.Provider>
  );
}

function AdminMusicEventBody() {
  const { slug } = useParams();
  const eventSource = useEventSource();
  const { data, error, isError, isFetching, refetch } = useEvent(slug);
  // An old link to a renamed event moves to its current slug.
  const isRedirecting = useEventSlugRedirect(data?.gathering.slug);

  // The events port knows which slugs QueerPulse hosts: demo resolves any slug
  // to some registry entry, so only the house events count there.
  if (!eventSource.isOpenableInMusicAdmin(slug)) {
    return <AdminMusicEventNotFound />;
  }
  if (isRedirecting) return <AdminMusicEventManageSkeleton />;

  // A loaded event stays on screen through a failed refetch.
  if (data) {
    return (
      <ManageGatheringDashboard
        gathering={data.gathering}
        slug={data.gathering.slug}
        routeParam={slug}
        Frame={AdminMusicEventFrame}
      />
    );
  }
  if (isMusicEventNotFound(error)) return <AdminMusicEventNotFound />;
  if (isError) {
    return (
      <AdminMusicEventLoadError
        error={error}
        isRetrying={isFetching}
        onRetry={() => void refetch()}
      />
    );
  }
  return <AdminMusicEventManageSkeleton />;
}

import { sx } from "./myEvents.styles";
import { useMyEvents } from "./MyEventsContext";
import { OfflineBanner } from "./OfflineBanner";
import { MobileViewToggle } from "./MobileViewToggle";
import { EventToolbar } from "./EventToolbar";
import { DayFilterChip } from "./DayFilterChip";
import { EventAgenda } from "./EventAgenda";
import { CalendarCard } from "./CalendarCard";
import { AcceptInviteConfirm } from "./AcceptInviteConfirm";
import { AcceptInviteDetailsModal } from "./AcceptInviteDetailsModal";
import { RsvpDetailsModal } from "./RsvpDetailsModal";
import { EventTicketModal } from "./EventTicketModal";
import { SeriesScopeModal } from "./SeriesScopeModal";
import { ReportEventModal } from "./ReportEventModal";
import { BlockHostConfirm } from "./BlockHostConfirm";
import { MoreMenu } from "./MoreMenu";
import { BulkBar } from "./BulkBar";

/** The full dashboard layout (inside the provider so it can read state). */
export function MyEventsBody() {
  const c = useMyEvents();
  const layoutCls = sx(
    `ev-layout view-${c.mobileView}${c.density === "compact" ? " compact" : ""}${c.selectMode ? " selecting" : ""}`,
  );

  return (
    <>
      <OfflineBanner />
      <div className={sx("ev-page")}>
        <div className="wrap">
          <div className={layoutCls}>
            <div className={sx("agenda-col")}>
              <EventToolbar />
              <DayFilterChip />
              <EventAgenda />
            </div>
            {/* The calendar view's copy of the List | Calendar switch. The
                list view's copy ends the toolbar's Refine row. */}
            <MobileViewToggle placement="calendar" />
            <CalendarCard />
          </div>
        </div>
      </div>

      {/* Overlays — each modal is self-contained (built on the shared Modal /
          ConfirmDialog) and mounted only while open, so its a11y setup and
          local state run per open. */}
      <AcceptInviteConfirm />
      {c.acceptDetails.open && (
        <AcceptInviteDetailsModal key={c.acceptDetails.inviteId ?? "none"} />
      )}
      {c.details.open && <RsvpDetailsModal key={c.details.eventId ?? "none"} />}
      {c.ticket.open && <EventTicketModal key={c.ticket.eventId ?? "none"} />}
      {c.scope.open && <SeriesScopeModal />}
      {c.report.open && <ReportEventModal key={c.report.eventId ?? "none"} />}
      <BlockHostConfirm />
      <MoreMenu />
      <BulkBar />
    </>
  );
}
